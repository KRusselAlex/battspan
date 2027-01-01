/**
 * The calculation half of the Graphics test: busy for half of every tenth of a second. The pauses
 * keep the screen and the End button responsive. Changing this makes older results incomparable.
 */
export const LOAD_INTERVAL = 100;
export const LOAD_LENGTH = 50;
const ROUNDS = 1000;

/** Calculates until `length` milliseconds have passed. Returns the number of batches done. */
export function calculateFor(length: number, clock: () => number): number {
  const end = clock() + length;
  let value = 1;
  let batches = 0;
  while (clock() < end) {
    for (let round = 0; round < ROUNDS; round++) value = Math.sqrt(value * 1.5 + round);
    batches++;
  }
  // Using the value keeps the calculation from being optimised away.
  return Number.isFinite(value) ? batches : 0;
}
