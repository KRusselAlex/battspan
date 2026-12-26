import { useState } from 'react';

import { BatteryReportView, SharePdfButton } from '@/components/battery-report-view';
import { Button } from '@/components/button';
import { IconLine } from '@/components/icon-line';
import { Screen } from '@/components/screen';
import { createReport } from '@/core/report/create-report';
import { isKept } from '@/core/report/report-history';
import { useLanguage } from '@/i18n/language-context';
import { useFormatDate } from '@/i18n/use-format-time';
import { readingStorage } from '@/services/battery/reading-storage';
import { getRuntimeInfo } from '@/services/runtime/get-runtime-info';
import { useAppData } from '@/state/app-data-context';
import { useBattery } from '@/state/battery-context';

/** A report made now, from the present data. */
export default function ReportScreen() {
  const { t, language } = useLanguage();
  const formatDate = useFormatDate();
  const { analyticsReports, reportedHealth, reportHistory, keepBatteryReport } = useAppData();
  const { tests } = useBattery();
  const [now] = useState(() => Date.now());

  const { modelName, appVersion } = getRuntimeInfo();
  const report = createReport(
    {
      files: analyticsReports,
      tests: tests.map((test) => ({
        ...test,
        readings: readingStorage.between(test.startedAt, test.endedAt),
      })),
      reportedHealth,
      modelName,
      appVersion,
      now,
    },
    { t, language, formatDate },
  );

  return (
    <Screen
      title={report.title}
      subtitle={report.subtitle}
      footer={
        <>
          <SharePdfButton report={report} language={language} madeAt={now} />
          {isKept(reportHistory, report) ? (
            <IconLine icon="check" color="success" body={t.report.kept} />
          ) : (
            <Button
              kind="secondary"
              label={t.report.keep}
              onPress={() => keepBatteryReport(report, language)}
            />
          )}
        </>
      }>
      <BatteryReportView report={report} />
    </Screen>
  );
}
