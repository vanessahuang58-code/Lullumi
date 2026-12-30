import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'HEE-HONK! Hi, {name}!',
  'Zree-zree-zree!',
  '“Dew?” Dew!',
  'Rub, rub… FLUMP!',
  'Lick. Lick. GRUMBLE!',
  'Hay? No hay!',
  '“Hee… honk?”',
  'Wobble, wobble. Down.',
  '“Why dew?”',
  'Grass AND dew!',
  'Munch, munch, munch!',
  'Still HEE-HONK!',
  'Too quiet!',
  '{name} has an idea!',
  'Zree-zree… HEE-HONK!',
  'Hooray, Norbert!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'This is Norbert the donkey. He wants to sing like a grasshopper. {name} helps him. But he sings HEE-HONK!',
  'Step one: find some grasshoppers. Here are three! Zree-zree-zree! They sing so softly.',
  'Step two: ask how they do it. “We eat grass with dew on it,” they say. Dew is little drops of water. Norbert only hears “dew”!',
  'Step three: do what they do. They sing with their back legs! So Norbert lifts his leg. FLUMP! He falls down.',
  'Step four: eat only dew. He licks some off a leaf. But that’s not food! His tummy goes GRUMBLE.',
  'Step five: do NOT think about hay. Oh dear. Now he’s thinking about hay!',
  'Step six: sing some more. But he’s so hungry that his song is very small. “Hee… honk?” {name} writes that on a clipboard.',
  'Step seven: don’t fall down. Norbert falls down. He’s too hungry to stand up!',
  'Tizzy the grasshopper hops on his nose. “Why are you only eating dew?” “You told me to!” says Norbert.',
  '“What did you tell him?” asks {name}. “We said GRASS, with dew on it!” they say. “We eat grass!”',
  'Oh! So Norbert eats a big pile of hay. Munch, munch! Now he feels better.',
  'He sings again. HEE-HONK! It’s loud. He doesn’t sound like a grasshopper. He’s a donkey, and that’s okay!',
  'That night there’s a big show. The grasshoppers sing. But they’re so quiet that nobody can hear them!',
  '{name} has an idea. “Your song needs a big, loud ending. Norbert can do that!”',
  'Zree-zree-zree… HEE-HONK! Now everybody can hear it. They all clap and cheer!',
  'So Norbert has a new plan. Step one: eat your hay. Step two: be a donkey!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'How to Sing Like a Grasshopper, by Norbert Thistlewick, donkey. Helper: {name}. When Norbert sings, it goes HEE-HONK!',
  'Step 1: Find some grasshoppers. Easy. The Dewdrop Trio are singing in the clover: zree-zree-zree. So pretty!',
  'Step 2: Ask their secret. “We eat grass, with a sip of dew,” says Clicketta. Norbert’s floppy ear only hears “dew.”',
  'Step 3: Copy their moves. Grasshoppers sing by rubbing their back legs. Norbert rubs his back leg. FLUMP. He falls over.',
  'Step 4: Eat only dew. Norbert licks the dew off one clover leaf. That’s breakfast. His tummy goes GRUMBLE.',
  'Step 5: Do NOT think about hay. Norbert is not thinking about hay. (Look at the picture. He is.)',
  'Step 6: Practise. “Hee… honk?” His voice is thin and wobbly. His tummy rumbles louder than his song.',
  'Step 7: Do not lie down in the middle of the meadow. Norbert lies down in the middle of the meadow.',
  'Little Tizzy the grasshopper hops onto his nose. “Why are you only eating dew?” “Because you said!”',
  '{name} reads the guide and asks Clicketta, “What did you really say?” “GRASS, with dew on it! We eat grass!”',
  'Step 8, written by {name}: Eat your breakfast. Norbert munches a huge pile of hay. “This was not in the guide.”',
  'Then he sings. HEE-HONK! “I’ll never sound like you.” Clicketta laughs. “We’ll never sound like you either!”',
  'That night is Talent Night. The trio sing their song, but it’s so quiet that nobody at the back can hear.',
  '{name} has an idea. “Your song needs a big, loud ending. And we know someone with a VERY big voice.”',
  'Zree-zree-zree… HEE-HONK! The whole meadow hears it. The cows uncover their ears and cheer!',
  'Norbert writes a brand-new guide: How to Sing Like a Donkey. Step 1: Eat your hay. Step 2: Be a donkey.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'How to Sing Like a Grasshopper, by Norbert Thistlewick, a tubby donkey with one ear up and one ear flopped. Helper: {name}. When Norbert sings, it goes HEE-HONK! The cows cover their ears.',
  'Step 1: Find some grasshoppers. Easy. The Dewdrop Trio are singing in the clover at Buttercup Bottom: zree-zree-zree. It is the prettiest sound in the meadow.',
  'Step 2: Ask their secret. “We eat grass, with a little sip of dew,” says Clicketta. But that’s Norbert’s floppy ear side. All he hears is “dew.” He writes DEW in big letters.',
  'Step 3: Copy their moves. Grasshoppers sing by rubbing their back legs against their wings. Norbert rubs his back leg against his tummy. It squeaks. Then FLUMP. He falls over.',
  'Step 4: Eat only dew. Norbert licks the dew off one clover leaf. Then another. “Delicious,” he says. “Very filling.” His tummy goes GRUMBLE. “That was a cloud,” says Norbert.',
  'Step 5: Do NOT think about hay. Norbert is not thinking about hay. He is definitely not thinking about a hay castle with a hay slide. (Look at the picture. He is.)',
  'Step 6: Practise. “Hee… honk?” Norbert’s voice is thin and wobbly. His tummy rumbles louder than his song. “I am NOT hungry,” he says, and nibbles his own pencil.',
  'Step 7: Do not lie down in the middle of the meadow. Norbert lies down in the middle of the meadow. “I am just resting my ears,” he says, very faintly.',
  'Little Tizzy the grasshopper hops onto Norbert’s nose. “Hic! Why are you only eating dew?” Norbert waves the guide weakly. “Because YOU said so! Grasshoppers eat dew!”',
  '{name} reads the guide, then looks at Norbert’s floppy ear. “Clicketta, what did you really say?” “GRASS, with dew on it!” says Clicketta. “We munch grass all day. Just like donkeys!”',
  'Step 8, crossed out and rewritten by {name}: Eat your breakfast. Norbert munches a huge pile of hay. Munch, munch, munch. His tummy goes quiet. “This step was not in the guide,” he grumbles.',
  'Then Norbert sings. HEE-HONK! “Hmph. I’ll never sound like a grasshopper.” Clicketta laughs. “And we’ll never sound like a donkey. What’s right for us isn’t right for you.”',
  'That night is Moonrise Talent Night, under the big ringed planet. The Dewdrop Trio sing their song, but it is so quiet that nobody at the back can hear a single zree.',
  '{name} has an idea. “Your song needs a big, loud ending,” {name} tells the trio. “And we know someone with a VERY big voice.” Everyone turns to look at Norbert.',
  'Zree-zree-zree… zree-zree-zree… HEE-HONK! The whole meadow hears it. The owls hoot. The cows uncover their ears and stomp for more. Tizzy is so happy he forgets to hiccup.',
  'Norbert writes a brand-new guide: How to Sing Like a Donkey. Step 1: Eat your hay. Step 2: Be a donkey. Step 3: HEE-HONK. Tizzy tries Step 1. He does not like hay.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'How to Sing Like a Grasshopper, by Norbert Thistlewick, a tubby grey donkey with one ear up, one ear flopped, and a pencil behind the up one. Helper: {name}. When Norbert sings, it goes HEE-HONK! The cows cover their ears.',
  'Step 1: Find some grasshoppers. Easy. The Dewdrop Trio are singing in the clover at Buttercup Bottom: zree-zree-zree. It is the prettiest sound in the whole meadow, and Norbert wants it very badly.',
  'Step 2: Ask their secret. “We eat grass, with a little sip of dew,” says Clicketta, the biggest grasshopper. But she says it into Norbert’s floppy ear. All he hears is “dew.” He writes DEW in very big letters.',
  'Step 3: Copy their moves. Grasshoppers sing by rubbing their back legs against their wings. Norbert rubs his back leg against his round tummy. It squeaks like a balloon. Then FLUMP. He falls over.',
  'Step 4: Eat only dew. At sunrise, Norbert licks the dew off one clover leaf. Then another. “Delicious,” he says. “Very filling.” His tummy goes GRUMBLE. “That was thunder,” says Norbert. The sky is perfectly blue.',
  'Step 5: Do NOT think about hay. Norbert is not thinking about hay. He is definitely not thinking about a hay castle with a hay slide and a hay flag on top. (Look at the picture. He is.)',
  'Step 6: Practise every day. “Hee… honk?” Norbert’s voice comes out thin and wobbly. His tummy rumbles louder than his song. “I am NOT hungry,” he says, and absent-mindedly nibbles his own pencil.',
  'Step 7: Do not lie down in the middle of the meadow. Norbert lies down in the middle of the meadow, legs in the air. “I am only resting my ears,” he says, very faintly.',
  'Little Tizzy the grasshopper, who hiccups when he worries, hops onto Norbert’s nose. “Hic! Why are you only eating dew?” Norbert waves the guide weakly. “Because YOU said so! Grasshoppers eat dew!”',
  '{name} reads the guide, then looks at Norbert’s floppy ear. “Clicketta, what did you really say?” “GRASS, with dew on it!” says Clicketta. “We munch grass and leaves all day long. Just like donkeys!”',
  'Step 8, crossed out and rewritten in big letters by {name}: Eat your breakfast. Norbert munches a huge pile of hay. Munch, munch, munch. His tummy finally goes quiet. “This step was NOT in the guide,” he grumbles.',
  'Then Norbert sings. HEE-HONK! “Hmph. I will never sound like a grasshopper.” Clicketta laughs. “And we will never sound like a donkey. What’s right for a grasshopper isn’t right for you.”',
  'That night is Moonrise Talent Night, under the big ringed planet. The Dewdrop Trio sing their song beautifully, but it is so quiet that nobody at the back can hear a single zree. Tizzy starts hiccuping.',
  '{name} has an idea. “Your song needs a big, loud ending,” {name} tells the trio. “And we happen to know someone with a VERY big voice.” Slowly, everyone turns to look at Norbert.',
  'Zree-zree-zree… zree-zree-zree… HEE-HONK! The whole meadow hears it, right to the back. The owls hoot. The cows uncover their ears and stomp for more. Tizzy is so happy that he forgets to hiccup.',
  'The next morning, Norbert writes a brand-new guide: How to Sing Like a Donkey. Step 1: Eat your hay. Step 2: Be a donkey. Step 3: HEE-HONK. Tizzy tries Step 1. He does not like hay at all.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'How to Sing Like a Grasshopper, by Norbert Thistlewick, a tubby grey donkey with one ear up, one ear flopped, and a pencil behind the up one. Helper: {name}. Norbert writes guides for everything. When Norbert sings, it goes HEE-HONK! The cows cover their ears.',
  'Step 1: Find some grasshoppers. Easy. The Dewdrop Trio are singing in the clover at Buttercup Bottom: zree-zree-zree, zree-zree-zree. It is the prettiest sound in the whole meadow, and Norbert wants it very, very badly.',
  'Step 2: Ask their secret. “We eat grass, with a little sip of dew,” says Clicketta, the biggest grasshopper. But she says it right into Norbert’s floppy ear, which is mostly fluff. All he hears is “dew.” He writes DEW in very big letters and underlines it twice.',
  'Step 3: Copy their moves. Real grasshoppers sing by rubbing their back legs against their wings. Norbert rubs his back leg against his round tummy. It squeaks like a balloon at a party. Then FLUMP. He falls over.',
  'Step 4: Eat only dew. At sunrise, Norbert licks the dew off one clover leaf. Then another. “Delicious,” he says. “Very filling.” His tummy goes GRRRUMBLE. “That was thunder,” says Norbert. The sky is perfectly, completely blue.',
  'Step 5: Do NOT think about hay. Norbert is not thinking about hay. He is definitely not thinking about a hay castle with a hay slide, a hay drawbridge and a little hay flag on top. (Look at the picture. He is.)',
  'Step 6: Practise every day. “Hee… honk?” Norbert’s voice comes out thin and wobbly, like a squeaky gate. His tummy rumbles louder than his song. “I am NOT hungry,” he says, and absent-mindedly nibbles the end of his own pencil.',
  'Step 7: Do not lie down in the middle of the meadow. Norbert lies down in the middle of the meadow, all four legs in the air, like a table someone has tipped over. “I am only resting my ears,” he says, very faintly.',
  'Little Tizzy the grasshopper, who hiccups whenever he worries, hops onto Norbert’s nose. “Hic! Why are you only eating dew?” Norbert waves the guide weakly at him. “Because YOU said so! Everybody knows grasshoppers eat dew!”',
  '{name} reads the guide, then looks hard at Norbert’s floppy ear. “Clicketta, what did you really say?” “GRASS, with dew on it!” says Clicketta. “We munch grass and leaves all day long. Just like donkeys do!” Norbert’s up-ear goes pink.',
  'Step 8, crossed out and rewritten in big letters by {name}: Eat your breakfast. Norbert munches a huge pile of sweet hay. Munch, munch, munch. His tummy finally goes quiet, and his legs stop wobbling. “This step was NOT in the guide,” he grumbles.',
  'Then Norbert sings. HEE-HONK! “Hmph. I will never, ever sound like a grasshopper.” Clicketta laughs her tinkly laugh. “And we will never sound like a donkey. What’s right for a grasshopper isn’t right for you, Norbert. That’s allowed.”',
  'That night is Moonrise Talent Night, under the big ringed planet that hangs over the meadow. The Dewdrop Trio sing their song beautifully, but it is so quiet that nobody at the back can hear a single zree. Tizzy starts hiccuping.',
  '{name} has an idea. “Your song needs a big, loud, booming ending,” {name} tells the trio. “And we happen to know someone with a VERY big voice.” Slowly, one by one, everyone in the meadow turns to look at Norbert.',
  'Zree-zree-zree… zree-zree-zree… HEE-HONK! The whole meadow hears it, right to the very back. The owls hoot. The cows uncover their ears and stomp for more. Tizzy is so happy that he completely forgets to hiccup.',
  'The next morning, Norbert writes a brand-new guide: How to Sing Like a Donkey. Step 1: Eat your hay. Step 2: Be a donkey. Step 3: HEE-HONK, as loud as you like. Tizzy tries Step 1. He does not like hay at all.',
];

