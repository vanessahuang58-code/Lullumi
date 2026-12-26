import { Platform } from 'react-native';

/** Which Apple device's Night Shift steps fit here; none off Apple devices. */
export type NightShiftDevice = 'phone' | 'mac' | undefined;

/**
 * Apple lets no app switch Night Shift on, so Lullumi shows the grown-up how.
 * An iPad that asks for desktop pages calls itself a Mac but has a touch screen.
 */
export function nightShiftDevice(): NightShiftDevice {
  if (Platform.OS === 'ios') return 'phone';
  if (Platform.OS !== 'web') return undefined;
  const agent = globalThis.navigator?.userAgent ?? '';
  if (/iPhone|iPad|iPod/.test(agent)) return 'phone';
  if (/Macintosh/.test(agent)) {
    return (globalThis.navigator?.maxTouchPoints ?? 0) > 1 ? 'phone' : 'mac';
  }
  return undefined;
}

/** The steps to switch Night Shift on, as an icon and what to do. */
export const nightShiftSteps: Readonly<
  Record<'phone' | 'mac', readonly { readonly icon: string; readonly text: string }[]>
> = {
  phone: [
    {
      icon: '☀️',
      text: 'Swipe down from the top-right corner, then press and hold the brightness slider.',
    },
    { icon: '🌙', text: 'Tap Night Shift until it glows orange.' },
  ],
  mac: [
    {
      icon: '🎛️',
      text: 'Click Control Center at the top right of the screen, then click Display.',
    },
    { icon: '🌙', text: 'Click Night Shift.' },
  ],
};
