export class TurnIterationCounter {
  private count: number;

  constructor(initialCount: number) {
    this.count = initialCount;
  }

  get current(): number {
    return this.count;
  }

  increment(): number {
    this.count++;
    return this.count;
  }
}
