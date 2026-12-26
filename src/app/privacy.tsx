import { Card } from '@/components/card';
import { IconLine } from '@/components/icon-line';
import { Screen } from '@/components/screen';
import { ThemedText } from '@/components/themed-text';
import { useLanguage } from '@/i18n/language-context';

export default function PrivacyScreen() {
  const { privacy } = useLanguage().t;
  return (
    <Screen title={privacy.title}>
      <Card>
        {privacy.points.map((point) => (
          <IconLine key={point} icon="check" color="accent" body={point} />
        ))}
      </Card>
      <ThemedText color="textSecondary">{privacy.backup} {privacy.links}</ThemedText>
      <ThemedText color="textSecondary">{privacy.draft}</ThemedText>
    </Screen>
  );
}
