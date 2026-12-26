import { a11yState, Button, Pressable, Stack, Surface, useMotion } from '@reactive/silk-native';
import { Link, usePathname } from 'expo-router';
import { useEffect, useState } from 'react';
import { Platform, StyleSheet, View, type PointerEvent } from 'react-native';
import Animated from 'react-native-reanimated';

import { infoPages } from '@/info/pages';
import { brand } from '@/theme/palette';

import { tapSize } from './tapSize';

const panelWidth = 264;

/** Fingers "enter" too, just before their tap, so only a mouse opens and closes by passing over. */
const isMouse = (event: PointerEvent) => event.nativeEvent.pointerType === 'mouse';

/**
 * The menu at the left edge: a mouse at the edge slides it open and leaving it
 * slides it shut; a finger taps the handle, then outside or ✕. A page opens
 * only when its name is pressed.
 */
export function SideMenu() {
  const [open, setOpen] = useState(false);
  const here = usePathname();
  const { durationMs, easing } = useMotion('smooth');
  const close = () => setOpen(false);

  // Escape closes it for keyboards; only the web has a document to listen on.
  useEffect(() => {
    if (!open || Platform.OS !== 'web') return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false);
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <View style={[StyleSheet.absoluteFill, styles.layer]} pointerEvents="box-none">
      {open ? (
        <Pressable
          style={StyleSheet.absoluteFill}
          onPress={close}
          // Closing has its own ✕ for keyboards and screen readers.
          accessible={false}
          tabIndex={-1}
          focusRing={false}
          testID="menu-outside"
        />
      ) : null}
      <View
        style={styles.edge}
        onPointerEnter={(event) => isMouse(event) && setOpen(true)}
        onPointerLeave={(event) => isMouse(event) && close()}
        testID="menu-edge"
      >
        <Pressable
          style={styles.handle}
          onPress={() => setOpen(true)}
          accessibilityRole="button"
          accessibilityLabel="Open the menu"
          {...a11yState({ expanded: open })}
        >
          {[0, 1, 2].map((dot) => (
            <View key={dot} style={styles.dot} />
          ))}
        </Pressable>
        <Animated.View
          role="navigation"
          aria-label="About Lullumi"
          // Shut, it waits past the edge, out of reach of keyboards and screen readers.
          aria-hidden={!open}
          accessibilityElementsHidden={!open}
          importantForAccessibility={open ? 'auto' : 'no-hide-descendants'}
          style={[
            styles.panel,
            {
              transform: [{ translateX: open ? 0 : -panelWidth - 40 }],
              transitionProperty: 'transform',
              transitionDuration: durationMs,
              transitionTimingFunction: easing,
            },
          ]}
        >
          <Surface elevation="flat" radius="none" style={styles.surface}>
            <Stack gap="2">
              <View>
                <Button
                  variant="ghost"
                  tone="neutral"
                  size="sm"
                  accessibilityLabel="Close the menu"
                  style={[tapSize.least, styles.close]}
                  tabIndex={open ? 0 : -1}
                  onPress={close}
                >
                  ✕
                </Button>
              </View>
              {infoPages.map(({ href, icon, title }) => (
                <Link key={href} href={href} asChild>
                  <Button
                    variant={href === here ? 'soft' : 'ghost'}
                    tone={href === here ? 'accent' : 'neutral'}
                    size="lg"
                    tabIndex={open ? 0 : -1}
                    onPress={close}
                    style={styles.tab}
                  >
                    {`${icon}  ${title}`}
                  </Button>
                </Link>
              ))}
            </Stack>
          </Surface>
        </Animated.View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  // Clips the shut panel.
  layer: { overflow: 'hidden' },
  // As wide as the page's own margin, so it never covers the page's words.
  edge: { position: 'absolute', left: 0, top: 0, bottom: 0, width: 16, justifyContent: 'center' },
  handle: {
    width: 22,
    height: 88,
    gap: 8,
    alignItems: 'center',
    justifyContent: 'center',
    borderTopRightRadius: 14,
    borderBottomRightRadius: 14,
    backgroundColor: brand.violet,
    boxShadow: `0 0 0 1px ${brand.glassEdge}, 0 0 20px ${brand.violetGlow}`,
  },
  dot: { width: 5, height: 5, borderRadius: 3, backgroundColor: brand.moonlight },
  panel: { position: 'absolute', left: 0, top: 0, bottom: 0, width: panelWidth },
  surface: {
    flex: 1,
    padding: 12,
    paddingTop: 20,
    borderRightWidth: 1,
    borderColor: brand.glassEdge,
    boxShadow: `0 0 48px ${brand.violetGlow}`,
  },
  close: { alignSelf: 'flex-end' },
  tab: { justifyContent: 'flex-start' },
});
