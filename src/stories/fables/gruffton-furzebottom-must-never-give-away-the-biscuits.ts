import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Meet the goats, {name}!',
  'Rule one: chomp!',
  'Rule two: climb!',
  'Rule three: biscuit song!',
  'NEVER give the biscuits!',
  'Snow! Knock, knock!',
  'Fancy goats! Ooh!',
  'Warm spot? Theirs.',
  'Biscuits? Theirs! Uh-oh.',
  'More! More! More!',
  'Shiver, shiver.',
  'Sun! Bye-bye!',
  'Why, Valentina?',
  'Sulky goats. Hmph.',
  'Honey-oat, honey-oat!',
  'A saved biscuit!',
  'Chomp! Old friends first.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  '{name} is visiting Gruffton. He’s grumpy, and he takes care of some goats. Here are the rules about his goats!',
  'Rule one! Goats love to chew. Gruffton writes a note that says NO CHEWING. Chomp! A goat named Scrumple eats the note.',
  'Rule two! Goats love to climb. They climb on rocks. They climb on Gruffton most of all!',
  'Rule three! Every morning, Gruffton sings the Biscuit Song. Then each goat gets one biscuit.',
  'Here’s the biggest rule! NEVER give your goats’ biscuits to anybody else.',
  'One night, there’s a big snowstorm. Knock, knock, knock! Who’s at the door?',
  'It’s three fancy wild goats, the Glitterhorns! They have pretty blue ribbons. “Darling, may we come in?” they ask.',
  'Gruffton thinks they’re so fancy! He lets them sleep by the warm stove. His own goats have to sleep by the cold door.',
  'In the morning, he gives the fancy goats ALL the biscuits! His own goats don’t get any. That’s the biggest rule! Oh no!',
  '“Get me a pillow, darling! Get me a mirror!” say the fancy goats. Gruffton runs and runs for them.',
  '{name} sees the old goats by the door. They’re shaking. “They’re cold,” says {name}. “They’re fine,” says Gruffton.',
  'Then the snow stops. The sun comes out. The fancy goats run away! “But I gave you everything!” says Gruffton.',
  '“Why are you going?” asks {name}. “He forgot his old friends for us,” they say. “One day, he’ll forget us too.”',
  'Gruffton looks at his old goats. They turn their backs on him. Now he feels so bad.',
  'So he puts them all by the warm stove. He sings the Biscuit Song, just for them. He sings the whole thing!',
  'Then Tiny Neville, the smallest goat, gives Gruffton a biscuit. He saved it for him all this time! Sniff. Gruffton almost cries.',
  'Gruffton writes a new rule. OLD FRIENDS COME FIRST. Chomp! A goat eats it. Gruffton just laughs.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'This is everything you need to know about the goats of Gruffton Furzebottom, a grumpy marmot on Mount Whistlecrag. {name} is visiting!',
  'Rule one: goats love to chew. Gruffton writes a grumpy note: NO CHEWING. Scrumple eats the note. Chomp.',
  'Rule two: goats love to climb. Up rocks, up fences, and mostly up Gruffton. “Hmph. Get off, Big Shirl.”',
  'Rule three: every morning, the Biscuit Song. “Honey-oat, honey-oat, one for every goat!” Gruffton grumbles every word.',
  'And the most important rule of all: you must NEVER, EVER give your goats’ biscuits to anybody else. And of course…',
  'One night a blizzard howls, and {name} is snowed in too. Knock, knock, knock! Who could it be?',
  'Three wild goats with frosty beards and ice-blue tassels. “Darling! We are the Glitterhorns. May we come in?”',
  '“Fancy goats!” Gruffton whispers. He gives them the warm spot by the stove. His own goats get the drafty door.',
  'In the morning, Gruffton sings the Biscuit Song… to the Glitterhorns. They get ALL the biscuits. The old goats get stalks.',
  '“A pillow, darling! A mirror! A hoof rub!” Gruffton runs and runs. No song for the old goats. Not one.',
  '{name} sees the old goats shivering by the door. “Hmph,” says Gruffton. “They’re fine. They’re only my goats.”',
  'On the fourth day the sun comes out. The Glitterhorns pack their tassels and skip off. “But I gave you everything!”',
  '“Why are you leaving?” asks {name}. Valentina sniffs. “You forgot your old friends for us. Soon you’d forget us too.”',
  'Gruffton turns around. His old goats turn their backs. Tiny Neville bleats. Gruffton’s grumpy face goes very wobbly.',
  'So Gruffton gives them the warm spot and calls out the Biscuit Song, every verse, very badly. “Honey-oat, honey-oat…”',
  'Then Tiny Neville brings out one squashed biscuit. He saved it for Gruffton, all along. “Hmph,” says Gruffton. Sniff.',
  'Gruffton writes a new rule: OLD FRIENDS FIRST. Scrumple eats it. Gruffton laughs. He doesn’t need the note anyway.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'This is everything you need to know about the goats of Gruffton Furzebottom, a grumpy old marmot with a knotted beard on Mount Whistlecrag. {name} has come to stay. “Hmph. Wipe your feet.”',
  'Rule number one: goats love to chew. Gruffton writes grumpy notes on scraps of paper: NO CHEWING. Scrumple eats the note. Chomp. Gruffton writes another. Chomp.',
  'Rule number two: goats love to climb. Up rocks, up fences, and mostly up Gruffton. “Hmph,” says Gruffton, with Big Shirl sitting on his head. “I don’t even like goats.”',
  'Rule number three: every morning, the Biscuit Song, and one honey-oat biscuit each. “Honey-oat, honey-oat, one for every goat!” Gruffton grumbles it. But he never misses a word.',
  'And the most important rule of all: you must NEVER, EVER give your goats’ biscuits to anybody else. Not a crumb. Not a nibble. And of course…',
  'One night a blizzard howls round the hut, and {name} is snowed in too. Knock, knock, knock! Gruffton opens the door, and in blows a heap of snow.',
  'And three wild goats, with frosty beards and ice-blue tassels on their horns. “Darling! We are the Glitterhorns. We do backflips. May we come in?”',
  '“Fancy goats!” Gruffton whispers. “If they stay, I’ll have the grandest herd on the mountain!” He gives them the warm spot by the stove. His old goats get the drafty door.',
  'In the morning, Gruffton sings the Biscuit Song… to the Glitterhorns. They get ALL the honey-oat biscuits. The old goats get a pile of dry stalks. The rule is broken!',
  '“A pillow, darling! A mirror! A hoof rub, please!” Gruffton scurries and fetches and fluffs. For three whole days there is no song for the old goats. Not one.',
  '{name} tugs Gruffton’s cape. “Your goats are shivering by the door.” “Hmph,” says Gruffton, fluffing a Glitterhorn pillow. “They’re fine. They’re only my goats.”',
  'On the fourth day the sun comes out. The Glitterhorns shake their tassels and skip off up the mountain. “Wait!” cries Gruffton. “But I gave you everything!”',
  '“Why are you leaving?” asks {name}. Valentina tosses her beard. “Darling, you forgot your old friends the moment we arrived. When newer goats come along, you’d forget us too.”',
  'Gruffton turns around. His old goats turn their backs on him. Tiny Neville gives a small, sad bleat. Gruffton’s grumpy face goes very, very wobbly.',
  'So Gruffton moves his old goats to the warm spot by the stove, and he calls out the Biscuit Song, every single verse, very loudly and very badly. “Honey-oat, honey-oat…”',
  'Then Tiny Neville brings out one squashed biscuit from under the hay. He saved it for Gruffton, all along, in case Gruffton got hungry. “Hmph,” says Gruffton. Then, “Sniff.”',
  'Gruffton writes a brand-new rule: OLD FRIENDS FIRST. Scrumple eats it. Chomp. And Gruffton laughs, a real laugh, because he won’t ever need that note again.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'This is everything you need to know about the goats of Gruffton Furzebottom, a grumpy old marmot with a knotted grey beard who lives in a hut on Mount Whistlecrag. {name} has come to stay. “Hmph,” says Gruffton. “Wipe your feet.”',
  'Rule number one: goats love to chew. Gruffton writes grumpy notes on scraps of paper: NO CHEWING. Scrumple eats the note. Chomp. Gruffton writes another one: I MEAN IT. Chomp.',
  'Rule number two: goats love to climb. Up rocks, up fences, up the chimney, and mostly up Gruffton. “Hmph,” says Gruffton, with Big Shirl sitting on his head. “I don’t even like goats.”',
  'Rule number three: every morning, the Biscuit Song, and one honey-oat biscuit each. “Honey-oat, honey-oat, one for every goat!” Gruffton grumbles it like a thundercloud. But he has never once missed a word.',
  'And the most important rule of all, the one you must never forget: you must NEVER, EVER give your goats’ biscuits to anybody else. Not a crumb. Not a nibble. Not a sniff. And of course…',
  'One night a blizzard howls round the hut, and {name} is snowed in too. Knock, knock, knock! Gruffton grumbles to the door and opens it, and in blows an enormous heap of snow.',
  'And three wild goats, with frosty beards and ice-blue tassels swinging from their horns. “Darling! We are the Glitterhorns. We do backflips off glaciers. May we come in? We’re very famous.”',
  '“Fancy goats!” Gruffton whispers, eyes shining. “If they stay, I’ll have the grandest herd on the whole mountain!” He gives them the warm spot by the stove. His old goats get the drafty door.',
  'In the morning, Gruffton sings the Biscuit Song… to the Glitterhorns. They get ALL the honey-oat biscuits. The old goats get a pile of dry, scratchy stalks. The most important rule is broken!',
  '“A pillow, darling! A mirror! A hoof rub, please, the left one!” Gruffton scurries and fetches and fluffs. For three whole days there is no song for the old goats. Not one note.',
  '{name} tugs Gruffton’s patched cape. “Your goats are shivering by the door.” “Hmph,” says Gruffton, fluffing a Glitterhorn pillow. “They’re fine. They’re only my goats. They’ll always be here.”',
  'On the fourth day the sun comes out, bright and blue. The Glitterhorns shake their tassels and skip off up the mountain without a backward glance. “Wait!” cries Gruffton. “But I gave you everything!”',
  '“Why are you leaving?” asks {name}. Valentina tosses her frosty beard. “Darling, you forgot your old friends the moment we walked in. When newer, fancier goats come along, you’d forget us too.”',
  'Gruffton turns around slowly. His old goats turn their backs on him, all four in a row. Tiny Neville gives a small, sad bleat. Gruffton’s grumpy face goes very, very wobbly.',
  'So Gruffton moves his old goats to the warm spot by the stove, sets the best biscuits in front of them, and calls out the Biscuit Song, every single verse, very loudly and very badly. “Honey-oat, honey-oat…”',
  'Then Tiny Neville trots out one squashed biscuit from under the hay. He saved it for Gruffton, all along, in case Gruffton got hungry running about. “Hmph,” says Gruffton. Then, very quietly, “Sniff.”',
  'Gruffton writes a brand-new rule in big letters: OLD FRIENDS FIRST. Scrumple eats it. Chomp. And Gruffton laughs, a real laugh, because he will never, ever need that note again.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'This is everything you need to know about the goats of Gruffton Furzebottom, a grumpy old marmot with a knotted grey beard and a patched red cape, who lives in a crooked hut on Mount Whistlecrag. {name} has come to stay. “Hmph,” says Gruffton. “Wipe your feet.”',
  'Rule number one: goats love to chew. Gruffton writes grumpy notes on scraps of paper and pins them up: NO CHEWING. Scrumple eats the note. Chomp. Gruffton writes another one: I MEAN IT. Chomp. Gruffton sighs.',
  'Rule number two: goats love to climb. Up rocks, up fences, up the chimney pot, and mostly up Gruffton. “Hmph,” says Gruffton, with Big Shirl sitting on his head like a woolly lump. “I don’t even like goats.”',
  'Rule number three: every morning, the Biscuit Song, and one honey-oat biscuit each. “Honey-oat, honey-oat, one for every goat!” Gruffton grumbles it like a thundercloud with a cold. But he has never, not once, missed a word.',
  'And the most important rule of all, the one you must never, ever forget: you must NEVER, EVER give your goats’ biscuits to anybody else. Not a crumb. Not a nibble. Not even a tiny sniff. And of course… you can guess.',
  'One night a blizzard howls round the hut, and {name} is snowed in too. Knock, knock, knock! Gruffton grumbles all the way to the door and opens it, and in blows an enormous heap of snow that buries Gorsebutton.',
  'And three wild goats, with frosty beards and ice-blue tassels swinging from their curly horns. “Darling! We are the Glitterhorns. We do backflips off glaciers. We have our own song. May we come in? We’re terribly famous.”',
  '“Fancy goats!” Gruffton whispers, eyes shining like buttons. “If they stay, I’ll have the grandest herd on the whole mountain!” He gives them the warm spot by the stove and his softest rug. His old goats get the drafty door.',
  'In the morning, Gruffton sings the Biscuit Song… to the Glitterhorns. They get ALL the honey-oat biscuits, warmed on a plate. The old goats get a pile of dry, scratchy stalks. The most important rule is broken into crumbs!',
  '“A pillow, darling! A mirror! A hoof rub, please, the left one, gently!” Gruffton scurries and fetches and fluffs until his beard comes untied. For three whole days there is no song for the old goats. Not one single note.',
  '{name} tugs Gruffton’s patched cape. “Your goats are shivering by the door.” “Hmph,” says Gruffton, fluffing a Glitterhorn pillow for the ninth time. “They’re fine. They’re only my goats. They’ll always be here.”',
  'On the fourth day the sun comes out, bright and blue and dazzling. The Glitterhorns shake their tassels and skip off up the mountain without even a backward glance. “Wait!” cries Gruffton. “But I gave you everything!”',
  '“Why are you leaving?” asks {name}. Valentina tosses her frosty beard. “Darling, you forgot your old friends the very moment we walked in. So when newer, fancier goats come along, you would forget us too. Ta-ta!”',
  'Gruffton turns around slowly. His old goats turn their backs on him, all four in a row, like a woolly wall. Tiny Neville gives a small, sad bleat. And Gruffton’s grumpy face goes very, very wobbly indeed.',
  'So Gruffton moves his old goats to the warm spot by the stove, sets the best biscuits in front of them, and calls out the Biscuit Song, every single verse, even the forgotten ones, very loudly and very badly. “Honey-oat, honey-oat…”',
  'Then Tiny Neville trots out one squashed biscuit from under the hay. He had saved it for Gruffton, all along, in case Gruffton got hungry running about after fancy goats. “Hmph,” says Gruffton. Then, very quietly, “Sniff.”',
  'Gruffton writes a brand-new rule in big, careful letters: OLD FRIENDS FIRST. Scrumple eats it. Chomp. And Gruffton laughs, a real, rumbly laugh, because he knows he will never, ever need that note again.',
];

