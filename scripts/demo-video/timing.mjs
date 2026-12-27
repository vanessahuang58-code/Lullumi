/** Frames a second, in the clips and the finished video. */
export const fps = 30;

/** Quiet before a scene's first line, between its lines, and after its last, in seconds. */
export const quiet = { before: 0.3, between: 0.3, after: 0.5 };

/** Scenes that stay a little longer than their words, in seconds, so there is time to look. */
export const linger = {
  hair: 0.6,
  outfits: 1,
  boy: 1.6,
  styles: 0.6,
  choice: 0.9,
  stickers: 1.2,
  prize: 2,
  games: 1,
  end: 1.6,
};

/** How long a scene lasts, from the lengths of its lines. */
export function sceneLength(voice, scene) {
  const lines = voice[scene];
  const said = lines.reduce((sum, line) => sum + line, 0);
  return (
    quiet.before + said + quiet.between * (lines.length - 1) + quiet.after + (linger[scene] ?? 0)
  );
}
