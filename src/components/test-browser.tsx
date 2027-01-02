import { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { WebView } from 'react-native-webview';

import { Card } from '@/components/card';
import { IconLine } from '@/components/icon-line';
import { Radius } from '@/constants/theme';
import { useBrowsingPage } from '@/hooks/use-browsing-page';
import { useLanguage } from '@/i18n/language-context';

/** The workload of the Browsing test: web pages from the app itself, opened and scrolled. */
export function TestBrowser() {
  const { t } = useLanguage();
  const { html, skip } = useBrowsingPage();
  const [hasFailed, setFailed] = useState(false);

  if (hasFailed) {
    return (
      <Card background="warningBackground" border="warningBackground">
        <IconLine icon="warning" color="warning" body={t.run.browserFailed} />
      </Card>
    );
  }
  return (
    <View
      accessibilityElementsHidden
      importantForAccessibility="no-hide-descendants"
      pointerEvents="none"
      style={styles.frame}>
      <WebView
        source={{ html }}
        // The pages have no links. This refuses everything else as well.
        originWhitelist={['about:blank']}
        onShouldStartLoadWithRequest={({ url }) => url.startsWith('about:')}
        incognito
        onContentProcessDidTerminate={skip}
        onError={() => setFailed(true)}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  frame: { borderRadius: Radius.card, height: 320, overflow: 'hidden' },
});
