import { createContext, use, useState, type ReactNode } from 'react';

import type { AnalyticsReport } from '@/core/analytics/parse-analytics';
import { addReport, parseReports, type SavedReport } from '@/core/analytics/saved-reports';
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
  /** Newest first. */
  analyticsReports: SavedReport[];
  /** Returns `importedAt`, which identifies the saved report. */
  saveAnalyticsReport: (report: AnalyticsReport) => number;
  removeAnalyticsReport: (importedAt: number) => void;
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
  const [analyticsReports, setReportsState] = useState(() =>
    parseReports(settingsStorage.get('analyticsReports')),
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

  function storeReports(reports: SavedReport[]) {
    settingsStorage.set('analyticsReports', JSON.stringify(reports));
    setReportsState(reports);
  }

  function saveAnalyticsReport(report: AnalyticsReport): number {
    const importedAt = Date.now();
    storeReports(addReport(analyticsReports, { ...report, importedAt }));
    return importedAt;
  }

  function removeAnalyticsReport(importedAt: number) {
    storeReports(analyticsReports.filter((report) => report.importedAt !== importedAt));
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
    setReportsState([]);
    setIntroductionSeen(false);
  }

  return (
    <AppDataContext
      value={{
        reportedHealth,
        setReportedHealth,
        analyticsReports,
        saveAnalyticsReport,
        removeAnalyticsReport,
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
