import { Redirect, useLocalSearchParams, useRouter } from 'expo-router';
import { useState } from 'react';

import { Button } from '@/components/button';
import { IconLine } from '@/components/icon-line';
import { ListCard } from '@/components/list-card';
import { ListRow } from '@/components/list-row';
import { RadioRow } from '@/components/radio-row';
import { Screen } from '@/components/screen';
import { TextLink } from '@/components/text-link';
import { ThemedText } from '@/components/themed-text';
import { INTERRUPTION_CAUSES } from '@/core/battery/battery-test';
import { useLanguage } from '@/i18n/language-context';
import { useFormatDate, useFormatTime } from '@/i18n/use-format-time';
import { readingStorage } from '@/services/battery/reading-storage';
import { useBattery } from '@/state/battery-context';

export default function TestInterruptedScreen() {
  const { startedAt } = useLocalSearchParams<{ startedAt: string }>();
  const { t } = useLanguage();
  const router = useRouter();
  const formatDate = useFormatDate();
  const formatTime = useFormatTime();
  const { tests, answerInterruption, removeTest } = useBattery();
  const { interrupted } = t;

  const test = tests.find((item) => String(item.startedAt) === startedAt);
  const [cause, setCause] = useState(test?.cause);
  if (test?.endReason !== 'interrupted') return <Redirect href="/tests" />;

  const last = readingStorage.between(test.startedAt, test.endedAt).at(-1);
  const at = (time: number) => `${formatDate(time)}, ${formatTime(time)}`;

  return (
    <Screen
      title={interrupted.title}
      subtitle={interrupted.stopped(t.tests.kinds[test.kind].name)}
      footer={
        cause ? (
          <Button
            label={interrupted.save}
            onPress={() => {
              answerInterruption(test.startedAt, cause);
              router.replace({
                pathname: '/test-result',
                params: { startedAt: test.startedAt },
              });
            }}
          />
        ) : (
          <ThemedText color="textSecondary">{interrupted.choose}</ThemedText>
        )
      }>
      <ListCard>
        <ListRow
          isFirst
          title={interrupted.lastReading}
          detail={at(test.endedAt)}
          value={last ? t.percent(last.level) : t.battery.unknown}
        />
        {test.reopenedAt ? (
          <ListRow title={interrupted.reopened} detail={at(test.reopenedAt)} />
        ) : null}
      </ListCard>

      <ThemedText variant="heading">{interrupted.question}</ThemedText>
      <ListCard>
        {INTERRUPTION_CAUSES.map((item, index) => (
          <RadioRow
            key={item}
            isFirst={index === 0}
            label={interrupted.causes[item]}
            isSelected={cause === item}
            onPress={() => setCause(item)}
          />
        ))}
      </ListCard>
      <IconLine icon="info" color="textSecondary" body={interrupted.why} />

      <TextLink
        label={interrupted.discard}
        color="danger"
        onPress={() => {
          router.dismissTo('/tests');
          removeTest(test.startedAt);
        }}
      />
    </Screen>
  );
}
