// Day / night switch: one button flips between light and dark.
// Until it is pressed, the page follows the phone or computer setting.
// Loaded in <head> so the saved theme applies before the page draws.
(function () {
  "use strict";
  var KEY = "fleet-theme";
  var COLORS = { light: "#ffffff", dark: "#1a1f23" };

  function saved() {
    try { var v = localStorage.getItem(KEY); return v === "light" || v === "dark" ? v : "auto"; } catch (e) { return "auto"; }
  }
  function systemDark() {
    return !!(window.matchMedia && matchMedia("(prefers-color-scheme: dark)").matches);
  }
  function effective(choice) {
    return choice === "auto" ? (systemDark() ? "dark" : "light") : choice;
  }
  function apply(choice) {
    var root = document.documentElement, mode = effective(choice);
    if (choice === "auto") root.removeAttribute("data-theme");
    else root.setAttribute("data-theme", choice);
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", COLORS[mode]);
    var b = document.getElementById("themeToggle");
    if (b) {
      var label = mode === "dark" ? "Switch to day mode" : "Switch to night mode";
      b.setAttribute("data-mode", mode);
      b.setAttribute("aria-label", label);
      b.setAttribute("title", label);
    }
  }

  apply(saved());
  document.addEventListener("DOMContentLoaded", function () { apply(saved()); });
  document.addEventListener("click", function (ev) {
    var b = ev.target.closest && ev.target.closest("[data-theme-toggle]");
    if (!b) return;
    var next = effective(saved()) === "dark" ? "light" : "dark";
    try { localStorage.setItem(KEY, next); } catch (e) {}
    b.classList.remove("spin"); void b.offsetWidth; b.classList.add("spin");
    apply(next);
  });
  if (window.matchMedia) {
    var mq = matchMedia("(prefers-color-scheme: dark)");
    var onChange = function () { if (saved() === "auto") apply("auto"); };
    if (mq.addEventListener) mq.addEventListener("change", onChange); else if (mq.addListener) mq.addListener(onChange);
  }
})();
