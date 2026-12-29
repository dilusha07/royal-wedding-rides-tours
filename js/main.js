/* Royal Wedding Rides & Tours — main.js */
(function () {
  "use strict";
  var yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // Mobile navigation
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.querySelector(".main-nav");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      toggle.textContent = open ? "✕" : "☰";
    });
    nav.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", function () {
        nav.classList.remove("open");
        toggle.textContent = "☰";
        toggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // Scroll reveal
  var revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && revealEls.length) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add("visible"); io.unobserve(e.target); }
      });
    }, { threshold: 0.12 });
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add("visible"); });
  }

  // Contact form validation (demo only — no backend)
  var form = document.getElementById("enquiry-form");
  if (form) {
    form.addEventListener("submit", function (ev) {
      ev.preventDefault();
      var valid = true;
      function check(id, test) {
        var field = document.getElementById(id);
        if (!field) return;
        var wrap = field.closest(".field");
        var ok = test(field.value.trim());
        if (wrap) wrap.classList.toggle("invalid", !ok);
        if (!ok) valid = false;
      }
      check("full-name", function (v) { return v.length >= 2; });
      check("email", function (v) { return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v); });
      check("phone", function (v) { return v.length >= 7; });
      check("service", function (v) { return v !== ""; });
      check("message", function (v) { return v.length >= 10; });
      var success = document.getElementById("form-success");
      if (!valid) {
        if (success) success.classList.remove("show");
        var firstInvalid = form.querySelector(".field.invalid input, .field.invalid select, .field.invalid textarea");
        if (firstInvalid) firstInvalid.focus();
        return;
      }
      var name = document.getElementById("full-name").value.trim();
      if (success) {
        success.querySelector("h3").textContent = "Thank you, " + name + " — demonstration received.";
        success.classList.add("show");
        success.scrollIntoView({ behavior: "smooth", block: "center" });
      }
      form.reset();
      form.querySelectorAll(".field.invalid").forEach(function (f) { f.classList.remove("invalid"); });
    });
    // Clear error as user types
    form.querySelectorAll("input, select, textarea").forEach(function (el) {
      el.addEventListener("input", function () {
        var wrap = el.closest(".field");
        if (wrap) wrap.classList.remove("invalid");
      });
    });
  }
})();
