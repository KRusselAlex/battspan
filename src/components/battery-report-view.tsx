import { useState } from 'react';

import { Button } from '@/components/button';
import { Card } from '@/components/card';
import { IconLine } from '@/components/icon-line';
import { ListCard } from '@/components/list-card';
import { ListRow } from '@/components/list-row';
import { ThemedText } from '@/components/themed-text';
import type { BatteryReport, ReportSection } from '@/core/report/create-report';
import { reportHtml } from '@/core/report/report-html';
import { pdfName } from '@/core/report/report-history';
import { useLanguage } from '@/i18n/language-context';
import { sharePdf } from '@/services/report/share-pdf';

/** The body of a report, new or kept. */
export function BatteryReportView({ report }: { report: BatteryReport }) {
  const { t } = useLanguage();
  return (
    <>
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
    </>
  );
}

interface SharePdfButtonProps {
  report: BatteryReport;
  /** The language the report is written in. */
  language: string;
  /** When the report was made: the date in the file name. */
  madeAt: number;
}

export function SharePdfButton({ report, language, madeAt }: SharePdfButtonProps) {
  const { t } = useLanguage();
  const [state, setState] = useState<'ready' | 'making' | 'failed'>('ready');

  async function share() {
    if (state === 'making') return;
    setState('making');
    try {
      await sharePdf(reportHtml(report, language), pdfName(madeAt));
      setState('ready');
    } catch {
      setState('failed');
    }
  }

  return (
    <>
      {state === 'failed' ? (
        <ThemedText color="danger" accessibilityLiveRegion="polite">
          {t.report.failed}
        </ThemedText>
      ) : null}
      <Button label={state === 'making' ? t.report.making : t.report.share} onPress={share} />
    </>
  );
}

function ReportSectionView({ title, rows, notes, items }: ReportSection) {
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
