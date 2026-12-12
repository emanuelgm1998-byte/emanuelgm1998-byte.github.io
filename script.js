(function () {
  "use strict";

  var META = {
    es: {
      title: "Emanuel González — Arquitectura AWS, Seguridad Cloud y DevSecOps",
      description: "Portafolio profesional de Emanuel González: arquitectura de soluciones AWS, seguridad cloud y DevSecOps. Proyectos de infraestructura como código, CSPM, FinOps y automatización."
    },
    en: {
      title: "Emanuel González — AWS Solutions Architecture, Cloud Security & DevSecOps",
      description: "Professional portfolio of Emanuel González: AWS solutions architecture, cloud security and DevSecOps. Projects in infrastructure as code, CSPM, FinOps and automation."
    }
  };

  var LANG_KEY = "eg-lang";
  var html = document.documentElement;

  function storedLang() {
    try {
      var value = localStorage.getItem(LANG_KEY);
      if (value === "es" || value === "en") return value;
    } catch (error) { /* storage unavailable */ }
    return "es";
  }

  function applyLang(lang) {
    html.setAttribute("lang", lang);

    var nodes = document.querySelectorAll("[data-en]");
    for (var i = 0; i < nodes.length; i++) {
      var el = nodes[i];
      if (typeof el.dataset.es === "undefined") el.dataset.es = el.textContent;
      el.textContent = lang === "en" ? el.dataset.en : el.dataset.es;
    }

    var attrs = [
      ["data-en-href", "href", "esHref"],
      ["data-en-aria-label", "aria-label", "esAriaLabel"],
      ["data-en-title", "title", "esTitle"],
      ["data-en-alt", "alt", "esAlt"]
    ];
    attrs.forEach(function (attr) {
      var list = document.querySelectorAll("[" + attr[0] + "]");
      for (var j = 0; j < list.length; j++) {
        var el = list[j];
        var storeKey = attr[2];
        if (typeof el.dataset[storeKey] === "undefined") {
          el.dataset[storeKey] = el.getAttribute(attr[1]) || "";
        }
        el.setAttribute(attr[1], lang === "en" ? el.getAttribute(attr[0]) : el.dataset[storeKey]);
      }
    });

    var meta = META[lang] || META.es;
    if (!document.body.classList.contains("notfound")) document.title = meta.title;
    var description = document.querySelector('meta[name="description"]');
    if (description) description.setAttribute("content", meta.description);
    var ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute("content", meta.title);
    var ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) ogDesc.setAttribute("content", meta.description);

    var toggle = document.getElementById("langToggle");
    if (toggle) {
      var label = toggle.querySelector("span");
      if (label) label.textContent = lang === "en" ? "ES" : "EN";
      toggle.setAttribute("aria-label", lang === "en" ? "Cambiar idioma a español" : "Switch language to English");
      toggle.setAttribute("lang", lang === "en" ? "es" : "en");
    }

    try { localStorage.setItem(LANG_KEY, lang); } catch (error) { /* ignore */ }
  }

  var lang = storedLang();
  applyLang(lang);

  var toggle = document.getElementById("langToggle");
  if (toggle) {
    toggle.addEventListener("click", function () {
      lang = lang === "en" ? "es" : "en";
      applyLang(lang);
    });
  }

  var header = document.getElementById("header");
  var menuToggle = document.getElementById("menuToggle");
  var nav = document.getElementById("nav");
  var toTop = document.getElementById("toTop");

  function closeMenu() {
    if (!header) return;
    header.classList.remove("nav-open");
    if (menuToggle) menuToggle.setAttribute("aria-expanded", "false");
  }

  if (menuToggle && header) {
    menuToggle.addEventListener("click", function () {
      var open = header.classList.toggle("nav-open");
      menuToggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
  }

  if (nav) {
    nav.addEventListener("click", function (event) {
      if (event.target.closest("a")) closeMenu();
    });
  }

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") closeMenu();
  });

  document.addEventListener("click", function (event) {
    if (!header || !header.classList.contains("nav-open")) return;
    if (!header.contains(event.target)) closeMenu();
  });

  function onScroll() {
    if (header) header.classList.toggle("scrolled", window.scrollY > 12);
    if (toTop) toTop.classList.toggle("show", window.scrollY > 600);
  }
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  var year = document.getElementById("year");
  if (year) year.textContent = String(new Date().getFullYear());

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var reveals = document.querySelectorAll(".reveal");

  if (reveals.length) {
    if (reduceMotion || !("IntersectionObserver" in window)) {
      for (var r = 0; r < reveals.length; r++) reveals[r].classList.add("is-visible");
    } else {
      var revealObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            revealObserver.unobserve(entry.target);
          }
        });
      }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
      for (var k = 0; k < reveals.length; k++) revealObserver.observe(reveals[k]);
    }
  }

  var navLinks = Array.prototype.slice.call(document.querySelectorAll('.nav a[href^="#"]'));
  var sections = navLinks
    .map(function (link) { return document.querySelector(link.getAttribute("href")); })
    .filter(Boolean);

  if (sections.length && "IntersectionObserver" in window) {
    var activeObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        navLinks.forEach(function (link) {
          link.classList.toggle("active", link.getAttribute("href") === "#" + entry.target.id);
        });
      });
    }, { rootMargin: "-45% 0px -50% 0px", threshold: 0 });
    sections.forEach(function (section) { activeObserver.observe(section); });
  }
})();
