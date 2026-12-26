import { createContext, use, useState, type ReactNode } from 'react';

import type { AnalyticsReport } from '@/core/analytics/parse-analytics';
import { addReport, parseReports, type SavedReport } from '@/core/analytics/saved-reports';
import {
  parseStoredHealth,
  serializeHealth,
  type ReportedHealth,
} from '@/core/health/reported-health';
import type { BatteryReport } from '@/core/report/create-report';
import { keepReport, parseHistory, type KeptReport } from '@/core/report/report-history';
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
  /** Newest first. */
  reportHistory: KeptReport[];
  keepBatteryReport: (report: BatteryReport, language: string) => void;
  removeKeptReport: (savedAt: number) => void;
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
  const [reportHistory, setHistoryState] = useState(() =>
    parseHistory(settingsStorage.get('reportHistory')),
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

  function storeHistory(history: KeptReport[]) {
    settingsStorage.set('reportHistory', JSON.stringify(history));
    setHistoryState(history);
  }

  function keepBatteryReport(report: BatteryReport, language: string) {
    storeHistory(keepReport(reportHistory, { savedAt: Date.now(), language, report }));
  }

  function removeKeptReport(savedAt: number) {
    storeHistory(reportHistory.filter((kept) => kept.savedAt !== savedAt));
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
    setHistoryState([]);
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
        reportHistory,
        keepBatteryReport,
        removeKeptReport,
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
