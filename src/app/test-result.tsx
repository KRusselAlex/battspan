import { Redirect, useLocalSearchParams, useRouter } from 'expo-router';

import { Card } from '@/components/card';
import { IconLine } from '@/components/icon-line';
import { LevelChart } from '@/components/level-chart';
import { Screen } from '@/components/screen';
import { TextLink } from '@/components/text-link';
import { ThemedText } from '@/components/themed-text';
import { testDirection, testRate } from '@/core/battery/battery-test';
import { observedPeriods, observedTime } from '@/core/battery/observed-periods';
import { MAX_SPACING } from '@/core/battery/reading';
import { formatDuration } from '@/core/format-duration';
import { useLanguage } from '@/i18n/language-context';
import { useFormatDate, useFormatTime } from '@/i18n/use-format-time';
import { readingStorage } from '@/services/battery/reading-storage';
import { useBattery } from '@/state/battery-context';

export default function TestResultScreen() {
  const { startedAt } = useLocalSearchParams<{ startedAt: string }>();
  const { t } = useLanguage();
  const router = useRouter();
  const formatDate = useFormatDate();
  const formatTime = useFormatTime();
  const { tests, removeTest } = useBattery();

  const test = tests.find((item) => String(item.startedAt) === startedAt);
  if (!test) return <Redirect href="/tests" />;

  const readings = readingStorage.between(test.startedAt, test.endedAt);
  const periods = observedPeriods(readings);
  const { changes, rate, quality } = testRate(test.kind, readings);
  const { result } = t;
  const texts = result[testDirection(test.kind)];
  const length = test.endedAt - test.startedAt;
  const away = length - observedTime(readings);
  const first = readings[0];
  const last = readings[readings.length - 1];
  const levels = first && last ? t.battery.change(first.level, last.level) : t.battery.unknown;

  return (
    <Screen
      title={t.tests.kinds[test.kind].name}
      subtitle={`${formatDate(test.startedAt)}, ${formatDuration(length)}`}>
      <Card background="neutral" border="neutral">
        <ThemedText>{texts.rateTitle}</ThemedText>
        <ThemedText variant="screenTitle" accessibilityRole="text">
          {rate ? t.battery.rate(rate) : result.noRate}
        </ThemedText>
        <ThemedText color="textSecondary">
          {quality ? texts.quality[quality] : texts.noRateReason(changes)}
        </ThemedText>
      </Card>

      <Card>
        <ThemedText variant="heading">{levels}</ThemedText>
        <LevelChart
          periods={periods}
          from={test.startedAt}
          to={Math.max(test.endedAt, test.startedAt + 1)}
          timeLabels={[formatTime(test.startedAt), formatTime(test.endedAt)]}
          description={levels}
        />
        <ThemedText variant="caption" color="textSecondary">
          {t.battery.chartNote}
        </ThemedText>
      </Card>

      <Card>
        <IconLine
          icon="info"
          color="textSecondary"
          title={result.endedTitle}
          body={result.endReasons[test.endReason]}
        />
        {test.endReason === 'interrupted' ? (
          <>
            {test.cause ? (
              <IconLine
                icon={test.cause === 'shutdown' ? 'warning' : 'pencil'}
                color={test.cause === 'shutdown' ? 'warning' : 'textSecondary'}
                title={`${t.interrupted.yourAnswer}: ${t.interrupted.causes[test.cause]}`}
                body={test.cause === 'shutdown' ? t.interrupted.shutdownMeaning : undefined}
              />
            ) : null}
            <TextLink
              label={test.cause ? t.interrupted.change : t.interrupted.answer}
              onPress={() =>
                router.push({
                  pathname: '/test-interrupted',
                  params: { startedAt: test.startedAt },
                })
              }
            />
          </>
        ) : null}
        {away > MAX_SPACING ? (
          <IconLine icon="warning" color="warning" body={t.run.away(formatDuration(away))} />
        ) : null}
      </Card>

      <Card>
        <ThemedText variant="heading">{result.meaningTitle}</ThemedText>
        <ThemedText color="textSecondary">{texts.meaning}</ThemedText>
      </Card>
      <Card>
        <ThemedText variant="heading">{result.methodTitle}</ThemedText>
        <ThemedText color="textSecondary">{texts.method}</ThemedText>
      </Card>

      <TextLink
        label={result.remove}
        color="danger"
        onPress={() => {
          router.dismissTo('/tests');
          removeTest(test.startedAt);
        }}
      />
    </Screen>
  );
}
