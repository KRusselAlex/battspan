const DEFAULT_START = 70;

export interface HealthScale {
  start: number;
  ticks: number[];
  labels: number[];
}

/** A scale up to 100% that grows downwards when the lowest value would not fit. */
export function healthScale(lowest: number | null): HealthScale {
  const start = Math.min(DEFAULT_START, Math.floor((lowest ?? DEFAULT_START) / 10) * 10);
  const isLong = 100 - start > 50;
  const steps = (size: number) => {
    const values: number[] = [];
    for (let value = 100; value >= start; value -= size) values.unshift(value);
    return values;
  };
  return { start, ticks: steps(isLong ? 5 : 1), labels: steps(isLong ? 20 : 10) };
}
