import { useRouter } from 'expo-router';
import { useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { Button } from '@/components/button';
import { Card } from '@/components/card';
import { HealthScaleView } from '@/components/health-scale-view';
import { IconLine } from '@/components/icon-line';
import { Screen } from '@/components/screen';
import { TextLink } from '@/components/text-link';
import { ThemedText } from '@/components/themed-text';
import { useTheme } from '@/hooks/use-theme';
import { useLanguage } from '@/i18n/language-context';
import { useAppData } from '@/state/app-data-context';

const STEPS = [ScalesStep, LimitsStep, PrivacyStep];

export default function OnboardingScreen() {
  const { onboarding, common } = useLanguage().t;
  const { finishIntroduction } = useAppData();
  const [step, setStep] = useState(0);
  const Step = STEPS[step];
  const isLast = step === STEPS.length - 1;
  return (
    <Screen
      // A new key per step makes each one start at the top.
      key={step}
      isTab
      title={onboarding.steps[step].title}
      subtitle={onboarding.steps[step].subtitle}
      top={<Progress step={step} />}
      footer={
        <>
          <Button
            label={isLast ? onboarding.start : onboarding.next}
            onPress={() => (isLast ? finishIntroduction() : setStep(step + 1))}
          />
          {step > 0 ? (
            <Button kind="secondary" label={common.back} onPress={() => setStep(step - 1)} />
          ) : null}
        </>
      }>
      <Step />
    </Screen>
  );
}

function Progress({ step }: { step: number }) {
  const theme = useTheme();
  return (
    <View
      accessible
      accessibilityRole="progressbar"
      accessibilityValue={{ min: 1, max: STEPS.length, now: step + 1 }}
      style={styles.progress}>
      {STEPS.map((_, index) => (
        <View
          key={index}
          style={[styles.dash, { backgroundColor: index <= step ? theme.text : theme.border }]}
        />
      ))}
    </View>
  );
}

function ScalesStep() {
  const { scales } = useLanguage().t.onboarding;
  return (
    <>
      <Card>
        <ThemedText variant="heading">{scales.exact}</ThemedText>
        <HealthScaleView value={89} />
      </Card>
      <Card>
        <ThemedText variant="heading">{scales.range}</ThemedText>
        <HealthScaleView value={{ low: 83, high: 87 }} />
      </Card>
      <Card>
        <ThemedText variant="heading">{scales.missing}</ThemedText>
        <HealthScaleView value={null} />
      </Card>
      <ThemedText variant="caption" color="textSecondary">
        {scales.example}
      </ThemedText>
    </>
  );
}

function LimitsStep() {
  const { limits } = useLanguage().t.onboarding;
  return (
    <>
      <Card>
        <ThemedText variant="heading">{limits.canTitle}</ThemedText>
        {limits.can.map((item) => (
          <IconLine key={item} icon="check" color="success" body={item} />
        ))}
      </Card>
      <Card>
        <ThemedText variant="heading">{limits.cannotTitle}</ThemedText>
        {limits.cannot.map((item) => (
          <IconLine key={item} icon="dash" color="textSecondary" body={item} />
        ))}
      </Card>
      <ThemedText variant="caption" color="textSecondary">
        {limits.now}
      </ThemedText>
    </>
  );
}

function PrivacyStep() {
  const { onboarding, disclaimer } = useLanguage().t;
  const router = useRouter();
  return (
    <>
      <Card>
        <ThemedText variant="heading">{onboarding.know.title}</ThemedText>
        {onboarding.know.items.map((item) => (
          <IconLine key={item} icon="info" color="textSecondary" body={item} />
        ))}
        <TextLink
          label={onboarding.know.link}
          icon="chevron"
          onPress={() => router.push('/disclaimer')}
        />
      </Card>
      <Card border="danger">
        <IconLine
          icon="thermometer"
          color="danger"
          title={disclaimer.dangerTitle}
          body={disclaimer.dangerBody}
        />
      </Card>
    </>
  );
}

const styles = StyleSheet.create({
  progress: { flexDirection: 'row', gap: 6, paddingBottom: 16 },
  dash: { borderRadius: 2, height: 4, width: 28 },
});
