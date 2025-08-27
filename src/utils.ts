export function randomInRange(minInclusive: number, maxExclusive: number): number {
  return Math.random() * (maxExclusive - minInclusive) + minInclusive;
}



