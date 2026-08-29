/* =============================================================================
   MASLIN — interface behaviour
   -----------------------------------------------------------------------------
   No build step and no required dependency. Lenis is loaded from a CDN for the
   smooth scroll; if it fails to arrive the page falls back to native scrolling
   and everything else still works, because nothing below is wired through it.
   ========================================================================== */

(function () {
  "use strict";

  var STILL = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var $  = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) {
    return Array.prototype.slice.call((r || document).querySelectorAll(s));
  };

  /* ---------------------------------------------------------------------------
     1. Opening. The wordmark settles, a single thread is drawn, the veil lifts.
     ------------------------------------------------------------------------ */

  var veil = $(".veil");

  function open() {
    if (!veil) return;
    var mark   = $(".veil__mark", veil);
    var thread = $(".veil__thread", veil);

    if (STILL) {
      veil.style.display = "none";
      document.body.classList.remove("is-locked");
      return;
    }

    document.body.classList.add("is-locked");
    mark.style.transition = "opacity 1s cubic-bezier(.16,1,.3,1)";
    thread.style.transition = "transform 1.5s cubic-bezier(.16,1,.3,1)";

    requestAnimationFrame(function () {
      mark.style.opacity = "1";
      thread.style.transform = "translateX(-50%) scaleX(1)";
    });

    setTimeout(function () {
      veil.style.transition = "opacity .9s cubic-bezier(.22,.61,.36,1)";
      veil.style.opacity = "0";
      document.body.classList.remove("is-locked");
      document.body.classList.add("is-open");
    }, 1750);

    setTimeout(function () { veil.style.display = "none"; }, 2750);
  }

  /* ---------------------------------------------------------------------------
     2. Smooth scroll, if Lenis turns up.
     ------------------------------------------------------------------------ */

  var lenis = null;

  function smooth() {
    if (STILL || typeof window.Lenis !== "function") return;
    lenis = new window.Lenis({
      duration: 1.15,
      easing: function (t) { return Math.min(1, 1.001 - Math.pow(2, -10 * t)); },
      smoothWheel: true,
      touchMultiplier: 1.6
    });
    function raf(t) { lenis.raf(t); requestAnimationFrame(raf); }
    requestAnimationFrame(raf);
  }

  /* ---------------------------------------------------------------------------
     3. The hero video. It is decoration, so reduced motion stops it and the
     poster stands in. Nothing else on the page depends on it playing.
     ------------------------------------------------------------------------ */

  function hero() {
    var vid = $(".hero__media video");
    if (!vid) return;

    if (STILL) {
      vid.removeAttribute("autoplay");
      vid.pause();
      vid.currentTime = 0;
      return;
    }

    /* Some browsers refuse the autoplay promise. The poster is already in
       place, so a refusal needs no handling beyond not throwing. */
    var p = vid.play();
    if (p && typeof p.catch === "function") { p.catch(function () {}); }
  }

  /* ---------------------------------------------------------------------------
     4. Cursor. A thin ring that widens over anything you can act on.
     ------------------------------------------------------------------------ */

  function cursor() {
    if (STILL || window.matchMedia("(pointer: coarse)").matches) return;

    var ring = document.createElement("div");
    ring.className = "cursor";
    ring.setAttribute("aria-hidden", "true");
    document.body.appendChild(ring);

    var tx = window.innerWidth / 2, ty = window.innerHeight / 2;
    var cx = tx, cy = ty;

    document.addEventListener("pointermove", function (e) {
      tx = e.clientX; ty = e.clientY;
      ring.classList.add("is-on");
    });
    document.addEventListener("pointerleave", function () {
      ring.classList.remove("is-on");
    });

    document.addEventListener("pointerover", function (e) {
      var hit = e.target.closest("a, button, .card, .tile, .rail__slide, input, textarea, select");
      ring.classList.toggle("is-wide", !!hit);
    });

    (function loop() {
      cx += (tx - cx) * 0.17;
      cy += (ty - cy) * 0.17;
      ring.style.transform = "translate3d(" + cx + "px," + cy + "px,0)";
      requestAnimationFrame(loop);
    })();
  }

  /* ---------------------------------------------------------------------------
     5. Masthead. Solid once you leave the top, out of the way going down,
        and it flips to ink over the light bands.
     ------------------------------------------------------------------------ */

  function masthead() {
    var mast = $(".mast");
    if (!mast) return;
    var prev = window.scrollY;
    var lights = $$(".band--raw, .band--chalk, .opener--light");

    function tick() {
      var y = window.scrollY;
      mast.classList.toggle("is-stuck", y > 40);
      mast.classList.toggle(
        "is-hidden",
        y > prev && y > 420 && !$(".panel.is-open")
      );
      prev = y;

      // Invert when a light band sits under the bar.
      var probe = mast.offsetHeight * 0.55;
      var over = lights.some(function (el) {
        var r = el.getBoundingClientRect();
        return r.top <= probe && r.bottom >= probe;
      });
      mast.classList.toggle("is-inverted", over);
    }

    tick();
    window.addEventListener("scroll", tick, { passive: true });
  }

  /* ---------------------------------------------------------------------------
     6. Menu panel and the small-screen menu.
     ------------------------------------------------------------------------ */

  function menu() {
    var panel  = $(".panel");
    var opener = $("[data-panel]");
    var burger = $(".mast__burger");
    if (!panel) return;

    function set(on) {
      panel.classList.toggle("is-open", on);
      if (opener) opener.setAttribute("aria-expanded", String(on));
      if (burger) burger.setAttribute("aria-expanded", String(on));
      if (lenis) { on ? lenis.stop() : lenis.start(); }
    }

    if (opener) {
      opener.addEventListener("click", function (e) {
        e.preventDefault();
        set(!panel.classList.contains("is-open"));
      });
    }
    if (burger) {
      burger.addEventListener("click", function () {
        set(!panel.classList.contains("is-open"));
      });
    }

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") set(false);
    });

    // Leaving the panel with the pointer closes it, as on the reference.
    panel.addEventListener("mouseleave", function () {
      if (window.matchMedia("(min-width: 861px)").matches) set(false);
    });
    $$("a", panel).forEach(function (a) {
      a.addEventListener("click", function () { set(false); });
    });
  }

  /* ---------------------------------------------------------------------------
     7. Reveals.
     ------------------------------------------------------------------------ */

  function reveals() {
    var items = $$(".rise, .lines, .draw");
    if (STILL || !("IntersectionObserver" in window)) {
      items.forEach(function (el) { el.classList.add("is-in"); });
      return;
    }

    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        en.target.classList.add("is-in");
        io.unobserve(en.target);
      });
    }, { rootMargin: "0px 0px -12% 0px", threshold: 0.08 });

    items.forEach(function (el) { io.observe(el); });

    // Stagger anything inside a .stag group by its position.
    $$(".stag").forEach(function (g) {
      $$(":scope > *", g).forEach(function (c, i) {
        c.style.setProperty("--i", i);
      });
    });
  }

  /* ---------------------------------------------------------------------------
     8. Parallax. Elements carrying data-par drift against the scroll.
     ------------------------------------------------------------------------ */

  function parallax() {
    var els = $$("[data-par]");
    if (STILL || !els.length) return;

    var running = false;
    function draw() {
      running = false;
      var vh = window.innerHeight;
      els.forEach(function (el) {
        var host = el.parentElement;
        var r = host.getBoundingClientRect();
        if (r.bottom < -100 || r.top > vh + 100) return;
        var amount = parseFloat(el.getAttribute("data-par")) || 12;
        // -1 at the bottom of the screen, +1 at the top.
        var p = (vh * 0.5 - (r.top + r.height * 0.5)) / (vh * 0.5 + r.height * 0.5);
        el.style.transform = "translate3d(0," + (p * amount).toFixed(2) + "%,0) scale(1.14)";
      });
    }
    function tick() {
      if (running) return;
      running = true;
      requestAnimationFrame(draw);
    }
    window.addEventListener("scroll", tick, { passive: true });
    window.addEventListener("resize", tick);
    draw();
  }

  /* ---------------------------------------------------------------------------
     9. The grade marquee.
     ------------------------------------------------------------------------ */

  function drift() {
    $$(".drift").forEach(function (box) {
      var track = $(".drift__track", box);
      if (!track) return;

      // Duplicate the run until it comfortably overflows, then loop it.
      var seq = track.innerHTML;
      var guard = 0;
      while (track.scrollWidth < box.offsetWidth * 2 && guard < 8) {
        track.innerHTML += seq;
        guard++;
      }

      if (STILL) return;
      var half = track.scrollWidth / 2;
      var x = 0;
      var speed = parseFloat(box.getAttribute("data-speed")) || 0.35;
      (function run() {
        x -= speed;
        if (x <= -half) x += half;
        track.style.transform = "translate3d(" + x.toFixed(2) + "px,0,0)";
        requestAnimationFrame(run);
      })();
    });
  }

  /* ---------------------------------------------------------------------------
     10. The atelier rail. A sticky frame, scrolled sideways.
     ------------------------------------------------------------------------ */

  function rail() {
    var box = $(".rail");
    if (!box) return;
    if (STILL || window.matchMedia("(max-width: 860px)").matches) return;

    var track = $(".rail__track", box);
    if (!track) return;

    var running = false;
    function draw() {
      running = false;
      var r = box.getBoundingClientRect();
      if (r.bottom < 0 || r.top > window.innerHeight) return;

      var travel = box.offsetHeight - window.innerHeight;
      if (travel <= 0) return;
      var p = Math.max(0, Math.min(1, -r.top / travel));
      var run = track.scrollWidth - window.innerWidth;
      track.style.transform = "translate3d(" + (-p * run).toFixed(2) + "px,0,0)";
    }
    function tick() {
      if (running) return;
      running = true;
      requestAnimationFrame(draw);
    }
    window.addEventListener("scroll", tick, { passive: true });
    window.addEventListener("resize", tick);
    draw();
  }

  /* ---------------------------------------------------------------------------
     11. Small controls: accordion, sizes, colours, filters.
     ------------------------------------------------------------------------ */

  function controls() {
    $$(".acc__btn").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var item = btn.closest(".acc__item");
        var on = !item.classList.contains("is-open");
        item.classList.toggle("is-open", on);
        btn.setAttribute("aria-expanded", String(on));
      });
    });

    function group(sel, cls) {
      $$(sel).forEach(function (el) {
        el.addEventListener("click", function () {
          var box = el.parentElement;
          $$(sel, box).forEach(function (s) {
            s.classList.remove(cls);
            if (s.hasAttribute("aria-pressed")) s.setAttribute("aria-pressed", "false");
          });
          el.classList.add(cls);
          if (el.hasAttribute("aria-pressed")) el.setAttribute("aria-pressed", "true");
        });
      });
    }
    group(".size", "is-on");
    group(".swatch", "is-on");
    group(".chip", "is-on");
  }

  /* ---------------------------------------------------------------------------
     12. Forms. Nothing is sent anywhere; this is a portfolio build, so the
         controls confirm in place rather than pretending to reach a server.
     ------------------------------------------------------------------------ */

  function forms() {
    $$("form[data-demo]").forEach(function (form) {
      form.addEventListener("submit", function (e) {
        e.preventDefault();
        var say = $("[data-said]", form);
        if (!say) return;
        say.hidden = false;
        say.textContent = form.getAttribute("data-said-text") ||
          "Thank you. We will write when the next weave is off the loom.";
        form.querySelectorAll("input, textarea, select, button").forEach(function (c) {
          c.disabled = true;
        });
      });
    });

    // The bag is a count, held in this browser only.
    var badge = $("[data-bag]");
    function paint() {
      if (!badge) return;
      var n = Number(localStorage.getItem("maslin.bag") || 0);
      badge.textContent = n;
      badge.hidden = n === 0;
    }
    $$("[data-add]").forEach(function (btn) {
      btn.addEventListener("click", function (e) {
        e.preventDefault();
        var n = Number(localStorage.getItem("maslin.bag") || 0) + 1;
        try { localStorage.setItem("maslin.bag", String(n)); } catch (err) {}
        paint();
        var was = btn.textContent;
        btn.textContent = "Added to the bag";
        setTimeout(function () { btn.textContent = was; }, 2200);
      });
    });
    try { paint(); } catch (err) {}
  }

  /* ---------------------------------------------------------------------------
     13. Leaving a page. The veil comes back down first.
     ------------------------------------------------------------------------ */

  function exits() {
    if (STILL || !veil) return;
    document.addEventListener("click", function (e) {
      var a = e.target.closest("a");
      if (!a) return;
      var href = a.getAttribute("href") || "";
      if (!href || href.charAt(0) === "#" || a.target === "_blank") return;
      if (a.hostname && a.hostname !== window.location.hostname) return;
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;

      e.preventDefault();
      veil.style.display = "grid";
      veil.style.transition = "opacity .55s cubic-bezier(.22,.61,.36,1)";
      veil.style.opacity = "1";
      $(".veil__mark", veil).style.opacity = "1";
      setTimeout(function () { window.location.href = href; }, 520);
    });
  }

  /* ------------------------------------------------------------------------ */

  function start() {
    smooth();
    hero();
    cursor();
    masthead();
    menu();
    reveals();
    parallax();
    drift();
    rail();
    controls();
    forms();
    exits();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", start);
  } else {
    start();
  }
  window.addEventListener("load", open);
})();
