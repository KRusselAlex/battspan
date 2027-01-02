import { Redirect } from 'expo-router';

import { Button } from '@/components/button';
import { Card } from '@/components/card';
import { IconLine } from '@/components/icon-line';
import { ListCard } from '@/components/list-card';
import { ListRow } from '@/components/list-row';
import { MovingGraphics } from '@/components/moving-graphics';
import { Screen } from '@/components/screen';
import { TestBrowser } from '@/components/test-browser';
import { TestVideo } from '@/components/test-video';
import { CHANGES_NEEDED, testDirection, testPhase, testRate } from '@/core/battery/battery-test';
import { observedTime } from '@/core/battery/observed-periods';
import { MAX_SPACING } from '@/core/battery/reading';
import { formatDuration } from '@/core/format-duration';
import { useCalculationLoad } from '@/hooks/use-calculation-load';
import { useLanguage } from '@/i18n/language-context';
import { useFormatTime } from '@/i18n/use-format-time';
import { readingStorage } from '@/services/battery/reading-storage';
import { useBattery } from '@/state/battery-context';

/** Eight see-through layers of moving shapes. */
const HEAVY_LAYERS = 8;

export default function TestRunScreen() {
  const { t } = useLanguage();
  const formatTime = useFormatTime();
  const { latest, now, activeTest, tests, stopTest } = useBattery();
  const phase = activeTest ? testPhase(activeTest.kind, now - activeTest.startedAt) : 'still';
  useCalculationLoad(phase === 'heavy');

  if (!activeTest) {
    // The test ended, here or by itself.
    return tests[0] ? (
      <Redirect href={{ pathname: '/test-result', params: { startedAt: tests[0].startedAt } }} />
    ) : (
      <Redirect href="/tests" />
    );
  }

  const { kind, startedAt } = activeTest;
  const readings = readingStorage.between(startedAt, now);
  const elapsed = Math.max(0, now - startedAt);
  const away = elapsed - observedTime(readings);

  return (
    <Screen
      title={t.tests.kinds[kind].name}
      subtitle={`${t.run.started} ${formatTime(startedAt)}`}
      footer={<Button kind="secondary" label={t.run.end} onPress={stopTest} />}>
      <ListCard>
        <ListRow
          isFirst
          title={t.monitoring.now}
          detail={readings[0] ? t.run.startLevel(readings[0].level) : undefined}
          value={latest ? t.percent(latest.level) : t.battery.unknown}
        />
        <ListRow title={t.run.elapsed} value={formatDuration(elapsed)} />
        <ListRow
          title={t.run.changes[testDirection(kind)]}
          detail={t.run.changesDetail}
          value={`${testRate(kind, readings).changes} / ${CHANGES_NEEDED}`}
        />
      </ListCard>

      {away > MAX_SPACING ? (
        <Card background="warningBackground" border="warningBackground">
          <IconLine icon="warning" color="warning" body={t.run.away(formatDuration(away))} />
        </Card>
      ) : null}

      {phase === 'heavy' ? (
        <Card border="danger">
          <IconLine icon="thermometer" color="danger" title={t.run.warm} body={t.run.tooHot} />
        </Card>
      ) : null}
      {phase === 'moving' ? <MovingGraphics /> : null}
      {phase === 'heavy' ? <MovingGraphics layers={HEAVY_LAYERS} /> : null}
      {phase === 'video' ? <TestVideo /> : null}
      {phase === 'browsing' ? <TestBrowser /> : null}

      <IconLine icon="info" color="textSecondary" body={t.run.keepOpen} />
      {testDirection(kind) === 'charge' ? (
        <IconLine icon="info" color="textSecondary" body={t.run.chargeEnd} />
      ) : null}
    </Screen>
  );
}
