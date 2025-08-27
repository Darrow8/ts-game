import { ctx, W, H } from "../canvas";
import { randomInRange } from "../utils";
import type { Vec } from "../types";

export class Enemy {
  pos: Vec = { x: randomInRange(40, W - 40), y: -40 };
  vel: Vec;
  r: number;
  alive: boolean = true;

  constructor(difficulty: number) {
    const horizontalSpeed = randomInRange(-60, 60) * (1 + 0.2 * (difficulty - 1));
    const verticalSpeed = randomInRange(120, 220) * (1 + 0.35 * (difficulty - 1));
    this.vel = { x: horizontalSpeed, y: verticalSpeed };
    this.r = randomInRange(14, 26);
  }

  update(deltaSeconds: number): void {
    this.pos.x += this.vel.x * deltaSeconds;
    this.pos.y += this.vel.y * deltaSeconds;
    if (this.pos.x < this.r || this.pos.x > W - this.r) this.vel.x *= -1;
    if (this.pos.y > H + 50) this.alive = false;
  }

  draw(): void {
    ctx.beginPath();
    ctx.arc(this.pos.x, this.pos.y, this.r, 0, Math.PI * 2);
    ctx.fillStyle = "#ff5d5d";
    ctx.fill();
  }
}



