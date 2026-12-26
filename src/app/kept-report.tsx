import { Redirect, useLocalSearchParams, useRouter } from 'expo-router';

import { BatteryReportView, SharePdfButton } from '@/components/battery-report-view';
import { IconLine } from '@/components/icon-line';
import { Screen } from '@/components/screen';
import { TextLink } from '@/components/text-link';
import { useLanguage } from '@/i18n/language-context';
import { useAppData } from '@/state/app-data-context';

/** A report from the history, shown as it was. */
export default function KeptReportScreen() {
  const { savedAt } = useLocalSearchParams<{ savedAt: string }>();
  const { t } = useLanguage();
  const router = useRouter();
  const { reportHistory, removeKeptReport } = useAppData();

  const kept = reportHistory.find((item) => String(item.savedAt) === savedAt);
  if (!kept) return <Redirect href="/reports" />;

  const { report, language } = kept;
  return (
    <Screen
      title={report.title}
      subtitle={report.subtitle}
      footer={<SharePdfButton report={report} language={language} madeAt={kept.savedAt} />}>
      <IconLine icon="info" color="textSecondary" body={t.report.keptNote} />
      <BatteryReportView report={report} />
      <TextLink
        label={t.report.remove}
        color="danger"
        onPress={() => {
          router.dismissTo('/reports');
          removeKeptReport(kept.savedAt);
        }}
      />
    </Screen>
  );
}
