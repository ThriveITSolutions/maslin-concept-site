/* =============================================================================
   MASLIN — the scale
   -----------------------------------------------------------------------------
   A pit loom drawn into canvas. Scroll pulls the section through the seven
   historical grades of Dhaka muslin, coarsest first. Thread count climbs, each
   thread thins, and more of the lamp behind the cloth comes through — which is
   the whole point of the fibre: the finer the weave, the more light it passes.
   ========================================================================== */

(function () {
  "use strict";

  var GRADES = [
    { en: "Jhuna",       bn: "ঝুনা",
      mean: "the coarse one, for the temple",  count: 120 },
    { en: "Sarband",     bn: "সরবন্দ",
      mean: "cloth for the turban",            count: 250 },
    { en: "Nayansukh",   bn: "নয়নসুখ",
      mean: "delight of the eye",              count: 450 },
    { en: "Shabnam",     bn: "শবনম",
      mean: "evening dew",                     count: 700 },
    { en: "Ab-e-rawan",  bn: "আব-এ-রওয়াঁ",
      mean: "running water",                   count: 950 },
    { en: "Baft-hawa",   bn: "বাফতা হাওয়া",
      mean: "woven air",                      count: 1200 },
    { en: "Malmal Khas", bn: "মলমল খাস",
      mean: "reserved for the emperor",       count: 1800 }
  ];

  var host   = document.querySelector("[data-weave]");
  if (!host) return;

  var canvas = host.querySelector("canvas");
  var ctx    = canvas.getContext("2d");
  var elName = host.querySelector("[data-weave-name]");
  var elBn   = host.querySelector("[data-weave-bn]");
  var elMean = host.querySelector("[data-weave-mean]");
  var elNum  = host.querySelector("[data-weave-count]");
  var steps  = Array.prototype.slice.call(host.querySelectorAll("[data-weave-step]"));
  var still  = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  var W = 0, H = 0, dpr = 1;
  var progress = 0;      // 0 to 1 across the whole scroll of the section
  var shown = -1;        // last grade index written to the DOM
  var queued = false;

  /* --- helpers ----------------------------------------------------------- */

  function lerp(a, b, t) { return a + (b - a) * t; }
  function clamp(v, a, b) { return v < a ? a : v > b ? b : v; }

  // Deterministic jitter so the cloth looks hand-set, not machine-ruled,
  // and does not crawl between frames.
  function noise(i) {
    var x = Math.sin(i * 12.9898) * 43758.5453;
    return x - Math.floor(x);
  }

  function size() {
    var r = canvas.getBoundingClientRect();
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    W = Math.max(1, Math.round(r.width));
    H = Math.max(1, Math.round(r.height));
    canvas.width  = W * dpr;
    canvas.height = H * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  /* --- the cloth --------------------------------------------------------- */

  function paint(t, time) {
    ctx.clearRect(0, 0, W, H);

    // Ground.
    ctx.fillStyle = "#0A0E14";
    ctx.fillRect(0, 0, W, H);

    // The lamp behind the cloth. It strengthens as the weave gets finer,
    // because finer thread lets more of it through.
    var lampR = Math.max(W, H) * 0.72;
    var lamp = ctx.createRadialGradient(W * 0.5, H * 0.46, 0, W * 0.5, H * 0.46, lampR);
    var lampA = lerp(0.10, 0.62, Math.pow(t, 0.78));
    lamp.addColorStop(0.00, "rgba(214,178,120," + lampA.toFixed(3) + ")");
    lamp.addColorStop(0.42, "rgba(150,132,110," + (lampA * 0.42).toFixed(3) + ")");
    lamp.addColorStop(1.00, "rgba(10,14,20,0)");
    ctx.fillStyle = lamp;
    ctx.fillRect(0, 0, W, H);

    // Visual thread count. The real figures run to 1,800 to the inch, far past
    // what a screen can resolve, so the frame is a magnified detail.
    var n     = Math.round(lerp(18, 300, Math.pow(t, 0.82)));
    var gapX  = W / n;
    var m     = Math.max(6, Math.round(n * H / W * 0.82));
    var gapY  = H / m;

    // Each thread thins and fades as the count climbs.
    var width = clamp(lerp(3.4, 0.62, Math.pow(t, 0.62)), 0.5, 4);
    var alpha = clamp(lerp(0.72, 0.17, Math.pow(t, 0.5)), 0.12, 0.8);

    var sway = still ? 0 : Math.sin(time * 0.00042) * 1.1;

    // Warp: the threads held on the loom. Drawn as three batched passes so the
    // cloth has depth without three thousand separate stroke calls.
    var pass, i, k, j;
    for (pass = 0; pass < 3; pass++) {
      ctx.beginPath();
      for (i = pass; i < n; i += 3) {
        k = noise(i);
        var x = i * gapX + gapX * 0.5 + (k - 0.5) * gapX * 0.42 + sway * (k - 0.5);
        ctx.moveTo(x, -2);
        ctx.lineTo(x + (noise(i + 91) - 0.5) * 3.2, H + 2);
      }
      ctx.strokeStyle = "rgba(206,216,226," + (alpha * (0.72 + pass * 0.19)).toFixed(3) + ")";
      ctx.lineWidth = width * (0.82 + pass * 0.13);
      ctx.stroke();
    }

    // Weft: the thread the shuttle carries across. Slightly warmer and softer,
    // so warp and weft read as two different passes of the hand.
    for (pass = 0; pass < 3; pass++) {
      ctx.beginPath();
      for (j = pass; j < m; j += 3) {
        k = noise(j + 500);
        var y = j * gapY + gapY * 0.5 + (k - 0.5) * gapY * 0.4;
        ctx.moveTo(-2, y);
        ctx.lineTo(W + 2, y + (noise(j + 731) - 0.5) * 3.4);
      }
      ctx.strokeStyle = "rgba(226,220,206," + (alpha * (0.5 + pass * 0.16)).toFixed(3) + ")";
      ctx.lineWidth = width * (0.7 + pass * 0.12);
      ctx.stroke();
    }

    // Slubs. A handful of thicker threads, because hand-spun yarn is uneven and
    // the unevenness is how you tell it from a mill.
    ctx.beginPath();
    var slubs = Math.max(2, Math.round(6 - t * 3));
    for (i = 0; i < slubs; i++) {
      var sx = (noise(i * 37 + 5) * n | 0) * gapX + gapX * 0.5;
      ctx.moveTo(sx, 0);
      ctx.lineTo(sx, H);
    }
    ctx.strokeStyle = "rgba(216,212,200," + (alpha * 0.55).toFixed(3) + ")";
    ctx.lineWidth = width * 1.9;
    ctx.stroke();

    // The selvedge, where the weft turns back on itself.
    ctx.strokeStyle = "rgba(169,138,91,0.30)";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(1.5, 0); ctx.lineTo(1.5, H);
    ctx.moveTo(W - 1.5, 0); ctx.lineTo(W - 1.5, H);
    ctx.stroke();
  }

  /* --- readout ----------------------------------------------------------- */

  function readout(t) {
    var pos = t * (GRADES.length - 1);
    var i   = clamp(Math.round(pos), 0, GRADES.length - 1);
    var lo  = clamp(Math.floor(pos), 0, GRADES.length - 1);
    var hi  = clamp(lo + 1, 0, GRADES.length - 1);

    var num = Math.round(lerp(GRADES[lo].count, GRADES[hi].count, pos - lo));
    if (elNum) elNum.textContent = num.toLocaleString("en-GB");

    if (i !== shown) {
      shown = i;
      if (elName) elName.textContent = GRADES[i].en;
      if (elBn)   elBn.textContent   = GRADES[i].bn;
      if (elMean) elMean.textContent = GRADES[i].mean;
      steps.forEach(function (s, k) {
        s.classList.toggle("is-live", k === i);
        s.classList.toggle("is-done", k < i);
      });
    }
  }

  /* --- scroll wiring ----------------------------------------------------- */

  function measure() {
    var r = host.getBoundingClientRect();
    var travel = host.offsetHeight - window.innerHeight;
    if (travel <= 0) { progress = 0.5; return; }
    progress = clamp(-r.top / travel, 0, 1);
  }

  var last = 0;
  function frame(time) {
    requestAnimationFrame(frame);

    // Nothing to draw while the loom is off screen.
    var r = host.getBoundingClientRect();
    if (r.bottom < -200 || r.top > window.innerHeight + 200) return;

    measure();
    readout(progress);

    // Repaint continuously so the cloth breathes, or rarely when the reader
    // has asked for less movement.
    if (still) {
      if (time - last > 400) { paint(progress, time); last = time; }
    } else {
      paint(progress, time);
    }
  }

  function boot() {
    size();
    measure();
    readout(progress);
    paint(progress, 0);
    requestAnimationFrame(frame);
  }

  var rt;
  window.addEventListener("resize", function () {
    clearTimeout(rt);
    rt = setTimeout(function () { size(); paint(progress, 0); }, 140);
  });

  if (document.readyState === "complete") boot();
  else window.addEventListener("load", boot);
})();
