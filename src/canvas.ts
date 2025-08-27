export const canvas = document.getElementById("game") as HTMLCanvasElement;
export const ctx = canvas.getContext("2d")!;
export const hud = document.getElementById("hud")!;

export const W = canvas.width;
export const H = canvas.height;

export function drawBackground(): void {
  ctx.fillStyle = "#0b0b0b";
  ctx.fillRect(0, 0, W, H);
  ctx.globalAlpha = 0.7;
  for (let i = 0; i < 60; i++) {
    const x = (i * 157 % W) + (performance.now() * 0.02 % W);
    const y = (i * 97 % H);
    ctx.fillStyle = i % 7 === 0 ? "#555" : "#222";
    ctx.fillRect(x % W, (y + (i * 3)) % H, 2, 2);
  }
  ctx.globalAlpha = 1;
}



