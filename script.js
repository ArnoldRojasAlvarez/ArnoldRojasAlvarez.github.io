// arnoldrojasalvarez.github.io — small enhancements, no dependencies

(function () {
  "use strict";

  var reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // --- boot line: cycles through fake init messages once ---
  var bootline = document.getElementById("bootline");
  var bootMessages = [
    "[ OK ] init cpu … x86 compatible",
    "[ OK ] mount /dev/curiosity",
    "[ OK ] start vr-research.service",
    "[ OK ] profile loaded — welcome"
  ];
  if (bootline && !reducedMotion) {
    var i = 0;
    var tick = function () {
      bootline.textContent = bootMessages[i];
      i += 1;
      if (i < bootMessages.length) setTimeout(tick, 650);
    };
    tick();
  } else if (bootline) {
    bootline.textContent = bootMessages[bootMessages.length - 1];
  }

  // --- reveal sections on scroll ---
  var sections = document.querySelectorAll(".section, .card, .collab");
  sections.forEach(function (el) { el.classList.add("reveal"); });

  if ("IntersectionObserver" in window && !reducedMotion) {
    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08 }
    );
    sections.forEach(function (el) { observer.observe(el); });
  } else {
    sections.forEach(function (el) { el.classList.add("visible"); });
  }

  // --- highlight active nav link while scrolling ---
  var navLinks = document.querySelectorAll(".nav-links a");
  var targets = [];
  navLinks.forEach(function (link) {
    var id = link.getAttribute("href");
    if (id && id.charAt(0) === "#") {
      var section = document.querySelector(id);
      if (section) targets.push({ link: link, section: section });
    }
  });

  if ("IntersectionObserver" in window && targets.length) {
    var navObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          var match = targets.find(function (t) { return t.section === entry.target; });
          if (match && entry.isIntersecting) {
            navLinks.forEach(function (l) { l.classList.remove("active"); });
            match.link.classList.add("active");
          }
        });
      },
      { rootMargin: "-40% 0px -55% 0px" }
    );
    targets.forEach(function (t) { navObserver.observe(t.section); });
  }

  // --- footer year ---
  var year = document.getElementById("year");
  if (year) year.textContent = String(new Date().getFullYear());
})();
