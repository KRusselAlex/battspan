import { activateKeepAwakeAsync, deactivateKeepAwake } from 'expo-keep-awake';
import { createContext, use, useEffect, useState, type ReactNode } from 'react';

import {
  parseActiveTest,
  parseTests,
  testEndReason,
  type ActiveTest,
  type EndReason,
  type FinishedTest,
  type TestKind,
} from '@/core/battery/battery-test';
import type { Reading } from '@/core/battery/reading';
import { readingStorage } from '@/services/battery/reading-storage';
import { watchBattery } from '@/services/battery/watch-battery';
import { settingsStorage } from '@/services/settings/settings-storage';

const KEEP_AWAKE_TAG = 'battery-test';

interface BatteryContextValue {
  /** The latest look at the battery, saved or not. Null when iOS does not know. */
  latest: Reading | null;
  /** Time of the latest look. Screens use it as "now", so they refresh every minute. */
  now: number;
  isMonitoring: boolean;
  setMonitoring: (isOn: boolean) => void;
  activeTest: ActiveTest | null;
  startTest: (kind: TestKind) => void;
  stopTest: () => void;
  /** Newest first. */
  tests: FinishedTest[];
  removeTest: (startedAt: number) => void;
  removeAllBatteryData: () => void;
}

const BatteryContext = createContext<BatteryContextValue | null>(null);

function saveFinished(test: ActiveTest, endedAt: number, endReason: EndReason): FinishedTest[] {
  // Read again from storage, so that an older list in memory can never overwrite a newer one.
  const saved = parseTests(settingsStorage.get('tests'));
  const tests = [{ ...test, endedAt, endReason }, ...saved];
  settingsStorage.set('tests', JSON.stringify(tests));
  settingsStorage.remove('activeTest');
  return tests;
}

export function BatteryProvider({ children }: { children: ReactNode }) {
  const [latest, setLatest] = useState<Reading | null>(null);
  const [now, setNow] = useState(() => Date.now());
  const [isMonitoring, setMonitoringState] = useState(
    () => settingsStorage.get('monitoring') === 'on',
  );
  const [activeTest, setActiveTest] = useState(() =>
    parseActiveTest(settingsStorage.get('activeTest')),
  );
  const [tests, setTests] = useState(() => parseTests(settingsStorage.get('tests')));

  useEffect(
    () =>
      watchBattery((reading, at) => {
        if (reading && (isMonitoring || activeTest)) readingStorage.add(reading);
        setLatest(reading);
        setNow(at);
        if (!activeTest) return;
        const reason = testEndReason(readingStorage.between(activeTest.startedAt, at));
        if (reason) {
          setTests(saveFinished(activeTest, at, reason));
          setActiveTest(null);
        }
      }),
    [isMonitoring, activeTest],
  );

  useEffect(() => {
    if (!activeTest) return;
    activateKeepAwakeAsync(KEEP_AWAKE_TAG).catch(() => undefined);
    return () => void deactivateKeepAwake(KEEP_AWAKE_TAG).catch(() => undefined);
  }, [activeTest]);

  function setMonitoring(isOn: boolean) {
    settingsStorage.set('monitoring', isOn ? 'on' : 'off');
    setMonitoringState(isOn);
  }

  function startTest(kind: TestKind) {
    const test = { kind, startedAt: Date.now() };
    settingsStorage.set('activeTest', JSON.stringify(test));
    setNow(test.startedAt);
    setActiveTest(test);
  }

  function stopTest() {
    if (!activeTest) return;
    setTests(saveFinished(activeTest, Date.now(), 'stopped'));
    setActiveTest(null);
  }

  function removeTest(startedAt: number) {
    const rest = tests.filter((test) => test.startedAt !== startedAt);
    settingsStorage.set('tests', JSON.stringify(rest));
    setTests(rest);
  }

  /** The caller empties the settings storage. */
  function removeAllBatteryData() {
    readingStorage.removeAll();
    setMonitoringState(false);
    setActiveTest(null);
    setTests([]);
  }

  return (
    <BatteryContext
      value={{
        latest,
        now,
        isMonitoring,
        setMonitoring,
        activeTest,
        startTest,
        stopTest,
        tests,
        removeTest,
        removeAllBatteryData,
      }}>
      {children}
    </BatteryContext>
  );
}

export function useBattery(): BatteryContextValue {
  const value = use(BatteryContext);
  if (!value) throw new Error('useBattery must be used inside BatteryProvider');
  return value;
}
