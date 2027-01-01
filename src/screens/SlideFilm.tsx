import { useEventListener } from 'expo';
import { useVideoPlayer, VideoView } from 'expo-video';
import { useEffect, useState } from 'react';
import { StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';

import { Image } from '@/ui/Image';

/**
 * A short, silent film that plays once from its start each time it becomes
 * `shown`, holds while `playing` is off, and calls `onEnd` at its last frame.
 * `opening`, its first frame, stands in until it can play.
 */
export function SlideFilm({
  source,
  opening,
  label,
  shown,
  playing,
  onEnd,
  style,
}: {
  readonly source: number;
  readonly opening: number;
  readonly label: string;
  readonly shown: boolean;
  readonly playing: boolean;
  readonly onEnd: () => void;
  readonly style: StyleProp<ViewStyle>;
}) {
  const [ready, setReady] = useState(false);
  // Browsers only start a film by themselves when it is muted.
  const player = useVideoPlayer(source, (film) => {
    film.muted = true;
  });
  useEventListener(player, 'playToEnd', onEnd);

  useEffect(() => {
    if (shown) player.seekBy(-player.currentTime);
  }, [player, shown]);
  useEffect(() => {
    if (shown && playing) player.play();
    else player.pause();
  }, [player, shown, playing]);

  return (
    <View style={[styles.film, style]}>
      <Image
        source={opening}
        style={StyleSheet.absoluteFill}
        contentFit="cover"
        accessibilityLabel={label}
      />
      <VideoView
        player={player}
        nativeControls={false}
        playsInline
        contentFit="cover"
        onFirstFrameRender={() => setReady(true)}
        style={[styles.video, !ready && styles.hidden]}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  film: { overflow: 'hidden' },
  // Decoration to a screen reader, which reads the opening picture's label; taps go to the pager.
  video: { ...StyleSheet.absoluteFill, width: '100%', height: '100%', pointerEvents: 'none' },
  hidden: { opacity: 0 },
});
