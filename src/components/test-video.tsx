import { useEvent } from 'expo';
import { useVideoPlayer, VideoView } from 'expo-video';
import { useEffect } from 'react';
import { AppState, StyleSheet } from 'react-native';

import clip from '@/assets/video/test-clip.mp4';
import { Card } from '@/components/card';
import { IconLine } from '@/components/icon-line';
import { Radius } from '@/constants/theme';
import { useLanguage } from '@/i18n/language-context';

/** The workload of the Video test: one silent clip from the app itself, repeated. */
export function TestVideo() {
  const { t } = useLanguage();
  const player = useVideoPlayer(clip, (created) => {
    created.loop = true;
    created.muted = true;
    created.audioMixingMode = 'mixWithOthers';
    // On a TV, the iPhone would no longer do the work.
    created.allowsExternalPlayback = false;
  });
  const { status } = useEvent(player, 'statusChange', { status: player.status });

  useEffect(() => {
    // Not in the setup above: in browsers, play() does nothing before the view exists.
    player.play();
    // iOS pauses the video when the user leaves the app.
    const subscription = AppState.addEventListener('change', (state) => {
      if (state === 'active') player.play();
    });
    return () => subscription.remove();
  }, [player]);

  if (status === 'error') {
    return (
      <Card background="warningBackground" border="warningBackground">
        <IconLine icon="warning" color="warning" body={t.run.videoFailed} />
      </Card>
    );
  }
  return (
    <VideoView
      accessibilityElementsHidden
      importantForAccessibility="no-hide-descendants"
      player={player}
      nativeControls={false}
      playsInline
      style={styles.video}
    />
  );
}

const styles = StyleSheet.create({
  video: { aspectRatio: 16 / 9, borderRadius: Radius.card, overflow: 'hidden', width: '100%' },
});
