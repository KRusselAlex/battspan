import { ListCard } from '@/components/list-card';
import { ListRow } from '@/components/list-row';
import { Screen } from '@/components/screen';
import { ThemedText } from '@/components/themed-text';
import { useLanguage } from '@/i18n/language-context';

export default function BatteryTipsScreen() {
  const { tips } = useLanguage().t;
  return (
    <Screen title={tips.title}>
      <ThemedText variant="heading">{tips.ageingTitle}</ThemedText>
      <ListCard>
        <ListRow isFirst isTip icon="thermometer" {...tips.cool} />
        <ListRow isTip icon="bolt" {...tips.optimised} />
        <ListRow isTip icon="dash" {...tips.phoneCase} />
        <ListRow isTip icon="battery" {...tips.storage} />
      </ListCard>

      <ThemedText variant="heading">{tips.todayTitle}</ThemedText>
      <ListCard>
        <ListRow isFirst isTip icon="batteryPlus" {...tips.lowPower} />
        <ListRow isTip icon="sun" {...tips.brightness} />
        <ListRow isTip icon="wifi" {...tips.wifi} />
      </ListCard>

      <ListCard>
        <ListRow isFirst icon="shield" {...tips.source} />
      </ListCard>
    </Screen>
  );
}
