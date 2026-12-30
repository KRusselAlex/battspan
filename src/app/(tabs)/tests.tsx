import { useRouter } from 'expo-router';

import { Button } from '@/components/button';
import { Card } from '@/components/card';
import { InterruptedTestCard } from '@/components/interrupted-test-card';
import { ListCard } from '@/components/list-card';
import { ListRow } from '@/components/list-row';
import { Screen } from '@/components/screen';
import { ThemedText } from '@/components/themed-text';
import { TEST_KINDS, testRate } from '@/core/battery/battery-test';
import { useLanguage } from '@/i18n/language-context';
import { useFormatDate, useFormatTime } from '@/i18n/use-format-time';
import { readingStorage } from '@/services/battery/reading-storage';
import { useBattery } from '@/state/battery-context';

export default function TestsScreen() {
  const { t } = useLanguage();
  const router = useRouter();
  const formatDate = useFormatDate();
  const formatTime = useFormatTime();
  const { activeTest, tests } = useBattery();
  return (
    <Screen title={t.tabs.tests} subtitle={t.tests.intro} isTab>
      <InterruptedTestCard />
      {activeTest ? (
        <Card background="neutral" border="neutral">
          <ThemedText variant="heading">{t.tests.running}</ThemedText>
          <ThemedText>
            {t.tests.kinds[activeTest.kind].name}, {formatTime(activeTest.startedAt)}
          </ThemedText>
          <Button label={t.tests.returnToTest} onPress={() => router.push('/test-run')} />
        </Card>
      ) : (
        <ListCard>
          {TEST_KINDS.map((kind, index) => (
            <ListRow
              key={kind}
              isFirst={index === 0}
              title={t.tests.kinds[kind].name}
              detail={t.tests.kinds[kind].detail}
              href={{ pathname: '/test-prepare', params: { kind } }}
            />
          ))}
        </ListCard>
      )}

      {tests.length > 0 ? (
        <>
          <ThemedText variant="heading">{t.tests.results}</ThemedText>
          <ListCard>
            {tests.map((test, index) => {
              const { rate } = testRate(
                test.kind,
                readingStorage.between(test.startedAt, test.endedAt),
              );
              return (
                <ListRow
                  key={test.startedAt}
                  isFirst={index === 0}
                  title={t.tests.kinds[test.kind].name}
                  detail={`${formatDate(test.startedAt)}, ${formatTime(test.startedAt)}`}
                  value={rate ? t.battery.rate(rate) : t.result.noRate}
                  href={{ pathname: '/test-result', params: { startedAt: test.startedAt } }}
                />
              );
            })}
          </ListCard>
        </>
      ) : null}

      <ThemedText variant="heading">{t.tests.laterTitle}</ThemedText>
      <ListCard>
        {t.tests.later.map((item, index) => (
          <ListRow key={item.name} isFirst={index === 0} title={item.name} detail={item.detail} />
        ))}
      </ListCard>
    </Screen>
  );
}
