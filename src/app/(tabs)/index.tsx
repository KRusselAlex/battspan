import { useRouter } from 'expo-router';

import { Card } from '@/components/card';
import { IconLine } from '@/components/icon-line';
import { ListCard } from '@/components/list-card';
import { ListRow } from '@/components/list-row';
import { PrimaryButton } from '@/components/primary-button';
import { Screen } from '@/components/screen';
import { ThemedText } from '@/components/themed-text';
import { useLanguage } from '@/i18n/language-context';

export default function DashboardScreen() {
  const { t } = useLanguage();
  const router = useRouter();
  return (
    <Screen title={t.tabs.dashboard} isTab>
      <Card background="warningBackground" border="warningBackground">
        <IconLine
          icon="warning"
          color="warning"
          title={t.buyerCard.title}
          body={t.buyerCard.body}
        />
        <PrimaryButton label={t.buyerCard.button} onPress={() => router.push('/buyer-guide')} />
      </Card>

      <Card background="neutral" border="neutral">
        <IconLine icon="unknown" color="textSecondary" body={t.dashboard.status} />
        <ThemedText variant="title">{t.dashboard.title}</ThemedText>
        <ThemedText>{t.dashboard.body}</ThemedText>
      </Card>

      <ListCard>
        <ListRow
          isFirst
          title={t.dashboard.estimated}
          detail={t.dashboard.needsFile}
          value={t.common.missing}
        />
        <ListRow
          title={t.dashboard.reported}
          detail={t.dashboard.fromSettings}
          value={t.common.missing}
        />
        <ListRow
          title={t.dashboard.cycles}
          detail={t.dashboard.needsFile}
          value={t.common.missing}
        />
      </ListCard>
    </Screen>
  );
}
