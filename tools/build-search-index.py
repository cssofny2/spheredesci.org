#!/usr/bin/env python3
"""Generate /search-index.json from public HTML pages (title, description, category, text excerpt)."""
import json, re, pathlib
ROOT = pathlib.Path(__file__).resolve().parent.parent
SKIP = {'admin','analytics','tools','data','content','worker','docs','migrations','node_modules','.git'}
def plain(h):
    h = re.sub(r'<script.*?</script>|<style.*?</style>|<nav.*?</nav>|<footer.*?</footer>', ' ', h, flags=re.S)
    return re.sub(r'\s+', ' ', re.sub(r'<[^>]+>', ' ', h)).strip()
out = []
for p in sorted(ROOT.rglob('index.html')):
    rel = p.relative_to(ROOT)
    if set(rel.parts) & SKIP or 'projects/panton' in str(rel):
        continue
    h = p.read_text(errors='ignore')
    if 'name="robots" content="noindex' in h:
        continue
    url = '/' + str(rel.parent).replace('\\','/').strip('.')
    url = '/' if url == '/' else url.rstrip('/') + '/'
    title = re.search(r'<title>(.*?)</title>', h, re.S)
    desc = re.search(r'<meta name="description" content="([^"]*)"', h)
    cat = url.strip('/').split('/')[0] if url.strip('/') else 'home'
    out.append({'url': url, 'title': re.sub(r'\s+',' ',title.group(1)).strip() if title else url,
                'description': desc.group(1) if desc else '', 'category': cat,
                'text': plain(h)[:1200]})
(ROOT/'search-index.json').write_text(json.dumps(out, ensure_ascii=False))
print(f'search-index.json: {len(out)} pages')
