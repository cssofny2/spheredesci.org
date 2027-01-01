import assert from "node:assert/strict";
import test from "node:test";
import worker, { LAB_TARGET, isLabHostname, isSameOrigin, readLimitedText, redactAnalyticsQuery, validateForm } from "./index.js";

test("isLabHostname recognizes lab subdomains case-insensitively", () => {
  assert.equal(isLabHostname("lab.spheredesci.org"), true);
  assert.equal(isLabHostname("www.lab.spheredesci.org"), true);
  assert.equal(isLabHostname("LAB.SPHEREDESCI.ORG"), true);
  assert.equal(isLabHostname("spheredesci.org"), false);
  assert.equal(isLabHostname("example.com"), false);
  assert.equal(isLabHostname(null), false);
});

test("worker.fetch redirects lab.spheredesci.org to the Control Room on Vercel", async () => {
  const req = new Request("https://lab.spheredesci.org/");
  const res = await worker.fetch(req, {});
  assert.equal(res.status, 302);
  assert.equal(res.headers.get("location"), LAB_TARGET);
});

test("worker.fetch redirects lab.spheredesci.org deep paths to the Control Room on Vercel", async () => {
  const req = new Request("https://lab.spheredesci.org/dashboard");
  const res = await worker.fetch(req, {});
  assert.equal(res.status, 302);
  assert.equal(res.headers.get("location"), LAB_TARGET);
});

test("worker.fetch 301-redirects /demo and /demo/ to /vl/", async () => {
  for (const path of ["/demo", "/demo/"]) {
    const res = await worker.fetch(new Request("https://spheredesci.org" + path), {});
    assert.equal(res.status, 301);
    assert.equal(res.headers.get("location"), "https://spheredesci.org/vl/");
  }
});

test("worker.fetch 301-redirects /resources/equipment to trailing slash", async () => {
  const res = await worker.fetch(new Request("https://spheredesci.org/resources/equipment"), {});
  assert.equal(res.status, 301);
  assert.equal(res.headers.get("location"), "https://spheredesci.org/resources/equipment/");
});

test("worker.fetch passes non-lab requests through to env.ASSETS", async () => {
  let fetchedUrl = null;
  const mockEnv = {
    ASSETS: {
      fetch: async (request) => {
        fetchedUrl = request.url;
        return new Response("OK", { status: 200 });
      },
    },
  };
  const req = new Request("https://spheredesci.org/about/");
  const res = await worker.fetch(req, mockEnv);
  assert.equal(res.status, 200);
  assert.equal(fetchedUrl, "https://spheredesci.org/about/");
});

test("worker.fetch returns 404 for unknown api routes", async () => {
  const req = new Request("https://spheredesci.org/api/unknown-endpoint");
  const res = await worker.fetch(req, {});
  assert.equal(res.status, 404);
});

test("redactAnalyticsQuery removes quoted and international email addresses", () => {
  assert.equal(
    redactAnalyticsQuery('Contact "Jane Doe"@例え.テスト or user@example.com'),
    "contact [email] or [email]",
  );
});

test("readLimitedText rejects oversized request streams before buffering them", async () => {
  const request = new Request("https://spheredesci.org/api/analytics/event", {
    method: "POST",
    body: "x".repeat(2049),
  });
  await assert.rejects(readLimitedText(request, 2048), /Request is too large/);
});

test("isSameOrigin rejects malformed and null origins without throwing", () => {
  assert.equal(isSameOrigin(null, "https://spheredesci.org/api/analytics/event"), true);
  assert.equal(isSameOrigin("https://spheredesci.org", "https://spheredesci.org/api/analytics/event"), true);
  assert.equal(isSameOrigin("https://attacker.example", "https://spheredesci.org/api/analytics/event"), false);
  assert.equal(isSameOrigin("null", "https://spheredesci.org/api/analytics/event"), false);
  assert.equal(isSameOrigin("not a url", "https://spheredesci.org/api/analytics/event"), false);
});

