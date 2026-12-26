import { Redirect, useLocalSearchParams, useRouter } from 'expo-router';

import { Button } from '@/components/button';
import { Card } from '@/components/card';
import { IconLine } from '@/components/icon-line';
import { Screen } from '@/components/screen';
import { ThemedText } from '@/components/themed-text';
import { isTestKind, LOWEST_START } from '@/core/battery/battery-test';
import { useLanguage } from '@/i18n/language-context';
import { useBattery } from '@/state/battery-context';

export default function TestPrepareScreen() {
  const { kind } = useLocalSearchParams<{ kind: string }>();
  const { t } = useLanguage();
  const router = useRouter();
  const { latest, activeTest, startTest } = useBattery();
  const { prepare } = t;

  if (activeTest) return <Redirect href="/test-run" />;
  if (!isTestKind(kind)) return <Redirect href="/tests" />;

  const checks = [
    {
      isReady: latest?.state === 'unplugged',
      text: latest?.state === 'unplugged' ? prepare.unplugged : prepare.unplug,
    },
    {
      isReady: latest !== null && latest.level >= LOWEST_START,
      text: latest
        ? prepare.level(latest.level, LOWEST_START)
        : `${t.monitoring.now} ${t.battery.unknown}`,
    },
  ];
  const canStart = checks.every((check) => check.isReady);

  return (
    <Screen
      title={t.tests.kinds[kind].name}
      subtitle={prepare.workload[kind]}
      footer={
        canStart ? (
          <Button
            label={prepare.start}
            onPress={() => {
              startTest(kind);
              router.replace('/test-run');
            }}
          />
        ) : (
          <ThemedText color="textSecondary">{prepare.notReady}</ThemedText>
        )
      }>
      <Card>
        <ThemedText variant="heading">{prepare.neededTitle}</ThemedText>
        {checks.map((check) => (
          <IconLine
            key={check.text}
            icon={check.isReady ? 'check' : 'warning'}
            color={check.isReady ? 'success' : 'warning'}
            body={check.text}
          />
        ))}
      </Card>
      <Card>
        <ThemedText variant="heading">{prepare.adviceTitle}</ThemedText>
        {prepare.advice.map((item) => (
          <IconLine key={item} icon="dash" color="textSecondary" body={item} />
        ))}
      </Card>
      <Card>
        <ThemedText variant="heading">{prepare.lengthTitle}</ThemedText>
        <ThemedText>{prepare.length}</ThemedText>
      </Card>
      <Card border="danger">
        <IconLine
          icon="thermometer"
          color="danger"
          title={t.disclaimer.dangerTitle}
          body={t.disclaimer.dangerBody}
        />
      </Card>
    </Screen>
  );
}
