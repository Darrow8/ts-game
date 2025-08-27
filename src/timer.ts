export class Timer {
  lastTimestampMs: number = performance.now();
  deltaSeconds: number = 0;

  update(): void {
    const now = performance.now();
    this.deltaSeconds = (now - this.lastTimestampMs) / 1000;
    this.lastTimestampMs = now;
  }
}