test("analytics endpoint returns 403 instead of 500 on malformed Origin headers and vote returns 410 when closed", async () => {
  for (const origin of ["null", "not-a-valid-origin"]) {
    const analyticsRes = await worker.fetch(new Request("https://spheredesci.org/api/analytics/event", {
      method: "POST",
      headers: { origin, "content-type": "application/json" },
      body: JSON.stringify({ type: "page-view", path: "/research/" }),
    }), { ANALYTICS_ENABLED: "true" });
    assert.equal(analyticsRes.status, 403);

    const voteRes = await worker.fetch(new Request("https://spheredesci.org/api/vote/logo-concepts/ballot", {
      method: "POST",
      headers: { origin, "content-type": "application/json" },
      body: JSON.stringify({ item: "lc-01", v: 1, r: 8 }),
    }), {});
    assert.equal(voteRes.status, 410);
  }
});

test("worker.fetch normalizes Content-Type and canonical Link headers for whitepaper Markdown and llms.txt", async () => {
  const mockEnv = {
    ASSETS: {
      fetch: async () => new Response("# Whitepaper", { status: 200, headers: { "content-type": "text/markdown" } }),
    },
  };
  const mdRes = await worker.fetch(new Request("https://spheredesci.org/assets/whitepaper/SPHERE-WP-001-v2.0.md"), mockEnv);
  assert.equal(mdRes.status, 200);
  assert.equal(mdRes.headers.get("content-type"), "text/plain; charset=utf-8");
  assert.equal(mdRes.headers.get("link"), '<https://spheredesci.org/whitepaper/>; rel="canonical"');

  const llmsRes = await worker.fetch(new Request("https://spheredesci.org/llms.txt"), mockEnv);
  assert.equal(llmsRes.status, 200);
  assert.equal(llmsRes.headers.get("content-type"), "text/plain; charset=utf-8");
});


test("worker.fetch returns 410 for retired logo-voting concept assets", async () => {
  const res = await worker.fetch(
    new Request("https://spheredesci.org/assets/vote/logo-concepts/copper-orb.svg"), {});
  assert.equal(res.status, 410);
});

test("validateForm accepts review and rejects honeypot/bad email/no consent", () => {
  assert.equal(validateForm({type:"review",name:"A",email:"a@b.edu",role:"Metrology",message:"hello world critique"}).email,"a@b.edu");
  assert.throws(()=>validateForm({type:"review",name:"A",email:"bad",role:"x",message:"hello world"}),/valid email/);
  assert.throws(()=>validateForm({type:"newsletter-subscribe",email:"a@b.edu"}),/Consent/);
  assert.throws(()=>validateForm({type:"newsletter-optout",email:"a@b.edu",_honey:"spam"}),/rejected/);
});

test("worker.fetch 301-redirects legacy /blog/ article URLs to /learn/", async () => {
  const cases = {
    "/blog/": "https://spheredesci.org/learn/",
    "/blog/q-factor-quality-factor-explained/": "https://spheredesci.org/learn/q-factor-quality-factor-explained/",
    "/blog/digital-twin-simulation": "https://spheredesci.org/learn/digital-twin-simulation-in-physics/",
  };
  for (const [path, location] of Object.entries(cases)) {
    const res = await worker.fetch(new Request("https://spheredesci.org" + path), {});
    assert.equal(res.status, 301);
    assert.equal(res.headers.get("location"), location);
  }
});

test("worker.fetch 301-redirects renamed legacy paths to their live pages", async () => {
  const cases = {
    "/contact/": "https://spheredesci.org/collaborate/",
    "/apply/": "https://spheredesci.org/careers/apply/",
    "/rss/": "https://spheredesci.org/rss.xml",
  };
  for (const [path, location] of Object.entries(cases)) {
    const res = await worker.fetch(new Request("https://spheredesci.org" + path), {});
    assert.equal(res.status, 301);
    assert.equal(res.headers.get("location"), location);
  }
});
