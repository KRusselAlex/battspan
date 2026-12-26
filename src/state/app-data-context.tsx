import { createContext, use, useState, type ReactNode } from 'react';

import {
  parseStoredHealth,
  serializeHealth,
  type ReportedHealth,
} from '@/core/health/reported-health';
import { useLanguage } from '@/i18n/language-context';
import { settingsStorage } from '@/services/settings/settings-storage';
import { useBattery } from '@/state/battery-context';

interface AppDataContextValue {
  reportedHealth: ReportedHealth | null;
  setReportedHealth: (percent: number | null) => void;
  introductionSeen: boolean;
  finishIntroduction: () => void;
  deleteAllData: () => void;
}

const AppDataContext = createContext<AppDataContextValue | null>(null);

export function AppDataProvider({ children }: { children: ReactNode }) {
  const { setPreference } = useLanguage();
  const { removeAllBatteryData } = useBattery();
  const [reportedHealth, setHealthState] = useState(() =>
    parseStoredHealth(settingsStorage.get('reportedHealth')),
  );
  const [introductionSeen, setIntroductionSeen] = useState(
    () => settingsStorage.get('introductionSeen') === 'yes',
  );

  function setReportedHealth(percent: number | null) {
    if (percent === null) {
      settingsStorage.remove('reportedHealth');
      setHealthState(null);
      return;
    }
    const health = { percent, enteredAt: new Date().toISOString() };
    settingsStorage.set('reportedHealth', serializeHealth(health));
    setHealthState(health);
  }

  function finishIntroduction() {
    settingsStorage.set('introductionSeen', 'yes');
    setIntroductionSeen(true);
  }

  function deleteAllData() {
    // Resetting the language writes to storage, so storage is emptied last.
    setPreference('system');
    removeAllBatteryData();
    settingsStorage.removeAll();
    setHealthState(null);
    setIntroductionSeen(false);
  }

  return (
    <AppDataContext
      value={{
        reportedHealth,
        setReportedHealth,
        introductionSeen,
        finishIntroduction,
        deleteAllData,
      }}>
      {children}
    </AppDataContext>
  );
}

export function useAppData(): AppDataContextValue {
  const value = use(AppDataContext);
  if (!value) throw new Error('useAppData must be used inside AppDataProvider');
  return value;
}
