import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Shiny Cora. Hush-a.',
  'Shine, shine, all mine!',
  'Clink, clink. Little crabs.',
  'Hello, {name}.',
  'Gray sky. Big wind.',
  'Roll, roll, little crabs!',
  'The shine! This way!',
  '“Come in,” says Cora.',
  'Squeeze in!',
  'Warm. Snug. Hush-a.',
  'Smudges. Footprints.',
  'Shine, shine, ours.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Cora is a crab. She lives on the beach by the sea. Her shell is the shiniest one of all!',
  'She rubs it every day to make it shine. “Shine, shine, all mine!” she says.',
  'Three little hermit crabs come to look. They want to see their faces in her shell. But Cora runs away. She doesn’t want them to touch it!',
  '{name} comes to the beach with a red bucket. {name} sits very still and watches the crabs. The smallest one is Lolly.',
  'The sky gets dark. The wind starts to blow. A storm is coming! But Cora keeps rubbing her shell. She doesn’t see it.',
  'The wind blows the little crabs around! They roll and roll. They’re so small, and they have no place to hide!',
  'It’s so dark now. But Cora’s shell shines like a lamp! The little crabs see the light and run to it.',
  '“Cora, your shell is so big,” says {name}. “Can they hide under it?”',
  'Cora doesn’t want a dirty shell. But then she looks at Lolly. Lolly is cold and scared. “Come in,” says Cora.',
  'They all hide under the shell. It’s very full in there, but it’s warm. Lolly giggles. Cora laughs too.',
  'In the morning, the storm is over. Now there are little footprints all over Cora’s shell! But Cora doesn’t mind.',
  '“Shine, shine, ours!” sings Cora. Now she shares her shell with her friends. Hush-a, says the sea.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'At Periwinkle Cove, where the tide draws lace on the sand, lives Cora, with the shiniest shell on the beach. Hush-a, says the sea.',
  'Every morning, Cora polishes her shell with seafoam. “Good morning, gorgeous,” she tells her reflection. “Shine, shine, all mine.”',
  'Three hermit crabs shuffle close to see their faces in her shine: Tib in a bottle cap that clinks, Tuck, and little Lolly. Cora scuttles off.',
  '{name} comes down to the cove with a red bucket, and sits very still, and watches.',
  'The sky turns the color of an old spoon. The wind begins to blow. But Cora is busy polishing, and doesn’t notice.',
  'The waves grow tall. The little hermit crabs roll and tumble in the wind, with nowhere to hide.',
  'Only Cora’s shell catches the last light, gleaming like a lantern. The hermit crabs follow the gleam, and so does {name}.',
  '{name} kneels in the wet sand. “Cora, your shell is the biggest on the beach. Could they shelter under it?”',
  'Cora thinks of smudges and sandy feet. Then she looks at little Lolly, shivering. “Come in,” she says softly.',
  'The storm rumbles over. Under the shell it is crowded and warm. Tib clinks. Lolly giggles. Cora laughs too.',
  'In the morning, the sky is washed clean. Cora’s shell is covered in tiny footprints. She reaches for the seafoam, and stops.',
  'Now Cora says, “Good morning, gorgeous,” to everyone. “Shine, shine, ours.” Hush-a, says the sea. Hush-a.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'At Periwinkle Cove, where the tide draws lace on the sand and the gulls fold their wings, lives Cora, with the shiniest shell on the whole beach. Hush-a, hush-a, says the sea.',
  'Every morning, Cora polishes her shell with seafoam until it shines like a spoon. “Good morning, gorgeous,” she tells her reflection. “No touching. Shine, shine, all mine.”',
  'Three hermit crabs shuffle close, hoping to see their faces in her shine: Tib in a bottle cap that clinks, Tuck in a snail shell much too small, and little Lolly. Cora scuttles away.',
  '{name} comes down to the cove with a red bucket. Instead of digging, {name} sits very still and watches the little crabs, who look a bit lonely, and a bit cold.',
  'The sky turns the color of an old spoon. The wind begins to blow, and the gulls fly home. But Cora is busy polishing one last spot, and doesn’t notice a thing.',
  'The waves grow tall and loud. The little hermit crabs roll and tumble in the wind, clink, clink, with nowhere to hide. Even the red bucket goes rolling.',
  'Only Cora’s shell catches the last bit of light, gleaming like a lantern on the dark sand. The hermit crabs follow the gleam, and so does {name}.',
  '{name} kneels in the wet sand beside her. “Cora, your shell is the biggest on the beach. Could they shelter under it, just for the storm?”',
  'Cora thinks of smudges and sandy feet and fingerprints. Then she looks at little Lolly, shivering in the wind. Something in her softens. “Come in,” she says.',
  'The storm rumbles over all night. Under the shell, it is crowded and warm. Tib’s cap clinks. Lolly giggles. They tell stories, and Cora laughs harder than she ever has.',
  'In the morning, the sky is washed clean. Cora’s shell is covered in tiny footprints and smudges. She reaches for the seafoam to polish them away, and then she stops.',
  'Now Cora says, “Good morning, gorgeous,” to everyone on the beach, one by one. “Shine, shine, ours,” she sings. And the sea says, softly, hush-a, hush-a.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'At Periwinkle Cove, where the tide draws lace on the sand and the gulls fold their wings like letters, lives Cora, with the shiniest shell on the whole beach. Hush-a, hush-a, says the sea.',
  'Every morning, Cora polishes her shell with seafoam until it shines like a spoon in a drawer. “Good morning, gorgeous,” she tells her reflection. “No touching, please. Shine, shine, all mine.”',
  'Three hermit crabs shuffle close, hoping to see their faces in her shine: Tib in a bottle cap that clinks, Tuck in a snail shell much too small, and little Lolly, who has no shell at all. Cora scuttles away.',
  '{name} comes down to the cove with a red bucket. Instead of digging, {name} sits very still and watches the little crabs, who look a bit lonely, and a bit cold, and very small next to the sea.',
  'The sky turns the color of an old spoon. The wind begins to blow, and the gulls fly home. But Cora is busy polishing one last spot, and then another last spot, and doesn’t notice a thing.',
  'The waves grow tall and loud. The little hermit crabs roll and tumble in the wind, clink, clink, with nowhere to hide. Even {name}’s red bucket goes rolling down the beach.',
  'But Cora’s shell, so carefully polished, catches the very last bit of light and gleams like a lantern on the dark sand. The hermit crabs follow the gleam, and so does {name}.',
  '{name} kneels in the wet sand beside her. “Cora, your shell is the biggest on the beach. Could they shelter under it, just for the storm? Please?”',
  'Cora thinks of smudges and sandy feet and tiny claws. Then she looks at little Lolly, shivering in the wind with no shell at all. Something in her softens, like sand when the tide comes in. “Come in,” she says.',
  'The storm rumbles over all night long. Under the shell, it is crowded and warm. Tib’s cap clinks. Lolly giggles. They tell stories of faraway rock pools, and Cora laughs harder than she ever has.',
  'In the morning, the sky is washed clean and pink. Cora’s shell is covered in tiny footprints and smudges and one small sandy heart. She reaches for the seafoam to polish them away, and then she stops.',
  'Now Cora says, “Good morning, gorgeous,” to everyone on the beach, one by one, and Lolly lives in {name}’s old seashell. “Shine, shine, ours,” sings Cora. And the sea says, softly, hush-a, hush-a.',
];