export default {
  id: 'gruffton-furzebottom-must-never-give-away-the-biscuits',
  title: 'Gruffton Furzebottom Must NEVER Give Away the Biscuits',
  mood: 'daytime',
  genre: 'fablesTogether',
  voice: 'silly-rules',
  touches: ['grumpy-heart', 'shout-along'],
  source: { tale: 'The Goatherd and the Wild Goats', origin: "Aesop's Fables (Townsend no. 59)" },
  blurb:
    'Gruffton the marmot says he doesn’t even like goats, but he never misses the morning Biscuit Song. Then a blizzard blows in three terribly famous wild goats, and Gruffton breaks the most important rule of all. Luckily {name} is snowed in too.',
  lesson: 'Don’t forget your old friends just because new, exciting ones come along.',
  artStyle:
    'Chunky crayon and wax-resist texture on cream paper, with snowy whites, pine greens, hut-wood browns, berry red and icy blues; a crooked wooden hut with a smoking chimney on the steep, snowy slopes of Mount Whistlecrag, a pot-bellied stove inside, scraps of paper notes pinned everywhere (always with a bite out of them). Gruffton Furzebottom is a round, grumpy brown marmot with bushy eyebrows, a long grey beard tied in a knot, a patched red cape and a pencil stub behind his ear. His four old goats: Scrumple, small and scruffy grey, always chewing a note; Big Shirl, huge, white and fluffy, usually sitting on something or someone; Gorsebutton, brown with a yellow bell; and Tiny Neville, a very small black kid goat with one white sock. The Glitterhorns are three tall, glossy wild goats with frost-tipped beards and ice-blue tassels swinging from curly horns, always posing: Valentina (silver, the leader), Sebastian (caramel, the backflipper) and Fabienne (snow-white, holding a mirror). The Biscuit Song appears as hand-lettered words curling through the air.',
  scenes: [
    'Mount Whistlecrag: Gruffton the grumpy marmot at the door of his crooked hut, the child arriving with a backpack, four goats peeking out behind him.',
    'Gruffton pinning up a note saying NO CHEWING while Scrumple munches the last one.',
    'Goats on rocks, on the fence, on the chimney, and Big Shirl sitting on Gruffton’s head.',
    'Morning: Gruffton scowling as he sings, handing one honey-oat biscuit to each goat; the song words curling in the air.',
    'A big hand-lettered sign: NEVER, EVER GIVE YOUR GOATS’ BISCUITS AWAY, with a tiny worried Tiny Neville beneath it.',
    'A howling blizzard at night; the child and goats by the stove; Gruffton opening the door and snow pouring in on Gorsebutton.',
    'Three glamorous wild goats posing in the doorway with frosty beards and ice-blue tassels.',
    'The Glitterhorns lounging by the warm stove on Gruffton’s softest rug; the old goats squashed by the drafty door.',
    'Gruffton serving warm biscuits on a plate to the Glitterhorns; the old goats staring at dry stalks.',
    'Gruffton rushing about with a pillow, a mirror and a hoof-rub brush, his beard coming untied; the old goats silent in the corner.',
    'The child tugging Gruffton’s cape and pointing at the shivering old goats; Gruffton fluffing a pillow.',
    'Bright sun on snow: the Glitterhorns skipping off up the mountain; Gruffton waving his paws.',
    'Valentina looking back over her shoulder with a toss of her frosty beard as the child asks why.',
    'The four old goats in a row with their backs to Gruffton; Tiny Neville peeking; Gruffton’s face wobbling.',
    'Gruffton singing at the top of his voice by the stove, the old goats in the warm spot with biscuits.',
    'Tiny Neville holding up one squashed biscuit for Gruffton; Gruffton wiping his eye.',
    'Gruffton pinning up OLD FRIENDS FIRST, Scrumple chomping it, everyone laughing, goats climbing all over Gruffton.',
  ],
  text: {
    '2-3': { simple: step1, harder: step2, challenging: step3 },
    '4-5': { simple: step2, harder: step3, challenging: step4 },
    '6-7': { simple: step3, harder: step4, challenging: step5 },
    '8-9': { simple: step4, harder: step5, challenging: step6 },
  },
  choices: [
    {
      afterPage: 7,
      ask: 'The Glitterhorns are dripping snow on the rug! What should {name} bring them: towels, or warm milk?',
      options: [
        {
          icon: '🧺',
          label: 'Towels',
          line: '{name} hands out towels. The Glitterhorns wrap them round like scarves and pose.',
        },
        {
          icon: '🥛',
          label: 'Warm milk',
          line: '{name} pours warm milk. “Darling, does it come with froth?”',
        },
      ],
    },
    {
      afterPage: 14,
      ask: 'How should Gruffton say sorry to his goats? What should {name} suggest: a sorry note, or the Biscuit Song?',
      options: [
        {
          icon: '📝',
          label: 'A sorry note',
          line: 'Gruffton writes a sorry note. Scrumple eats it. Chomp. Time for a better idea.',
        },
        {
          icon: '🎵',
          label: 'The Biscuit Song',
          line: '“Sing them the Biscuit Song!” says {name}. Gruffton clears his throat.',
        },
      ],
    },
  ],
} satisfies StarterStory;
