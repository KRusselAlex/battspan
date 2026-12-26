import { useRouter } from 'expo-router';

import { Button } from '@/components/button';
import { Card } from '@/components/card';
import { IconLine } from '@/components/icon-line';
import { Screen } from '@/components/screen';
import { ThemedText } from '@/components/themed-text';
import { useLanguage } from '@/i18n/language-context';
import { readingStorage } from '@/services/battery/reading-storage';
import { useAppData } from '@/state/app-data-context';
import { useBattery } from '@/state/battery-context';

export default function DeleteAllDataScreen() {
  const { t, preference } = useLanguage();
  const { reportedHealth, analyticsReports, reportHistory, deleteAllData } = useAppData();
  const { tests, activeTest } = useBattery();
  const router = useRouter();
  const hasBatteryData = tests.length > 0 || activeTest !== null || !readingStorage.isEmpty();
  const { deleteAll } = t;
  return (
    <Screen
      title={deleteAll.title}
      subtitle={deleteAll.subtitle}
      footer={
        <>
          {/* The introduction replaces this screen by itself: see the root layout. */}
          <Button kind="danger" label={deleteAll.confirm} onPress={deleteAllData} />
          <Button kind="secondary" label={deleteAll.keep} onPress={() => router.back()} />
        </>
      }>
      <Card>
        <ThemedText variant="heading">{deleteAll.removesTitle}</ThemedText>
        {reportedHealth ? (
          <IconLine icon="trash" color="textSecondary" body={deleteAll.health} />
        ) : null}
        {analyticsReports.length > 0 ? (
          <IconLine icon="trash" color="textSecondary" body={deleteAll.analytics} />
        ) : null}
        {reportHistory.length > 0 ? (
          <IconLine icon="trash" color="textSecondary" body={deleteAll.reports} />
        ) : null}
        {hasBatteryData ? (
          <IconLine icon="trash" color="textSecondary" body={deleteAll.battery} />
        ) : null}
        {preference !== 'system' ? (
          <IconLine icon="trash" color="textSecondary" body={deleteAll.language} />
        ) : null}
        <IconLine icon="trash" color="textSecondary" body={deleteAll.introduction} />
      </Card>
      <ThemedText color="textSecondary">{deleteAll.backup}</ThemedText>
    </Screen>
  );
}
