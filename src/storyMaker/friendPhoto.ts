import { ImageManipulator, SaveFormat } from 'expo-image-manipulator';
import { launchImageLibraryAsync } from 'expo-image-picker';

/** How big a kept picture is, in pixels: about 15 KB, so 90 stories with one still fit the browser. */
const side = 256;

/**
 * Lets the family choose (or, on a phone's browser, take) a picture of the
 * friend they want in the story, and returns a small square copy as a data
 * address, or undefined when they choose none. The copy is redrawn, so where
 * and when a photo was taken stay out of it. It never leaves the device.
 */
export async function pickFriendPhoto(): Promise<string | undefined> {
  const picked = await launchImageLibraryAsync({ mediaTypes: ['images'] });
  const photo = picked.assets?.[0];
  if (!photo) return undefined;
  const whole = await ImageManipulator.manipulate(photo.uri).renderAsync();
  const edge = Math.min(whole.width, whole.height);
  const square = await ImageManipulator.manipulate(whole)
    .crop({
      originX: Math.floor((whole.width - edge) / 2),
      originY: Math.floor((whole.height - edge) / 2),
      width: edge,
      height: edge,
    })
    .resize({ width: side, height: side })
    .renderAsync();
  // A camera photo is large: don't wait for the app to tidy it away.
  whole.release();
  const { base64 } = await square.saveAsync({
    base64: true,
    compress: 0.75,
    format: SaveFormat.JPEG,
  });
  if (!base64) throw new Error('The picture could not be read');
  // The web returns a whole data address; the iPhone app only what goes in it.
  return base64.startsWith('data:') ? base64 : `data:image/jpeg;base64,${base64}`;
}
