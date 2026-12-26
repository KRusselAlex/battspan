import { Linking } from 'react-native';

import { Card } from '@/components/card';
import type { IconName } from '@/components/icon';
import { IconLine } from '@/components/icon-line';
import { ListCard } from '@/components/list-card';
import { ListRow } from '@/components/list-row';
import { Screen } from '@/components/screen';
import { TextLink } from '@/components/text-link';
import { useLanguage } from '@/i18n/language-context';

/** Same order as `online.links` in the translations. */
const ICONS: IconName[] = ['shield', 'reports', 'battery', 'pin', 'chat', 'play'];

export default function CheckOnlineScreen() {
  const { online } = useLanguage().t;
  return (
    <Screen title={online.title} subtitle={online.subtitle}>
      <ListCard>
        {online.links.map((link, index) => (
          <ListRow key={link.url} isFirst={index === 0} icon={ICONS[index]} {...link} />
        ))}
      </ListCard>

      <Card>
        <IconLine icon="search" color="text" title={online.realTitle} />
        {online.realChecks.map((check) => (
          <IconLine key={check} icon="check" color="textSecondary" body={check} />
        ))}
        <TextLink
          label={online.scam.title}
          icon="external"
          onPress={() => Linking.openURL(online.scam.url).catch(() => undefined)}
        />
      </Card>
    </Screen>
  );
}
