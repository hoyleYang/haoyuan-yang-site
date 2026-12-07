(function () {
  "use strict";

  var root = document.documentElement;
  var toggle = document.getElementById("theme-toggle");
  toggle.addEventListener("click", function () {
    var current = root.getAttribute("data-theme") ||
      (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
    var next = current === "dark" ? "light" : "dark";
    root.setAttribute("data-theme", next);
    localStorage.setItem("theme", next);
  });

  document.getElementById("year").textContent = new Date().getFullYear();

  function ms(value) {
    return value > 0 ? value.toFixed(1) + " ms" : "0 ms";
  }

  function showTiming() {
    var nav = performance.getEntriesByType && performance.getEntriesByType("navigation")[0];
    document.getElementById("t-host").textContent = location.host || "local file";
    if (!nav) {
      return;
    }
    var tls = nav.secureConnectionStart > 0 ? nav.connectEnd - nav.secureConnectionStart : 0;
    document.getElementById("t-proto").textContent =
      (location.protocol.replace(":", "").toUpperCase()) + (nav.nextHopProtocol ? " / " + nav.nextHopProtocol : "");
    document.getElementById("t-dns").textContent = ms(nav.domainLookupEnd - nav.domainLookupStart);
    document.getElementById("t-tcp").textContent = ms(nav.connectEnd - nav.connectStart - tls);
    document.getElementById("t-tls").textContent = ms(tls);
    document.getElementById("t-ttfb").textContent = ms(nav.responseStart - nav.requestStart);
    document.getElementById("t-load").textContent = ms(nav.loadEventEnd > 0 ? nav.loadEventEnd : nav.duration);
  }

  if (document.readyState === "complete") {
    setTimeout(showTiming, 0);
  } else {
    window.addEventListener("load", function () { setTimeout(showTiming, 0); });
  }
})();
