import { ImageManipulator, SaveFormat } from 'expo-image-manipulator';
import { launchCameraAsync, launchImageLibraryAsync } from 'expo-image-picker';

/** The longest side of the copy handed back, in pixels: sharp enough to cut a toy out of or read a style from. */
const longest = 1024;

/**
 * Opens the camera (a computer without one offers its files) and returns the
 * photo as a data address, or undefined when none is taken. Call it straight
 * from a tap: browsers open the camera for nothing else.
 *
 * The copy is redrawn, so where and when the photo was taken stay out of it.
 * It isn't saved or sent anywhere: whoever asks for it drops it when done.
 */
export async function takePhoto(): Promise<string | undefined> {
  return smallCopy(await launchCameraAsync({ mediaTypes: ['images'] }));
}

/** The same, for a photo the family already has. */
export async function choosePhoto(): Promise<string | undefined> {
  return smallCopy(await launchImageLibraryAsync({ mediaTypes: ['images'] }));
}

async function smallCopy(
  picked: Awaited<ReturnType<typeof launchCameraAsync>>,
): Promise<string | undefined> {
  const photo = picked.assets?.[0];
  if (!photo) return undefined;
  const whole = await ImageManipulator.manipulate(photo.uri).renderAsync();
  let small = whole;
  try {
    const side = Math.max(whole.width, whole.height);
    if (side > longest)
      small = await ImageManipulator.manipulate(whole)
        .resize(whole.width === side ? { width: longest } : { height: longest })
        .renderAsync();
    const { base64 } = await small.saveAsync({
      base64: true,
      compress: 0.9,
      format: SaveFormat.JPEG,
    });
    if (!base64) throw new Error('The photo could not be read');
    // The web returns a whole data address; the iPhone app only what goes in it.
    return base64.startsWith('data:') ? base64 : `data:image/jpeg;base64,${base64}`;
  } finally {
    // A camera photo is large: don't wait for the app to tidy it away.
    whole.release();
    if (small !== whole) small.release();
  }
}
