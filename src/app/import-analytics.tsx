import { useRouter } from 'expo-router';
import { useState } from 'react';

import { Button } from '@/components/button';
import { Card } from '@/components/card';
import { IconLine } from '@/components/icon-line';
import { ListCard } from '@/components/list-card';
import { ListRow } from '@/components/list-row';
import { Screen } from '@/components/screen';
import { ThemedText } from '@/components/themed-text';
import { parseAnalytics } from '@/core/analytics/parse-analytics';
import { useLanguage } from '@/i18n/language-context';
import { pickTextFile } from '@/services/analytics/pick-text-file';
import { useAppData } from '@/state/app-data-context';

type State = 'ready' | 'reading' | 'noBattery' | 'unreadable';

export default function ImportAnalyticsScreen() {
  const { t } = useLanguage();
  const router = useRouter();
  const { saveAnalyticsReport } = useAppData();
  const [state, setState] = useState<State>('ready');
  const { importFile } = t;

  async function chooseFile() {
    // The picker opens once at a time.
    if (state === 'reading') return;
    setState('reading');
    try {
      const text = await pickTextFile();
      if (text === null) return setState('ready');
      const report = parseAnalytics(text);
      if (!report) return setState('noBattery');
      const importedAt = saveAnalyticsReport(report);
      router.replace({ pathname: '/analytics-report', params: { importedAt } });
    } catch {
      setState('unreadable');
    }
  }

  return (
    <Screen
      title={importFile.title}
      subtitle={importFile.subtitle}
      footer={
        <Button
          label={state === 'reading' ? importFile.reading : importFile.choose}
          onPress={chooseFile}
        />
      }>
      {state === 'noBattery' || state === 'unreadable' ? (
        <Card background="warningBackground" border="warningBackground">
          <IconLine
            icon="warning"
            color="warning"
            title={importFile.errors[state].title}
            body={importFile.errors[state].body}
          />
        </Card>
      ) : null}
      <ListCard>
        {importFile.steps.map((step, index) => (
          <ListRow key={step} isFirst={index === 0} title={`${index + 1}. ${step}`} />
        ))}
      </ListCard>
      <Card>
        <ThemedText variant="heading">{importFile.noFileTitle}</ThemedText>
        <ThemedText color="textSecondary">{importFile.noFile}</ThemedText>
      </Card>
      <Card>
        <IconLine
          icon="shield"
          color="success"
          title={importFile.privateTitle}
          body={importFile.private}
        />
      </Card>
    </Screen>
  );
}
