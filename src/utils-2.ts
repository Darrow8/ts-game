export function circlesOverlap(
	a: { pos: { x: number; y: number }; r: number },
	b: { pos: { x: number; y: number }; r: number }
  ): boolean {
	return Math.hypot(a.pos.x - b.pos.x, a.pos.y - b.pos.y) < a.r + b.r;
  }
  