import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';

import { useTheme } from '@/hooks/use-theme';
import { LanguageProvider, useLanguage } from '@/i18n/language-context';

export default function RootLayout() {
  return (
    <LanguageProvider>
      <RootStack />
    </LanguageProvider>
  );
}

function RootStack() {
  const theme = useTheme();
  const { t } = useLanguage();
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
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
      </Stack>
    </>
  );
}