export default {
  id: 'how-to-sing-like-a-grasshopper',
  title: 'How to Sing Like a Grasshopper (by Norbert Thistlewick, Donkey)',
  mood: 'daytime',
  genre: 'fablesYourself',
  voice: 'how-to',
  touches: ['grumpy-heart', 'ask-why', 'star-on-stage'],
  source: { tale: 'The Ass And The Grasshopper', origin: "Aesop's Fables (Townsend no. 3)" },
  blurb:
    'Norbert the donkey has written a foolproof guide to singing like a grasshopper. Step 4: eat only dew. Step 5: do NOT think about hay. Step 7: do not fall over. {name} is his helper, and spots why his floppy ear got it all wrong.',
  lesson: 'What’s right for a grasshopper isn’t always right for you, so be a happy you.',
  artStyle:
    'Bright, chunky risograph-style prints in layered spot colours (sunflower yellow, clover green, coral pink and a deep night blue), with slightly off-register edges and speckled grain. Each page has a torn notebook-paper panel showing that page’s numbered step in Norbert’s wobbly handwriting, with crossings-out; the step 8 panel is in the child’s handwriting. Buttercup Bottom is a rolling meadow full of clover and buttercups, with three watching cows, and at night a huge ringed planet hangs low over a little stage made of an upturned crate and fairy-lantern acorns. Norbert Thistlewick is a tubby grey donkey with a cream muzzle, one long ear standing straight up with a yellow pencil tucked behind it and the other ear flopped down over his eye, a shaggy fringe-less mane and a clipboard; his tummy rumbles are drawn as little zigzag lines. The Dewdrop Trio are three green grasshoppers: Clicketta, the biggest, with long elegant feelers and a coral bow; Zazzle, medium, who taps his feet; and little Tizzy, tiny and lime-green, with small hiccup bubbles drawn above his head whenever he worries.',
  scenes: [
    'A notebook title page: Norbert the donkey proudly holding his clipboard beside the child, braying HEE-HONK while three cows cover their ears.',
    'Step 1: the Dewdrop Trio singing on a clover head, little zree lines floating up; Norbert peeking over a buttercup, in love with the sound.',
    'Step 2: Clicketta speaking into Norbert’s floppy ear; the words “grass, with a sip of” fading away and only “DEW” reaching him; Norbert writing DEW huge.',
    'Step 3: Norbert balancing on three legs, rubbing a back leg on his tummy, then lying flat with a squeak mark.',
    'Step 4: Norbert at sunrise licking dew off one clover leaf; zigzag tummy rumbles; a perfectly clear blue sky.',
    'Step 5: Norbert looking innocent while a huge thought bubble shows a hay castle with a hay slide, drawbridge and flag.',
    'Step 6: Norbert singing a thin, wobbly note, much smaller than his tummy rumble lines, nibbling his pencil.',
    'Step 7: Norbert flat on his back in the middle of the meadow, four legs in the air; the child looking worried.',
    'Tiny Tizzy standing on Norbert’s nose with hiccup bubbles, Norbert weakly waving the guide.',
    'The child holding up the guide and pointing at the floppy ear; Clicketta mid-explanation munching a blade of grass; Norbert’s ear blushing.',
    'Step 8 in the child’s handwriting: Norbert happily munching a huge pile of hay, legs steady again, looking grumpy about it.',
    'Norbert braying a huge HEE-HONK; Clicketta laughing with her feelers curled.',
    'Moonrise Talent Night under the ringed planet: the tiny trio on the crate stage, the audience at the back cupping their ears; Tizzy hiccuping.',
    'The child whispering the idea to the trio; every animal in the meadow turning to look at Norbert.',
    'The big finish: the trio mid-zree and Norbert’s enormous HEE-HONK in big letters; cows stomping, owls hooting, Tizzy beaming.',
    'Norbert’s new guide, How to Sing Like a Donkey; Tizzy chewing one strand of hay and making a face.',
  ],
  text: {
    '2-3': { simple: step1, harder: step2, challenging: step3 },
    '4-5': { simple: step2, harder: step3, challenging: step4 },
    '6-7': { simple: step3, harder: step4, challenging: step5 },
    '8-9': { simple: step4, harder: step5, challenging: step6 },
  },
  choices: [
    {
      afterPage: 8,
      ask: 'Norbert is lying flat in the meadow! What should {name} do: fan him with the clipboard, or call the grasshoppers?',
      options: [
        {
          icon: '📋',
          label: 'Fan him',
          line: '{name} fans Norbert with the clipboard, flap, flap, and the grasshoppers hop over to see.',
        },
        {
          icon: '📣',
          label: 'Call the grasshoppers',
          line: '“Grasshoppers, come quick!” calls {name}, and over they hop.',
        },
      ],
    },
    {
      afterPage: 13,
      ask: 'Nobody at the back can hear the trio! What should {name} try first: clap along, or shush the crowd?',
      options: [
        {
          icon: '👏',
          label: 'Clap along',
          line: '{name} claps along, but the song is still too quiet.',
        },
        {
          icon: '🤫',
          label: 'Shush the crowd',
          line: '“Shh, everyone!” says {name}, but the song is still too quiet.',
        },
      ],
    },
  ],
} satisfies StarterStory;
