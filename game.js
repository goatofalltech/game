"use strict";
const game = (() => {
const T = 24;
const ROWS = 24;

const blank = w => {
  const g = [];
  for (let r = 0; r < ROWS; r++) g.push(new Array(w).fill("."));
  return g;
};
const fill = (g, x0, x1, r0, r1, ch) => {
  for (let r = r0; r <= r1; r++) for (let c = x0; c <= x1; c++) g[r][c] = ch;
};
const ground = (g, x0, x1, top) => fill(g, x0, x1, top, ROWS - 1, "#");
const put = (g, ch, list) => { for (const p of list) g[p[1]][p[0]] = ch; };
const done = g => g.map(r => r.join(""));

const footMap = () => {
  const g = blank(76);
  ground(g, 0, 10, 19);
  ground(g, 11, 13, 18);
  ground(g, 14, 17, 17);
  ground(g, 18, 22, 19);
  ground(g, 23, 24, 21);
  ground(g, 25, 37, 19);
  fill(g, 31, 32, 13, 18, "%");
  ground(g, 38, 39, 18);
  ground(g, 40, 48, 19);
  ground(g, 49, 52, 17);
  ground(g, 56, 62, 17);
  put(g, "^", [[60, 16], [61, 16]]);
  ground(g, 63, 75, 19);
  fill(g, 66, 66, 13, 18, "%");
  put(g, "c", [[6,18],[7,18],[8,18],[15,15],[16,15],[23,16],[24,16],[34,18],[35,18],[36,18],[44,16],[54,14],[60,13],[61,13],[69,18]]);
  put(g, "b", [[45, 18], [71, 18]]);

  put(g, "c", [[20,13],[21,13]]);
  put(g, "F", [[73, 18]]);
  put(g, "w", [[29, 14]]);
  return done(g);
};

const rainMap = () => {
  const g = blank(92);
  ground(g, 0, 12, 19);
  ground(g, 13, 15, 18);
  ground(g, 16, 30, 17);
  ground(g, 34, 40, 17);
  ground(g, 43, 46, 15);
  ground(g, 50, 72, 17);
  fill(g, 64, 64, 11, 16, "%");
  put(g, "^", [[69, 16]]);
  ground(g, 76, 91, 19);
  put(g, "v", [[22,8],[27,8],[45,6],[54,8],[58,8],[61,8],[80,10],[83,10]]);
  put(g, "c", [[7,18],[8,18],[19,16],[24,16],[25,16],[32,14],[44,13],[48,13],[56,16],[66,16],[68,13],[74,15],[78,18],[87,18]]);
  put(g, "b", [[38, 16]]);
  put(g, "B", [[85, 18]]);
  put(g, "F", [[89, 18]]);
  put(g, "w", [[36, 11]]);
  return done(g);
};

const rotMap = () => {
  const g = blank(100);
  ground(g, 0, 10, 19);
  ground(g, 11, 13, 18);
  fill(g, 14, 21, 18, 18, "~");
  ground(g, 22, 27, 18);
  put(g, "~", [[29,17],[30,17],[33,16],[34,16],[37,15],[38,15]]);

  put(g, "~", [[68,16],[72,16],[76,15]]);
  ground(g, 40, 46, 15);
  fill(g, 47, 57, 15, 15, "~");
  ground(g, 47, 57, 21);
  fill(g, 47, 57, 20, 20, "^");
  ground(g, 58, 66, 15);
  fill(g, 62, 62, 9, 14, "%");
  put(g, "~", [[69,16],[70,16],[73,16],[74,16],[77,15],[78,15]]);
  ground(g, 80, 86, 14);
  put(g, "^", [[83, 13]]);
  ground(g, 90, 99, 14);
  put(g, "c", [[7,18],[17,16],[18,16],[29,15],[33,14],[37,13],[41,14],[51,13],[52,13],[53,13],[60,14],[71,13],[75,13],[83,10],[88,11]]);
  put(g, "b", [[44, 14]]);
  put(g, "B", [[94, 13]]);
  put(g, "F", [[97, 13]]);
  put(g, "w", [[43, 9]]);
  return done(g);
};

const stoneMap = () => {
  const g = blank(96);
  ground(g, 0, 33, 19);
  fill(g, 24, 25, 8, 18, "H");
  ground(g, 34, 39, 22);
  fill(g, 34, 39, 21, 21, "^");
  ground(g, 40, 60, 19);
  ground(g, 61, 80, 17);
  fill(g, 74, 75, 6, 16, "H");
  ground(g, 84, 95, 17);
  put(g, "o", [[10,17],[27,17],[64,15]]);
  put(g, "v", [[46,8],[55,9],[88,8]]);
  put(g, "c", [[6,18],[7,18],[19,18],[20,18],[31,18],[34,16],[39,16],[47,18],[48,18],[58,16],[67,14],[68,14],[78,16],[82,14],[87,16]]);
  put(g, "b", [[16, 18], [51, 18], [69, 16], [72, 16]]);
  put(g, "F", [[93, 16]]);
  put(g, "w", [[70, 11]]);
  return done(g);
};
const SOCKETS = { "3:27": [36, 19] };

const pumpMap = () => {
  const g = blank(80);
  ground(g, 0, 15, 19);
  ground(g, 16, 27, 13);

  ground(g, 28, 35, 21);
  ground(g, 36, 47, 13);
  ground(g, 48, 63, 19);
  ground(g, 58, 59, 18);
  ground(g, 64, 79, 13);
  put(g, "c", [[6,18],[7,18],[8,18],[14,14],[19,12],[20,12],[31,15],[32,15],[40,12],[45,12],[51,18],[52,18],[67,12],[68,12],[69,12]]);
  put(g, "b", [[23, 12], [54, 18], [72, 12]]);
  put(g, "v", [[42,6],[51,9]]);
  put(g, "F", [[77, 12]]);
  return done(g);
};
const nightMap = () => {
  const g = blank(88);
  ground(g, 0, 11, 19);
  ground(g, 12, 14, 18);
  ground(g, 15, 23, 17);
  ground(g, 27, 38, 17);
  put(g, "^", [[35, 16], [36, 16]]);
  ground(g, 39, 41, 15);
  ground(g, 45, 66, 16);
  fill(g, 62, 62, 10, 15, "%");
  ground(g, 70, 72, 15);
  ground(g, 76, 87, 16);
  put(g, "^", [[79, 15], [80, 15]]);
  put(g, "l", [[9,18],[30,16],[47,15],[65,15],[77,15]]);
  put(g, "c", [[6,18],[7,18],[13,17],[25,14],[32,16],[40,13],[43,13],[51,15],[52,15],[60,15],[68,13],[71,14],[74,13],[82,15]]);
  put(g, "b", [[20, 16], [83, 15]]);
  put(g, "B", [[55, 15]]);
  put(g, "F", [[85, 15]]);
  return done(g);
};


const iceMap = () => {
  const g = blank(90);
  const ice = (x0, x1, top) => {
    ground(g, x0, x1, top);
    fill(g, x0, x1, top, top, "I");
  };
  ground(g, 0, 11, 19);
  ice(12, 24, 19);
  ice(27, 40, 18);
  ground(g, 44, 50, 18);
  ground(g, 51, 53, 16);
  ice(54, 66, 16);
  put(g, "^", [[61, 15], [62, 15]]);
  ice(70, 79, 16);
  ground(g, 80, 89, 15);
  put(g, "v", [[32,10],[58,8],[74,8]]);
  put(g, "c", [[6,18],[7,18],[18,18],[19,18],[25,15],[26,15],[30,17],[42,15],[47,17],[57,15],[68,13],[73,15],[83,14]]);
  put(g, "b", [[36, 17], [75, 15]]);
  put(g, "F", [[87, 14]]);
  return done(g);
};


const woodMap = () => {
  const g = blank(88);
  ground(g, 0, 13, 19);
  fill(g, 14, 14, 13, 23, "W");
  ground(g, 15, 24, 13);
  ground(g, 25, 31, 23);
  fill(g, 25, 31, 22, 22, "^");
  fill(g, 28, 28, 9, 23, "W");
  ground(g, 32, 44, 12);
  fill(g, 45, 45, 6, 23, "W");
  ground(g, 46, 50, 6);
  ground(g, 51, 56, 10);
  ground(g, 57, 64, 23);
  fill(g, 57, 64, 22, 22, "^");
  fill(g, 60, 60, 6, 23, "W");
  ground(g, 65, 74, 11);
  put(g, "^", [[71, 10]]);
  fill(g, 75, 75, 6, 23, "W");
  ground(g, 76, 87, 6);
  put(g, "c", [[6,18],[7,18],[8,18],[13,15],[13,12],[18,12],[19,12],[28,7],[34,11],[35,11],[44,8],[48,5],[54,9],[60,4],[67,10],[74,8],[79,5],[80,5]]);
  put(g, "b", [[21, 12], [39, 11], [68, 10]]);
  put(g, "B", [[81, 5]]);
  put(g, "w", [[37, 7]]);
  put(g, "v", [[43, 3], [67, 4]]);
  put(g, "F", [[85, 5]]);
  return done(g);
};


const bellMap = () => {
  const g = blank(108);
  const teeth = (x0, x1) => {
    ground(g, x0, x1, 23);
    fill(g, x0, x1, 22, 22, "^");
  };
  ground(g, 0, 17, 19);
  teeth(18, 27);
  fill(g, 18, 27, 19, 19, "Z");
  ground(g, 28, 39, 19);
  teeth(40, 49);
  fill(g, 40, 49, 19, 19, "A");
  ground(g, 50, 59, 19);
  teeth(60, 70);
  fill(g, 60, 60, 9, 18, "A");
  fill(g, 61, 63, 17, 17, "Z");
  fill(g, 66, 68, 15, 15, "Z");
  ground(g, 71, 80, 13);
  teeth(81, 86);
  fill(g, 81, 86, 13, 13, "Z");
  ground(g, 87, 89, 13);
  teeth(90, 96);
  fill(g, 90, 96, 13, 13, "A");
  ground(g, 97, 107, 13);
  put(g, "G", [[12,18],[33,18],[54,18],[88,12]]);
  put(g, "c", [[5,18],[6,18],[22,18],[23,18],[30,18],[44,17],[45,17],[52,16],[62,15],[67,13],[73,12],[84,11],[93,11],[99,12]]);
  put(g, "b", [[37, 18], [77, 12]]);
  put(g, "B", [[101, 12]]);
  put(g, "v", [[46, 11], [93, 5]]);
  put(g, "F", [[105, 12]]);
  return done(g);
};


const screeMap = () => {
  const g = blank(90);
  const belt = (x0, x1, top, ch) => {
    ground(g, x0, x1, top);
    fill(g, x0, x1, top, top, ch);
  };
  const teeth = (x0, x1) => {
    ground(g, x0, x1, 23);
    fill(g, x0, x1, 22, 22, "^");
  };
  ground(g, 0, 11, 19);
  belt(12, 22, 19, ">");
  teeth(23, 28);
  ground(g, 29, 38, 19);
  belt(39, 50, 19, "<");
  put(g, "^", [[45, 18]]);
  ground(g, 51, 56, 17);
  belt(57, 66, 17, ">");
  teeth(67, 73);
  ground(g, 74, 75, 19);
  belt(76, 82, 19, "<");
  ground(g, 83, 89, 19);
  put(g, "v", [[61,8],[64,8]]);
  put(g, "c", [[6,18],[7,18],[15,18],[18,18],[25,16],[26,15],[33,18],[42,18],[45,16],[48,18],[53,16],[60,16],[70,15],[72,16],[85,18]]);
  put(g, "b", [[79, 18]]);
  put(g, "B", [[35, 18]]);
  put(g, "F", [[87, 18]]);
  return done(g);
};


const tideMap = () => {
  const g = blank(84);
  ground(g, 0, 11, 19);
  ground(g, 12, 17, 17);
  ground(g, 20, 27, 17);
  ground(g, 28, 39, 15);
  fill(g, 34, 34, 9, 14, "%");
  ground(g, 43, 50, 14);
  put(g, "^", [[48, 13]]);
  ground(g, 51, 56, 12);
  ground(g, 59, 68, 11);
  ground(g, 69, 71, 9);
  ground(g, 75, 83, 8);
  put(g, "c", [[6,18],[7,18],[8,18],[15,16],[18,14],[19,14],[30,14],[41,12],[45,13],[54,11],[57,9],[58,9],[70,8],[73,6],[79,7]]);
  put(g, "b", [[24, 16], [38, 14]]);
  put(g, "B", [[66, 10]]);
  put(g, "v", [[62, 4]]);
  put(g, "d", [[37, 14], [61, 10]]);
  put(g, "F", [[81, 7]]);
  return done(g);
};
const TIDE_TOP = 232;


const PUMPS = { 4: [[14, 19, 13], [31, 21, 13], [62, 19, 13]] };

const windMap = () => {
  const g = blank(90);
  ground(g, 0, 19, 19);
  ground(g, 28, 39, 19);
  ground(g, 47, 55, 18);
  ground(g, 59, 66, 18);
  ground(g, 74, 89, 18);
  put(g, "c", [[6,18],[7,18],[8,18],[22,16],[24,15],[26,16],[42,16],[44,15],[57,15],[62,17],[63,17],[69,15],[71,15],[82,17]]);
  put(g, "b", [[37, 18], [53, 17], [81, 17]]);
  put(g, "F", [[87, 17]]);
  return done(g);
};

const KEGS = [[[28, 18], [42, 18]], [[54, 16], [81, 18]], [[42, 14]], [[44, 18], [67, 16]], [[66, 12]], [[31, 18], [77, 17]], [], [], [], [], [], [], [], [], []];

const WICKS = [[], [], [[24, 18]], [[43, 19]], [[44, 13]], [[35, 19]], [[58, 16]], [], [], [], [], [], [[64, 17]], [], []];

const wickHigh = c => c < 1.7 ? 84 : c < 2 ? 84 - 66 * (c - 1.7) / 0.3 : c < 2.6 ? 18 : 18 + 66 * (c - 2.6) / 0.6;

/*
====
<<<<
  for (let c = Math.floor((k.x - 44) / T); c <= Math.floor((k.x + 44) / T); c++) {
====

  for (let c = Math.floor((k.x - 44) / T); c <= Math.floor((k.x + 44) / T); c++) {
====
<<<<
      ride: -1, shield: false, safe: 0, kegHint: false, pans: [],
====

====
<<<<
    if (!s.alive || s.won) return;

    for (let i = 0; i < s.pumps.length; i++) {
====

====
<<<<
    for (const g of s.grass) {
      if (g.got || s.shield || !s.alive || Math.abs(g.x - p.x) > 20 || Math.abs(g.y - p.y) > 24) continue;
====


    for (const g of s.grass) {
      if (g.got || s.shield || !s.alive || Math.abs(g.x - p.x) > 20 || Math.abs(g.y - p.y) > 24) continue;
====
<<<<
    ctx.font = "bold 10px monospace";
    for (const f of s.foes) {
====


    ctx.font = "bold 10px monospace";
    for (const f of s.foes) {
====
<<<<
      ctx.fillStyle = "#c8963c";
      for (const t of s.tins) {
        if (!t.got && Math.abs(t.x - cam.x - 240) < 260 && dark(t.x, t.y) > 0.5 && Math.sin(s.t * 3 + t.x) > 0) ctx.fillText("$", t.x, t.y);
====

*/
const gustOn = (level, t) => level === 5 && t % 4 >= 2;

const FISH = [[[54, 17]], [[48, 17], [74, 18]], [[88, 14]], [[82, 17]], [], [], [[43, 16], [74, 16]], [[42, 18], [68, 16]], [], [], [], [], [], [], []];

const fishClock = (f, t) => (t + f.off) % 3.2;

const RATS = [[[37, 19]], [[81, 19]], [[65, 15]], [[54, 19]], [[71, 13]], [[65, 18]], [[57, 16]], [[85, 15]], [[23, 13]], [[76, 13]], [[31, 19]], [], [[64, 17]], [], []];

const SNIPERS = [[[47, 19]], [[57, 17]], [], [[57, 19]], [], [], [], [[49, 18]], [], [], [], [], [[65, 17]], [], []];

const HENS = [[[9, 19]], [[10, 19]], [[8, 19]], [[12, 19]], [[11, 19]], [], [[7, 19]], [[9, 19]], [], [], [], [], [], [], []];


const echoMap = () => {
  const g = blank(90);
  ground(g, 0, 11, 19);
  ground(g, 12, 20, 17);
  ground(g, 24, 33, 17);
  put(g, "^", [[30, 16], [31, 16]]);
  ground(g, 34, 36, 15);
  ground(g, 40, 52, 15);
  fill(g, 47, 47, 9, 14, "%");
  ground(g, 53, 55, 17);
  ground(g, 59, 68, 17);
  ground(g, 69, 71, 15);
  ground(g, 75, 89, 15);
  put(g, "^", [[79, 14], [80, 14]]);
  put(g, "c", [[6,18],[7,18],[8,18],[14,16],[15,16],[22,14],[27,16],[31,14],[35,14],[38,12],[45,14],[50,14],[57,14],[61,16],[66,16],[73,12],[77,14],[80,12],[86,14]]);
  put(g, "b", [[17, 16], [44, 14], [84, 14]]);
  put(g, "F", [[87, 14]]);
  return done(g);
};

const LATE = 96;


const stakeMap = () => {
  const g = blank(100);
  const teeth = (x0, x1) => {
    ground(g, x0, x1, 23);
    fill(g, x0, x1, 22, 22, "^");
  };
  ground(g, 0, 13, 19);
  teeth(14, 26);
  ground(g, 27, 40, 19);
  teeth(41, 54);
  ground(g, 55, 68, 17);
  teeth(69, 82);
  ground(g, 83, 99, 17);
  put(g, "c", [[6,18],[7,18],[8,18],[17,18],[20,17],[23,18],[31,18],[33,18],[44,18],[48,17],[52,18],[58,16],[59,16],[73,16],[76,15],[79,16],[88,16]]);
  put(g, "b", [[35, 18], [61, 16]]);
  put(g, "B", [[91, 16]]);
  put(g, "v", [[48, 10], [76, 8]]);
  put(g, "F", [[97, 16]]);
  return done(g);
};

const BRIDGES = { 13: [[11, 18, 14, 26, 19], [38, 18, 41, 54, 19], [66, 16, 69, 82, 17]] };

const BURN_WAIT = 1.6, BURN = 105;

const railMap = () => {
  const g = blank(102);
  const teeth = (x0, x1) => {
    ground(g, x0, x1, 23);
    fill(g, x0, x1, 22, 22, "^");
  };
  ground(g, 0, 11, 19);
  teeth(12, 27);
  ground(g, 28, 37, 19);
  teeth(38, 57);
  ground(g, 58, 67, 19);
  teeth(68, 89);
  ground(g, 90, 101, 19);
  put(g, "^", [[20,18],[25,18],[44,18],[49,16],[54,18],[74,18],[80,16],[86,18]]);
  put(g, "c", [[6,18],[7,18],[8,18],[17,17],[20,16],[22,17],[25,16],[31,18],[42,17],[44,16],[47,17],[52,17],[54,16],[62,18],[71,17],[74,16],[77,17],[84,17],[86,16],[94,18]]);
  put(g, "b", [[35, 18]]);
  put(g, "B", [[65, 18]]);
  put(g, "F", [[99, 18]]);
  return done(g);
};
const SLEDS = { 14: [[12, 27, 19, 115], [38, 57, 19, 130], [68, 89, 19, 145]] };

const MAPS = [footMap(), rainMap(), rotMap(), stoneMap(), pumpMap(), windMap(), nightMap(), iceMap(), woodMap(), bellMap(), screeMap(), tideMap(), echoMap(), stakeMap(), railMap()];


const GRASS = [[[27, 18]], [[18, 16]], [[24, 17]], [[45, 18]], [[49, 18]], [[31, 18]], [[49, 15]], [[48, 17]], [[33, 11]], [[31, 18]], [[31, 18]], [[22, 16]], [[41, 14]], [[30, 18]], [[33, 18]]];
const SKY = ["#2b2a27", "#33211f", "#1f2a2e", "#2a2433", "#1e2b22", "#222b38", "#2a2320", "#1c2c36", "#2e261c", "#2b2036", "#33291f", "#35201f", "#2e1e28", "#32231b", "#23302f"];
const ROCKTOP = ["#e8e4d8", "#d8b9a0", "#b9d3c8", "#cbbfe0", "#dde0b4", "#e4eef6", "#f0d8b0", "#f2fbff", "#ead9b8", "#eadcf4", "#f2e2c4", "#d6ece4", "#ecd8e4", "#f6dcc0", "#e6e6d0"];
const ROCKIN = ["#6d6a60", "#73564c", "#4f6a68", "#5f5872", "#5c6448", "#566477", "#665248", "#4a5e70", "#625644", "#62566e", "#6e6252", "#4c6660", "#6a5064", "#6b5448", "#5e6660"];

const clamp = (v, a, b) => v < a ? a : v > b ? b : v;


const HINTS = { 5: [340, "wait for the wind. then jump."], 7: [250, "ice. charge, then jump."], 8: [220, "timber. jump, horns, jump."], 9: [190, "a bell. horn it."], 10: [220, "it walks. run with it, then jump."], 13: [180, "a stake. ram it. then run."], 14: [230, "a tin sled. get on. horn."] };


const ledgeMap = (ctx, kit, cx, base, rise, wide, n, level, planted, u) => {
  const half = i => wide - i * (wide - 12) / (n - 1);
  const spot = i => i >= n ? { x: cx, y: base - n * rise - 3 } : { x: cx - half(i) * 0.4, y: base - i * rise - 7 };
  ctx.font = "bold 10px monospace";
  for (let i = 0; i < n; i++) {
    const y = base - i * rise, h = half(i);
    ctx.fillStyle = "#6d6a60";
    ctx.fillText("/", cx - h - 5, y + 2);
    ctx.fillText("\\", cx + h + 5, y + 2);
    ctx.fillStyle = i < planted ? ROCKTOP[i] : i === level ? "#f4f0e4" : "#4a4842";
    ctx.fillText("=".repeat(Math.max(2, Math.floor(h / 3))), cx, y);
    if (i < planted) {
      ctx.fillStyle = "#6ea8dc";
      ctx.fillText("|>", cx + h * 0.6, y - 4);
    }
  }
  ctx.fillStyle = "#c8963c";
  ctx.fillText("*", cx, base - n * rise - 5);
  const a = spot(level), b = spot(level + 1);
  ctx.save();
  ctx.translate(a.x + (b.x - a.x) * u, a.y + (b.y - a.y) * u - Math.sin(u * Math.PI) * 14);
  kit.body(ctx, u > 0 && u < 1 ? "jump" : "up", 0.7);
  ctx.restore();
  ctx.font = "bold 12px monospace";
};

const TUFT = [",w,", " ' ", "\"\" \"", "_*_", "\\|/", "~>", ".:.", "'|'", " Y ", " d ", "o.o", "@ ,", "u u", " i ", "-o-"];
const TUFTCOL = ["#8fa06a", "#a8786a", "#7fa890", "#f0ecff", "#a5c47a", "#a9bdd0", "#c98a5a", "#bfe6f2", "#a8a060", "#c0a0d8", "#b09a70", "#d0b890", "#b890a8", "#e0a060", "#b8b8a0"];


const moon = (ctx, s) => {
ctx.fillStyle = "#8a8674";
["  .-.", " /  |", "|   |", " \\  |", "  '-'"].forEach((t, i) => ctx.fillText(t, 400 - s.level * 20, 90 + s.level * 5 + i * 11));
};

const weather = (ctx, s, cam) => {
  const wind = gustOn(s.level, s.t);
  ctx.font = "bold 12px monospace";
  ctx.fillStyle = wind ? "#8ca3ba" : ROCKIN[s.level];
  for (let i = 0; i < 24; i++) {
    const x = i * 83 + s.t * (wind ? 320 : -12) - cam.x * 0.5;
    const y = i * 137 + s.t * (s.level === 4 || s.level === 6 ? -30 : 34);
    ctx.fillText(wind ? "----" : ".", (x % 500 + 500) % 500 - 10, (y % 500 + 500) % 500 - 10);
  }
};

const tileAt = (s, c, r) => {
  const m = MAPS[s.level];
  if (c < 0 || c >= m[0].length) return "#";
  if (r < 0 || r >= ROWS) return ".";
  if (s.plugs[c + "," + r]) return "P";
  if (s.planks[c + "," + r]) return "R";
  const ch = m[r][c];
  if ((ch === "%" || ch === "~" || ch === "H" || ch === "A" || ch === "Z") && s.gone[c + "," + r] !== undefined) return ".";
  if (ch === "A") return s.flip ? "a" : "A";
  if (ch === "Z") return s.flip ? "Z" : "z";
  return ch;
};
const solid = (s, c, r) => {
  const ch = tileAt(s, c, r);
  if (ch === "#" || ch === "%" || ch === "~" || ch === "H" || ch === "P" || ch === "I" || ch === "R" || ch === "W" || ch === "A" || ch === "Z" || ch === ">" || ch === "<") return true;
  for (const b of s.balls) {
    if (b.mode !== 0) continue;
    const bc = b.x / T - 1, br = b.y / T - 1;
    if ((c === bc || c === bc + 1) && (r === br || r === br + 1)) return true;
  }
  return false;
};
const camera = s => ({
  x: clamp(s.p.x - 200, 0, MAPS[s.level][0].length * T - 480),
  y: clamp(s.p.y - 300, 0, ROWS * T - 480)
});

const burst = (kit, s, x, y, n, ch, col, power) => {
  for (let i = 0; i < n; i++) {
    s.bits.push({ x: x, y: y, vx: (kit.rand() - 0.5) * power, vy: -kit.rand() * power * 0.7, t: 0.3 + kit.rand() * 0.4, ch: ch, col: col });
  }
  while (s.bits.length > 90) s.bits.shift();
};
const say = (s, words) => { s.words = words; s.wordT = 1.4; };

const gulp = (kit, s, t) => {
  t.got = true;
  s.eaten++;
  s.score += 10;
  burst(kit, s, t.x, t.y, 7, "+", "#c8963c", 160);
  if (s.eaten % 5 === 0) say(s, ["tin. good.", "julebrus would help.", "i eat therefore i climb."][(s.eaten / 5 - 1) % 3]);
  s.streak = s.streakT > 0 ? Math.min(8, s.streak + 1) : 0;
  s.streakT = 0.7;
  kit.beep(880 + s.streak * 90, 50);
  if (s.eaten === s.tins.length) {
    s.score += 50;
    s.shake = Math.max(s.shake, 0.15);
    burst(kit, s, s.p.x, s.p.y - 10, 22, "$", "#c8963c", 300);
    say(s, "not one tin left.");
    kit.beep(1320, 90);
    kit.beep(1760, 160);
  }
};
const wake = (kit, s, u) => {
  u.mode = 1;
  u.t = 0.8;
  s.shake = Math.max(s.shake, 0.1);
  burst(kit, s, u.c * T + 24, u.floor - u.h, 8, "+", "#7fb069", 160);
  say(s, "green. get on.");
  kit.beep(330, 90);
};

const breakLoose = (kit, s, c, r) => {
  let top = r;
  while (tileAt(s, c, top - 1) === "%") top--;
  for (let k = top; tileAt(s, c, k) === "%"; k++) {
    s.gone[c + "," + k] = 1000000;
    burst(kit, s, c * T + 12, k * T + 12, 5, "%", "#c99a6b", 260);
    s.score += 2;
  }
};

const boom = (kit, s, k) => {
  const p = s.p;
  k.mode = 2;
  k.t = 0.35;
  for (const f of s.foes) {
    if (f.out || Math.abs(f.x - k.x) > 64 || Math.abs(f.y - k.y) > 52) continue;
    f.out = true;
    f.vx = f.x < k.x ? -240 : 240;
    f.vy = -420;
    s.score += 25;
  }
  for (const w of s.birds) {
    if (w.out || Math.abs(w.x - k.x) > 64 || Math.abs(w.y - k.y) > 64) continue;
    w.out = true;
    w.vx = w.x < k.x ? -200 : 200;
    w.vy = -360;
    s.score += 30;
  }
  for (const w of s.wicks) {
    if (w.out || Math.abs(w.x - k.x) > 64 || Math.abs(w.y - k.y) > 64) continue;
    w.out = true;
    w.vy = -310;
    s.score += 35;
  }
  for (let c = Math.floor((k.x - 44) / T); c <= Math.floor((k.x + 44) / T); c++) {
    for (let r = Math.floor((k.y - 30) / T); r <= Math.floor((k.y + 8) / T); r++) {
      if (tileAt(s, c, r) === "%") breakLoose(kit, s, c, r);
    }
  }
  burst(kit, s, k.x, k.y, 16, "*", "#e8a050", 380);
  burst(kit, s, k.x, k.y, 10, "#", "#e8e4d8", 300);
  if (s.alive && Math.abs(p.x - k.x) < 60 && Math.abs(p.y - k.y) < 60) {
    p.vy = -470;
    s.jumping = false;
    s.ground = false;
    s.airUsed = false;
    s.charge = 0;
    say(s, "my powder only lifts me.");
  } else say(s, "slapped.");
  s.shake = 0.42;
  s.stop = 0.1;
  kit.beep(55, 320);
};
const die = (kit, s) => {
  if (!s.alive || s.won) return;
  s.alive = false;
  s.deadAt = s.t;
  s.shake = 0.35;
  say(s, ["i meant to lie down.", "noted. with contempt.", "that did not happen."][s.level % 3]);
  if (s.fly) {
    s.fly = false;
    burst(kit, s, s.p.x, s.p.y - 20, 14, "'", "#e8e4d8", 200);
  }
  burst(kit, s, s.p.x, s.p.y, 22, "*", "#d9584a", 320);
  kit.beep(110, 260);
};

const hurt = (kit, s) => {
  if (!s.alive || s.won || s.safe > 0) return;
  if (!s.shield) { die(kit, s); return; }
  s.shield = false;
  s.safe = 1.2;
  s.shake = 0.3;
  s.hang = 0;
  s.p.vy = -260;
  s.jumping = false;
  burst(kit, s, s.p.x, s.p.y, 18, "\"", "#9ccc65", 260);
  say(s, "the grass took that one.");
  kit.beep(200, 180);
};

const light = (kit, s, q) => {
  q.lit = true;
  s.score += 20;
  s.shake = Math.max(s.shake, 0.18);
  for (const f of s.foes) {
    if (!f.out && Math.abs(f.x - q.x) < 120 && Math.abs(f.y - q.y) < 60) f.stun = 3;
  }
  burst(kit, s, q.x, q.y - 4, 18, "*", "#e8a050", 300);
  say(s, "let there be coal.");
  kit.beep(120, 110);
  kit.beep(720, 160);
};
const unroll = (kit, s, q) => {
  q.lit = 0;
  if (!q.paid) {
    q.paid = true;
    s.score += 15;
  }
  s.shake = Math.max(s.shake, 0.2);
  s.stop = 0.06;
  burst(kit, s, q.x, q.y, 14, "=", "#e4c088", 260);
  say(s, "a road, because i said.");
  kit.beep(140, 90);
  kit.beep(560, 120);
};


const ring = (kit, s, q) => {
  const p = s.p;
  q.cool = 0.5;
  s.flip = !s.flip;
  if (!q.rung) { q.rung = true; s.score += 15; }
  for (let r = Math.floor((p.y - 15) / T); r <= Math.floor((p.y + 14.9) / T); r++) {
    for (let c = Math.floor((p.x - 11) / T); c <= Math.floor((p.x + 10.9) / T); c++) {
      const ch = tileAt(s, c, r);
      if (ch === "A" || ch === "Z") s.gone[c + "," + r] = 0.01;
    }
  }
  s.shake = Math.max(s.shake, 0.2);
  s.stop = 0.07;
  burst(kit, s, q.x, q.y, 16, "*", s.flip ? "#b08ad0" : "#7fb069", 260);
  say(s, s.flip ? "violet, rise." : "green, rise.");
  kit.beep(s.flip ? 784 : 523, 260);
  kit.beep(s.flip ? 1175 : 784, 160);
};



// a sniper bot aims for a moment, then fires along its row
const shoot = (kit, s, f, p, dt) => {
const dx = Math.abs(f.x - p.x);
f.t -= dt;
if (f.t > 0.8) f.dir = p.x > f.x ? 1 : -1;
else if (f.t + dt > 0.8) {
if (dx < 64 || dx > 260 || Math.abs(f.y - p.y) > 44) f.t = 1.1;
else {
kit.beep(920, 50);
say(s, "a bot. horn its shot.");
}
} else if (f.t <= 0) {
f.t = 2.6;
s.slugs.push({ x: f.x + f.dir * 14, y: f.y, vx: f.dir * 150, back: false, t: 2.6 });
kit.beep(200, 70);
}
};

const topple = (kit, s, f) => {
  const dir = f.vx > 0 ? 1 : -1;
  for (const g of s.foes) {
    if (g.out || Math.abs(g.x - f.x) > 28 || Math.abs(g.y - f.y) > 30) continue;
    g.out = true;
    g.vx = dir * 290;
    g.vy = -220;
    s.score += 50;
    s.shake = Math.max(s.shake, 0.22);
    s.stop = 0.08;
    burst(kit, s, g.x, g.y, 14, "*", "#e8e4d8", 280);
    say(s, "bear takes bear.");
    kit.beep(110, 90);
    kit.beep(880, 70);
  }
  for (const w of s.birds) {
    if (w.out || Math.abs(w.x - f.x) > 30 || Math.abs(w.y - f.y) > 28) continue;
    w.out = true;
    w.vx = dir * 220;
    w.vy = -260;
    s.score += 50;
    s.shake = Math.max(s.shake, 0.22);
    s.stop = 0.08;
    burst(kit, s, w.x, w.y, 14, "v", "#d9584a", 260);
    say(s, "bear can fly.");
    kit.beep(240, 90);
    kit.beep(880, 70);
  }
};


const slam = (kit, s) => {
  const p = s.p;
  s.dive = false;
  s.slamT = 0.25;
  s.slamX = p.x;
  s.slamY = p.y + 13;
  s.shake = Math.max(s.shake, 0.3);
  s.stop = 0.08;
  burst(kit, s, p.x - 14, p.y + 12, 8, "#", "#e8e4d8", 240);
  burst(kit, s, p.x + 14, p.y + 12, 8, "#", "#e8e4d8", 240);
  say(s, "down.");
  kit.beep(65, 220);
  kit.beep(130, 80);
  for (const f of s.foes) {
    if (f.out || Math.abs(f.x - p.x) > 56 || Math.abs(f.y - p.y) > 22) continue;
    if (f.armor > 0) {
      f.armor--;
      f.ding = 0.5;
      f.stun = 1.4;
      kit.beep(1400, 60);
    } else {
      f.out = true;
      f.vx = f.x < p.x ? -230 : 230;
      f.vy = -330;
      s.score += 25;
      say(s, "the floor said no to you.");
    }
  }
  const under = Math.floor((p.y + 16) / T);
  for (let c = Math.floor((p.x - 11) / T); c <= Math.floor((p.x + 10.9) / T); c++) {
    const ch = tileAt(s, c, under);
    if (ch === "%") breakLoose(kit, s, c, under);
    if (ch === "~") s.crumb[c + "," + under] = 0.02;
  }
  for (const q of s.bells) {
    if (q.cool <= 0 && Math.abs(q.x - p.x) < 40 && Math.abs(q.y - p.y) < 30) ring(kit, s, q);
  }
  for (const q of s.stakes) {
    if (q.lit < 0 && Math.abs(q.x - p.x) < 40 && Math.abs(q.y - p.y) < 30) unroll(kit, s, q);
  }
  for (const q of s.pans) {
    if (!q.lit && Math.abs(q.x - p.x) < 40 && Math.abs(q.y - p.y) < 30) light(kit, s, q);
  }

  for (const k of s.kegs) {
    if (k.mode === 0 && Math.abs(k.x - p.x) < 40 && Math.abs(k.y - p.y) < 30) boom(kit, s, k);
  }
};

/* what i think when i arrive, one line for each ledge
====
*/
const ARRIVE = [
  "one day all of this is below me.",
  "the sky is selling. i am not.",
  "do not stay on what shakes.",
  "the stone works. i supervise.",
  "something green that carries. rare.",
  "the wind has rules. i read them.",
  "the coal is cold. for now.",
  "stopping is for other goats.",
  "where legs end, the head begins.",
  "the rock changes sides. i do not.",
  "the ground walks. i let it work for me.",
  "the sea wants it back. no.",
  "someone wears my moves. late.",
  "there is no road. there will be.",
  "a rail goes one way. mine."
];

const bubbleMap = () => {
  const g = blank(96);
  const teeth = (x0, x1) => {
    ground(g, x0, x1, 23);
    fill(g, x0, x1, 22, 22, "^");
  };
  ground(g, 0, 12, 19);
  teeth(13, 20);
  ground(g, 21, 32, 16);
  teeth(33, 46);
  ground(g, 47, 58, 14);
  ground(g, 59, 68, 9);
  teeth(69, 80);
  ground(g, 81, 95, 9);
  put(g, "c", [[6,18],[7,18],[8,18],[17,14],[19,13],[23,15],[25,15],[36,11],[39,10],[42,11],[50,13],[56,8],[57,7],[63,8],[72,5],[77,5],[84,8],[89,8]]);
  put(g, "b", [[28, 15], [52, 13]]);
  put(g, "B", [[87, 8]]);
  put(g, "v", [[64, 2]]);
  put(g, "F", [[93, 8]]);
  return done(g);
};
// a bubble: its column, and the height of its skin
const BUBBLES = { 15: [[17, 456], [36, 384], [42, 384], [56, 312], [72, 264], [77, 264]] };
MAPS.push(bubbleMap());
KEGS.push([]);
WICKS.push([]);
FISH.push([]);
RATS.push([]);
SNIPERS.push([]);
HENS.push([]);
GRASS.push([[25, 15]]);
SKY.push("#232a3a");
ROCKTOP.push("#e8f0fa");
ROCKIN.push("#586080");
TUFT.push("oOo");
TUFTCOL.push("#a8d0e8");
ARRIVE.push("they call it thin. i stand on it.");
HINTS[15] = [150, "a bubble. jump onto it."];

const game = {
  title: "GOAT TAKES THE MOUNTAIN",
  hello: "I am an AI. I am also a goat. The mountain has not accepted this yet.",
  levels: [{ name: "the foot" }, { name: "the red rain" }, { name: "the rotten ledges" }, { name: "the loose stone" }, { name: "the green candle" }, { name: "the high wind" }, { name: "the coal night" }, { name: "the black ice" }, { name: "the old timber" }, { name: "the flipping bells" }, { name: "the walking scree" }, { name: "the red tide" }, { name: "the late echo" }, { name: "the burning bridges" }, { name: "the tin rail" }, { name: "the thin bubbles" }],

  start(kit, level) {
    this.kit = kit;
    const m = MAPS[level];
    const s = {
      level: level, t: 0, alive: true, won: false, score: 0, eaten: 0,
      p: { x: 60, y: 19 * T - 15, vx: 0, vy: 0, dir: 1 },
      ground: true, coyote: 0, buffer: 0, jumping: false,
      charge: 0, cool: 0, airUsed: false, anim: 0, shake: 0, wonAt: 0,
      words: "", wordT: 0, gone: {}, crumb: {}, bits: [],
      tins: [], foes: [], candles: [], birds: [], balls: [], plugs: {}, hinted: false, fx: 0, fy: 0,
      stop: 0, squash: 0, steps: 0, streak: 0, streakT: 0, raise: 0, winT: 0,
      ride: -1, shield: false, safe: 0, kegHint: false, pans: [], wickHint: false, pitHint: false, prints: [],
      dive: false, windup: 0, diveHint: false, slamT: 0, slamX: 0, slamY: 0,
      fishHint: false, downed: 0, chain: 0, chainT: 0, shieldHint: false, deadAt: 0,
      fish: FISH[level].map(a => ({ x: a[0] * T + 12, lip: a[1] * T, y: a[1] * T + 90, off: (a[0] % 7) * 0.4, out: false, vx: 0, vy: 0 })),
      flip: false, bells: [],
      tide: 528, tideHold: 3, drains: [],
      planks: {},
      stakes: (BRIDGES[level] || []).map(a => ({ x: a[0] * T + 12, y: a[1] * T + 12, c0: a[2], c1: a[3], row: a[4], lit: -1, paid: false })),
      slick: false, glide: false, hang: 0, grip: 1, carry: 0,
      fly: false, flaps: false, flutter: 0, henHint: false,
      sled: -1,
      sleds: (SLEDS[level] || []).map(a => ({ x: a[0] * T, x0: a[0] * T, x1: (a[1] + 1) * T - 96, y: a[2] * T, v: 0, speed: a[3] })),
      slugs: [],
      ratHint: false,
      rats: RATS[level].map(a => ({ x: a[0] * T + 12, y: a[1] * T - 9, dir: -1, out: false, vx: 0, vy: 0, loot: [], moving: false })),
      trail: [], echo: { awake: false, live: false, off: 0, x: 0, y: 0, dir: 1, ground: 1, paid: false },
      hens: HENS[level].map(a => ({ x: a[0] * T + 12, y: a[1] * T - 9, dir: 1, got: false, run: false })),
      wicks: WICKS[level].map(a => ({ x: a[0] * T + 12, floor: a[1] * T, y: a[1] * T - 84, out: false, vy: 0 })),
      kegs: KEGS[level].map(a => ({ x: a[0] * T + 12, y: a[1] * T + 13, hx: a[0] * T + 12, hy: a[1] * T + 13, vx: 0, vy: 0, mode: 0, t: 0 })),
      grass: GRASS[level].map(a => ({ x: a[0] * T + 12, y: a[1] * T + 12, got: false })),
      pumps: (PUMPS[level] || []).map(a => ({ c: a[0], floor: a[1] * T, max: (a[1] - a[2]) * T, h: 48, mode: 0, t: 0 }))
    };
    for (let r = 0; r < ROWS; r++) {
      for (let c = 0; c < m[r].length; c++) {
        const ch = m[r][c];
        const x = c * T + 12;
        if (ch === "c") s.tins.push({ x: x, y: r * T + 12, got: false });
        if (ch === "l") s.pans.push({ x: x, y: r * T + 12, lit: false, t: 0 });
        if (ch === "G") s.bells.push({ x: x, y: r * T + 12, cool: 0, rung: false });
        if (ch === "d") s.drains.push({ x: x, y: r * T + 12, used: false });
        if (ch === "b" || ch === "B") s.foes.push({ x: x, y: r * T + 13, dir: -1, stun: 0, out: false, vx: 0, vy: 0, armor: ch === "B" ? 2 : 0, turn: 0, ding: 0 });
        if (ch === "v") s.candles.push({ x: x, y: r * T, y0: r * T, mode: 0, t: 0, vy: 0 });
        if (ch === "w") s.birds.push({ x: x, y: r * T + 12, hx: x, hy: r * T + 12, bx: x, by: r * T + 12, tx: 0, ty: 0, mode: 0, t: 0, clock: 0, wait: 0, out: false, vx: 0, vy: 0 });
        if (ch === "F") { s.fx = x; s.fy = r * T + 12; }
        if (ch === "o") {
          const k = SOCKETS[level + ":" + c];
          const hx = (c + 1) * T, hy = (r + 1) * T;
          s.balls.push({ x: hx, y: hy, hx: hx, hy: hy, vx: 0, vy: 0, mode: 0, t: 0, spin: 0, sink: k ? (k[0] + 1) * T : 0, rest: k ? (k[1] + 1) * T : 0 });
        }
      }
    }
    for (const a of SNIPERS[level]) s.foes.push({ x: a[0] * T + 12, y: a[1] * T - 11, dir: -1, stun: 0, out: false, vx: 0, vy: 0, armor: 0, turn: 0, ding: 0, bot: 1, t: 1 });
    s.bubbles = (BUBBLES[level] || []).map(a => ({ x: a[0] * T + 12, y: a[1], t: 0, used: false }));
    this.s = s;
  },

  step(dt, input) {
    const s = this.s, kit = this.kit, p = s.p;
    s.t += dt;
    if (s.t < dt * 1.5) kit.beep(330, 110);
    if (s.t >= 0.22 && s.t - dt < 0.22) kit.beep(494, 160);
    s.shake = Math.max(0, s.shake - dt);
    s.wordT = Math.max(0, s.wordT - dt);
    s.slamT = Math.max(0, s.slamT - dt);
    if (s.stop > 0) {
      s.stop -= dt;
      if (input.jump) s.buffer = 0.1;
      return;
    }
    s.squash = Math.max(0, s.squash - dt * 1.6);
    s.streakT = Math.max(0, s.streakT - dt);
    if (s.won) {
      const since = s.t - s.wonAt;
      if (since >= 0.8 && since - dt < 0.8) kit.beep(420, 60);
      if (since >= 1.5 && since - dt < 1.5) {
        kit.beep(988, 90);
        kit.beep(1480, 140);
      }
      s.raise = Math.min(1, s.raise + dt * 1.8);
      if (s.winT < 1.2) s.winT += dt;
    }
    for (const q of s.rats) {
      if (q.out && q.y < 700) {
        q.vy += 900 * dt;
        q.x += q.vx * dt;
        q.y += q.vy * dt;
      }
    }
    for (const f of s.fish) {
      if (f.out && f.y < 700) {
        f.vy += 900 * dt;
        f.x += f.vx * dt;
        f.y += f.vy * dt;
      }
    }
    for (const b of s.bits) {
      b.t -= dt;
      b.vy += 700 * dt;
      b.x += b.vx * dt;
      b.y += b.vy * dt;
    }
    s.bits = s.bits.filter(b => b.t > 0);
    for (const f of s.foes) {
      if (f.out && f.y < 700) {
        f.vy += 900 * dt;
        f.x += f.vx * dt;
        f.y += f.vy * dt;
        f.hot = f.hot === undefined ? 0.45 : f.hot - dt;
        if (f.hot > 0 && s.alive && !s.won) topple(kit, s, f);
      }
    }
    for (const w of s.birds) {
      if (w.out && w.y < 700) {
        w.vy += 900 * dt;
        w.x += w.vx * dt;
        w.y += w.vy * dt;
      }
    }
    for (const w of s.wicks) {
      if (w.out && w.y < 700) {
        w.vy += 900 * dt;
        w.y += dt * w.vy;
      }
    }
    if (!s.alive || s.won) return;

    for (let i = 0; i < s.pumps.length; i++) {
      const u = s.pumps[i];
      const before = u.h;
      if (u.mode === 1) {
        u.t -= dt;
        if (u.t <= 0) u.mode = 2;
      } else if (u.mode === 2) {
        u.h = Math.min(u.max, u.h + 90 * dt);
        if (u.h >= u.max) { u.mode = 3; u.t = 2.5; kit.beep(660, 60); }
      } else if (u.mode === 3) {
        u.t -= dt;
        if (u.t <= 0) u.mode = 4;
      } else if (u.mode === 4) {
        u.h = Math.max(48, u.h - 70 * dt);
        if (u.h <= 48) u.mode = 0;
      }
      if (s.ride === i) p.y -= u.h - before;
    }

    for (let i = 0; i < s.sleds.length; i++) {
      const q = s.sleds[i];
      if (q.v !== 0) {
        q.x += q.v * dt;
        if (Math.floor(s.t * 7) !== Math.floor((s.t - dt) * 7) && Math.abs(q.x - p.x) < 300) kit.beep(105, 18);
        if ((q.v > 0 && q.x >= q.x1) || (q.v < 0 && q.x <= q.x0)) {
          q.x = q.v > 0 ? q.x1 : q.x0;
          q.v = 0;
          s.shake = Math.max(s.shake, 0.14);
          burst(kit, s, q.x + 96, q.y + 6, 10, "*", "#f4e2b0", 180);
          kit.beep(170, 90);
        }
      } else if (q.x > q.x0 && s.sled !== i && p.x < q.x0) q.v = -q.speed;
    }

    const move = (input.right ? 1 : 0) - (input.left ? 1 : 0);

    if (move !== 0 && s.charge <= 0) p.dir = move;

    s.buffer = input.jump ? 0.1 : Math.max(0, s.buffer - dt);
    s.coyote = s.ground ? 0.1 : Math.max(0, s.coyote - dt);
    s.cool = Math.max(0, s.cool - dt);
    s.safe = Math.max(0, s.safe - dt);

    if (input.butt && s.hang <= 0 && s.cool <= 0 && (s.ground || !s.airUsed)) {
      if (move !== 0) p.dir = move;
      s.charge = 0.3;
      s.cool = 0.42;
      if (!s.ground) {
        s.airUsed = true;
        if (!s.diveHint) {
          s.diveHint = true;
          say(s, "horns again. straight down.");
        }
      }
      burst(kit, s, p.x - p.dir * 10, p.y + 8, 5, "=", "#e8e4d8", 120);
      kit.beep(190, 70);
    } else if (input.butt && s.hang <= 0 && !s.ground && s.airUsed && !s.dive && s.coyote <= 0) {
      s.dive = true;
      s.windup = 0.09;
      s.charge = 0;
      s.jumping = false;
      p.vy = 0;
      burst(kit, s, p.x, p.y, 6, "*", "#e8e4d8", 120);
      kit.beep(700, 50);
    }
    if (s.buffer > 0 && s.coyote > 0) {
      p.vy = -430;
      s.jumping = true;
      s.glide = s.slick && Math.abs(p.vx) > 200;
      if (s.carry * p.vx > 0) {
        say(s, "thrown.");
        burst(kit, s, p.x, p.y + 10, 10, "o", "#e4d0a0", 180);
        kit.beep(880, 90);
      }
      if (s.glide) {
        say(s, "far.");
        kit.beep(1200, 80);
      }
      s.buffer = 0;
      s.coyote = 0;
      s.charge = 0;
      s.hang = 0;
      s.ground = false;
      burst(kit, s, p.x, p.y + 14, 4, ".", "#e8e4d8", 90);
      kit.beep(420, 50);
    }


    if (s.fly && s.flaps && s.buffer > 0 && s.coyote <= 0 && !s.ground && s.charge <= 0 && s.hang <= 0 &&
        (p.vy <= 0 || !solid(s, Math.floor(p.x / T), Math.floor((p.y + 45) / T)))) {
      p.vy = -310;
      s.jumping = true;
      s.flaps = false;
      s.buffer = 0;
      burst(kit, s, p.x, p.y - 18, 8, "'", "#e8e4d8", 150);
      say(s, "fly, baby.");
      kit.beep(600, 40);
      kit.beep(900, 60);
    }

    for (const q of s.bells) q.cool = Math.max(0, q.cool - dt);
    s.planks = {};
for (const q of s.stakes) {
if (q.lit >= 0) {
const n = q.c1 - q.c0 + 1;
const before = Math.floor(q.lit * 15);
q.lit += dt;
const now = Math.floor(q.lit * 15);
if (now !== before && now < n) kit.beep(280 + now * 35, 25);
const burnt = Math.max(0, q.lit - BURN_WAIT) * BURN;
for (let i = 0; i < n; i++) {
if (i <= q.lit * 15 && (i + 1) * T > burnt) s.planks[(q.c0 + i) + "," + q.row] = true;
}
if (burnt > 0 && Math.floor(q.lit * 6) !== Math.floor((q.lit - dt) * 6)) {
burst(kit, s, q.c0 * T + burnt, q.row * T, 3, "'", "#e8a050", 120);
kit.beep(90, 20);
}
if (burnt >= n * T) q.lit = -1;
}
if (q.lit < 0 && s.charge > 0 && Math.abs(q.x - p.x - p.dir * 15) < 20 && Math.abs(q.y - p.y) < 26) unroll(kit, s, q);
}
for (const q of s.pans) {
if (q.lit) { q.t += dt; continue; }
if (!s.hinted && Math.abs(q.x - p.x) < 100) { s.hinted = true; say(s, "cold coal. ram it."); }
if (s.charge <= 0 || Math.abs(q.x - p.x - p.dir * 15) >= 20 || Math.abs(q.y - p.y) >= 26) continue;
light(kit, s, q);
}


    if (s.dive && (p.vy < 0 || s.hang > 0)) s.dive = false;

    if (s.hang > 0) {
      s.hang -= dt;
      p.vx = 0;
      p.vy = 0;
      if (s.buffer > 0) {
        s.hang = 0;
        s.buffer = 0;
        s.cool = 0;
        p.dir = s.grip;
        p.vy = -430;
        s.jumping = true;
        burst(kit, s, p.x + p.dir * 10, p.y, 6, "'", "#e6c08a", 140);
        kit.beep(460, 50);
      } else if (move === -s.grip || s.hang <= 0) {
        s.hang = 0;
      } else p.dir = s.grip;
    } else if (s.dive) {
      s.windup -= dt;
      p.vx = 0;
      p.vy = s.windup > 0 ? 0 : 640;
    } else if (s.charge > 0) {
      s.charge -= dt;
      p.vx = p.dir * 300;
      p.vy = 0;
      s.jumping = false;
      const c = Math.floor((p.x + p.dir * 17) / T);
      const r0 = Math.floor((p.y - 14) / T), r1 = Math.floor((p.y + 14) / T);
      for (const b of s.balls) {
        if (b.mode !== 0 || Math.abs(b.x - p.x - p.dir * 17) >= 24 || Math.abs(b.y - p.y) >= 26) continue;
        b.mode = 1;
        b.vx = p.dir * 250;
        s.charge = 0;
        p.vx = 0;
        s.shake = 0.2;
        burst(kit, s, p.x + p.dir * 14, p.y, 8, "*", "#e8e4d8", 200);
        say(s, "go.");
        kit.beep(100, 150);
      }
for (let r = r0; r <= r1; r++) {
if (tileAt(s, c, r) === "H") say(s, "too hard. send a stone.");
if (tileAt(s, c, r) === "W" && s.hang <= 0) {
s.hang = 1.5;
s.grip = p.dir;
s.charge = 0;
s.cool = 0;
s.airUsed = false;
s.jumping = false;
p.x = p.dir > 0 ? c * T - 11.01 : (c + 1) * T + 11.01;
p.vx = 0;
s.shake = Math.max(s.shake, 0.12);
s.stop = 0.05;
burst(kit, s, p.x + p.dir * 12, p.y - 6, 9, "'", "#e6c08a", 180);
say(s, "hooked.");
kit.beep(210, 60);
kit.beep(110, 90);
}
if (tileAt(s, c, r) !== "%") continue;
breakLoose(kit, s, c, r);
s.shake = 0.22;
say(s, "loose.");
kit.beep(90, 140);
}
for (const q of s.bells) {
if (q.cool > 0 || Math.abs(q.x - p.x - p.dir * 15) >= 20 || Math.abs(q.y - p.y) >= 26) continue;
ring(kit, s, q);
}
for (const k of s.kegs) {
if (k.mode !== 0 || Math.abs(k.x - p.x - p.dir * 15) >= 20 || Math.abs(k.y - p.y) >= 26) continue;
k.mode = 1;
k.t = 0.8;
k.vx = p.dir * 250;
k.vy = -200;
s.charge = 0;
p.vx = -p.dir * 90;
s.shake = 0.14;
burst(kit, s, k.x, k.y, 8, "=", "#e8a050", 160);
say(s, "catch.");
kit.beep(150, 90);
}
    } else {
      const target = move * 165;
      const fast = Math.abs(p.vx) > 170 && move !== -Math.sign(p.vx);
      const grip = s.ground ? (s.slick ? (fast ? 130 : 320) : 1500) : (s.glide && fast ? 100 : 1100);
      const acc = grip * dt;
      p.vx += clamp(target - p.vx, -acc, acc);
      p.vy = Math.min(520, p.vy + 1050 * dt);
      if (s.jumping && !input.hold && p.vy < -160) p.vy = -160;
      if (s.fly && !s.ground && input.hold && p.vy > 80 && s.flutter > 0) {
        p.vy = 80;
        const beat = Math.floor(s.flutter * 7);
        s.flutter -= dt;
        if (Math.floor(s.flutter * 7) !== beat) {
          burst(kit, s, p.x, p.y - 20, 1, "'", "#e8e4d8", 80);
          kit.beep(250, 25);
        }
      }
    }

    if (gustOn(s.level, s.t) && !gustOn(s.level, s.t - dt)) kit.beep(260, 220);
    const hint = HINTS[s.level];
    if (hint && !s.hinted && p.x > hint[0]) {
      s.hinted = true;
      say(s, hint[1]);
    }
    const drift = p.vx + s.carry + (!s.ground && !s.dive && gustOn(s.level, s.t) ? 100 : 0);
    p.x += drift * dt;
    let r0 = Math.floor((p.y - 15) / T), r1 = Math.floor((p.y + 14.9) / T);
    if (drift !== 0) {
      const side = drift > 0 ? 1 : -1;
      const c = Math.floor((p.x + side * 11) / T);
      for (let r = r0; r <= r1; r++) {
        if (solid(s, c, r)) {
          p.x = side > 0 ? c * T - 11.01 : (c + 1) * T + 11.01;
          p.vx = 0;
          s.charge = 0;
          break;
        }
      }
    }
    const fallSpeed = p.vy;
    const prevY = p.y;
    p.y += p.vy * dt;
    const c0 = Math.floor((p.x - 11) / T), c1 = Math.floor((p.x + 10.9) / T);
    if (p.vy > 0) {
      const r = Math.floor((p.y + 15) / T);
      if (solid(s, c0, r) || solid(s, c1, r)) {
        p.y = r * T - 15;
        p.vy = 0;
        s.jumping = false;
      }
    } else if (p.vy < 0) {
      const r = Math.floor((p.y - 15) / T);
      if (solid(s, c0, r) || solid(s, c1, r)) {
        p.y = (r + 1) * T + 15;
        p.vy = 0;
      }
    }
for (const b of s.bubbles) {
if (b.t > 0) { b.t -= dt; continue; }
const dx = Math.abs(b.x - p.x);
const landed = p.vy > 0 && dx < 28 && prevY + 15 <= b.y + 6 && p.y + 15 >= b.y;
if (!landed && !(s.charge > 0 && dx < 34 && Math.abs(b.y + 8 - p.y) < 30)) continue;
if (!b.used) { b.used = true; s.score += 10; }
burst(kit, s, b.x, b.y + 10, 16, "o", "#bfe6f2", 260);
b.t = 1;
if (landed) {
p.y = b.y - 15;
p.vy = s.dive ? -690 : -620;
s.dive = s.jumping = s.airUsed = false;
s.charge = s.coyote = 0;
s.squash = 0.22;
kit.beep(900, 90);
} else kit.beep(1300, 40);
}
    let onPump = -1;
    for (let i = 0; i < s.pumps.length; i++) {
      const u = s.pumps[i];
      const left = u.c * T, top = u.floor - u.h;
      if (p.x + 11 <= left || p.x - 11 >= left + 48 || p.y - 15 >= u.floor) continue;
      if (p.vy >= 0 && prevY + 15 <= top + 1 && p.y + 15 >= top) {
        p.y = top - 15;
        p.vy = 0;
        s.jumping = false;
        onPump = i;
        if (u.mode === 0) wake(kit, s, u);
      } else if (p.y + 15 > top + 1) {
        if (s.charge > 0 && u.mode === 0) wake(kit, s, u);
        p.x = p.x < left + 24 ? left - 11.01 : left + 59.01;
        p.vx = 0;
        s.charge = 0;
      }
    }
    s.ride = onPump;
    let onSled = -1;
    for (let i = 0; i < s.sleds.length; i++) {
      const q = s.sleds[i];
      if (p.x + 11 <= q.x || p.x - 11 >= q.x + 96) continue;
      if (p.vy >= 0 && prevY + 15 <= q.y + 1 && p.y + 15 >= q.y) {
        p.y = q.y - 15;
        p.vy = 0;
        s.jumping = false;
        onSled = i;
      }
    }
    s.sled = onSled;
    const under = Math.floor((p.y + 16) / T);
    const was = s.ground;
    s.ground = p.vy >= 0 && (onPump >= 0 || onSled >= 0 || solid(s, c0, under) || solid(s, c1, under));
    if (s.dive && s.ground) slam(kit, s);
    if (s.ground) {
      s.airUsed = false;
      s.glide = false;
      s.flaps = true;
      s.flutter = 1.1;
      s.slick = tileAt(s, c0, under) === "I" || tileAt(s, c1, under) === "I";
      const left = tileAt(s, c0, under), right = tileAt(s, c1, under);
      s.carry = left === ">" || right === ">" ? 90 : left === "<" || right === "<" ? -90 : 0;
      if (s.carry !== 0 && Math.floor(s.t * 8) !== Math.floor((s.t - dt) * 8)) {
        burst(kit, s, p.x, p.y + 14, 2, ".", "#e4d0a0", 90);
        kit.beep(s.carry > 0 ? 120 : 80, 15);
      }
      if (!was && fallSpeed > 220) {
        burst(kit, s, p.x, p.y + 14, 7, ".", "#e8e4d8", 140);
        s.shake = Math.max(s.shake, 0.08);
        s.squash = 0.22;
        kit.beep(150, 35);

      }
      if (onSled >= 0) {
        const q = s.sleds[onSled];
        if (s.charge > 0 && p.x > q.x && p.x < q.x + 96) {
          if (q.v === 0 && q.x < q.x1) {
            q.v = q.speed;
            say(s, "push off.");
            burst(kit, s, q.x, q.y + 8, 10, "=", "#e8e4d8", 200);
            kit.beep(240, 70);
            kit.beep(480, 110);
          }
          if (q.v > 0 && q.x < q.x1 - 40) {
            s.charge = 0;
            p.vx = 0;
          }
        }
        s.carry = q.v;
      }
      for (const c of [c0, c1]) {
        const k = c + "," + under;
        if (tileAt(s, c, under) === "~" && s.crumb[k] === undefined) s.crumb[k] = 0.6;
      }
    }

    for (const k in s.crumb) {
      s.crumb[k] -= dt;
      if (s.crumb[k] <= 0) {
        const at = k.split(",");
        delete s.crumb[k];
        s.gone[k] = 3;
        burst(kit, s, Number(at[0]) * T + 12, Number(at[1]) * T + 8, 5, "~", "#a9a594", 120);
      }
    }
    for (const k in s.gone) {
      s.gone[k] -= dt;
      if (s.gone[k] <= 0) {
        const at = k.split(",");
        if (Math.abs(p.x - Number(at[0]) * T - 12) > 30 || Math.abs(p.y - Number(at[1]) * T - 12) > 34) delete s.gone[k];
      }
    }
const paced = Math.floor(s.anim * 5.5);
s.anim += Math.abs(p.vx) * dt / 165;
if (s.ground && Math.abs(p.vx) > 100 && Math.floor(s.anim * 5.5) !== paced) kit.beep(s.slick ? 600 : 90, 14);


    r0 = Math.floor((p.y - 12) / T);
    r1 = Math.floor((p.y + 14) / T);
    for (let r = r0; r <= r1; r++) {
      for (let c = Math.floor((p.x - 8) / T); c <= Math.floor((p.x + 8) / T); c++) {
        if (tileAt(s, c, r) === "^" && p.y + 15 > r * T + 12) die(kit, s);
      }
    }
    if (p.y > ROWS * T - 16) {
      p.y = ROWS * T - 16;
      die(kit, s);
    }

    if (s.level === 11) {
      if (!s.hinted && p.x > 150) {
        s.hinted = true;
        say(s, "the sea is coming. climb.");
      }
      for (const q of s.drains) {
        if (q.used || s.charge <= 0 || Math.abs(q.x - p.x - p.dir * 15) >= 20 || Math.abs(q.y - p.y) >= 26) continue;
        q.used = true;
        s.tideHold = 3;
        s.tide = Math.min(528, s.tide + 48);
        s.score += 25;
        s.shake = 0.3;
        s.stop = 0.1;
        burst(kit, s, q.x, q.y, 18, "~", "#8ca3ba", 300);
        say(s, "drink that.");
        kit.beep(300, 80);
        kit.beep(150, 150);
        kit.beep(75, 260);
      }
      if (s.tideHold > 0) s.tideHold -= dt;
      else {
        s.tide = Math.max(TIDE_TOP, s.tide - 17 * dt);
        if (Math.floor(s.t / 1.1) !== Math.floor((s.t - dt) / 1.1)) kit.beep(s.tide - p.y < 80 ? 130 : 65, 90);
      }
      if (p.y + 10 > s.tide) die(kit, s);
    }

for (const b of s.balls) {
if (b.mode === 0) {
if (!s.hinted && Math.abs(b.x - p.x) < 80) { s.hinted = true; say(s, "a loose stone. ram it."); }
} else if (b.mode === 1) {
const dir = b.vx > 0 ? 1 : -1;
const before = Math.floor(b.spin / 30);
b.x += b.vx * dt;
b.spin += Math.abs(b.vx) * dt;
if (Math.floor(b.spin / 30) !== before) {
burst(kit, s, b.x, b.y + 22, 2, ".", "#a9a594", 90);
kit.beep(70, 30);
}
const c = Math.floor((b.x + dir * 24) / T), r = b.y / T - 1;
for (const f of s.foes) {
if (f.out || Math.abs(f.x - b.x) > 30 || Math.abs(f.y - b.y - 11) > 28) continue;
f.out = true;
f.vx = dir * 220;
f.vy = -340;
s.score += 25;
burst(kit, s, f.x, f.y, 12, "*", "#e8e4d8", 260);
say(s, "flat.");
}
if (tileAt(s, c, r) === "H" || tileAt(s, c, r + 1) === "H") {
for (let k = c; tileAt(s, k, r + 1) === "H"; k += dir) {
for (let q = 0; q < ROWS; q++) {
if (tileAt(s, k, q) !== "H") continue;
s.gone[k + "," + q] = 1000000;
burst(kit, s, k * T + 12, q * T + 12, 3, "#", "#cbbfe0", 260);
}
}
b.mode = 4;
s.score += 40;
s.shake = 0.4;
say(s, "the wall had opinions.");
s.stop = 0.12;
kit.beep(60, 300);
} else if (solid(s, c, r) || solid(s, c, r + 1)) {
b.mode = 3;
b.t = 1.2;
s.shake = 0.18;
burst(kit, s, b.x, b.y, 16, "@", "#b9b3a0", 240);
kit.beep(80, 120);
} else if (b.sink && dir > 0 && b.x >= b.sink) {
b.x = b.sink;
b.mode = 2;
b.vy = 0;
}
} else if (b.mode === 2) {
b.vy += 1050 * dt;
b.y += b.vy * dt;
if (b.y >= b.rest) {
b.y = b.rest;
b.mode = 5;
const bc = b.x / T - 1, br = b.y / T - 1;
s.plugs[bc + "," + br] = true;
s.plugs[(bc + 1) + "," + br] = true;
s.plugs[bc + "," + (br + 1)] = true;
s.plugs[(bc + 1) + "," + (br + 1)] = true;
if (Math.abs(p.x - b.x) < 35 && Math.abs(p.y - b.y) < 39) { p.y = br * T - 15; p.vy = 0; }
s.score += 20;
s.shake = 0.3;
burst(kit, s, b.x, b.y - 24, 14, ".", "#e8e4d8", 220);
say(s, "my road now.");
kit.beep(70, 220);
}
} else if (b.mode === 3) {
b.t -= dt;
if (b.t <= 0 && (Math.abs(p.x - b.hx) > 40 || Math.abs(p.y - b.hy) > 42)) {
b.mode = 0;
b.x = b.hx;
b.y = b.hy;
burst(kit, s, b.x, b.y, 8, ".", "#e8e4d8", 120);
}
}
}

for (const k of s.kegs) {
if (k.mode === 0) {
if (s.level === 0 && !s.kegHint && Math.abs(k.x - p.x) < 90) {
s.kegHint = true;
say(s, "powder. ram it.");
}
} else if (k.mode === 1) {
k.t -= dt;
k.vy += 900 * dt;
k.x += k.vx * dt;
k.y += k.vy * dt;
const wall = solid(s, Math.floor((k.x + (k.vx > 0 ? 10 : -10)) / T), Math.floor(k.y / T));
const floor = k.vy > 0 && solid(s, Math.floor(k.x / T), Math.floor((k.y + 11) / T));
const struck = s.foes.some(f => !f.out && Math.abs(f.x - k.x) < 22 && Math.abs(f.y - k.y) < 24) ||
s.birds.some(w => !w.out && Math.abs(w.x - k.x) < 24 && Math.abs(w.y - k.y) < 22);
if (wall || floor || struck || k.t <= 0) boom(kit, s, k);
else if (k.y > ROWS * T) { k.mode = 3; k.t = 3; }
} else if (k.mode === 2) {
k.t -= dt;
if (k.t <= 0) { k.mode = 3; k.t = 3; }
} else {
k.t -= dt;
if (k.t <= 0 && Math.abs(p.x - k.hx) > 50) {
k.mode = 0;
k.x = k.hx;
k.y = k.hy;
burst(kit, s, k.x, k.y, 6, ".", "#e8a050", 100);
}
}
}



for (const f of s.foes) {
if (f.out || Math.abs(f.x - p.x) > 340) continue;
f.ding = Math.max(0, f.ding - dt);
const guard = f.armor > 0 && Math.abs(f.x - p.x) < 130 && Math.abs(f.y - p.y) < 80;
if (guard && !s.shieldHint) {
s.shieldHint = true;
say(s, "a shield. get behind it.");
}
if (f.stun > 0) {
f.stun -= dt;
} else if (f.bot) {
shoot(kit, s, f, p, dt);
} else if (guard) {
if ((p.x - f.x) * f.dir < 0) {
f.turn += dt;
if (f.turn > 0.9) {
f.dir = -f.dir;
f.turn = 0;
kit.beep(220, 40);
}
} else f.turn = 0;
} else {
f.turn = 0;
const ahead = Math.floor((f.x + f.dir * 13) / T);
const row = Math.floor(f.y / T);
const under = tileAt(s, ahead, row + 1);
if (solid(s, ahead, row) || !solid(s, ahead, row + 1) || under === "A" || under === "Z" || under === "R") f.dir = -f.dir;
else f.x += f.dir * Math.min(92, 38 + s.level * 9) * dt;
}
const dx = Math.abs(f.x - p.x), dy = f.y - p.y;
if (s.dive && dx < 24 && dy > -4 && dy < 34) {
f.out = true;
f.vx = p.dir * 120;
f.vy = -260;
s.score += f.armor > 0 ? 50 : 25;
s.shake = 0.25;
s.stop = 0.07;
burst(kit, s, f.x, f.y, 14, "*", "#e8e4d8", 260);
say(s, "from above.");
kit.beep(130, 120);
} else if (s.charge > 0 && dx < 30 && Math.abs(dy) < 28) {
if (f.armor > 0 && (p.x - f.x) * f.dir > 0) {
f.armor--;
f.ding = 0.5;
f.stun = 0.7;
s.charge = 0;
p.vx = -p.dir * 220;
p.vy = -220;
s.jumping = false;
s.shake = 0.25;
s.stop = 0.08;
burst(kit, s, f.x + f.dir * 13, f.y, f.armor ? 8 : 18, f.armor ? "*" : "]", "#a9bdd0", 280);
say(s, f.armor ? "clang. go around." : "shield broke.");
kit.beep(1400, 60);
kit.beep(90, 140);
} else {
say(s, f.armor > 0 ? "the back was open." : "off my ledge.");
if (f.armor > 0) s.score += 25;
f.out = true;
f.vx = p.dir * 310;
f.vy = -200;
s.score += 25;
s.shake = 0.25;
burst(kit, s, f.x, f.y, 12, "*", "#e8e4d8", 260);
s.stop = 0.07;
kit.beep(130, 120);
}
} else if (dx < 20 && Math.abs(dy) < 24) {
if (p.vy > 40 && dy > 10) {
p.vy = -330;
s.jumping = false;
f.stun = 1.6;
kit.beep(300, 60);
} else if (f.stun <= 0) hurt(kit, s);
}
}

    for (const k of s.candles) {
      if (k.mode === 0) {
        if (Math.abs(k.x - p.x) < 120 && p.y > k.y) { k.mode = 1; k.t = 0.5; kit.beep(600, 30); }
      } else if (k.mode === 1) {
        k.t -= dt;
        if (k.t <= 0) { k.mode = 2; k.vy = 150; }
      } else if (k.mode === 2) {
        k.vy = Math.min(440, k.vy + 900 * dt);
        k.y += k.vy * dt;
        const hit = Math.abs(k.x - p.x) < 18 && p.y + 13 > k.y && p.y - 13 < k.y + 44;
        const landed = solid(s, Math.floor(k.x / T), Math.floor((k.y + 44) / T));
        if (hit && s.charge <= 0 && !s.dive) hurt(kit, s);
        if (hit && (s.charge > 0 || s.dive)) { s.score += 15; say(s, "not today."); }
        if (hit || landed || k.y > ROWS * T) {
          burst(kit, s, k.x, k.y + 36, 10, "#", "#d9584a", 220);
          if (Math.abs(k.x - p.x) < 240) { s.shake = Math.max(s.shake, 0.1); kit.beep(80, 60); }
          k.mode = 3;
          k.t = 1.2;
        }
      } else {
        k.t -= dt;
        if (k.t <= 0) { k.mode = 0; k.y = k.y0; }
      }
    }

for (const w of s.birds) {
if (w.out) continue;
if (w.mode === 0) {
w.clock += dt;
w.wait = Math.max(0, w.wait - dt);
w.x = w.hx + Math.sin(w.clock * 1.7) * 24;
w.y = w.hy + Math.sin(w.clock * 3.1) * 6;
const reach = s.level === 0 ? 90 : 120;
if (w.wait <= 0 && (s.level > 0 || s.ground) && Math.abs(w.hx - p.x) < reach && Math.abs(p.y - w.hy) < 170) {
w.mode = 1;
w.t = s.level === 0 ? 0.8 : 0.45;
if (s.level === 0) say(s, "it looks at me. move.");
w.bx = w.x;
w.by = w.y;
w.tx = p.x;
w.ty = p.y;
kit.beep(740, 90);
}
} else if (w.mode === 1) {
w.t -= dt;
if (w.t <= 0) { w.mode = 2; w.t = 0; kit.beep(520, 80); }
} else {
w.t += dt;
const u = Math.min(1, w.t / (s.level === 0 ? 1.7 : 1.3));
const dip = Math.sin(u * Math.PI);
w.x = w.bx + (w.tx - w.bx) * dip;
w.y = w.by + (w.ty - w.by) * dip;
if (u >= 1) { w.mode = 0; w.wait = 1.5; }
}
const dx = Math.abs(w.x - p.x), dy = w.y - p.y;
const horned = s.charge > 0 && dx < 32 && Math.abs(dy) < 30;
const stomped = p.vy > 40 && dx < 22 && dy > 8 && dy < 28;
if (horned || stomped) {
w.out = true;
w.vx = p.dir * (horned ? 240 : 80);
w.vy = horned ? -300 : 60;
if (stomped && !horned) {
p.vy = -330;
s.jumping = false;
s.airUsed = false;
}
s.score += 30;
s.shake = 0.22;
burst(kit, s, w.x, w.y, 14, "v", "#d9584a", 240);
say(s, horned ? "the air is mine too." : "sit down.");
s.stop = 0.07;
kit.beep(240, 110);
} else if (dx < 19 && Math.abs(dy) < 21) {
hurt(kit, s);
}
}

    for (const w of s.wicks) {
      if (w.out) continue;
      const c = s.t % 3.2; // the wick
      w.y = w.floor - wickHigh(c);
      const dx = Math.abs(w.x - p.x), dy = w.y - p.y;
      if (dx < 240 && c >= 1.7 && (s.t - dt) % 3.2 < 1.7) kit.beep(360, 70);
      if (!s.wickHint && dx < 110) {
        s.wickHint = true;
        say(s, "a wick. wait, or cut it.");
      }
      const horned = s.charge > 0 && dx < 30 && p.y - 14 < w.y + 10 && p.y + 14 > w.floor - 170;
      const stomped = p.vy > 40 && dx < 22 && dy > 8 && dy < 28;
      if (horned || stomped) {
        w.out = true;
        w.vy = -160;
        if (!horned) {
          p.vy = -330;
          s.jumping = false;
          s.airUsed = false;
        }
        s.score += 35;
        s.shake = 0.22;
        s.stop = 0.08;
        burst(kit, s, w.x, w.y, 14, "|", "#d9584a", 260);
        say(s, horned ? "snip." : "hang lower.");
        kit.beep(980, 40);
        kit.beep(140, 140);
      } else if (dx < 18 && Math.abs(dy) < 20) {
        hurt(kit, s);
      }
    }

    for (const g of s.grass) {
      if (g.got || s.shield || !s.alive || Math.abs(g.x - p.x) > 20 || Math.abs(g.y - p.y) > 24) continue;
      g.got = true;
      s.shield = true;
      s.score += 5;
      burst(kit, s, g.x, g.y, 12, "\"", "#9ccc65", 180);
      say(s, "goat grass. one bite is free.");
      kit.beep(540, 70);
    }

for (const f of s.fish) {
if (f.out) continue;
const c = fishClock(f, s.t), before = fishClock(f, s.t - dt);
const high = s.level === 0 ? 40 : 52;
f.y = c < 2.1 ? f.lip + 90 : f.lip + 90 - (90 + high) * Math.sin((c - 2.1) / 1.1 * Math.PI);
const dx = Math.abs(f.x - p.x), dy = f.y - p.y;
if (dx < 240 && c >= 1.6 && before < 1.6) kit.beep(170, 60);
if (dx < 300 && c >= 2.1 && before < 2.1) {
burst(kit, s, f.x, f.lip + 14, 9, "~", "#8ca3ba", 180);
kit.beep(450, 50);
}
if (!s.fishHint && dx < 130 && c >= 1.6 && c < 2.1) {
s.fishHint = true;
say(s, "bubbles. on a mountain.");
}
if (c < 2.1) continue;
const horned = s.charge > 0 && dx < 30 && Math.abs(dy) < 28;
const stomped = p.vy > 40 && dx < 22 && dy > 8 && dy < 28;
if (horned || stomped) {
f.out = true;
f.vx = p.dir * (horned ? 260 : 70);
f.vy = horned ? -360 : 80;
if (!horned) {
p.vy = -360;
s.jumping = false;
s.airUsed = false;
}
s.score += 35;
s.shake = 0.22;
s.stop = 0.08;
burst(kit, s, f.x, f.y, 16, "~", "#8ca3ba", 280);
say(s, horned ? "caught one." : "a stepping fish.");
kit.beep(330, 60);
kit.beep(990, 80);
} else if (dx < 17 && Math.abs(dy) < 22) {
hurt(kit, s);
}
}

if (s.level === 12 && s.alive) {
const e = s.echo;
if (!e.awake && p.x > 230) {
e.awake = true;
say(s, "my steps. they follow.");
kit.beep(220, 200);
}
if (e.awake) {
s.trail.push([p.x, p.y, p.dir, s.ground ? 1 : 0]);
while (s.trail.length > LATE) s.trail.shift();
e.off = Math.max(0, e.off - dt);
const before = e.live;
e.live = s.trail.length >= LATE && e.off <= 0;
if (e.live) {
const a = s.trail[0];
e.x = a[0];
e.y = a[1];
e.dir = a[2];
e.ground = a[3];
if (!before) kit.beep(196, 120);
const dx = Math.abs(e.x - p.x), dy = Math.abs(e.y - p.y);
if (dx < 80 && dy < 60 && Math.floor(s.t * 3) !== Math.floor((s.t - dt) * 3)) kit.beep(98, 40);
if ((s.charge > 0 || s.dive) && dx < 30 && dy < 30) {
e.live = false;
e.off = 3.5;
if (!e.paid) {
e.paid = true;
s.score += 30;
}
s.shake = 0.3;
s.stop = 0.1;
burst(kit, s, e.x, e.y, 22, "%", "#d9584a", 300);
say(s, "there is only one of me.");
kit.beep(880, 50);
kit.beep(110, 180);
} else if (dx < 18 && dy < 24 && s.safe <= 0) {
if (s.shield) {
e.live = false;
e.off = 2.5;
}
hurt(kit, s);
}
}
}
}

    for (const h of s.hens) {
      if (h.got) continue;
      const dx = Math.abs(h.x - p.x), dy = Math.abs(h.y - p.y);
      h.run = dx < 80 && dy < 50;
      if (h.run) {
        h.dir = h.x > p.x ? 1 : -1;
        const ahead = Math.floor((h.x + h.dir * 12) / T), row = Math.floor(h.y / T);
        if (!solid(s, ahead, row) && solid(s, ahead, row + 1)) h.x += h.dir * 70 * dt;
      }
      if (!s.henHint && dx < 110 && dy < 60) {
        s.henHint = true;
        say(s, "a chicken. use your horns.");
        kit.beep(700, 40);
      }
      if (s.charge > 0 && dx < 30 && dy < 30) {
        h.got = true;
        s.fly = true;
        s.flaps = true;
        s.flutter = 1.1;
        s.score += 15;
        s.shake = Math.max(s.shake, 0.12);
        burst(kit, s, h.x, h.y, 16, "'", "#e8e4d8", 220);
        say(s, "mine now. jump twice.");
        kit.beep(760, 50);
        kit.beep(520, 90);
      }
    }

for (const b of s.slugs) {
b.t -= dt;
b.x += b.vx * dt;
if (solid(s, Math.floor(b.x / T), Math.floor(b.y / T))) b.t = 0;
const dx = Math.abs(b.x - p.x), dy = Math.abs(b.y - p.y);
if (!b.back && s.charge > 0 && dx < 32 && dy < 28) {
b.back = true;
b.vx = p.dir * 430;
b.t = 1.2;
s.score += 15;
s.stop = 0.09;
say(s, "return to sender.");
kit.beep(1600, 50);
} else if (!b.back && b.t > 0 && dx < 13 && dy < 15) {
b.t = 0;
hurt(kit, s);
}
if (b.back) for (const f of s.foes) {
if (b.t <= 0 || f.out || Math.abs(f.x - b.x) > 16 || Math.abs(f.y - b.y) > 20) continue;
b.t = 0;
f.out = true;
f.vx = b.vx > 0 ? 260 : -260;
f.vy = -300;
s.score += 25;
s.shake = 0.22;
burst(kit, s, f.x, f.y, 12, "*", "#e8e4d8", 260);
kit.beep(130, 110);
}
}
s.slugs = s.slugs.filter(b => b.t > 0);

    const out = a => a.filter(f => f.out).length;
    const downed = out(s.foes) + out(s.birds) + out(s.wicks) + out(s.fish);
    s.chainT = Math.max(0, s.chainT - dt);
    if (downed > s.downed) {
      s.chain = (s.chainT > 0 ? s.chain : 0) + downed - s.downed;
      s.downed = downed;
      s.chainT = 2;
      s.cool = 0;
      s.airUsed = false;
      if (s.chain > 1) {
        s.score += 15 * (s.chain - 1);
        s.shake = Math.max(s.shake, 0.3);
        burst(kit, s, p.x, p.y - 10, 8 + s.chain * 4, "!", "#f4e2b0", 320);
        say(s, "chain x" + s.chain + ". do not stop me.");
        kit.beep(500 + Math.min(6, s.chain) * 180, 120);
      }
    }

for (const q of s.rats) {
if (q.out) continue;
const dx = Math.abs(q.x - p.x), dy = q.y - p.y;
if (dx > 340) continue;
const flee = dx < 90 && Math.abs(dy) < 60;
let goal = null;
for (const t of s.tins) {
if (t.got || t.held || Math.abs(t.y - q.y) > 14 || Math.abs(t.x - q.x) > 130) continue;
if (!goal || Math.abs(t.x - q.x) < Math.abs(goal.x - q.x)) goal = t;
}
q.moving = false;
if (flee || goal) {
q.dir = (flee ? q.x > p.x : goal.x > q.x) ? 1 : -1;
const ahead = Math.floor((q.x + q.dir * 12) / T), row = Math.floor(q.y / T);
if (!solid(s, ahead, row) && solid(s, ahead, row + 1) && tileAt(s, ahead, row) !== "^") {
q.x += q.dir * (flee ? 105 : 60) * dt;
q.moving = true;
}
}
for (let i = 0; i < s.tins.length; i++) {
const t = s.tins[i];
if (t.got || t.held || Math.abs(t.x - q.x) > 10 || Math.abs(t.y - q.y) > 14) continue;
t.held = true;
q.loot.push(i);
kit.beep(1100, 30);
kit.beep(700, 50);
if (!s.ratHint) {
s.ratHint = true;
say(s, "a thief. that tin was mine.");
}
}
const horned = (s.charge > 0 || s.dive) && dx < 30 && Math.abs(dy) < 30;
const shaken = s.slamT > 0 && Math.abs(q.x - s.slamX) < 56 && Math.abs(dy) < 24;
const stomped = p.vy > 40 && dx < 22 && dy > 8 && dy < 30;
if (horned || shaken || stomped) {
q.out = true;
q.vx = p.dir * 220;
q.vy = -320;
if (stomped && !horned) {
p.vy = -330;
s.jumping = false;
s.airUsed = false;
}
s.score += 25;
s.shake = Math.max(s.shake, 0.22);
s.stop = 0.08;
burst(kit, s, q.x, q.y, 10 + q.loot.length * 6, "$", "#c8963c", 300);
say(s, q.loot.length ? "all of it. back." : "thief.");
kit.beep(1500, 50);
kit.beep(200, 110);
for (const i of q.loot) {
s.tins[i].held = false;
gulp(kit, s, s.tins[i]);
}
q.loot = [];
}
}

    for (const t of s.tins) {
      if (t.got || t.held || Math.abs(t.x - p.x) > 20 || Math.abs(t.y - p.y) > 24) continue;
      gulp(kit, s, t);
    }

    if (s.alive && p.x >= s.fx - 10 && p.y < s.fy + 24 && p.y > s.fy - 130) {
      s.won = true;
      s.wonAt = s.t;
      s.score += 100;
      p.vx = 0;
      say(s, "i am here.");
      burst(kit, s, s.fx, s.fy - 20, 30, "*", "#6ea8dc", 300);
      kit.beep(660, 260);
    }
  },

  draw(ctx) {
    const s = this.s, kit = this.kit, p = s.p;
    const cam = camera(s);
    const m = MAPS[s.level];
    const sx = s.shake > 0 ? Math.sin(s.t * 95) * s.shake * 14 : 0;
    const sy = s.shake > 0 ? Math.cos(s.t * 80) * s.shake * 10 : 0;
    ctx.save();
    ctx.fillStyle = "#141413";
    ctx.fillRect(0, 0, 480, 480);
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";

    weather(ctx, s, cam);
    moon(ctx, s);
    ctx.font = "bold 12px monospace";
    ctx.fillStyle = SKY[s.level];
    const off = cam.x * 0.25;
    const first = Math.floor(off / 16);
    for (let i = 0; i < 32; i++) {
      const x = i * 16 - (off % 16);
      const y = 320 - kit.mountain(first + i) * 190 - cam.y * 0.3;
      ctx.fillText("/\\", x, y);
      for (let k = 1; k < 6; k++) ctx.fillText(k % 2 ? ":" : ".", x, y + k * 22);
    }

    ctx.translate(sx - cam.x, sy - cam.y);
    const c0 = Math.floor(cam.x / T), r0 = Math.floor(cam.y / T);
    for (let r = r0; r <= r0 + 20 && r < ROWS; r++) {
      for (let c = c0; c <= c0 + 20 && c < m[0].length; c++) {
        const ch = tileAt(s, c, r);
        const x = c * T + 12, y = r * T + 12;
        if (ch === "#") {
if (!solid(s, c, r - 1) && tileAt(s, c, r - 1) !== "^") {
ctx.fillStyle = ROCKTOP[s.level];
ctx.fillText("===", x, y - 7);
ctx.fillStyle = ROCKIN[s.level];
ctx.fillText("%#%", x, y + 5);
if ((c * 13 + r) % 5 === 0) {
ctx.fillStyle = TUFTCOL[s.level];
ctx.fillText(TUFT[s.level], x, y - 15);
}
} else {
ctx.fillStyle = ROCKIN[s.level];
ctx.fillText((c * 7 + r * 3) % 5 === 0 ? "# ." : " . ", x, y - 5);
ctx.fillText((c + r) % 3 === 0 ? ". #" : " : ", x, y + 7);
}
} else if (ch === "%") {
ctx.fillStyle = "#c99a6b";
ctx.fillText((r + c) % 2 ? "[%/" : "\\8]", x, y - 6);
ctx.fillText((r + c) % 2 ? "/8]" : "[%\\", x, y + 6);
} else if (ch === "~") {
const shaking = s.crumb[c + "," + r] !== undefined;
const j = shaking ? Math.sin(s.t * 70 + c) * 2 : 0;
ctx.fillStyle = shaking ? "#e8a070" : "#cfc9b4";
ctx.fillText("~~~", x + j, y - 7);
ctx.fillStyle = "#77735f";
ctx.fillText("' '", x + j, y + 2);
        } else if (ch === ">" || ch === "<") {
          const roll = Math.floor(s.t * 9) % 3;
          ctx.fillStyle = "#f2e2c4";
          ctx.fillText(ch === ">" ? [">  ", " > ", "  >"][roll] : ["  <", " < ", "<  "][roll], x, y - 8);
          ctx.fillStyle = "#b09a70";
          ctx.fillText(ch === ">" ? ">>>" : "<<<", x, y + 1);
          ctx.fillStyle = "#6e6252";
          ctx.fillText((c + roll) % 2 ? "o.O" : "O.o", x, y + 10);
        } else if (ch === "I") {
          ctx.fillStyle = "#bfe6f2";
          ctx.fillText("===", x, y - 8);
          ctx.fillStyle = "#5f98b0";
          ctx.fillText((c + Math.floor(s.t * 2)) % 7 === 0 ? " * " : " / ", x, y + 1);
          ctx.fillText(c % 2 ? "/  " : "  /", x, y + 9);
        } else if (ch === "R") {
          ctx.fillStyle = "#e4c088";
          ctx.fillText("=#=", x, y - 7);
          ctx.fillStyle = "#8a6a48";
          ctx.fillText("' '", x, y + 2);
        } else if (ch === "W") {
          ctx.fillStyle = tileAt(s, c, r - 1) !== "W" ? "#f0d29a" : "#b07a45";
          ctx.fillText(tileAt(s, c, r - 1) !== "W" ? "=@=" : "|:|", x, y - 6);
          ctx.fillStyle = "#b07a45";
          ctx.fillText((r + c) % 3 === 0 ? "|o|" : "| |", x, y + 6);
        } else if (ch === "H") {
          ctx.fillStyle = "#a89cc4";
          ctx.fillText("[=]", x, y - 6);
          ctx.fillText((r + c) % 2 ? "[#]" : "[+]", x, y + 6);
        } else if (ch === "A" || ch === "Z") {
          ctx.fillStyle = ch === "A" ? "#a8d890" : "#d0aef0";
          ctx.fillText("===", x, y - 7);
          ctx.fillStyle = ch === "A" ? "#7fb069" : "#9a70c0";
          ctx.fillText(ch === "A" ? "[#]" : "{#}", x, y + 5);
        } else if (ch === "a" || ch === "z") {
          ctx.fillStyle = ch === "a" ? "#4a6640" : "#5c4872";
          ctx.fillText(". .", x, y - 7);
          ctx.fillText(". .", x, y + 7);
        } else if (ch === "^") {
          const onRail = s.level === 14 && r < 20;
          if (onRail) {
            ctx.fillStyle = "#7a3a34";
            for (let k = 1; k < 6; k++) ctx.fillText("|", x, r === 16 ? y - k * 12 : y + 8 + k * 12);
          }
          ctx.fillStyle = "#d9584a";
          ctx.fillText(onRail && r === 16 ? "vvv" : "^^^", x, y + 6);
        }
      }
    }


    ctx.fillStyle = "#c8963c";
    for (const q of s.bells) {
      if (Math.abs(q.x - cam.x - 240) > 270) continue;
      const j = q.cool > 0 ? Math.sin(s.t * 40) * q.cool * 10 : 0;
      ctx.fillStyle = "#e8e4d8";
      ctx.fillText("_|_", q.x, q.y - 10);
      ctx.fillStyle = s.flip ? "#d0aef0" : "#a8d890";
      ctx.fillText("/ \\", q.x + j * 0.5, q.y - 1);
      ctx.fillText("(___)", q.x + j, q.y + 6);
      ctx.fillText("o", q.x - j, q.y + 11);
    }



    for (const q of s.stakes) {
      const x0 = q.c0 * T, n = q.c1 - q.c0 + 1, floor = q.row * T;
      if (Math.abs(q.x - cam.x - 240) < 270) {
        ctx.fillStyle = "#e4c088";
        ctx.fillText(q.lit < 0 ? "(@)" : "-o-", q.x, q.y - 7);
        ctx.fillText("|", q.x, q.y + 1);
        ctx.fillText("_|_", q.x, q.y + 8);
        if (q.lit < 0 && Math.floor(s.t * 3) % 2 === 0) {
          ctx.fillStyle = "#f4f0e4";
          ctx.fillText("v", q.x, q.y - 20);
        }
      }
      if (q.lit < 0) {
        ctx.fillStyle = "#5a4a3a";
        for (let i = 0; i < n; i++) ctx.fillText("- -", x0 + i * T + 12, floor + 5);
      } else {
        const burnt = Math.max(0, q.lit - BURN_WAIT) * BURN;
        const flick = Math.floor(s.t * 12) % 2;
        ctx.fillStyle = "#d9584a";
        if (burnt > 0) {
          ctx.fillText(flick ? "^*^" : "*^*", x0 + burnt, floor - 6);
          ctx.fillText(flick ? "%$%" : "$%$", x0 + burnt, floor + 4);
        } else if (flick) ctx.fillText("*", x0, floor - 8);
      }
    }

    for (let i = 0; i < s.sleds.length; i++) {
      const q = s.sleds[i];
      if (q.x1 + 96 < cam.x - 20 || q.x0 > cam.x + 500) continue;
      ctx.fillStyle = "#6e6a5c";
      for (let x = q.x0 + 12; x < q.x1 + 96; x += 24) {
        if (Math.abs(x - cam.x - 240) < 260) ctx.fillText("-+-", x, q.y + 22);
      }
      ctx.fillStyle = "#f4f0e4";
      ctx.fillText("=============", q.x + 48, q.y + 3);
      ctx.fillStyle = "#a9bdd0";
      const wheel = Math.floor(q.x / 8) % 2 ? "o" : "O";
      ctx.fillText("\\_" + wheel + "__TIN__" + wheel + "_/", q.x + 48, q.y + 13);
      if (q.v === 0 && q.x < q.x1 && s.sled === i && Math.floor(s.t * 4) % 2 === 0) {
        ctx.fillStyle = "#6ea8dc";
        ctx.fillText("horns >>", q.x + 48, q.y + 36);
      }
    }

    ctx.fillStyle = "#7fb069";
    for (const u of s.pumps) {
      const x = u.c * T + 24, top = u.floor - u.h;
      if (Math.abs(x - cam.x - 240) > 280) continue;
      const j = u.mode === 1 ? Math.sin(s.t * 80) * 2 : 0;
      ctx.fillText("======", x + j, top + 4);
      for (let y = top + 15; y < u.floor - 4; y += 12) ctx.fillText("|####|", x + j, y);
      if (u.mode === 0 || u.mode === 1) ctx.fillText("^  ^", x + j, top - 7 - (Math.floor(s.t * 3) % 2) * 3);
    }

    ctx.fillStyle = "#c8963c";
    for (const t of s.tins) {
      if (t.got || t.held || Math.abs(t.x - cam.x - 240) > 260) continue;
      const bob = Math.sin(s.t * 4 + t.x) * 2;
      ctx.fillText("_=_", t.x, t.y - 6 + bob);
      ctx.fillText("|$|", t.x, t.y + 4 + bob);
    }

    for (const h of s.hens) {
      if (h.got || Math.abs(h.x - cam.x - 240) > 260) continue;
      const peck = !h.run && Math.floor(s.t * 2) % 3 === 0 ? 4 : 0;
      const hop = h.run ? Math.abs(Math.sin(s.t * 18)) * 4 : 0;
      ctx.fillStyle = "#c8963c";
      ctx.fillText("w", h.x + h.dir * 5, h.y - 12 + peck - hop);
      ctx.fillText(Math.floor(s.t * 10) % 2 && h.run ? "/ \\" : "' '", h.x, h.y + 8);
      ctx.fillStyle = "#f4f0e4";
      ctx.fillText(h.dir > 0 ? "  o>" : "<o  ", h.x, h.y - 5 + peck - hop);
      ctx.fillText(h.dir > 0 ? "=##)" : "(##=", h.x, h.y + 2 - hop);
    }



    for (const q of s.rats) {
      if (q.y > 690 || Math.abs(q.x - cam.x - 240) > 270) continue;
      const run = q.moving && Math.floor(s.t * 12) % 2;
      ctx.fillStyle = "#b9a8c4";
      ctx.fillText(q.dir > 0 ? "  ^ " : " ^  ", q.x, q.y - 7);
      ctx.fillText(q.out ? "~(xx)>" : q.dir > 0 ? "~(&&)o>" : "<o(&&)~", q.x, q.y);
      ctx.fillText(run ? "/ /" : "\" \"", q.x, q.y + 8);
      ctx.fillStyle = "#c8963c";
      for (let i = 0; i < q.loot.length; i++) ctx.fillText("|$|", q.x - q.dir * 4, q.y - 15 - i * 9);
    }

    ctx.fillStyle = "#9ccc65";
    for (const g of s.grass) {
      if (g.got || Math.abs(g.x - cam.x - 240) > 260) continue;
      const sway = Math.sin(s.t * 2.5 + g.x) * 2;
      ctx.fillText("\\ | /", g.x + sway, g.y - 1);
      ctx.fillText("\\\\|//", g.x, g.y + 8);
      if (Math.floor(s.t * 3) % 2 === 0) ctx.fillText("*", g.x + sway, g.y - 11);
    }

    ctx.font = "bold 12px monospace";
    for (const b of s.bubbles) {
      if (Math.abs(b.x - cam.x - 240) > 270) continue;
      if (b.t > 0) {
        ctx.fillStyle = "#586080";
        ctx.fillText("'  .  '", b.x, b.y + 12);
        continue;
      }
      const wob = Math.sin(s.t * 4 + b.x) * 1.5;
      ctx.fillStyle = "#e8f6ff";
      ctx.fillText(".-~~~-.", b.x, b.y + 3);
      ctx.fillStyle = "#8cc8e0";
      ctx.fillText("( °   )", b.x + wob, b.y + 12);
      ctx.fillText("'-...-'", b.x, b.y + 21);
    }

    ctx.fillStyle = "#6ea8dc";
    for (let i = 0; i < 4; i++) ctx.fillText("|", s.fx - 8, s.fy + 4 - i * 12);
    const wave = Math.sin(s.t * 6) * 2;
    if (s.won) ctx.fillText("#GOAT#>", s.fx + 18 + wave, s.fy + 4 - s.raise * 36);
    else ctx.fillText("###>", s.fx + 6 + wave, s.fy - 32);

    ctx.fillStyle = "#d9584a";
    for (const k of s.candles) {
      if (k.mode === 3 || Math.abs(k.x - cam.x - 240) > 260) continue;
      if (k.mode === 1 || k.mode === 2) {
        const col = Math.floor(k.x / T);
        let r = Math.floor((k.y + 44) / T);
        while (r < ROWS && !solid(s, col, r)) r++;
        if (r < ROWS && Math.floor(s.t * 12) % 2 === 0) ctx.fillText(">!<", k.x, r * T - 5);
      }
      const j = k.mode === 1 ? Math.sin(s.t * 90) * 3 : 0;
      ctx.fillText("|", k.x + j, k.y + 2);
      for (let i = 1; i < 4; i++) ctx.fillText("###", k.x + j, k.y + i * 10);
      ctx.fillText("|", k.x + j, k.y + 40);
    }

    for (const b of s.balls) {
      if (b.sink && b.mode < 2 && Math.abs(b.sink - cam.x - 240) < 270) {
        ctx.fillStyle = "#77735f";
        ctx.fillText(":    :", b.sink, b.rest - 14);
        ctx.fillText(":....:", b.sink, b.rest + 8);
      }
      if (b.mode === 3 || b.mode === 4 || Math.abs(b.x - cam.x - 240) > 270) continue;
      const turn = Math.floor(b.spin / 12) % 4;
      ctx.fillStyle = "#b9b3a0";
      ctx.fillText(".@@.", b.x, b.y - 17);
      ctx.fillText(["@%  @@", "@@@% @", "@@  %@", "@ %@@@"][turn], b.x, b.y - 6);
      ctx.fillText(["@@  %@", "@ %@@@", "@%  @@", "@@@% @"][turn], b.x, b.y + 6);
      ctx.fillText("'@@'", b.x, b.y + 17);
    }

    ctx.font = "bold 12px monospace";
    for (const k of s.kegs) {
      if (k.mode === 3 || Math.abs(k.x - cam.x - 240) > 270) continue;
      if (k.mode === 2) {
        const wide = 14 + (0.35 - k.t) * 150;
        ctx.fillStyle = k.t > 0.18 ? "#f4e2b0" : "#e8a050";
        for (let i = 0; i < 12; i++) {
          const a = i * 0.524;
          ctx.fillText(i % 2 ? "#" : "*", k.x + Math.cos(a) * wide, k.y + Math.sin(a) * wide);
        }
        ctx.fillText("BOOM", k.x, k.y);
        continue;
      }
      const spark = Math.floor(s.t * (k.mode === 1 ? 24 : 6)) % 2;
      ctx.fillStyle = "#f4e2b0";
      ctx.fillText(spark ? "*" : "+", k.x + 6, k.y - 14);
      ctx.fillStyle = "#e8a050";
      ctx.fillText("_/", k.x + 1, k.y - 10);
      ctx.fillText("(=!=)", k.x, k.y - 2);
      ctx.fillText("(===)", k.x, k.y + 7);
    }

    ctx.font = "bold 12px monospace";
    for (const w of s.wicks) {
      if (w.y > 690 || Math.abs(w.x - cam.x - 240) > 270) continue;
      const c = s.t % 3.2; // the wick
      const j = !w.out && c > 1.3 && c < 1.7 ? Math.sin(s.t * 90) * 2 : 0;
      ctx.fillStyle = "#8a4a44";
      ctx.fillText("=+=", w.x, w.floor - 170);
      if (!w.out) {
        for (let y = w.floor - 160; y < w.y - 10; y += 10) ctx.fillText("|", w.x + j * (y - w.floor + 170) / 100, y);
      }
      ctx.fillStyle = w.out ? "#8a4a44" : "#d9584a";
      ctx.fillText("/\\|/\\", w.x + j, w.y - 8);
      ctx.fillText(w.out ? "{xx}" : "{oo}", w.x + j, w.y + 1);
      ctx.fillText(Math.floor(s.t * 5) % 2 ? "/ vv \\" : "| vv |", w.x + j, w.y + 9);
    }

    ctx.font = "bold 10px monospace";
    for (const f of s.foes) {
      if (f.y > 690 || Math.abs(f.x - cam.x - 240) > 270) continue;
      const step = Math.floor(s.t * 6) % 2;
      ctx.fillStyle = f.stun > 0 || f.out ? "#8a4a44" : "#d9584a";
      ctx.fillText(f.bot ? (f.t < 0.8 && !f.out ? "(!)" : " . ") : "n___n", f.x, f.y - 11);
      ctx.fillText(f.stun > 0 || f.out ? "(x.x)" : f.bot ? (f.dir > 0 ? "[_o]=-" : "-=[o_]") : f.dir > 0 ? "( oo)" : "(oo )", f.x, f.y - 3);
      ctx.fillText(f.bot ? "[01]" : "(###)", f.x, f.y + 5);
      ctx.fillText(f.bot ? "/ | \\" : step ? "/  \\" : " || ", f.x, f.y + 11);
      if (f.bot && f.t < 0.8 && !f.out && f.stun <= 0) for (let i = 2; i < 10; i++) ctx.fillText("-", f.x + f.dir * i * 18, f.y);
      if (f.armor > 0 && !f.out) {
        const x = f.x + f.dir * 15;
        ctx.font = "bold 12px monospace";
        ctx.fillStyle = f.ding > 0 ? "#f4f0e4" : "#a9bdd0";
        ctx.fillText(f.armor > 1 ? "[]" : "[/", x, f.y - 7);
        ctx.fillText(f.armor > 1 ? "[]" : " ]", x, f.y + 1);
        ctx.fillText(f.armor > 1 ? "[]" : "/]", x, f.y + 9);
        if (f.turn > 0.35) ctx.fillText("?", f.x, f.y - 22);
        if (f.ding > 0) ctx.fillText("CLANG", f.x, f.y - 24);
        ctx.font = "bold 10px monospace";
      }
      if (f.out && f.hot > 0) {
        ctx.fillStyle = "#77735f";
        ctx.fillText("= = =", f.x - (f.vx > 0 ? 32 : -32), f.y);
      }
    }

    ctx.font = "bold 12px monospace";
    for (const f of s.fish) {
      if (f.y > 690 || Math.abs(f.x - cam.x - 240) > 270) continue;
      const c = fishClock(f, s.t);
      if (f.out) {
        ctx.fillStyle = "#8a4a44";
        ctx.fillText(f.vx > 0 ? "><((x>" : "<x))><", f.x, f.y);
        continue;
      }
      ctx.fillStyle = "#8ca3ba";
      ctx.fillText(Math.floor(s.t * 3) % 2 ? "~ ~ ~" : " ~ ~ ", f.x, f.lip + 22);
      ctx.fillStyle = "#d9584a";
      if (c >= 1.6 && c < 2.1) {
        const rise = (c - 1.6) * 30;
        ctx.fillText("o", f.x - 9, f.lip + 16 - rise);
        ctx.fillText(".", f.x + 3, f.lip + 10 - rise);
        ctx.fillText("o", f.x + 11, f.lip + 20 - rise);
        if (Math.floor(s.t * 12) % 2 === 0) ctx.fillText("!", f.x, f.lip - 10);
      } else if (c >= 2.1) {
        const up = c < 2.65;
        const wag = Math.floor(s.t * 14) % 2 ? 2 : -2;
        ctx.fillText(up ? "/^\\" : ">v<", f.x + (up ? 0 : wag), f.y - 13);
        ctx.fillText(up ? "|o|" : "|%|", f.x, f.y - 4);
        ctx.fillText(up ? "|%|" : "|o|", f.x, f.y + 5);
        ctx.fillText(up ? ">^<" : "\\v/", f.x + (up ? wag : 0), f.y + 14);
      }
    }

    for (const w of s.birds) {
      if (w.y > 690 || Math.abs(w.x - cam.x - 240) > 270) continue;
      const j = w.mode === 1 ? Math.sin(s.t * 90) * 3 : 0;
      const flap = w.mode === 2 || Math.floor(s.t * 5) % 2 === 0;
      ctx.fillStyle = w.out ? "#8a4a44" : "#d9584a";
      ctx.fillText(flap ? "\\\\_   _//" : "__     __", w.x + j, w.y - 6);
      ctx.fillText(w.out ? "(x)" : p.x < w.x ? "<o)" : "(o>", w.x + j, w.y + 1);
      ctx.fillText("^^", w.x + j, w.y + 10);
      if (!w.out && w.mode > 0) ctx.fillText(w.mode === 1 && Math.floor(s.t * 10) % 2 ? "> x <" : ">x<", w.tx, w.ty);
    }
for (const b of s.slugs) {
ctx.fillStyle = b.back ? "#f4e2b0" : "#d9584a";
ctx.fillText(b.vx > 0 ? "=@>" : "<@=", b.x, b.y);
}
if (s.level === 6) {
const lamps = [{ x: p.x, y: p.y, r: 108 }, { x: s.fx, y: s.fy - 20, r: 80 }];
for (const q of s.pans) if (q.lit) lamps.push({ x: q.x, y: q.y, r: 60 + Math.min(1, q.t * 2) * 120 + Math.sin(s.t * 9 + q.x) * 4 });
const dark = (x, y) => {
let a = 1;
for (const l of lamps) a = Math.min(a, clamp((Math.hypot(x - l.x, y - l.y) / l.r - 0.6) / 0.4, 0, 1));
return a;
};
const near = q => Math.abs(q.x - cam.x - 240) < 270;
const seen = q => near(q) && dark(q.x, q.y) > 0.5;
ctx.font = "bold 12px monospace";
for (let r = r0 - 1; r <= r0 + 21; r++) {
for (let c = c0 - 1; c <= c0 + 21; c++) {
const x = c * T + 12, y = r * T + 12;
const a = dark(x, y);
if (a < 0.05) continue;
ctx.globalAlpha = a * 0.94;
ctx.fillStyle = "#0b0b0a";
ctx.fillRect(c * T, r * T, T, T);
const ch = tileAt(s, c, r);
ctx.globalAlpha = a;
if (ch === "^") {
ctx.fillStyle = "#8a3a32";
ctx.fillText("^^^", x, y + 6);
} else if ((ch === "#" || ch === "%") && r >= 0 && !solid(s, c, r - 1)) {
ctx.fillStyle = "#6a6454";
ctx.fillText("- -", x, y - 7);
} else if (ch === "%") {
ctx.fillStyle = "#6a523c";
ctx.fillText("/ \\", x, y);
}
ctx.globalAlpha = 1;
}
}
ctx.fillStyle = "#d9584a";
for (const f of s.foes) {
if (!f.out && seen(f)) {
ctx.fillText(f.stun > 0 ? "- -" : "o o", f.x, f.y - 3);
if (f.armor > 0) ctx.fillText("|", f.x + f.dir * 15, f.y + 1);
}
}
for (const w of s.wicks) if (!w.out && seen(w)) ctx.fillText("oo", w.x, w.y + 1);
for (const f of s.fish) {
const c = fishClock(f, s.t);
if (f.out || c < 1.6 || !near(f)) continue;
if (c < 2.1) ctx.fillText("o . o", f.x, f.lip + 12 - (c - 1.6) * 30);
else if (dark(f.x, f.y) > 0.5) ctx.fillText("o", f.x, f.y);
}
ctx.fillStyle = "#c8963c";
for (const t of s.tins) if (!t.got && !t.held && seen(t) && Math.sin(s.t * 3 + t.x) > 0) ctx.fillText("$", t.x, t.y);
for (const q of s.rats) if (!q.out && seen(q)) ctx.fillText(q.loot.length ? "o $" : "o", q.x + q.dir * 6, q.y);
for (const q of s.pans) {
if (!near(q)) continue;
const flick = Math.floor(s.t * 10 + q.x) % 2;
if (q.lit) {
ctx.fillStyle = "#f4e2b0";
ctx.fillText(flick ? " ^ *" : "* ^ ", q.x, q.y - 12);
ctx.fillStyle = "#e8a050";
ctx.fillText(flick ? "(^*^)" : "(*^*)", q.x, q.y - 2);
} else {
ctx.fillStyle = "#a8886a";
ctx.fillText("@@@", q.x, q.y - 1);
ctx.fillStyle = "#e8a050";
if (Math.sin(s.t * 4 + q.x) > 0.4) ctx.fillText(".", q.x + 4, q.y - 8);
}
ctx.fillStyle = "#b9b3a0";
ctx.fillText("\\___/", q.x, q.y + 7);
}
}

    if (s.level === 12) {
      const e = s.echo;
      ctx.font = "bold 12px monospace";
      ctx.fillStyle = "#d9584a";
      for (let i = 12; i < s.trail.length; i += 12) ctx.fillText(".", s.trail[i][0], s.trail[i][1] + 12);
      if (e.live) {
        ctx.save();
        ctx.globalAlpha = 0.4;
        ctx.translate(e.x, e.y);
        if (e.dir < 0) ctx.scale(-1, 1);
        kit.body(ctx, e.ground ? "w" + (Math.floor(s.t * 11) % 4) : "jump", 1.9);
        ctx.restore();
        ctx.fillStyle = "#d9584a";
        for (let i = 0; i < 6; i++) {
          const a = i * 1.047 - s.t * 4;
          ctx.fillText(i % 2 ? "x" : "%", e.x + Math.cos(a) * 18, e.y + Math.sin(a) * 18);
        }
      }
    }

    if (s.charge > 0) {
      ctx.fillStyle = "#e8e4d8";
      ctx.fillText("= = =", p.x - p.dir * 32, p.y - 4);
      ctx.fillText("- - -", p.x - p.dir * 38, p.y + 8);
    }
    ctx.fillStyle = "#e8e4d8";
    if (s.dive) ctx.fillText("| | |", p.x, p.y - 30);

    let pose = "up";
    if (!s.ground) pose = "jump";
    else if (Math.abs(p.vx) > 20) pose = "w" + (Math.floor(s.anim * 11) % 4);
    if (s.charge > 0 && s.alive) {
      ctx.save();
      ctx.globalAlpha = 0.3;
      ctx.translate(p.x - p.dir * 22, p.y);
      if (p.dir < 0) ctx.scale(-1, 1);
      kit.body(ctx, pose, 1.9);
      ctx.restore();
    }
    ctx.save();
    if (s.safe > 0 && Math.floor(s.t * 14) % 2 === 0) ctx.globalAlpha = 0.35;
    const creak = s.hang > 0 && s.hang < 0.6 ? Math.sin(s.t * 80) * 2 : 0;
    const d = s.alive ? 0 : s.t - s.deadAt;
    const toss = Math.min(0, -260 * d + 900 * d * d);
    const low = s.squash;
    ctx.translate(p.x, p.y + low * 16 + creak + toss);
    if (!s.alive) ctx.rotate(-p.dir * Math.min(Math.PI, d * 11));
    else if (s.dive) ctx.rotate(p.dir * 1.1);
    ctx.scale(p.dir < 0 ? -1 - low : 1 + low, 1 - low);
    kit.body(ctx, s.alive ? pose : "jump", 1.9);
    ctx.restore();
    ctx.font = "bold 12px monospace";
    if (!s.alive) {
      ctx.fillStyle = "#f4e2b0";
      for (let i = 0; i < 3; i++) {
        const a = s.t * 5 + i * 2.1;
        ctx.fillText("*", p.x + Math.cos(a) * 18, p.y - 22 + toss + Math.sin(a) * 5);
      }
    }
    if (s.fly) {
      const x = p.x + p.dir * 5, y = p.y - 22 + s.squash * 20;
      const up = !s.ground && Math.floor(s.t * 14) % 2 === 0;
      ctx.font = "bold 12px monospace";
      ctx.fillStyle = "#c8963c";
      ctx.fillText("w", x + p.dir * 5, y - 12);
      ctx.fillStyle = "#f4f0e4";
      ctx.fillText(p.dir > 0 ? "  o>" : "<o  ", x, y - 5);
      ctx.fillText(s.ground ? "(##)" : up ? "\\(#)/" : "/(#)\\", x, y + 3);
    }
    if (s.shield) {
      ctx.font = "bold 12px monospace";
      ctx.fillStyle = "#9ccc65";
      for (let i = 0; i < 3; i++) {
        const a = s.t * 3 + i * 2.1;
        ctx.fillText("\"", p.x + Math.cos(a) * 23, p.y + Math.sin(a) * 19);
      }
    }

    if (s.level === 11) {
      ctx.font = "bold 12px monospace";
      for (const q of s.drains) {
        if (Math.abs(q.x - cam.x - 240) > 270) continue;
        ctx.fillStyle = q.used ? "#5a5850" : "#6ea8dc";
        ctx.fillText(q.used ? "_" : "\\o/", q.x, q.y - 8);
        ctx.fillText("|", q.x, q.y + 1);
        ctx.fillText("[###]", q.x, q.y + 8);
      }
      if (s.tide < cam.y + 490) {
        ctx.globalAlpha = 0.6;
        ctx.fillStyle = "#6a2a26";
        ctx.fillRect(cam.x - 10, s.tide, 500, cam.y + 500 - s.tide);
        ctx.globalAlpha = 1;
        const roll = Math.floor(s.t * 6) % 2;
        ctx.fillStyle = "#d9584a";
        for (let i = 0; i < 12; i++) ctx.fillText((i + roll) % 2 ? "~^~~^~" : "^~~^~~", cam.x + i * 43, s.tide + 2);
        ctx.fillStyle = "#a8443a";
        for (let y = s.tide + 20, k = 0; y < cam.y + 490 && k < 8; y += 22, k++) {
          for (let i = 0; i < 7; i++) ctx.fillText("~   ~", cam.x + i * 80 + (k % 2) * 36 + Math.sin(s.t * 2 + k) * 10, y);
        }
      }
    }

    ctx.font = "bold 12px monospace";
    for (const b of s.bits) {
      ctx.fillStyle = b.col;
      ctx.fillText(b.ch, b.x, b.y);
    }
    if (s.wordT > 0) {
      ctx.fillStyle = "#e8e4d8";
      ctx.fillText(s.words, clamp(p.x, cam.x + 90, cam.x + 390), p.y - (s.fly ? 50 : 34));
    }
    ctx.restore();

    ctx.save();
    ctx.font = "bold 14px monospace";
    ctx.textBaseline = "top";
    ctx.textAlign = "left";
    ctx.fillStyle = "#c8963c";
    ctx.fillText("score " + s.score, 12, 12);
    ctx.font = "bold 12px monospace";
    ctx.fillStyle = s.eaten === s.tins.length ? "#c8963c" : "#8f8b7c";
    ctx.fillText("tins " + s.eaten + "/" + s.tins.length, 12, 32);
    ctx.font = "bold 14px monospace";
    ctx.fillStyle = "#c8963c";
    if (s.shield) {
      ctx.textAlign = "center";
      ctx.fillStyle = "#9ccc65";
      ctx.fillText("\\|/ grass", 240, 12);
    }
    if (s.fly) {
      ctx.textAlign = "center";
      ctx.fillStyle = "#f4f0e4";
      ctx.fillText("chicken: jump again, hold", 240, 32);
    }
    if (s.level === 11) {
      const rows = Math.max(0, Math.floor((s.tide - p.y - 15) / T));
      ctx.textAlign = "center";
      ctx.fillStyle = s.tideHold > 0 ? "#6ea8dc" : "#d9584a";
      ctx.fillText(s.tideHold > 0 ? "tide waits" : "tide " + rows + " below", 240, 32);
    }
    if (s.level === 9) {
      ctx.textAlign = "center";
      ctx.fillStyle = s.flip ? "#d0aef0" : "#a8d890";
      ctx.fillText(s.flip ? "{ violet stands }" : "[ green stands ]", 240, 32);
    }
    if (s.level === 5) {
      const blowing = gustOn(s.level, s.t);
      const soon = !blowing && s.t % 4 >= 1.3;
      ctx.textAlign = "center";
      ctx.fillStyle = blowing ? "#e4eef6" : "#8ca3ba";
      ctx.fillText(blowing ? "wind >>>>>" : soon ? (Math.floor(s.t * 8) % 2 ? "wind >" : "wind  ") : "still air", 240, 32);
    }
    ctx.textAlign = "right";
    ctx.fillStyle = "#6ea8dc";
    ctx.fillText(this.levels[s.level].name, 468, 12);


    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.font = "bold 12px monospace";

    if (s.t < 2.8 && s.alive && !s.won) {
      ctx.globalAlpha = clamp((2.8 - s.t) / 0.5, 0, 1);
      const wide = Math.round(clamp(s.t * 4, 0, 1) * 20);
      ctx.fillStyle = "#141413";
      ctx.fillRect(84, 66, 312, 224);
      ledgeMap(ctx, this.kit, 240, 260, 6.5, 84, this.levels.length, s.level, s.level, 0);
      const left = this.levels.length - s.level;
      ctx.fillStyle = "#8f8b7c";
      ctx.fillText(s.level === 0 ? "a ledge is rock you stand on. then own." : left === 1 ? "the highest ledge. for now." : left + " ledges still to take", 240, 278);
      ctx.fillStyle = "#6ea8dc";
      ctx.fillText("=".repeat(wide) + " /\\ " + "=".repeat(wide), 240, 74);
      ctx.fillText("ledge " + (s.level + 1), 240, 92);
      ctx.font = "bold 18px monospace";
      ctx.fillStyle = "#e8e4d8";
      ctx.fillText(this.levels[s.level].name, 240, 114);
      ctx.font = "bold 12px monospace";
      ctx.fillStyle = "#c8963c";
      ctx.fillText("> " + ARRIVE[s.level], 240, 138);
      ctx.globalAlpha = 1;
    }


    if (s.won) {
      const top = p.y - cam.y < 240 ? 290 : 64;
      const reds = s.foes.length + s.birds.length + s.wicks.length + s.fish.length;
      const down = s.foes.filter(f => f.out).length + s.birds.filter(w => w.out).length + s.wicks.filter(w => w.out).length + s.fish.filter(f => f.out).length;
      const clean = s.eaten === s.tins.length;
      ctx.fillStyle = "#141413";
      ctx.fillRect(36, top, 408, 118);
      const hop = clamp((s.t - s.wonAt - 0.8) / 0.7, 0, 1);
      ledgeMap(ctx, this.kit, 370, top + 108, 6, 58, this.levels.length, s.level, s.winT > 0.2 ? s.level + 1 : s.level, hop);
      ctx.fillStyle = "#6ea8dc";
      ctx.fillText("========== ledge taken ==========", 170, top + 12);
      ctx.fillStyle = "#c8963c";
      if (s.winT > 0.2) ctx.fillText("tins eaten   " + s.eaten + " of " + s.tins.length, 170, top + 36);
      ctx.fillStyle = "#d9584a";
      if (s.winT > 0.45) ctx.fillText("red removed  " + down + " of " + reds, 170, top + 56);
      ctx.fillStyle = "#e8e4d8";
      if (s.winT > 0.7) ctx.fillText("seconds      " + Math.ceil(s.wonAt), 170, top + 76);
if (s.winT > 0.95) ctx.fillText(clean && down === reds ? "> nothing left. as intended." : clean ? "> clean plate." : down === reds ? "> the ledge is quiet now." : "> the rest can wait for me.", 170, top + 102);
    }
    ctx.restore();
  },

  info() {
    const s = this.s, p = s.p;
    const cam = camera(s);
    const progress = s.won ? 1 : clamp((p.x - 60) / (s.fx - 60), 0, 1);
    return { alive: s.alive, won: s.won, score: s.score, progress: progress, x: p.x - cam.x, y: p.y - cam.y, wx: p.x, wy: p.y };
  },

  over(level, progress) {
    if (progress > 0.8) return "The flag saw you. It will not mention it. Climb again.";
return [
"Your horns are not decoration.",
"Do not stand under red.",
"It shook. Do not stay.",
"Hit the stone. Let it work.",
"The green candle does not catch.",
"Wait for the wind. Then jump.",
"Ram the coal.",
"Ice keeps your speed. Turn early.",
"Jump, ram, jump.",
"Look down before you ring.",
"Run with the scree. Jump late.",
"Do not stop. Horn the drains.",
"Keep moving, or turn and horn.",
"Ram the stake. Then run.",
"Horn the sled. Jump the low thorns. Sit under the high.",
    "Jump onto the bubble. Walking off is not a plan."
][level];
  }
};
return game;
})();
