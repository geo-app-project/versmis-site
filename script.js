/* Theme toggle with persistence. Initial theme is set inline in <head> to avoid a flash. */
(function () {
  var root = document.documentElement;
  function systemTheme() { return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"; }
  function stored() { try { return localStorage.getItem("versmis-theme"); } catch (e) { return null; } }
  function current() { return root.getAttribute("data-theme") || stored() || systemTheme(); }
  function paint(mode) {
    root.setAttribute("data-theme", mode);
    var lbl = document.getElementById("themeLabel");
    var ico = document.getElementById("themeIcon");
    if (lbl) lbl.textContent = mode;
    if (ico) ico.textContent = mode === "dark" ? "☾" : "☀";
  }
  paint(current());
  var btn = document.getElementById("themeBtn");
  if (btn) btn.addEventListener("click", function () {
    var next = current() === "dark" ? "light" : "dark";
    try { localStorage.setItem("versmis-theme", next); } catch (e) {}
    paint(next);
  });
})();
