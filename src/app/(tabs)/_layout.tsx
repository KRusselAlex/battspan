import { Tabs } from 'expo-router/js-tabs';

import { Icon, type IconName } from '@/components/icon';
import { useTheme } from '@/hooks/use-theme';
import { useLanguage } from '@/i18n/language-context';

function tabIcon(name: IconName) {
  return function TabIcon({ focused }: { focused: boolean }) {
    const theme = useTheme();
    return <Icon name={name} color={focused ? theme.accent : theme.textSecondary} />;
  };
}

export default function TabsLayout() {
  const theme = useTheme();
  const { t } = useLanguage();
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: theme.accent,
        tabBarInactiveTintColor: theme.textSecondary,
        tabBarStyle: { backgroundColor: theme.card, borderTopColor: theme.border },
      }}>
      <Tabs.Screen
        name="index"
        options={{ title: t.tabs.dashboard, tabBarIcon: tabIcon('dashboard') }}
      />
      <Tabs.Screen
        name="monitoring"
        options={{ title: t.tabs.monitoring, tabBarIcon: tabIcon('monitoring') }}
      />
      <Tabs.Screen name="tests" options={{ title: t.tabs.tests, tabBarIcon: tabIcon('tests') }} />
      <Tabs.Screen
        name="reports"
        options={{ title: t.tabs.reports, tabBarIcon: tabIcon('reports') }}
      />
      <Tabs.Screen
        name="settings"
        options={{ title: t.tabs.settings, tabBarIcon: tabIcon('settings') }}
      />
    </Tabs>
  );
}
