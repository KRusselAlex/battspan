import { useRouter } from 'expo-router';

import { Button } from '@/components/button';
import { Card } from '@/components/card';
import { IconLine } from '@/components/icon-line';
import { needsAnswer } from '@/core/battery/battery-test';
import { useLanguage } from '@/i18n/language-context';
import { useBattery } from '@/state/battery-context';

/** Shown while a test that stopped early waits for an answer. */
export function InterruptedTestCard() {
  const { t } = useLanguage();
  const router = useRouter();
  const { tests } = useBattery();
  const test = tests.find(needsAnswer);
  if (!test) return null;
  return (
    <Card background="neutral" border="neutral">
      <IconLine
        icon="unknown"
        color="textSecondary"
        title={t.interrupted.title}
        body={t.interrupted.stopped(t.tests.kinds[test.kind].name)}
      />
      <Button
        label={t.interrupted.answer}
        onPress={() =>
          router.push({ pathname: '/test-interrupted', params: { startedAt: test.startedAt } })
        }
      />
    </Card>
  );
}
