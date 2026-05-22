(function () {
  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* Mobile menu */
  var menuBtn = document.getElementById("menuBtn");
  var mobileNav = document.getElementById("mobileNav");
  if (menuBtn && mobileNav) {
    menuBtn.addEventListener("click", function () {
      mobileNav.classList.toggle("open");
    });
    mobileNav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        mobileNav.classList.remove("open");
      });
    });
  }

  /* Projects scroll */
  var scrollNext = document.getElementById("scrollNext");
  var projectsScroll = document.getElementById("projectsScroll");
  if (scrollNext && projectsScroll) {
    scrollNext.addEventListener("click", function () {
      projectsScroll.scrollBy({ left: 260, behavior: "smooth" });
    });
  }

  /* Header on scroll */
  var header = document.querySelector(".header");
  function onScroll() {
    if (!header) return;
    header.classList.toggle("is-scrolled", window.scrollY > 24);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  if (reduced) return;

  /* Scroll reveal */
  var revealEls = document.querySelectorAll(".reveal, .reveal-stagger");
  if (revealEls.length && "IntersectionObserver" in window) {
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.12 }
    );
    revealEls.forEach(function (el) {
      io.observe(el);
    });
  } else {
    revealEls.forEach(function (el) {
      el.classList.add("is-visible");
    });
  }

  /* Counter animation */
  function formatCountNum(n) {
    var lang = window.NebuI18n && window.NebuI18n.getLang();
    if (lang === "zh") return n.toLocaleString("zh-CN");
    return n.toLocaleString("en-US");
  }

  function animateCounter(el) {
    var target = parseInt(el.getAttribute("data-count-value"), 10);
    if (isNaN(target)) {
      var text = el.textContent.trim();
      var match = text.match(/^([\d,]+)(.*)$/);
      if (!match) return;
      target = parseInt(match[1].replace(/,/g, ""), 10);
      el.setAttribute("data-count-value", String(target));
      el.setAttribute("data-count-suffix", match[2] || "");
    }
    var suffix = el.getAttribute("data-count-suffix") || "";
    var duration = 1400;
    var start = performance.now();

    function tick(now) {
      var p = Math.min((now - start) / duration, 1);
      var eased = 1 - Math.pow(1 - p, 3);
      var val = Math.floor(target * eased);
      el.textContent = formatCountNum(val) + suffix;
      if (p < 1) requestAnimationFrame(tick);
      else el.dataset.countDone = "1";
    }
    requestAnimationFrame(tick);
  }

  var counters = document.querySelectorAll("[data-count]");
  if (counters.length && "IntersectionObserver" in window) {
    var counterIo = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            animateCounter(entry.target);
            counterIo.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.5 }
    );
    counters.forEach(function (el) {
      counterIo.observe(el);
    });
  }

  /* Subtle parallax on hero visual */
  var heroFrame = document.querySelector(".hero-frame");
  if (heroFrame && window.matchMedia("(min-width: 768px)").matches) {
    var ticking = false;
    window.addEventListener(
      "scroll",
      function () {
        if (ticking) return;
        ticking = true;
        requestAnimationFrame(function () {
          var y = window.scrollY;
          var offset = Math.min(y * 0.06, 40);
          heroFrame.style.transform = "translateY(" + offset * 0.5 + "px)";
          ticking = false;
        });
      },
      { passive: true }
    );
  }

  /* Cursor glow — desktop only */
  if (window.matchMedia("(min-width: 768px) and (pointer: fine)").matches) {
    var glow = document.createElement("div");
    glow.className = "cursor-glow";
    glow.setAttribute("aria-hidden", "true");
    document.body.appendChild(glow);
    document.body.classList.add("has-cursor-glow");

    var gx = 0;
    var gy = 0;
    var cx = 0;
    var cy = 0;

    document.addEventListener(
      "mousemove",
      function (e) {
        gx = e.clientX;
        gy = e.clientY;
      },
      { passive: true }
    );

    function lerpGlow() {
      cx += (gx - cx) * 0.12;
      cy += (gy - cy) * 0.12;
      glow.style.left = cx + "px";
      glow.style.top = cy + "px";
      requestAnimationFrame(lerpGlow);
    }
    lerpGlow();
  }
})();
