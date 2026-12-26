import { useState } from 'react';

import { Button } from '@/components/button';
import { Card } from '@/components/card';
import { IconLine } from '@/components/icon-line';
import { ListCard } from '@/components/list-card';
import { ListRow } from '@/components/list-row';
import { Screen } from '@/components/screen';
import { ThemedText } from '@/components/themed-text';
import { createReport } from '@/core/report/create-report';
import { reportHtml } from '@/core/report/report-html';
import { useLanguage } from '@/i18n/language-context';
import { useFormatDate } from '@/i18n/use-format-time';
import { readingStorage } from '@/services/battery/reading-storage';
import { sharePdf } from '@/services/report/share-pdf';
import { getRuntimeInfo } from '@/services/runtime/get-runtime-info';
import { useAppData } from '@/state/app-data-context';
import { useBattery } from '@/state/battery-context';

export default function ReportScreen() {
  const { t, language } = useLanguage();
  const formatDate = useFormatDate();
  const { analyticsReports, reportedHealth } = useAppData();
  const { tests } = useBattery();
  const [state, setState] = useState<'ready' | 'making' | 'failed'>('ready');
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

  async function share() {
    if (state === 'making') return;
    setState('making');
    try {
      const day = new Date(now).toISOString().slice(0, 10);
      await sharePdf(reportHtml(report, language), `Battspan-${day}.pdf`);
      setState('ready');
    } catch {
      setState('failed');
    }
  }

  return (
    <Screen
      title={report.title}
      subtitle={report.subtitle}
      footer={
        <>
          {state === 'failed' ? (
            <ThemedText color="danger" accessibilityLiveRegion="polite">
              {t.report.failed}
            </ThemedText>
          ) : null}
          <Button
            label={state === 'making' ? t.report.making : t.report.share}
            onPress={share}
          />
        </>
      }>
      <Card background="neutral" border={report.status.tone ?? 'neutral'}>
        <ThemedText variant="title" color={report.status.tone}>
          {report.status.title}
        </ThemedText>
        <ThemedText>{report.status.body}</ThemedText>
        <ThemedText variant="caption" color="textSecondary">
          {report.status.confidence}
        </ThemedText>
      </Card>

      {report.sections.map((section) => (
        <ReportSectionView key={section.title} {...section} />
      ))}

      {report.footer.map((text) => (
        <ThemedText key={text} variant="caption" color="textSecondary">
          {text}
        </ThemedText>
      ))}
      <IconLine icon="shield" color="success" body={t.report.privacy} />
    </Screen>
  );
}

type SectionProps = ReturnType<typeof createReport>['sections'][number];

function ReportSectionView({ title, rows, notes, items }: SectionProps) {
  return (
    <>
      <ThemedText variant="heading">{title}</ThemedText>
      {rows?.length ? (
        <ListCard>
          {rows.map((row, index) => (
            <ListRow
              key={`${row.label}-${index}`}
              isFirst={index === 0}
              title={row.label}
              detail={row.detail}
              value={row.value}
              valueColor={row.tone}
            />
          ))}
        </ListCard>
      ) : null}
      {items ? (
        <Card>
          {items.map((item) => (
            <IconLine key={item} icon="dash" color="textSecondary" body={item} />
          ))}
        </Card>
      ) : null}
      {notes?.map((note) => (
        <ThemedText key={note} color="textSecondary">
          {note}
        </ThemedText>
      ))}
    </>
  );
}
