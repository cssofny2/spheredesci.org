// Client-side filter for /research/library/ (track, tag, text). No network calls.
(function () {
  var q = document.getElementById("library-q");
  var track = document.getElementById("library-track");
  var tag = document.getElementById("library-tag");
  var status = document.getElementById("library-status");
  var empty = document.getElementById("library-empty");
  if (!q || !track || !tag) return;
  var entries = Array.prototype.slice.call(document.querySelectorAll("[data-library-entry]"));
  var sections = Array.prototype.slice.call(document.querySelectorAll("[data-library-track-section]"));
  function apply() {
    var text = q.value.trim().toLowerCase();
    var visible = 0;
    entries.forEach(function (el) {
      var ok = (!track.value || el.getAttribute("data-track") === track.value)
        && (!tag.value || (el.getAttribute("data-tags") || "").split("|").indexOf(tag.value) !== -1)
        && (!text || (el.getAttribute("data-search") || "").indexOf(text) !== -1);
      el.hidden = !ok;
      if (ok) visible += 1;
    });
    sections.forEach(function (section) {
      var any = section.querySelector("[data-library-entry]:not([hidden])");
      section.hidden = !any;
    });
    if (status) status.textContent = visible + " of " + entries.length + " entries";
    if (empty) empty.hidden = visible !== 0;
  }
  [q, track, tag].forEach(function (el) { el.addEventListener("input", apply); el.addEventListener("change", apply); });
  apply();
})();
