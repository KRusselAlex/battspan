import {
  addBatteryLevelListener,
  addBatteryStateListener,
  addLowPowerModeListener,
  getPowerStateAsync,
} from 'expo-battery';
import { AppState, Platform } from 'react-native';

import { READING_INTERVAL, toReading, type Reading } from '@/core/battery/reading';

/** Reports every minute and at every change, but only while iOS lets the app run. */
export function watchBattery(onReading: (reading: Reading | null, at: number) => void): () => void {
  let isStopped = false;

  async function read() {
    const power = await getPowerStateAsync().catch(() => null);
    if (isStopped) return;
    const at = Date.now();
    onReading(
      power &&
        toReading(
          { level: power.batteryLevel, state: power.batteryState, lowPower: power.lowPowerMode },
          at,
        ),
      at,
    );
  }

  void read();
  const timer = setInterval(read, READING_INTERVAL);
  const subscriptions = [
    // expo-battery 58 has no change events in browsers: subscribing there throws.
    ...(Platform.OS === 'web'
      ? []
      : [
          addBatteryLevelListener(read),
          addBatteryStateListener(read),
          addLowPowerModeListener(read),
        ]),
    AppState.addEventListener('change', (state) => {
      if (state === 'active') void read();
    }),
  ];
  return () => {
    isStopped = true;
    clearInterval(timer);
    subscriptions.forEach((subscription) => subscription.remove());
  };
}
