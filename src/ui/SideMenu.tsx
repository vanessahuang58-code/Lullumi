import {
  a11yState,
  Button,
  Pressable,
  Stack,
  Surface,
  Text,
  useMotion,
} from '@reactive/silk-native';
import { Link, usePathname } from 'expo-router';
import { useState } from 'react';
import { StyleSheet, View, type PointerEvent } from 'react-native';
import Animated from 'react-native-reanimated';

import { useSignedIn } from '@/account/useSignedIn';
import { dashboard } from '@/dashboard/places';
import { infoPages } from '@/info/pages';
import { brand, display } from '@/theme/palette';

import { buttonGlow } from './buttonGlow';
import { glow } from './GlowHeading';
import { LightsUp } from './LightsUp';
import { tapSize } from './tapSize';
import { useEscape } from './useEscape';
import { fluid } from './wide';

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
  const signedIn = useSignedIn();
  const pages = signedIn
    ? [{ href: dashboard, icon: '🪐', title: 'My dashboard' } as const, ...infoPages]
    : infoPages;
  const { durationMs, easing } = useMotion('smooth');
  const close = () => setOpen(false);

  useEscape(close, open);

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
              <View style={styles.top}>
                <LightsUp light="violet" style={styles.site}>
                  <Link href="/" asChild>
                    <Pressable
                      onPress={close}
                      tabIndex={open ? 0 : -1}
                      accessibilityRole="link"
                      accessibilityLabel="Lullumi home"
                    >
                      <Text accessible={false} style={[glow, styles.name]}>
                        Lullumi
                      </Text>
                    </Pressable>
                  </Link>
                </LightsUp>
                <Button
                  variant="ghost"
                  tone="neutral"
                  size="sm"
                  accessibilityLabel="Close the menu"
                  style={tapSize.least}
                  tabIndex={open ? 0 : -1}
                  onPress={close}
                >
                  ✕
                </Button>
              </View>
              {pages.map(({ href, icon, title }) => (
                <MenuLine
                  key={href}
                  href={href}
                  here={href === here}
                  reachable={open}
                  onPress={close}
                >
                  {`${icon}  ${title}`}
                </MenuLine>
              ))}
            </Stack>
          </Surface>
        </Animated.View>
      </View>
    </View>
  );
}

/** One page's name in a box that glows under a mouse, a finger or keyboard focus. */
function MenuLine({
  href,
  here,
  reachable,
  onPress,
  children,
}: {
  readonly href: (typeof infoPages)[number]['href'] | typeof dashboard;
  readonly here: boolean;
  /** Whether keyboards can get to it. */
  readonly reachable: boolean;
  readonly onPress: () => void;
  readonly children: string;
}) {
  return (
    <LightsUp light="violet">
      <Link href={href} asChild>
        <Button
          variant={here ? 'soft' : 'ghost'}
          tone={here ? 'accent' : 'neutral'}
          size="lg"
          tabIndex={reachable ? 0 : -1}
          onPress={onPress}
          style={styles.tab}
        >
          {children}
        </Button>
      </Link>
    </LightsUp>
  );
}

const styles = StyleSheet.create({
  // Clips the shut panel.
  layer: { overflow: 'hidden' },
  // As wide as the page's own margin, so it never covers the page's words.
  edge: { position: 'absolute', left: 0, top: 0, bottom: 0, width: 16, justifyContent: 'center' },
  handle: {
    // Slim on a phone, where the page's words are close.
    width: fluid(24, 2.6, 46),
    height: fluid(104, 9, 160),
    gap: fluid(9, 0.8, 14),
    alignItems: 'center',
    justifyContent: 'center',
    borderTopRightRadius: 14,
    borderBottomRightRadius: 14,
    backgroundImage: brand.spark,
    ...StyleSheet.flatten(buttonGlow.bright),
  },
  dot: {
    width: fluid(6, 0.6, 10),
    aspectRatio: 1,
    borderRadius: 5,
    backgroundColor: brand.moonlight,
  },
  panel: { position: 'absolute', left: 0, top: 0, bottom: 0, width: panelWidth },
  surface: {
    flex: 1,
    padding: 12,
    paddingTop: 20,
    borderRightWidth: 1,
    borderColor: brand.glassEdge,
    boxShadow: `0 0 48px ${brand.violetGlow}`,
  },
  top: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  site: { borderRadius: 14, marginBottom: 8 },
  name: { fontFamily: display, fontSize: 36, lineHeight: 48, paddingHorizontal: 12 },
  // Fills the box that glows.
  tab: { width: '100%', justifyContent: 'flex-start' },
});
