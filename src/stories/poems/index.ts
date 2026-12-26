import { ageGroups, readingLevels, type PageTexts, type StarterStory } from '../starter/types';

/**
 * The books that can also be told as a poem, loaded only when a book opens. A poem has the same
 * pages, pictures and questions as its story, and one set of words for every age. The child's name
 * can have any number of beats, so it stands in lines of its own and never inside a rhymed verse.
 * `scripts/narration/poems.py` records new ones.
 */
export const poems: Readonly<Record<string, () => Promise<{ readonly default: PageTexts }>>> = {
  'banana-scared-of-spots': () => import('./banana-scared-of-spots'),
  'birthday-balloon-that-grew': () => import('./birthday-balloon-that-grew'),
  'birthday-cake-that-ran-away': () => import('./birthday-cake-that-ran-away'),
  'bouncy-castle-that-bounced-away': () => import('./bouncy-castle-that-bounced-away'),
  'captain-whiskers': () => import('./captain-whiskers'),
  'christmas-star': () => import('./christmas-star'),
  'cloud-that-followed-lumi': () => import('./cloud-that-followed-lumi'),
  'collected-clouds': () => import('./collected-clouds'),
  'coral-reef-day': () => import('./coral-reef-day'),
  'day-gravity-took-a-nap': () => import('./day-gravity-took-a-nap'),
  'day-the-colors-got-mixed-up': () => import('./day-the-colors-got-mixed-up'),
  'dinosaur-under-the-bed': () => import('./dinosaur-under-the-bed'),
  'dinosaur-who-ate-the-homework': () => import('./dinosaur-who-ate-the-homework'),
  'dream-boat-on-the-milky-way': () => import('./dream-boat-on-the-milky-way'),
  'easter-egg-mystery': () => import('./easter-egg-mystery'),
  'elephant-who-sneezed-glitter': () => import('./elephant-who-sneezed-glitter'),
  'forest-that-forgot-to-glow': () => import('./forest-that-forgot-to-glow'),
  'fox-cub-who-followed-the-moon': () => import('./fox-cub-who-followed-the-moon'),
  'friendly-yeti-of-frosty-peak': () => import('./friendly-yeti-of-frosty-peak'),
  'great-galaxy-bubble': () => import('./great-galaxy-bubble'),
  'great-spaghetti-escape': () => import('./great-spaghetti-escape'),
  'halloween-costume-came-alive': () => import('./halloween-costume-came-alive'),
  'haunted-house-pumpkin-street': () => import('./haunted-house-pumpkin-street'),
  'hedgehog-who-carried-everything': () => import('./hedgehog-who-carried-everything'),
  'house-that-whispered': () => import('./house-that-whispered'),
  'hush-goes-the-wheat': () => import('./hush-goes-the-wheat'),
  'kite-that-pulled-us-across-the-sea': () => import('./kite-that-pulled-us-across-the-sea'),
  'lantern-that-wouldnt-let-go': () => import('./lantern-that-wouldnt-let-go'),
  'library-of-lost-yawns': () => import('./library-of-lost-yawns'),
  'little-lamp-diwali': () => import('./little-lamp-diwali'),
  'lunar-new-year-dragon': () => import('./lunar-new-year-dragon'),
  'mermaid-who-lost-her-voice': () => import('./mermaid-who-lost-her-voice'),
  'moon-who-lost-her-slippers': () => import('./moon-who-lost-her-slippers'),
  'moonmoths-lost-lullaby': () => import('./moonmoths-lost-lullaby'),
  'mustache-that-ran-away': () => import('./mustache-that-ran-away'),
  'night-light-who-felt-forgotten': () => import('./night-light-who-felt-forgotten'),
  'night-the-stars-fell-down': () => import('./night-the-stars-fell-down'),
  'otters-who-held-hands': () => import('./otters-who-held-hands'),
  'pancake-mountain': () => import('./pancake-mountain'),
  'pants-that-wouldnt-stop-dancing': () => import('./pants-that-wouldnt-stop-dancing'),
  'penguin-who-wanted-to-be-a-flamingo': () => import('./penguin-who-wanted-to-be-a-flamingo'),
  'popcorn-that-wouldnt-stop-popping': () => import('./popcorn-that-wouldnt-stop-popping'),
  'robot-who-couldnt-follow-instructions': () => import('./robot-who-couldnt-follow-instructions'),
  'sandwich-as-tall-as-a-tower': () => import('./sandwich-as-tall-as-a-tower'),
  'secret-garden-kingdom': () => import('./secret-garden-kingdom'),
  'secret-tunnel-under-the-garden': () => import('./secret-tunnel-under-the-garden'),
  'seeds-that-hitchhike': () => import('./seeds-that-hitchhike'),
  'slowest-boat-in-the-world': () => import('./slowest-boat-in-the-world'),
  'snail-who-was-too-fast': () => import('./snail-who-was-too-fast'),
  'sock-monster-who-wanted-a-pair': () => import('./sock-monster-who-wanted-a-pair'),
  'thank-you-echo': () => import('./thank-you-echo'),
  'tiny-planet-couldnt-sleep': () => import('./tiny-planet-couldnt-sleep'),
  'toaster-that-launched-breakfast': () => import('./toaster-that-launched-breakfast'),
  'toy-train-to-toybox-kingdom': () => import('./toy-train-to-toybox-kingdom'),
  'vacuum-that-ate-the-living-room': () => import('./vacuum-that-ate-the-living-room'),
  'whale-with-the-hiccups': () => import('./whale-with-the-hiccups'),
  'why-do-we-sleep': () => import('./why-do-we-sleep'),
};

/** The story told in its poem's words; pictures, questions and everything else stay its own. */
export function inPoem(story: StarterStory, poem: PageTexts): StarterStory {
  const levels = Object.fromEntries(readingLevels.map((level) => [level, poem]));
  const text = Object.fromEntries(ageGroups.map((age) => [age, levels]));
  return { ...story, text: text as StarterStory['text'] };
}