/** Ages 8-9 challenging. */
const step6: PageTexts = [
  'At Periwinkle Cove, where the tide draws lace on the sand and the gulls fold their wings like letters, lives Cora, with the shiniest shell on the whole beach. It holds the sunrise in the morning and the moon at night. Hush-a, hush-a, says the sea.',
  'Every morning, Cora polishes her shell with seafoam until it shines like a spoon in a drawer. “Good morning, gorgeous,” she tells her reflection, and her reflection agrees. “No touching, please. Shine, shine, all mine.”',
  'Three hermit crabs shuffle close, hoping to see their faces in her shine: Tib in a bottle cap that clinks when he walks, Tuck in a snail shell much too small, and little Lolly, who has no shell at all. Cora scuttles away.',
  '{name} comes down to the cove with a red bucket. Instead of digging, {name} sits very still and watches the little crabs, who look a bit lonely, and a bit cold, and very, very small next to the great gray sea.',
  'The sky turns the color of an old spoon. The wind begins to blow, and the gulls fly home without a word. But Cora is busy polishing one last spot, and then another last spot, and doesn’t notice a thing.',
  'The waves grow tall and loud and white at the tops. The little hermit crabs roll and tumble in the wind, clink, clink, with nowhere to hide. Even {name}’s red bucket goes rolling away down the beach.',
  'But Cora’s shell, so carefully polished, catches the very last bit of light and gleams like a lantern on the dark sand. The hermit crabs follow the gleam, scrambling, and so does {name}.',
  '{name} kneels in the wet sand beside her, very close. “Cora, your shell is the biggest on the whole beach. Could they shelter under it, just for the storm? Please?”',
  'Cora thinks of smudges and sandy feet and tiny, scratchy claws. Then she looks at little Lolly, shivering in the wind with no shell at all. Something in her softens, the way sand softens when the tide comes in. “Come in,” she says.',
  'The storm rumbles over all night long. Under the shell, it is crowded and warm and smells of seaweed. Tib’s cap clinks. Lolly giggles. They tell stories of faraway rock pools, and Cora laughs harder than she ever has in her life.',
  'In the morning, the sky is washed clean and pink. Cora’s shell is covered in tiny footprints and smudges and one small, sandy heart that Lolly drew. Cora reaches for the seafoam to polish them away, and then she stops.',
  'Now Cora says, “Good morning, gorgeous,” to everyone on the beach, one by one, and Lolly lives in a pearly shell that {name} found. “Shine, shine, ours,” sings Cora. It turns out that warm is even better than shiny. Hush-a, hush-a, says the sea.',
];

