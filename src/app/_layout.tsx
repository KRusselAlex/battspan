import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';

import { useTheme } from '@/hooks/use-theme';
import { LanguageProvider, useLanguage } from '@/i18n/language-context';
import { AppDataProvider, useAppData } from '@/state/app-data-context';
import { BatteryProvider } from '@/state/battery-context';

export default function RootLayout() {
  return (
    <LanguageProvider>
      <BatteryProvider>
        <AppDataProvider>
          <RootStack />
        </AppDataProvider>
      </BatteryProvider>
    </LanguageProvider>
  );
}

function RootStack() {
  const theme = useTheme();
  const { t } = useLanguage();
  const { introductionSeen } = useAppData();
  return (
    <>
      <StatusBar style="auto" />
      <Stack
        screenOptions={{
          title: '',
          headerBackTitle: t.common.back,
          contentStyle: { backgroundColor: theme.background },
          headerStyle: { backgroundColor: theme.background },
          headerTintColor: theme.accent,
          headerShadowVisible: false,
        }}>
        <Stack.Protected guard={!introductionSeen} redirectTo="(tabs)">
          <Stack.Screen name="onboarding" options={{ headerShown: false }} />
        </Stack.Protected>
        {/* Deleting all data closes this group, which returns the user to the introduction. */}
        <Stack.Protected guard={introductionSeen} redirectTo="onboarding">
          <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
          <Stack.Screen name="reported-health" />
          <Stack.Screen name="delete-all-data" />
          <Stack.Screen name="import-analytics" />
          <Stack.Screen name="analytics-report" />
          <Stack.Screen name="compare-analytics" />
          <Stack.Screen name="report" />
          <Stack.Screen name="kept-report" />
          <Stack.Screen name="test-prepare" />
          <Stack.Screen name="test-run" />
          <Stack.Screen name="test-result" />
          <Stack.Screen name="test-interrupted" />
        </Stack.Protected>
      </Stack>
    </>
  );
}
