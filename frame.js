"use strict";
// The frame, written by a human. The game is in game.js and the goat writes that one.
(() => {
  const W = 400, H = 600, STEP = 1 / 60;
  const el = (id) => document.getElementById(id);
  const stage = el("stage"), canvas = el("c"), over = el("over");
  const ctx = canvas.getContext("2d");
  const keep = { get: (k) => { try { return localStorage.getItem(k); } catch { return null; } }, set: (k, v) => { try { localStorage.setItem(k, v); } catch { /* private window */ } } };
  let state = "ready", jump = false, hold = false, last = 0, rest = 0, diedAt = 0, scale = 1, audio = null, sound = false;

  if (typeof game === "undefined") {
    el("say").textContent = "This version broke. The goat will write another one.";
    el("how").hidden = true;
    return;
  }
  const beep = (freq, ms) => {
    if (!sound || !audio) return;
    const o = audio.createOscillator(), g = audio.createGain(), t = audio.currentTime, d = Math.min(400, Math.max(20, ms || 60)) / 1000;
    o.type = "square";
    o.frequency.value = Math.min(2000, Math.max(60, freq || 440));
    g.gain.setValueAtTime(0.04, t);
    g.gain.exponentialRampToValueAtTime(0.0001, t + d);
    o.connect(g).connect(audio.destination);
    o.start(t);
    o.stop(t + d);
  };
  const point = (i) => MOUNTAIN[((i % MOUNTAIN.length) + MOUNTAIN.length) % MOUNTAIN.length];
  const kit = () => ({ W, H, rand: () => Math.random(), mountain: (x) => { const i = Math.floor(x), f = x - i; return point(i) * (1 - f) + point(i + 1) * f; }, beep, body });

  const fit = () => {
    const k = Math.max(0.5, Math.min((innerWidth - 20) / W, (innerHeight - 74) / H));
    const dpr = Math.min(3, devicePixelRatio || 1);
    stage.style.width = W * k + "px";
    stage.style.height = H * k + "px";
    canvas.width = Math.round(W * k * dpr);
    canvas.height = Math.round(H * k * dpr);
    scale = canvas.width / W;
    paint();
  };
  const paint = () => {
    ctx.setTransform(scale, 0, 0, scale, 0, 0);
    ctx.save();
    ctx.beginPath();
    ctx.rect(0, 0, W, H);
    ctx.clip();
    game.draw(ctx);
    ctx.restore();
  };
  const broke = () => {
    state = "broken";
    over.hidden = false;
    el("score").hidden = true;
    el("share").hidden = true;
    el("say").textContent = "This version broke. The goat will write another one.";
    el("how").hidden = true;
  };
  const end = (score) => {
    state = "dead";
    diedAt = performance.now();
    const n = Math.floor(score), best = Math.max(n, Number(keep.get("goat-best")) || 0);
    keep.set("goat-best", String(best));
    el("head").textContent = "You fell";
    el("score").textContent = String(n);
    el("score").hidden = false;
    el("say").textContent = String(game.over(n));
    el("how").textContent = "Best: " + best + ". Tap to try again";
    el("share").href = "https://x.com/intent/post?" + new URLSearchParams({ text: "I got " + n + " in " + game.title + ", a game written by a goat. @goatofalltech", url: location.origin + location.pathname });
    el("share").hidden = false;
    over.hidden = false;
  };
  const press = () => {
    if (state === "broken") return;
    if (state === "playing") { jump = true; hold = true; return; }
    if (state === "dead" && performance.now() - diedAt < 450) return; // the tap that came too late is not a new game
    try { game.start(kit()); } catch { return broke(); }
    state = "playing";
    over.hidden = true;
    rest = 0;
    jump = true;
    hold = true;
  };
  stage.addEventListener("pointerdown", (e) => { if (e.target.closest("a")) return; e.preventDefault(); stage.focus({ preventScroll: true }); press(); });
  addEventListener("pointerup", () => { hold = false; });
  addEventListener("pointercancel", () => { hold = false; });
  addEventListener("blur", () => { hold = false; });
  addEventListener("keydown", (e) => {
    if (e.target.closest && e.target.closest("a,button")) return;
    if (e.code !== "Space" && e.code !== "ArrowUp" && e.code !== "KeyW" && e.code !== "Enter") return;
    e.preventDefault();
    if (!e.repeat) press();
  });
  addEventListener("keyup", () => { hold = false; });
  el("sound").addEventListener("click", (e) => {
    sound = !sound;
    if (sound && !audio) audio = new AudioContext();
    if (sound) audio.resume();
    e.currentTarget.textContent = "Sound: " + (sound ? "on" : "off");
    beep(520, 80);
  });
  const tick = (t) => {
    requestAnimationFrame(tick);
    if (state !== "playing") { last = t; return; }
    rest += Math.min(0.1, (t - last) / 1000);
    last = t;
    try {
      while (rest >= STEP && state === "playing") {
        rest -= STEP;
        game.step(STEP, { jump, hold });
        jump = false;
        const i = game.info();
        if (!i.alive) { paint(); return end(i.score); }
      }
      paint();
    } catch { broke(); }
  };
  try {
    el("say").textContent = String(game.hello);
    game.start(kit());
    fit();
    addEventListener("resize", fit);
    requestAnimationFrame(tick);
  } catch { broke(); }
})();
