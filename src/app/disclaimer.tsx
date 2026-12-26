import { Card } from '@/components/card';
import { IconLine } from '@/components/icon-line';
import { Screen } from '@/components/screen';
import { ThemedText } from '@/components/themed-text';
import { useLanguage } from '@/i18n/language-context';

export default function DisclaimerScreen() {
  const { disclaimer } = useLanguage().t;
  return (
    <Screen title={disclaimer.title}>
      <Card border="danger">
        <IconLine
          icon="warning"
          color="danger"
          title={disclaimer.dangerTitle}
          body={disclaimer.dangerBody}
        />
      </Card>
      {disclaimer.items.map((item) => (
        <Card key={item.title}>
          <ThemedText variant="heading">{item.title}</ThemedText>
          <ThemedText color="textSecondary">{item.body}</ThemedText>
        </Card>
      ))}
    </Screen>
  );
}