export default {
  id: 'crab-with-the-shiniest-shell',
  title: 'The Crab With the Shiniest Shell',
  mood: 'daytime',
  genre: 'feelings',
  voice: 'tender-lyrical',
  touches: ['big-little-moments'],
  blurb:
    'Cora the crab polishes her shell all day and lets no one near it. Then a storm rolls into Periwinkle Cove, and {name} asks her one brave question.',
  lesson: 'Sharing your space can feel warmer than shining alone.',
  artStyle:
    'Luminous watercolor seascapes with wet-in-wet skies and salt-sprinkle textures for sand and spray, edged with fine sepia ink lines. Periwinkle Cove has lacy tide marks, smooth pebbles, curls of seaweed and gulls like folded letters. Cora is a broad, round crab with a mirror-bright pearly shell that reflects the sky, small proud eyes on stalks and a scrap of seafoam she polishes with. Tib wears a green bottle cap, Tuck squeezes into a too-small snail shell, and tiny Lolly is pale pink and shell-less until the end. {name} carries a red bucket. Palette of pearl, sea-glass green, storm slate and dawn pink, with Cora’s shell always the brightest thing on the page.',
  scenes: [
    'Periwinkle Cove at sunrise; Cora’s shell glowing on the sand.',
    'Cora polishing her shell with seafoam and admiring her reflection.',
    'Three hermit crabs peeking at Cora; Cora scuttling away.',
    '{name} sitting still on the sand with a red bucket.',
    'A spoon-gray sky and rising wind; Cora still polishing.',
    'Little hermit crabs tumbling in the wind; the red bucket rolling.',
    'Cora’s shell gleaming like a lantern on the dark beach.',
    '{name} kneeling beside Cora, asking.',
    'Cora looking at shivering Lolly, softening.',
    'Everyone crowded warm under Cora’s shell while the storm passes.',
    'Morning; Cora’s shell covered in footprints and a sandy heart.',
    'Cora greeting everyone; Lolly in a new pearly shell.',
  ],
  text: {
    '2-3': { simple: step1, harder: step2, challenging: step3 },
    '4-5': { simple: step2, harder: step3, challenging: step4 },
    '6-7': { simple: step3, harder: step4, challenging: step5 },
    '8-9': { simple: step4, harder: step5, challenging: step6 },
  },
  choices: [
    {
      afterPage: 4,
      ask: 'What should {name} give the little hermit crabs: a pearly shell to try, or a smooth pebble to rest on?',
      options: [
        {
          icon: '🐚',
          label: 'A pearly shell',
          line: '{name} finds a pearly shell and sets it down for Lolly to try.',
        },
        {
          icon: '🪨',
          label: 'A smooth pebble',
          line: '{name} sets down a smooth, warm pebble, a little crab chair.',
        },
      ],
    },
    {
      afterPage: 9,
      ask: 'How should {name} keep the wind out: cupped hands, or a seaweed curtain?',
      options: [
        {
          icon: '🤲',
          label: 'Cupped hands',
          line: '{name} cups both hands around the shell, a little wall against the wind.',
        },
        {
          icon: '🌿',
          label: 'A seaweed curtain',
          line: '{name} drapes soft seaweed over the edge of the shell, like a curtain.',
        },
      ],
    },
  ],
} satisfies StarterStory;
