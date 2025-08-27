import { ctx, W, H } from "../canvas";
import { clamp } from "../util-3";
import { keys } from "../input";
import type { Vec } from "../types";
import { Bullet } from "./bullet";

export class Player {
  pos: Vec = { x: W * 0.5, y: H * 0.8 };
  vel: Vec = { x: 0, y: 0 };
  speedBase: number = 380;
  speedMultiplier: number = 1;
  r: number = 18;
  hp: number = 1;
  fireCooldownSeconds: number = 0;
  onFire: (bullet: Bullet) => void = () => {};

  // power-ups
  rapidFireTimer: number = 0; // when > 0, fire rate increases
  spreadShotTimer: number = 0; // when > 0, shoot multiple bullets
  shieldTimer: number = 0; // when > 0, one-hit protection

  update(deltaSeconds: number): void {
    let dx = 0;
    let dy = 0;
    if (keys.has("arrowleft") || keys.has("a")) dx -= 1;
    if (keys.has("arrowright") || keys.has("d")) dx += 1;
    if (keys.has("arrowup") || keys.has("w")) dy -= 1;
    if (keys.has("arrowdown") || keys.has("s")) dy += 1;

    if (dx !== 0 || dy !== 0) {
      const magnitude = Math.hypot(dx, dy);
      dx /= magnitude;
      dy /= magnitude;
    }

    const speed = this.speedBase * this.speedMultiplier;
    this.vel.x = dx * speed;
    this.vel.y = dy * speed;

    this.pos.x = clamp(this.pos.x + this.vel.x * deltaSeconds, this.r, W - this.r);
    this.pos.y = clamp(this.pos.y + this.vel.y * deltaSeconds, this.r, H - this.r);

    this.fireCooldownSeconds = Math.max(0, this.fireCooldownSeconds - deltaSeconds);
    this.rapidFireTimer = Math.max(0, this.rapidFireTimer - deltaSeconds);
    this.spreadShotTimer = Math.max(0, this.spreadShotTimer - deltaSeconds);
    this.shieldTimer = Math.max(0, this.shieldTimer - deltaSeconds);

    if (keys.has(" ") && this.fireCooldownSeconds <= 0) {
      const isRapid = this.rapidFireTimer > 0;
      const isSpread = this.spreadShotTimer > 0;
      const cooldown = isRapid ? 0.08 : 0.15;

      if (isSpread) {
        // center
        this.onFire(new Bullet({ x: this.pos.x, y: this.pos.y - this.r }));
        // angled left/right
        const left = new Bullet({ x: this.pos.x, y: this.pos.y - this.r });
        left.vel.x = -220; left.vel.y = -650;
        const right = new Bullet({ x: this.pos.x, y: this.pos.y - this.r });
        right.vel.x = 220; right.vel.y = -650;
        this.onFire(left);
        this.onFire(right);
      } else {
        this.onFire(new Bullet({ x: this.pos.x, y: this.pos.y - this.r }));
      }
      this.fireCooldownSeconds = cooldown;
    }
  }

  draw(): void {
    ctx.save();
    ctx.translate(this.pos.x, this.pos.y);
    ctx.beginPath();
    ctx.moveTo(0, -this.r);
    ctx.lineTo(this.r * 0.7, this.r);
    ctx.lineTo(-this.r * 0.7, this.r);
    ctx.closePath();
    ctx.fillStyle = "#66e3ff";
    ctx.fill();
    ctx.restore();
  }

  applyPowerup(kind: "rapid" | "spread" | "shield"): void {
    switch (kind) {
      case "rapid":
        this.rapidFireTimer = Math.max(this.rapidFireTimer, 7);
        break;
      case "spread":
        this.spreadShotTimer = Math.max(this.spreadShotTimer, 7);
        break;
      case "shield":
        this.shieldTimer = Math.max(this.shieldTimer, 8);
        break;
    }
  }
}


