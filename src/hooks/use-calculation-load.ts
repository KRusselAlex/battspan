import { useEffect } from 'react';

import { calculateFor, LOAD_INTERVAL, LOAD_LENGTH } from '@/core/battery/workload';

/** Keeps the processor busy while `isOn`. iOS stops it when the app is not on screen. */
export function useCalculationLoad(isOn: boolean): void {
  useEffect(() => {
    if (!isOn) return;
    const timer = setInterval(
      () => calculateFor(LOAD_LENGTH, () => performance.now()),
      LOAD_INTERVAL,
    );
    return () => clearInterval(timer);
  }, [isOn]);
}
