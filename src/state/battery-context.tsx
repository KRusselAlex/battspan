import { activateKeepAwakeAsync, deactivateKeepAwake } from 'expo-keep-awake';
import { createContext, use, useEffect, useState, type ReactNode } from 'react';

import {
  interruptedTest,
  parseActiveTest,
  parseTests,
  testEndReason,
  type ActiveTest,
  type FinishedTest,
  type InterruptionCause,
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
  answerInterruption: (startedAt: number, cause: InterruptionCause) => void;
  removeTest: (startedAt: number) => void;
  removeAllBatteryData: () => void;
}

const BatteryContext = createContext<BatteryContextValue | null>(null);

function saveFinished(test: FinishedTest): FinishedTest[] {
  // Read again from storage, so that an older list in memory can never overwrite a newer one.
  const saved = parseTests(settingsStorage.get('tests'));
  const tests = [test, ...saved];
  settingsStorage.set('tests', JSON.stringify(tests));
  settingsStorage.remove('activeTest');
  return tests;
}

/** The test to continue after the app starts. An interrupted one is moved to the finished tests. */
function restoreActiveTest(): ActiveTest | null {
  const test = parseActiveTest(settingsStorage.get('activeTest'));
  if (!test) return null;
  const now = Date.now();
  const interrupted = interruptedTest(test, readingStorage.between(test.startedAt, now), now);
  if (!interrupted) return test;
  saveFinished(interrupted);
  return null;
}

export function BatteryProvider({ children }: { children: ReactNode }) {
  const [latest, setLatest] = useState<Reading | null>(null);
  const [now, setNow] = useState(() => Date.now());
  const [isMonitoring, setMonitoringState] = useState(
    () => settingsStorage.get('monitoring') === 'on',
  );
  // Before `tests`, because it can add to them, and before the first look at the battery: after a
  // shutdown the iPhone is often charging, which would end the test as "plugged in".
  const [activeTest, setActiveTest] = useState(restoreActiveTest);
  const [tests, setTests] = useState(() => parseTests(settingsStorage.get('tests')));

  useEffect(
    () =>
      watchBattery((reading, at) => {
        if (reading && (isMonitoring || activeTest)) readingStorage.add(reading);
        setLatest(reading);
        setNow(at);
        if (!activeTest) return;
        const reason = testEndReason(
          activeTest.kind,
          readingStorage.between(activeTest.startedAt, at),
        );
        if (reason) {
          setTests(saveFinished({ ...activeTest, endedAt: at, endReason: reason }));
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
    setTests(saveFinished({ ...activeTest, endedAt: Date.now(), endReason: 'stopped' }));
    setActiveTest(null);
  }

  function storeTests(changed: FinishedTest[]) {
    settingsStorage.set('tests', JSON.stringify(changed));
    setTests(changed);
  }

  function answerInterruption(startedAt: number, cause: InterruptionCause) {
    storeTests(tests.map((test) => (test.startedAt === startedAt ? { ...test, cause } : test)));
  }

  function removeTest(startedAt: number) {
    storeTests(tests.filter((test) => test.startedAt !== startedAt));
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
        answerInterruption,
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
