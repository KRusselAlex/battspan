import { useRouter } from 'expo-router';
import { useState } from 'react';
import { StyleSheet, TextInput, View } from 'react-native';

import { Button } from '@/components/button';
import { Card } from '@/components/card';
import { IconLine } from '@/components/icon-line';
import { Screen } from '@/components/screen';
import { TextLink } from '@/components/text-link';
import { ThemedText } from '@/components/themed-text';
import { Radius, Spacing } from '@/constants/theme';
import { parseHealthInput } from '@/core/health/reported-health';
import { useTheme } from '@/hooks/use-theme';
import { useLanguage } from '@/i18n/language-context';
import { useAppData } from '@/state/app-data-context';

export default function ReportedHealthScreen() {
  const { language, t } = useLanguage();
  const { reportedHealth, setReportedHealth } = useAppData();
  const theme = useTheme();
  const router = useRouter();
  const [text, setText] = useState(reportedHealth ? String(reportedHealth.percent) : '');
  const [hasError, setHasError] = useState(false);

  function save() {
    const percent = parseHealthInput(text);
    if (percent === null) {
      setHasError(true);
      return;
    }
    setReportedHealth(percent);
    router.back();
  }

  function remove() {
    setReportedHealth(null);
    router.back();
  }

  return (
    <Screen title={t.dashboard.reported}>
      <Card>
        <ThemedText variant="heading">{t.health.label}</ThemedText>
        <View
          style={[styles.field, { borderColor: hasError ? theme.danger : theme.accent }]}>
          <TextInput
            accessibilityLabel={t.health.label}
            accessibilityHint={t.health.hint}
            value={text}
            onChangeText={(next) => {
              setText(next);
              setHasError(false);
            }}
            onSubmitEditing={save}
            keyboardType="number-pad"
            maxLength={3}
            placeholder="–"
            placeholderTextColor={theme.tick}
            style={[styles.input, { color: theme.text }]}
          />
          <ThemedText variant="title" color="textSecondary">
            %
          </ThemedText>
        </View>
        {hasError ? (
          <View accessibilityLiveRegion="polite" role="alert">
            <IconLine icon="warning" color="danger" body={t.health.error} />
          </View>
        ) : null}
        {reportedHealth ? (
          <IconLine
            icon="pencil"
            color="textSecondary"
            body={`${t.health.enteredByYou}, ${new Date(reportedHealth.enteredAt).toLocaleDateString(
              language,
              { day: 'numeric', month: 'short', year: 'numeric' },
            )}`}
          />
        ) : null}
        <Button label={t.health.save} onPress={save} />
        {reportedHealth ? (
          <TextLink label={t.health.remove} color="danger" onPress={remove} />
        ) : null}
      </Card>

      <Card>
        <ThemedText variant="heading">{t.health.whereTitle}</ThemedText>
        {t.health.steps.map((step, index) => (
          <View key={step} accessible style={styles.step}>
            <View style={[styles.number, { backgroundColor: theme.neutral }]}>
              <ThemedText variant="caption" style={styles.numberText}>
                {index + 1}
              </ThemedText>
            </View>
            <ThemedText variant="row" style={styles.stepText}>
              {step}
            </ThemedText>
          </View>
        ))}
      </Card>

      <Card background="warningBackground" border="warningBackground">
        <IconLine icon="warning" color="warning" body={t.health.warning} />
      </Card>
    </Screen>
  );
}

const styles = StyleSheet.create({
  field: {
    alignItems: 'center',
    borderRadius: Radius.button,
    borderWidth: 2,
    flexDirection: 'row',
    gap: 10,
    paddingHorizontal: 14,
  },
  input: { flex: 1, fontSize: 34, fontWeight: '700', minHeight: 56, minWidth: 0, paddingVertical: 6 },
  step: { flexDirection: 'row', gap: Spacing.md },
  number: {
    alignItems: 'center',
    borderRadius: Radius.badge,
    height: 28,
    justifyContent: 'center',
    width: 28,
  },
  numberText: { fontWeight: '600' },
  stepText: { flex: 1, paddingTop: 2 },
});
