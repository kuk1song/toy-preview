/* 按键 (rendered): a keycap keychain photographed in Blender/Cycles, played back as 9 press frames.
   Spring physics drives a fractional press value; the two nearest frames are cross-faded.
   Plain ES2017 script for Android WebView 61: no modules, no optional chaining, no image decode promise. */
(function () {
  'use strict';

  var stage = document.getElementById('stage');
  var cv = document.getElementById('cv');
  var ctx = cv.getContext('2d');
  var countEl = document.getElementById('count');
  var hintEl = document.getElementById('hint');
  var lookBtns = document.querySelectorAll('#looks button');
  var angleBtns = document.querySelectorAll('#angles button');

  var SRC_W = 900, SRC_H = 1600, N_FRAMES = 9;
  // camera angles: folder under frames/<look>/ and the object's centre in that photo, from the top
  // (focus comes from the FRAMING lines in work/render.log; used when the screen is wider than 9:16)
  var ANGLES = {
    low: { dir: 'low/', focus: 0.475 },
    main: { dir: '', focus: 0.46 },
    top: { dir: 'top/', focus: 0.51 }
  };
  var angleName = 'main', cropAngle = 'main';
  var LOOKS = {
    retro: { bg: '#4f3828', tick: 'click', pitch: 1.0, bright: 1.0, deep: 1.0, ring: 1 },
    jelly: { bg: '#1c1922', tick: 'bump', pitch: 0.96, bright: 0.9, deep: 0.92, ring: 0 },
    candy: { bg: '#e6cdc7', tick: 'tick', pitch: 1.05, bright: 1.15, deep: 1.05, ring: 1 }
  };
  var lookName = 'retro';
  try { var saved = window.localStorage.getItem('keycap-render-look'); if (saved && LOOKS[saved]) lookName = saved; } catch (e) { /* storage blocked */ }

  /* ---------- haptics: one place to swap for a container API ---------- */
  function haptic(kind) {
    var ms = kind === 'heavy' ? 26 : (kind === 'medium' ? 14 : 8);
    try { if (navigator.vibrate) navigator.vibrate(ms); } catch (e) { /* not supported */ }
  }

  /* ---------- audio (synthesised, copied from the canvas prototype's switch sounds) ---------- */
  var AC = null, OUT = null, SR = 48000, SND = null, SND_LOOK = '';

  function audioInit() {
    if (AC) {
      if (AC.state !== 'running' && AC.resume) { try { AC.resume(); } catch (e) { /* ignore */ } }
      return;
    }
    var C = window.AudioContext || window.webkitAudioContext;
    if (!C) return;
    try { AC = new C({ latencyHint: 'interactive' }); } catch (e) {
      try { AC = new C(); } catch (e2) { AC = null; return; }
    }
    SR = AC.sampleRate;
    OUT = AC.createGain();
    OUT.gain.value = 0.85;
    var comp = AC.createDynamicsCompressor();
    comp.threshold.value = -8; comp.knee.value = 6; comp.ratio.value = 5;
    comp.attack.value = 0.001; comp.release.value = 0.06;
    OUT.connect(comp); comp.connect(AC.destination);
    buildSounds();
    if (AC.state !== 'running' && AC.resume) { try { AC.resume(); } catch (e3) { /* ignore */ } }
  }

  function play(buf, vol, rate) {
    if (!AC || !buf) return;
    var s = AC.createBufferSource();
    s.buffer = buf;
    s.playbackRate.value = rate;
    var g = AC.createGain();
    g.gain.value = vol;
    s.connect(g); g.connect(OUT);
    s.start(0);
  }

  function rnd(a, b) { return a + Math.random() * (b - a); }
  function jit() { return rnd(0.965, 1.035); }

  // RBJ biquad over a Float32Array, returns a new array
  function biq(x, type, f, q) {
    var w = 2 * Math.PI * Math.min(f, SR * 0.45) / SR, cs = Math.cos(w), al = Math.sin(w) / (2 * q);
    var b0, b1, b2, a0 = 1 + al, a1 = -2 * cs, a2 = 1 - al;
    if (type === 'lp') { b0 = (1 - cs) / 2; b1 = 1 - cs; b2 = b0; }
    else if (type === 'hp') { b0 = (1 + cs) / 2; b1 = -(1 + cs); b2 = b0; }
    else { b0 = al; b1 = 0; b2 = -al; }
    b0 /= a0; b1 /= a0; b2 /= a0; a1 /= a0; a2 /= a0;
    var out = new Float32Array(x.length), x1 = 0, x2 = 0, y1 = 0, y2 = 0;
    for (var i = 0; i < x.length; i++) {
      var xi = x[i], y = b0 * xi + b1 * x1 + b2 * x2 - a1 * y1 - a2 * y2;
      x2 = x1; x1 = xi; y2 = y1; y1 = y; out[i] = y;
    }
    return out;
  }
  function burst(d, t0, len, tau, amp, type, f, q) {
    var s0 = Math.floor(t0 * SR), n = Math.min(d.length - s0, Math.floor(len * SR));
    if (n <= 0) return;
    var b = new Float32Array(n);
    for (var i = 0; i < n; i++) b[i] = (Math.random() * 2 - 1) * Math.exp(-i / (tau * SR));
    if (type) b = biq(b, type, f, q);
    for (i = 0; i < n; i++) d[s0 + i] += b[i] * amp;
  }
  function mode(d, t0, f, tau, amp) {
    var s0 = Math.floor(t0 * SR), n = Math.min(d.length - s0, Math.floor(tau * 7 * SR));
    var w = 2 * Math.PI * f / SR, k = Math.exp(-1 / (tau * SR)), e = amp, ph = rnd(0, 0.6);
    for (var i = 0; i < n; i++) { d[s0 + i] += Math.sin(w * i + ph) * e; e *= k; }
  }
  function sweep(d, t0, f0, f1, tau, amp) {
    var s0 = Math.floor(t0 * SR), n = Math.min(d.length - s0, Math.floor(tau * 6 * SR)), ph = 0;
    for (var i = 0; i < n; i++) {
      var t = i / SR, f = f1 + (f0 - f1) * Math.exp(-t / (tau * 0.6));
      ph += 2 * Math.PI * f / SR;
      d[s0 + i] += Math.sin(ph) * Math.exp(-t / tau) * Math.min(1, i / (0.0005 * SR)) * amp;
    }
  }
  function synth(dur, fill) {
    var n = Math.floor(dur * SR), d = new Float32Array(n);
    fill(d);
    var peak = 0, i;
    for (i = 0; i < n; i++) { var a = d[i] < 0 ? -d[i] : d[i]; if (a > peak) peak = a; }
    var g = peak > 0 ? 0.9 / peak : 1, fade = Math.floor(0.006 * SR);
    for (i = 0; i < n; i++) d[i] *= g * (i > n - fade ? (n - i) / fade : 1);
    var buf = AC.createBuffer(1, n, SR);
    if (buf.copyToChannel) buf.copyToChannel(d, 0); else buf.getChannelData(0).set(d);
    return buf;
  }
  function bottomOut(d, t0, amp, bright, deep) {
    burst(d, t0, 0.008, 0.0011, amp * 0.5, 'lp', 3000 * bright, 0.7);
    mode(d, t0, 405 * deep * jit(), 0.018, amp * 0.22);
    mode(d, t0, 930 * bright * jit(), 0.014, amp * 0.36);
    mode(d, t0, 1690 * bright * jit(), 0.009, amp * 0.28);
    mode(d, t0, 2900 * bright * jit(), 0.005, amp * 0.16);
    sweep(d, t0, 185 * deep, 100 * deep, 0.016, amp * 0.26);
  }
  function topOut(d, t0, amp, pitch) {
    burst(d, t0, 0.005, 0.0007, amp * 0.45, 'hp', 1300, 0.7);
    mode(d, t0, 1350 * pitch * jit(), 0.008, amp * 0.3);
    mode(d, t0, 2450 * pitch * jit(), 0.0055, amp * 0.2);
    mode(d, t0, 3850 * pitch * jit(), 0.0035, amp * 0.12);
    sweep(d, t0, 250 * pitch, 185 * pitch, 0.011, amp * 0.2);
  }
  function click(d, t0, amp, pitch) {
    burst(d, t0, 0.003, 0.0003, amp * 0.85, 'hp', 2500, 0.7);
    mode(d, t0, 3150 * pitch * jit(), 0.0045, amp * 0.5);
    mode(d, t0, 4700 * pitch * jit(), 0.0032, amp * 0.36);
    mode(d, t0, 6300 * pitch * jit(), 0.0022, amp * 0.22);
    mode(d, t0, 1900 * pitch * jit(), 0.006, amp * 0.16);
  }
  function bump(d, t0, amp) {
    burst(d, t0, 0.006, 0.0014, amp * 0.6, 'bp', 1650, 0.9);
    mode(d, t0, 1400 * jit(), 0.005, amp * 0.18);
  }
  function caseRing(d, t0, amp) { // the aluminium body rings a little
    mode(d, t0, 2210 * jit(), 0.03, amp * 0.05);
    mode(d, t0, 5350 * jit(), 0.016, amp * 0.03);
  }
  function variants(n, fn) { var a = []; for (var i = 0; i < n; i++) a.push(fn()); return a; }

  // three events per stroke: actuation (half way down), bottom-out, top-out on the return
  function buildSounds() {
    if (!AC) return;
    var L = LOOKS[lookName];
    SND = {
      tick: variants(3, function () {
        return synth(0.05, function (d) {
          if (L.tick === 'click') { click(d, 0, 1, L.pitch); click(d, 0.0034, 0.35, L.pitch * 1.08); }
          else if (L.tick === 'bump') bump(d, 0, 1);
          else { burst(d, 0, 0.004, 0.0006, 0.7, 'hp', 2200, 0.7); mode(d, 0, 2600 * L.pitch * jit(), 0.004, 0.4); }
        });
      }),
      bottom: variants(4, function () {
        return synth(0.13, function (d) { bottomOut(d, 0, 1, L.bright, L.deep); if (L.ring) caseRing(d, 0, 1); });
      }),
      up: variants(4, function () {
        return synth(0.11, function (d) {
          if (L.tick === 'click') { click(d, 0, 0.6, L.pitch * 1.06); topOut(d, 0.008, 0.6, L.pitch); }
          else topOut(d, 0, 0.9, L.pitch);
        });
      })
    };
    SND_LOOK = lookName;
  }
  var VOL = { tick: 0.42, bottom: 0.9, up: 0.6 };
  function sound(which, strength) {
    if (!AC) return;
    if (SND_LOOK !== lookName) buildSounds();
    if (!SND) return;
    var set = SND[which];
    play(set[Math.floor(Math.random() * set.length)], VOL[which] * strength * rnd(0.92, 1.0), rnd(0.97, 1.03));
  }

  /* ---------- frames: preload, then pre-draw each into its own offscreen canvas ---------- */
  var images = [], frames = [], loaded = 0, failed = 0, ready = false, gen = 0;
  var crop = { x: 0, y: 0, w: SRC_W, h: SRC_H };

  function frameUrl(look, angle, i) { return 'frames/' + look + '/' + ANGLES[angle].dir + 'press_0' + i + '.webp'; }

  function predraw(i) {
    var img = images[i];
    if (!img || !img.complete || !img.naturalWidth) return;
    var oc = frames[i];
    if (!oc) { oc = document.createElement('canvas'); frames[i] = oc; }
    oc.width = cv.width; oc.height = cv.height;
    oc.getContext('2d').drawImage(img, crop.x, crop.y, crop.w, crop.h, 0, 0, oc.width, oc.height);
  }

  function loadLook(look) {
    gen++;
    var my = gen, ang = angleName;
    var imgs = [], fr = [];
    var count = 0, bad = 0;
    ready = false;
    setWaiting(true);
    function done() {
      if (my !== gen) return;
      if (count + bad === N_FRAMES) {
        failed = bad;
        ready = bad === 0;
        setWaiting(!ready);
      }
    }
    for (var i = 0; i < N_FRAMES; i++) {
      (function (k) {
        var img = new Image();
        img.onload = function () {
          if (my !== gen) return;
          count++;
          loaded = count;
          // the new look replaces the old one on screen as soon as its rest frame exists
          if (k === 0 && images !== imgs) swapIn();
          else if (images === imgs) { predraw(k); dirty = true; }
          done();
        };
        img.onerror = function () { if (my !== gen) return; bad++; done(); };
        imgs[k] = img;
      })(i);
    }
    function swapIn() {
      // release the previous look's canvases, then adopt the new set (frames that already arrived get drawn)
      for (var j = 0; j < frames.length; j++) if (frames[j]) { frames[j].width = 0; frames[j].height = 0; }
      images = imgs; frames = fr;
      cropAngle = ang;
      layout(); // re-crop for this camera, then pre-draw whatever has arrived
    }
    // frame 0 first so something real shows as early as possible, the rest right after
    imgs[0].src = frameUrl(look, ang, 0);
    setTimeout(function () { for (var k = 1; k < N_FRAMES; k++) imgs[k].src = frameUrl(look, ang, k); }, 0);
  }

  function setWaiting(on) {
    for (var i = 0; i < lookBtns.length; i++) {
      var b = lookBtns[i], isCur = b.getAttribute('data-look') === lookName;
      b.className = (isCur ? 'on' : '') + (isCur && on ? ' wait' : '');
    }
    for (var j = 0; j < angleBtns.length; j++) {
      angleBtns[j].className = angleBtns[j].getAttribute('data-angle') === angleName ? 'on' : '';
    }
  }

  /* ---------- layout: cover-crop the 900x1600 photo, centred on the object ---------- */
  function layout() {
    var w = stage.clientWidth || window.innerWidth, h = stage.clientHeight || window.innerHeight;
    var dpr = window.devicePixelRatio || 1;
    var va = w / h, sa = SRC_W / SRC_H, cw, ch;
    if (va < sa) { ch = SRC_H; cw = SRC_H * va; } else { cw = SRC_W; ch = SRC_W / va; }
    var cx = SRC_W * 0.5 - cw / 2, cy = SRC_H * ANGLES[cropAngle].focus - ch / 2;
    crop.x = Math.max(0, Math.min(SRC_W - cw, cx));
    crop.y = Math.max(0, Math.min(SRC_H - ch, cy));
    crop.w = cw; crop.h = ch;
    var scale = Math.min(1, (w * dpr) / cw); // never more backing pixels than the photo has
    cv.width = Math.max(1, Math.round(cw * scale));
    cv.height = Math.max(1, Math.round(ch * scale));
    for (var i = 0; i < N_FRAMES; i++) predraw(i);
    dirty = true;
  }

  /* ---------- press physics (x: 0 rest .. 1 bottomed out = 4 mm) ---------- */
  var K = { x: 0, v: 0, holding: false, latch: false, actuated: false, bottomed: true, returning: false, upDone: true };
  var presses = 0, strokeT0 = 0, lastStrokeMs = -1, bottomCount = 0, dirty = true;

  function stepPhysics(dt) {
    var down = K.holding || K.latch;
    var target = down ? 1.3 : 0;
    var om = down ? 78 : 50, ze = down ? 0.75 : 0.42;
    var a = om * om * (target - K.x) - 2 * ze * om * K.v;
    K.v += a * dt;
    K.x += K.v * dt;
    if (down && !K.actuated && K.x >= 0.5) { K.actuated = true; sound('tick', 1); }
    if (K.x >= 1) {
      if (K.v > 0) {
        if (!K.bottomed) {
          K.bottomed = true; bottomCount++;
          lastStrokeMs = (window.performance ? performance.now() : Date.now()) - strokeT0;
          sound('bottom', Math.min(1, 0.55 + K.v / 30));
          haptic('medium');
        }
        K.v = -K.v * 0.16;
      }
      K.x = 1;
      K.latch = false; // a tap is held down until it bottoms out
    }
    if (K.x <= 0) {
      if (K.v < 0) {
        if (K.returning) { K.returning = false; K.upDone = true; sound('up', Math.min(1, 0.5 + (-K.v) / 25)); haptic('light'); }
        K.v = -K.v * 0.22;
      }
      K.x = 0;
    }
    if (!down) {
      if (!K.returning && !K.upDone && K.bottomed && K.x < 0.9) K.returning = true;
      if (K.x < 0.4) K.actuated = false;
    }
  }

  /* ---------- drawing ---------- */
  var shownX = -1;
  function draw() {
    var f = Math.max(0, Math.min(1, K.x)) * (N_FRAMES - 1);
    var i0 = Math.floor(f), t = f - i0;
    if (i0 >= N_FRAMES - 1) { i0 = N_FRAMES - 1; t = 0; }
    var a = frames[i0], b = t > 0.002 ? frames[i0 + 1] : null;
    if (!a) { // only frame 0 so far (still loading): show the nearest frame that exists
      for (var k = 0; k < N_FRAMES && !a; k++) a = frames[k];
      b = null;
    }
    if (!a || !a.width) return;
    ctx.globalAlpha = 1;
    ctx.drawImage(a, 0, 0);
    if (b && b.width) { ctx.globalAlpha = t; ctx.drawImage(b, 0, 0); ctx.globalAlpha = 1; }
    shownX = K.x;
  }

  var lastT = 0;
  function frame(now) {
    var dt = lastT ? Math.max(0, Math.min(0.05, (now - lastT) / 1000)) : 0.016;
    lastT = Math.max(lastT, now);
    var steps = Math.max(1, Math.ceil(dt / 0.001));
    for (var s = 0; s < steps; s++) stepPhysics(dt / steps);
    if (Math.abs(K.v) < 1e-3 && !K.holding && !K.latch) { if (K.x < 1e-3) K.x = 0; }
    if (dirty || Math.abs(K.x - shownX) > 1e-4) { draw(); dirty = false; }
    requestAnimationFrame(frame);
  }

  /* ---------- input ---------- */
  var downIds = {}, nDown = 0;
  function press() {
    if (!ready) return;
    if (K.holding) return;
    K.holding = true; K.latch = true; K.bottomed = false; K.returning = false; K.upDone = false;
    strokeT0 = window.performance ? performance.now() : Date.now();
    if (strokeT0 > lastT) lastT = strokeT0; // the stroke starts now, not at the last frame
    presses++;
    countEl.textContent = String(presses);
    if (presses === 1) hintEl.className = 'hint off';
  }
  function release() { K.holding = false; }

  function onDown(e) {
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    if (e.cancelable) e.preventDefault();
    audioInit();
    if (!downIds[e.pointerId]) { downIds[e.pointerId] = 1; nDown++; }
    try { stage.setPointerCapture(e.pointerId); } catch (er) { /* ignore */ }
    press();
  }
  function onUp(e) {
    if (!downIds[e.pointerId]) return;
    delete downIds[e.pointerId]; nDown--;
    audioInit();
    if (nDown <= 0) { nDown = 0; release(); }
  }
  if (window.PointerEvent) {
    stage.addEventListener('pointerdown', onDown);
    stage.addEventListener('pointerup', onUp);
    stage.addEventListener('pointercancel', onUp);
  } else {
    stage.addEventListener('touchstart', function (e) {
      e.preventDefault(); audioInit();
      for (var i = 0; i < e.changedTouches.length; i++) { downIds['t' + e.changedTouches[i].identifier] = 1; nDown++; }
      press();
    }, { passive: false });
    var tEnd = function (e) {
      for (var i = 0; i < e.changedTouches.length; i++) {
        var id = 't' + e.changedTouches[i].identifier;
        if (downIds[id]) { delete downIds[id]; nDown--; }
      }
      audioInit();
      if (nDown <= 0) { nDown = 0; release(); }
    };
    stage.addEventListener('touchend', tEnd);
    stage.addEventListener('touchcancel', tEnd);
    stage.addEventListener('mousedown', function () { audioInit(); downIds.m = 1; nDown = 1; press(); });
    window.addEventListener('mouseup', function () { if (downIds.m) { delete downIds.m; nDown = 0; release(); } });
  }
  window.addEventListener('keydown', function (e) {
    if ((e.key === ' ' || e.key === 'Enter') && !e.repeat) { e.preventDefault(); audioInit(); press(); }
  });
  window.addEventListener('keyup', function (e) { if (e.key === ' ' || e.key === 'Enter') release(); });
  stage.addEventListener('contextmenu', function (e) { e.preventDefault(); });

  function choose(name) {
    if (!LOOKS[name] || name === lookName) return;
    lookName = name;
    try { window.localStorage.setItem('keycap-render-look', name); } catch (e) { /* storage blocked */ }
    document.body.style.backgroundColor = LOOKS[name].bg;
    K.holding = false; K.latch = false; K.x = 0; K.v = 0; K.bottomed = true; K.returning = false; K.upDone = true;
    downIds = {}; nDown = 0;
    loadLook(name);
    haptic('light');
  }
  for (var b = 0; b < lookBtns.length; b++) {
    lookBtns[b].addEventListener('click', function () { choose(this.getAttribute('data-look')); });
  }
  function chooseAngle(name) {
    if (!ANGLES[name] || name === angleName) return;
    angleName = name;
    K.holding = false; K.latch = false; K.x = 0; K.v = 0; K.bottomed = true; K.returning = false; K.upDone = true;
    downIds = {}; nDown = 0;
    loadLook(lookName);
    haptic('light');
  }
  for (var a = 0; a < angleBtns.length; a++) {
    angleBtns[a].addEventListener('click', function () { chooseAngle(this.getAttribute('data-angle')); });
  }

  var rt = 0;
  window.addEventListener('resize', function () { clearTimeout(rt); rt = setTimeout(layout, 80); });
  document.addEventListener('visibilitychange', function () {
    if (document.hidden) { downIds = {}; nDown = 0; release(); }
  });

  document.body.style.backgroundColor = LOOKS[lookName].bg;
  layout();
  loadLook(lookName);
  requestAnimationFrame(frame);

  // read-only hooks for the check script
  window.__toy = {
    name: 'keycap-render',
    look: function () { return lookName; },
    angle: function () { return cropAngle; },
    ready: function () { return ready; },
    framesLoaded: function () { return loaded; },
    framesFailed: function () { return failed; },
    predrawn: function () { var n = 0; for (var i = 0; i < frames.length; i++) if (frames[i] && frames[i].width) n++; return n; },
    presses: function () { return presses; },
    travel: function () { return K.x; },
    bottomCount: function () { return bottomCount; },
    lastStrokeMs: function () { return lastStrokeMs; },
    audioState: function () { return AC ? AC.state : 'none'; },
    sounds: function () { return SND; }
  };
})();
