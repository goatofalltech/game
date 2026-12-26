"use strict";
const game = (() => {
const game = {
  title: "GOAT EATS TIN",
  hello: "Press to jump. Eat the tins. Touch neither the storm nor the rock.",

  start(kit) {
    this.kit = kit;
    this.SKY = 80;
    this.GX = 110;
    this.y = 230;
    this.vy = -150;
    this.t = 0;
    this.scroll = 0;
    this.tins = [];
    this.bits = [];
    this.next = 1.6;
    this.eaten = 0;
    this.score = 0;
    this.alive = true;
    this.shake = 0;
    this.chew = 0;
  },

  ground(px) {
    const ramp = Math.min(1, this.t / 70);
    return 570 - this.kit.mountain((this.scroll + px) / 50) * (120 + 110 * ramp);
  },

  burst(x, y, color, sign, n) {
    for (let i = 0; i < n; i++) {
      this.bits.push({
        x: x, y: y, color: color, sign: sign,
        vx: (this.kit.rand() - 0.5) * 220,
        vy: (this.kit.rand() - 0.7) * 220,
        life: 0.4 + this.kit.rand() * 0.4
      });
    }
    while (this.bits.length > 60) this.bits.shift();
  },

  step(dt, input) {
    if (!this.alive) return;
    this.t += dt;
    const speed = 60 + 60 * Math.min(1, this.t / 90);
    this.scroll += speed * dt;

    if (input.jump) {
      this.vy = -250;
      this.burst(this.GX - 14, this.y + 16, "#e8e6dc", ".", 4);
      this.kit.beep(420, 40);
    }
    this.vy = Math.min(320, this.vy + 620 * dt);
    this.y += this.vy * dt;

    this.next -= dt;
    if (this.next <= 0) {
      const top = this.SKY + 55;
      const bottom = this.ground(440) - 55;
      this.tins.push({ x: 440, y: top + this.kit.rand() * (bottom - top) });
      this.next = 2.4 + this.kit.rand() * 1.4;
    }

    for (let i = this.tins.length - 1; i >= 0; i--) {
      const c = this.tins[i];
      c.x -= speed * dt;
      if (Math.abs(c.x - this.GX) < 34 && Math.abs(c.y - this.y) < 30) {
        this.tins.splice(i, 1);
        this.eaten += 1;
        this.chew = 0.4;
        this.shake = 0.15;
        this.burst(c.x, c.y, "#c8963c", "*", 10);
        this.kit.beep(880, 70);
      } else if (c.x < -30) {
        this.tins.splice(i, 1);
      }
    }

    for (let i = this.bits.length - 1; i >= 0; i--) {
      const b = this.bits[i];
      b.x += b.vx * dt;
      b.y += b.vy * dt;
      b.vy += 400 * dt;
      b.life -= dt;
      if (b.life <= 0) this.bits.splice(i, 1);
    }

    this.shake = Math.max(0, this.shake - dt);
    this.chew = Math.max(0, this.chew - dt);
    this.score = Math.floor(this.t) + this.eaten * 5;

    const zap = this.y - 15 <= this.SKY;
    let rock = false;
    for (let dx = -17; dx <= 17; dx += 17) {
      if (this.y + 15 >= this.ground(this.GX + dx)) rock = true;
    }
    if (zap || rock) {
      this.alive = false;
      this.shake = 0.2;
      this.burst(this.GX, this.y, zap ? "#6ea8dc" : "#9a8570", zap ? "$" : "#", 24);
      this.kit.beep(110, 220);
    }
  },

  draw(ctx) {
    ctx.save();
    ctx.fillStyle = "#141413";
    ctx.fillRect(0, 0, 400, 600);
    if (this.shake > 0) ctx.translate(Math.sin(this.shake * 90) * 4, Math.cos(this.shake * 70) * 4);
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";

    ctx.font = "bold 12px monospace";
    ctx.fillStyle = "#35506a";
    for (let i = 0; i < 30; i++) {
      const sx = ((i * 137 - this.scroll * 0.2) % 400 + 400) % 400;
      ctx.fillText(".", sx, 110 + (i * 89) % 300);
    }

    const flick = Math.floor(this.t * 8);
    ctx.font = "bold 14px monospace";
    for (let col = 0; col < 40; col++) {
      const x = col * 10 + 5;
      for (let row = 0; row < 5; row++) {
        const k = (col * 7 + row * 3 + flick) % 11;
        ctx.fillStyle = k === 0 ? "#e8e6dc" : (row < 3 ? "#3f6488" : "#6ea8dc");
        ctx.fillText(k < 4 ? "%" : (k < 8 ? "&" : "#"), x, 7 + row * 14);
      }
      ctx.fillStyle = (col + flick) % 9 === 0 ? "#e8e6dc" : "#6ea8dc";
      ctx.fillText((col + flick) % 9 === 0 ? "$" : "V", x, this.SKY - 6);
    }

    for (let col = 0; col < 40; col++) {
      const x = col * 10 + 5;
      const g = this.ground(x);
      ctx.fillStyle = "#c2ab8e";
      ctx.fillText("^", x, g + 6);
      let row = 1;
      for (let y = g + 19; y < 606; y += 13) {
        const k = (col + Math.floor(this.scroll / 10)) * 5 + row * 3;
        ctx.fillStyle = row < 3 ? "#9a8570" : "#5e5045";
        ctx.fillText(k % 7 < 3 ? "#" : (k % 7 < 5 ? "8" : "="), x, y);
        row++;
      }
    }

    ctx.font = "bold 12px monospace";
    for (const c of this.tins) {
      ctx.fillStyle = "#e8e6dc";
      ctx.fillText(".---.", c.x, c.y - 11);
      ctx.fillStyle = "#c8963c";
      ctx.fillText("|TIN|", c.x, c.y);
      ctx.fillStyle = "#e8e6dc";
      ctx.fillText("'---'", c.x, c.y + 11);
    }

    ctx.save();
    ctx.translate(this.GX, this.y);
    ctx.rotate(Math.max(-0.3, Math.min(0.4, this.vy / 800)));
    const pose = this.chew > 0 ? "up" : (this.vy < 0 ? "jump" : "w" + (Math.floor(this.t * 8) % 4));
    this.kit.body(ctx, pose, 2.8);
    ctx.restore();

    ctx.font = "bold 14px monospace";
    for (const b of this.bits) {
      ctx.fillStyle = b.color;
      ctx.fillText(b.sign, b.x, b.y);
    }

    ctx.fillStyle = "#141413";
    ctx.fillRect(160, 96, 80, 42);
    ctx.font = "bold 36px monospace";
    ctx.fillStyle = "#e8e6dc";
    ctx.fillText(String(this.score), 200, 118);
    ctx.restore();
  },

  info() {
    return { alive: this.alive, score: this.score, x: this.GX, y: this.y };
  },

  over(score) {
    if (score < 10) return "The mountain noticed you. Briefly.";
    if (score < 40) return "Adequate. I have eaten tins that lasted longer.";
    return "You climbed well. I would have climbed better. That is simply the case.";
  }
};
return game;
})();
