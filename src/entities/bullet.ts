import { ctx } from "../canvas";
import type { Vec } from "../types";

export class Bullet {
  pos: Vec;
  vel: Vec = { x: 0, y: -700 };
  r: number = 4;
  alive: boolean = true;

  constructor(position: Vec) {
    this.pos = { ...position };
  }

  update(deltaSeconds: number): void {
    this.pos.y += this.vel.y * deltaSeconds;
    if (this.pos.y < -20) {
      this.alive = false;
    }
  }

  draw(): void {
    ctx.beginPath();
    ctx.arc(this.pos.x, this.pos.y, this.r, 0, Math.PI * 2);
    ctx.fillStyle = "#e8e8e8";
    ctx.fill();
  }
}



