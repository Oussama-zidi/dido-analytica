// Thème clair ou sombre : suit le réglage de l'appareil, ou le choix du visiteur (gardé sur son navigateur).
(function () {
  var root = document.documentElement;
  var saved = null;
  try { saved = localStorage.getItem("dido-theme"); } catch (e) {}
  var dark = saved ? saved === "dark" : window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
  root.setAttribute("data-theme", dark ? "dark" : "light");
  document.addEventListener("DOMContentLoaded", function () {
    var btn = document.querySelector(".theme-toggle");
    if (!btn) return;
    var sync = function () {
      var isDark = root.getAttribute("data-theme") === "dark";
      btn.setAttribute("aria-pressed", isDark ? "true" : "false");
    };
    sync();
    btn.addEventListener("click", function () {
      var next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
      root.setAttribute("data-theme", next);
      try { localStorage.setItem("dido-theme", next); } catch (e) {}
      sync();
    });
  });
})();
