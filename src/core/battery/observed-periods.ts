import { isPluggedIn, MAX_SPACING, splitReadings, type Reading } from './reading';

export interface ObservedPeriod {
  from: number;
  to: number;
  startLevel: number;
  endLevel: number;
  isCharging: boolean;
  readings: Reading[];
}

/** Stretches when the app was really watching. The time between them is unknown. */
export function observedPeriods(readings: Reading[]): ObservedPeriod[] {
  return splitReadings(readings, (previous, next) => next.at - previous.at > MAX_SPACING).flatMap(
    (stretch) => {
      const parts = splitReadings(
        stretch,
        (previous, next) => isPluggedIn(previous) !== isPluggedIn(next),
      );
      return parts.map((part, index) => {
        // The next part begins where this one ends, so no observed time is lost.
        const end = parts[index + 1]?.[0] ?? part[part.length - 1];
        return {
          from: part[0].at,
          to: end.at,
          startLevel: part[0].level,
          endLevel: end.level,
          isCharging: isPluggedIn(part[0]),
          readings: end === part[part.length - 1] ? part : [...part, end],
        };
      });
    },
  );
}

export function observedTime(readings: Reading[]): number {
  return observedPeriods(readings).reduce((total, { from, to }) => total + to - from, 0);
}
