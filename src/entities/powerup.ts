import { ctx, W, H } from "../canvas";
import { randomInRange } from "../utils";
import type { Vec } from "../types";

export type PowerupKind = "rapid" | "spread" | "shield";

export class Powerup {
  kind: PowerupKind;
  pos: Vec = { x: randomInRange(40, W - 40), y: -20 };
  vel: Vec = { x: randomInRange(-40, 40), y: randomInRange(60, 120) };
  r: number = 10;
  alive: boolean = true;

  constructor(kind?: PowerupKind) {
    const kinds: PowerupKind[] = ["rapid", "spread", "shield"];
    this.kind = kind ?? kinds[Math.floor(Math.random() * kinds.length)];
  }

  update(deltaSeconds: number): void {
    this.pos.x += this.vel.x * deltaSeconds;
    this.pos.y += this.vel.y * deltaSeconds;
    if (this.pos.x < this.r || this.pos.x > W - this.r) this.vel.x *= -1;
    if (this.pos.y > H + 30) this.alive = false;
  }

  draw(): void {
    ctx.beginPath();
    ctx.arc(this.pos.x, this.pos.y, this.r, 0, Math.PI * 2);
    ctx.fillStyle = this.kind === "rapid" ? "#ffd166" : this.kind === "spread" ? "#06d6a0" : "#5e60ce";
    ctx.fill();
  }
}



