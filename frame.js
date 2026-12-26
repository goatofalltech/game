"use strict";
// The frame, written by a human. The game is in game.js and the goat writes that one.
(() => {
  const el = (id) => document.getElementById(id);
  const main = el("main"), stage = el("stage"), canvas = el("c"), over = el("over"), map = el("map");
  const ctx = canvas.getContext("2d");
  const keep = { get: (k) => { try { return localStorage.getItem(k); } catch { return null; } }, set: (k, v) => { try { localStorage.setItem(k, v); } catch { /* private window */ } } };
  const broken = () => {
    state = "broken";
    over.hidden = false;
    for (const x of ["score", "share", "map", "how"]) el(x).hidden = true;
    el("say").textContent = "This version broke. The goat will write another one.";
  };
  let state = "ready";
  if (typeof game === "undefined") return broken();
  const climb = Array.isArray(game.levels); // the first versions were one-button games without levels
  const W = climb ? 480 : 400, H = climb ? 480 : 600, STEP = 1 / 60;
  const input = { left: false, right: false, jump: false, hold: false, butt: false };
  let last = 0, rest = 0, stopped = 0, scale = 1, audio = null, sound = false, level = 0;
  let open = climb ? Math.min(game.levels.length - 1, Number(keep.get("goat-flags")) || 0) : 0;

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
  const kit = { W, H, rand: () => Math.random(), mountain: (x) => { const i = Math.floor(x), f = x - i; return point(i) * (1 - f) + point(i + 1) * f; }, beep, body };
  // when the page is shown on the goat's own website, that page counts how far people get. No name, nothing else
  const tell = (won, progress) => { if (parent !== window) parent.postMessage({ goat: "play", v: Number(main.dataset.v), level, won, progress: Math.max(0, Math.min(1, Number(progress) || 0)) }, "*"); };

  const paint = () => {
    ctx.setTransform(scale, 0, 0, scale, 0, 0);
    ctx.save();
    ctx.beginPath();
    ctx.rect(0, 0, W, H);
    ctx.clip();
    game.draw(ctx);
    ctx.restore();
  };
  const fit = () => {
    const under = climb && matchMedia("(pointer:coarse)").matches ? 164 : 74;
    const k = Math.max(0.4, Math.min((innerWidth - 20) / W, (innerHeight - under) / H));
    const dpr = Math.min(3, devicePixelRatio || 1);
    stage.style.width = W * k + "px";
    stage.style.height = H * k + "px";
    canvas.width = Math.round(W * k * dpr);
    canvas.height = Math.round(H * k * dpr);
    scale = canvas.width / W;
    paint();
  };
  const still = () => { for (const k in input) input[k] = false; for (const b of document.querySelectorAll(".pads .on")) b.classList.remove("on"); };

  /** The mountain as a list, the summit on top: a flag where one was planted. */
  const drawMap = () => {
    map.textContent = "";
    game.levels.forEach((l, i) => {
      const li = document.createElement("li"), b = document.createElement("button"), mark = document.createElement("b");
      b.type = "button";
      mark.textContent = i < open || keep.get("goat-top") > i ? "|> " : i === open ? "^^ " : " .  ";
      b.append(mark, (i + 1) + " " + (i <= open ? l.name : "?"));
      b.style.marginLeft = Math.round((1 + Math.sin(i * 1.3)) * 34) + "px";
      b.disabled = i > open;
      if (i === level) b.setAttribute("aria-current", "true");
      b.addEventListener("click", (e) => { e.stopPropagation(); level = i; begin(); });
      li.append(b);
      map.prepend(li);
    });
    map.hidden = game.levels.length < 2;
    const at = map.querySelector("[aria-current]");
    if (at) at.scrollIntoView({ block: "center" });
  };
  const how = (t) => { el("how").textContent = t; };
  const finger = () => matchMedia("(pointer:coarse)").matches;
  const share = (text) => {
    el("share").href = "https://x.com/intent/post?" + new URLSearchParams({ text: text + ", a game written by a goat. @goatofalltech", url: location.origin + location.pathname });
    el("share").hidden = false;
  };
  const begin = () => {
    try { climb ? game.start(kit, level) : game.start(kit); } catch { return broken(); }
    state = "playing";
    over.hidden = true;
    rest = 0;
    stage.focus({ preventScroll: true });
  };
  const stop = (i) => {
    state = i.won ? "won" : "dead";
    stopped = performance.now();
    still();
    over.hidden = false;
    const n = Math.floor(i.score);
    el("score").hidden = false;
    if (!climb) {
      const best = Math.max(n, Number(keep.get("goat-best")) || 0);
      keep.set("goat-best", String(best));
      el("head").textContent = "You fell";
      el("score").textContent = String(n);
      el("say").textContent = String(game.over(n));
      how("Best: " + best + ". Tap to try again");
      return share("I got " + n + " in " + game.title);
    }
    tell(i.won, i.progress);
    if (!i.won) {
      el("head").textContent = game.levels[level].name;
      el("score").textContent = Math.floor(i.progress * 100) + "%";
      el("say").textContent = String(game.over(level, i.progress));
      map.hidden = true;
      el("share").hidden = true;
      return how(finger() ? "Tap to try again" : "Press space to try again");
    }
    const top = level + 1 >= game.levels.length;
    keep.set("goat-top", String(Math.max(level + 1, Number(keep.get("goat-top")) || 0)));
    el("head").textContent = top ? "The mountain is yours" : "Your flag is on " + game.levels[level].name;
    el("score").textContent = String(n);
    el("say").textContent = top ? "Until the goat writes the next level." : "";
    share(top ? "I took the whole mountain in " + game.title : "I took " + game.levels[level].name + " in " + game.title);
    if (!top) { level++; open = Math.max(open, level); keep.set("goat-flags", String(open)); }
    drawMap();
    how(top ? "Pick any level to climb it again" : finger() ? "Tap to go on" : "Press space to go on");
  };
  /** A tap or a key that is not part of the game. */
  const go = () => {
    if (state === "broken" || state === "playing" || performance.now() - stopped < 450) return false; // the tap that came too late is not a new game
    begin();
    return true;
  };

  const press = (k) => { if (k === "jump") { input.jump = true; input.hold = true; } else if (k === "butt") input.butt = true; else input[k] = true; };
  const release = (k) => { if (k === "jump") input.hold = false; else if (k !== "butt") input[k] = false; };
  stage.addEventListener("pointerdown", (e) => {
    if (e.target.closest("a,.map")) return;
    e.preventDefault();
    const fresh = go();
    if (!climb && state === "playing") press("jump");
    else if (!fresh) stage.focus({ preventScroll: true });
  });
  if (!climb) for (const n of ["pointerup", "pointercancel"]) addEventListener(n, () => release("jump"));
  for (const b of document.querySelectorAll(".pads button")) {
    const k = b.dataset.k;
    b.addEventListener("pointerdown", (e) => { e.preventDefault(); try { b.releasePointerCapture(e.pointerId); } catch { /* it was not held */ } if (state !== "playing") return void go(); b.classList.add("on"); press(k); });
    for (const n of ["pointerup", "pointercancel", "pointerleave"]) b.addEventListener(n, () => { b.classList.remove("on"); release(k); });
    // a thumb that slides from one arrow to the other
    b.addEventListener("pointerenter", (e) => { if (e.buttons && state === "playing" && (k === "left" || k === "right")) { b.classList.add("on"); press(k); } });
    b.addEventListener("contextmenu", (e) => e.preventDefault());
  }
  const KEYS = climb
    ? { ArrowLeft: "left", KeyA: "left", ArrowRight: "right", KeyD: "right", Space: "jump", ArrowUp: "jump", KeyW: "jump", KeyX: "butt", KeyK: "butt", ShiftLeft: "butt", ShiftRight: "butt" }
    : { Space: "jump", ArrowUp: "jump", KeyW: "jump" };
  addEventListener("keydown", (e) => {
    if (e.target.closest && e.target.closest("a,button")) return;
    const k = KEYS[e.code];
    if (!k && e.code !== "Enter") return;
    e.preventDefault();
    if (e.repeat) return;
    if (state !== "playing") { if (k === "jump" || !k) { if (go() && !climb) press("jump"); } else if (k) press(k); return; }
    if (k) press(k);
  });
  addEventListener("keyup", (e) => { const k = KEYS[e.code]; if (k) release(k); });
  addEventListener("blur", still);
  el("sound").addEventListener("click", (e) => {
    sound = !sound;
    if (sound && !audio) audio = new AudioContext();
    if (sound) audio.resume();
    e.currentTarget.textContent = "Sound: " + (sound ? "on" : "off");
    beep(520, 80);
    e.currentTarget.blur();
  });
  const tick = (t) => {
    requestAnimationFrame(tick);
    if (state !== "playing") { last = t; return; }
    rest += Math.min(0.1, (t - last) / 1000);
    last = t;
    try {
      while (rest >= STEP && state === "playing") {
        rest -= STEP;
        game.step(STEP, { ...input });
        input.jump = false;
        input.butt = false;
        const i = game.info();
        if (!i.alive || i.won) { paint(); return stop(i); }
      }
      paint();
    } catch { broken(); }
  };
  try {
    level = open;
    el("say").textContent = String(game.hello);
    how(climb ? (finger() ? "Tap to climb" : "Arrows to run, space to jump, X for the horns. Space to begin") : "Tap or press space");
    if (climb) { game.start(kit, level); drawMap(); } else game.start(kit);
    fit();
    addEventListener("resize", fit);
    requestAnimationFrame(tick);
  } catch { broken(); }
})();
