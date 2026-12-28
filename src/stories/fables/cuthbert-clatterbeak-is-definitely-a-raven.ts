import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Kronk! Rain!',
  'Jingle. Sad crow.',
  'Cape! Sock hat!',
  'Kronk… Caw-HIC!',
  'Crow, crow, be a crow!',
  'Snow? No!',
  'Ha! Hide.',
  'Crow, crow, be a crow!',
  'Key lost! Oh!',
  'Shiny, {name}! Go!',
  'Swoop! Found it!',
  'Crow, crow, be a crow!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Raven’s a big bird who looks at the sky. “KRONK! It will rain!” Then rain comes on by.',
  '“Nobody asks ME,” says Cuthbert the Crow. His shiny caps jingle, jingle, just so.',
  'He wants to be Raven! A sock is his hat. He puts on a cape. Jingle, jingle! Like that!',
  '“KRONK!” he tries saying. But what do they hear? “Caw… HIC!” That’s no raven! That’s a crow, my dear!',
  '“A storm’s on the way!” But the sun starts to glow. He got it all wrong. Crow, crow, be a crow!',
  '“Now snow’s on the way!” But it’s hot as can be. “There isn’t a snowflake!” says a mole by a tree.',
  '“A raven won’t jingle!” a goose says. “Oh, no!” They laugh. He feels sad, that poor little crow.',
  '{name} sits beside him. “Crows are great, you know!” Crow, crow, be a crow! Not a raven, no, no, no!',
  '“My best key is lost!” cries a tortoise. “Raven, please!” But Raven knows weather. She doesn’t find keys.',
  '{name} looks at Cuthbert’s bottle caps, shiny and round. “You FIND shiny things, Cuthbert! That’s what you found!”',
  'Off comes the hat! Now he flies like a crow! Swoop! There’s the key, shining bright down below!',
  '“I do the weather,” says Raven. “You find!” Now they know. Crow, crow, be a crow! Not a raven, no, no, no!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Raven sits at Lantern Crossroads in her velvet chair. “KRONK! Rain!” she says. And rain falls there.',
  '“Nobody asks a crow a thing,” grumbles Cuthbert Crow. His bottle caps jingle, row on row.',
  'He makes a cape and a tall sock hat. “Krrr… KRONK!” Jingle, jingle! Fancy that!',
  'Up on the signpost, he tries “KRONK!” with pride. Out comes “CAW… HIC!” The travelers stare, wide-eyed.',
  '“A storm!” he croaks. But out pops the sun, gold and slow. Crow, crow, be a crow! Not a raven, no, no, no!',
  '“Snow!” he croaks. But it is a sizzling summer day. A mole in a woolly scarf puffs, “No way!”',
  '“Ravens never jingle!” chuckles a goose called Dingle. Cuthbert hides, sad and small, and his caps go jingle.',
  '{name} sits by Cuthbert. “Why be a raven? Crows are great!” Crow, crow, be a crow! Not a raven, no, no, no!',
  '“My key is lost!” cries Granny Pumble the tortoise. Raven says, “I only read the skies, of course.”',
  'Jingle, jangle! {name} says, “Cuthbert, crows spot shiny things from far! Take off the sock! Be the crow you are!”',
  'Off with the sock! Cuthbert soars up high. Swoop! The key! A spoon! A pin! My, oh my!',
  'New sign: RAVEN FOR WEATHER, CROW FOR LOST THINGS. “Be you,” smiles Raven. Crow, crow, be a crow! Not a raven, no, no, no!',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'At Lantern Crossroads, Raven Hesper Duskworth sits in her velvet chair. “Rain or shine?” the travelers ask. “KRONK! Rain!” And rain falls there.',
  'Cuthbert Clatterbeak the crow has bottle caps in every pocket. Jingle, jangle! “Nobody asks a crow a thing,” he grumbles, in a tangle.',
  'He snips an old umbrella for a cape, and wears a sock for a tall black hat. He practices, “Krrr… KRONK!” His pockets jingle. Fancy that!',
  'He hops onto the signpost and tries a deep “KRONK!” with pride. Out comes “CAW… HIC!” and a squeak. The travelers stare, wide-eyed.',
  '“A storm is coming! Hide!” Up go twenty umbrellas. Then out pops the sun, gold and slow. Crow, crow, be a crow! Not a raven, no, no, no!',
  '“Snow is on its way!” croaks Cuthbert. But it is a sizzling summer day. A mole in a woolly scarf puffs, “A snowstorm? No way!”',
  'The travelers chuckle. “Ravens never jingle!” “Or say HIC!” honks a goose called Dingle. Cuthbert’s sock-hat slips over his eyes, and he hides by the signpost, small in size.',
  '{name} sits by Cuthbert on the mossy gate. “Why be a raven? Crows are great!” So everybody say it: Crow, crow, be a crow! Not a raven, no, no, no!',
  'Up trundles Granny Pumble the tortoise with her cart. “My key is lost!” she cries. Raven shakes her head. “I only read the skies.”',
  'Jingle, jangle! {name} hears the bottle caps ring. “Cuthbert, you spot shiny things! That’s your thing! You can see them from far! Take off the sock! Be the crow you are!”',
  'Off with the sock and cape! Cuthbert soars up high. A twinkle in the clover catches his eye. Swoop! The key! A spoon! A pin! Granny hugs him. Everybody grins.',
  'Now a new sign says: RAVEN FOR WEATHER. CROW FOR LOST THINGS. “Be you,” says Raven. “It’s the best, you know.” Crow, crow, be a crow! Not a raven, no, no, NO!',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Where the Moon Road bends at Lantern Crossroads, there sits Raven Hesper Duskworth in her velvet chair. The travelers ask, “Rain or shine today?” “KRONK! Rain!” And it rains straight away.',
  'On the fence sits Cuthbert Clatterbeak, a crow with bottle caps in his pockets, row on row. Jingle, jangle! “Nobody asks a crow a thing! I want a chair and a velvet everything!”',
  'He snips an old umbrella for a cape, and wears a long black sock, a tall hat shape. He practices, “Krrr… krrr… KRONK!” Oh dear. His pockets jingle, loud and clear.',
  'He hops onto the signpost, feathers wide, and tries his deepest “KRONK!” with crowish pride. Out comes “CAW… HIC!” The travelers stare at the sock, the cape, the beak.',
  '“A storm is coming!” Cuthbert croaks. “Hide!” Up go twenty umbrellas, black and wide. Then out pops the sun, all gold and slow. Crow, crow, be a crow! Not a raven, no, no, no!',
  '“Snow!” croaks Cuthbert. “Snow is on its way!” But it is summer, on a sizzling day. A mole in a woolly scarf starts to puff. “A snowstorm?” sighs the mole. “Enough!”',
  'The travelers chuckle. “Ravens never jingle!” “Or say HIC!” honks a goose called Dingle. Cuthbert’s sock-hat slips over his eyes. He hides behind the signpost, small in size.',
  '{name} sits by Cuthbert on the mossy gate. “Why be a raven, Cuthbert? Crows are great!” So everybody say it, loud, just so: Crow, crow, be a crow! Not a raven, no, no, no!',
  'Up trundles Granny Pumble, a tortoise with a cart. “My key is lost!” she cries. “Oh, my heart!” But Raven shakes her head and says, “I read the clouds, dear, not the clover beds.”',
  'Jingle, jangle! {name} hears the bottle caps ring. “Cuthbert! Crows find shiny things! That’s your thing! You can spot them from far! Take off the sock! Be the crow you are!”',
  'Off with the sock and cape! He soars up high. A twinkle in the clover catches his eye. Swoop! The key! A spoon! A pin! Granny hugs him. Everybody grins.',
  'Now a new sign stands where the Moon Road bends: RAVEN FOR WEATHER. CROW FOR LOST THINGS, FRIENDS. “Be you,” says Raven. “It’s the best, you know.” Crow, crow, be a crow! Not a raven… no, no, NO!',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'Where the Moon Road bends at Lantern Crossroads, there sits Raven Hesper Duskworth in her purple velvet chair. The travelers ask her, “Rain or shine today?” “KRONK!” she says. “Rain!” And it rains straight away.',
  'Up on the fence sits Cuthbert Clatterbeak, a crow with bottle caps in every pocket, row on row. Jingle, jangle! “Nobody asks a crow a thing! I want a crowd, a chair, a velvet everything!”',
  'So he snips up an old umbrella for a swishy cape, and wears a long black sock, a tall hat shape. He practices his deep voice: “Krrr… krrr… KRONK!” Oh dear. And all the while his pockets jingle, loud and clear.',
  'He hops onto the signpost, puffs his feathers wide, and tries his deepest “KRONK!” with crowish pride. Out comes “CAW… HIC!” and a wobble and a squeak. The travelers stare at the sock, the cape, the beak.',
  '“A storm is coming!” Cuthbert croaks. “A big one! Hide!” Up go twenty umbrellas, black and open wide. Then out pops the sun, all toasty, gold and slow. Crow, crow, be a crow! Not a raven, no, no, no!',
  '“Snow!” croaks Cuthbert. “Snow is on its way!” But it is the middle of summer, on a sizzling day. A mole in a woolly scarf goes pink and starts to puff. “A snowstorm?” sighs the mole. “I’ve had quite enough.”',
  'The travelers start chuckling. “Ravens never jingle!” “And ravens don’t say HIC!” honks a goose called Dingle. Cuthbert’s sock-hat slips down over both his eyes. He hides behind the signpost, feeling very small in size.',
  '{name} sits down by Cuthbert on the mossy gate. “Why be a raven, Cuthbert? Crows are great!” So everybody say it, nice and loud, just so: Crow, crow, be a crow! Not a raven, no, no, no!',
  'Then up trundles Granny Pumble, a tortoise with a cart. “My caravan key is lost!” she cries. “Oh, my heart!” “Raven, where’s my key?” But Raven shakes her head. “I read the clouds, dear, not the clover,” Raven said.',
  'Jingle, jangle! {name} hears the bottle caps ring, and thinks of something crows can do, a crow’s own thing. “Cuthbert! You spot shiny stuff from very far! Take off the sock and look! Be the crow you are!”',
  'Off with the sock! Off with the cape! He soars up high. A twinkle in the clover catches Cuthbert’s eye. Swoop! The silver key! A spoon! A button! And a pin! Granny Pumble hugs him, and everybody grins.',
  'Now a brand-new sign stands where the Moon Road bends: RAVEN FOR WEATHER. CROW FOR LOST THINGS, FRIENDS. “Be you,” says Raven. “It’s the very best, you know.” Crow, crow, be a crow! Not a raven… no, no, NO!',
];

export default {
  id: 'cuthbert-clatterbeak-is-definitely-a-raven',
  title: 'Cuthbert Clatterbeak Is Definitely a Raven',
  mood: 'daytime',
  genre: 'fablesYourself',
  voice: 'rhyme-chant',
  touches: ['shout-along', 'oops-to-wow'],
  source: { tale: 'The Crow and the Raven', origin: "Aesop's Fables (Townsend no. 171)" },
  blurb:
    'Everyone asks Raven about the weather, so Cuthbert the crow puts on a cape and a sock for a hat and croaks his deepest KRONK. It comes out as a hiccup. Shout along with {name}: Crow, crow, be a crow!',
  lesson:
    'Be yourself: pretending to be someone else only makes you feel silly, and the real you has a gift of its own.',
  artStyle:
    'Bold, cheerful risograph-style prints in three inks, plum purple, sunflower yellow and leafy teal, with grainy texture and slightly offset colors: Lantern Crossroads, where the curving Moon Road meets a meadow of clover, with a wooden signpost hung with little paper lanterns and a pale daytime moon in the sky. Raven Hesper Duskworth is a large, glossy blue-black raven with a calm face, round spectacles on a chain and a purple velvet armchair, kind and a little grand. Cuthbert Clatterbeak is a smaller, scruffy black crow with a tuft that sticks up, a patched brown waistcoat whose pockets bulge with bright bottle caps, and, in his disguise, a cape cut from a black umbrella (spokes still poking out) and a long black sock flopped on his head as a hat. Granny Pumble is a tiny old tortoise in a flowered headscarf pulling a little green caravan cart. Dingle is a goose with a polka-dot neckerchief; the mole wears a long woolly scarf. The travelers are a mixed crowd of hares, moles, geese and hedgehogs with knapsacks.',
  scenes: [
    'Raven in her velvet chair at the crossroads signpost croaking “KRONK!”; travelers around her as rain begins to fall on cue.',
    'Cuthbert on the fence with bulging, jingling waistcoat pockets, watching the crowd around Raven, scowling and a bit sad.',
    'Cuthbert snipping an old umbrella into a cape and pulling a long black sock on his head, practicing in a puddle mirror.',
    'Cuthbert on top of the signpost, chest puffed, beak open; a big “CAW… HIC!” bubble; travelers staring up.',
    'Twenty black umbrellas popping open under a perfectly blue sky with a big smiling sun.',
    'A pink, puffing mole in a long woolly scarf in the summer heat; Cuthbert pointing at the sky and croaking “Snow!”',
    'Dingle the goose honking with laughter; Cuthbert’s sock slipped over his eyes as he hides behind the signpost.',
    'The child sitting beside Cuthbert on a mossy gate, both swinging their feet; the refrain in big letters.',
    'Granny Pumble beside her little green cart, patting her empty pockets; Raven shrugging kindly, pointing up at the clouds.',
    'Close-up of Cuthbert’s bottle caps jingling; the child pointing at the clover with a bright idea.',
    'Cuthbert, sock and cape flung off, swooping low over the clover with a silver key in his beak, a spoon and a pin in his feet; Granny hugging him.',
    'A new two-arrow sign: RAVEN FOR WEATHER and CROW FOR LOST THINGS; Raven and Cuthbert squeezed together in the velvet chair with the child.',
  ],
  text: {
    '2-3': { simple: step1, harder: step2, challenging: step3 },
    '4-5': { simple: step2, harder: step3, challenging: step4 },
    '6-7': { simple: step3, harder: step4, challenging: step5 },
    '8-9': { simple: step4, harder: step5, challenging: step6 },
  },
  choices: [
    {
      afterPage: 3,
      ask: 'What should {name} say about the sock hat: “Very fancy!” or “Hmm, are you sure?”',
      options: [
        {
          icon: '🎩',
          label: 'Very fancy!',
          line: '“Very fancy!” says {name}. Cuthbert puffs up proudly.',
        },
        {
          icon: '🤔',
          label: 'Are you sure?',
          line: '“Hmm, are you sure?” asks {name}. Cuthbert is very sure.',
        },
      ],
    },
    {
      afterPage: 9,
      ask: 'How should {name} help look for the lost key: search the clover, or peek under the cart?',
      options: [
        {
          icon: '🍀',
          label: 'Search the clover',
          line: '{name} kneels in the clover and looks and looks.',
        },
        {
          icon: '🛞',
          label: 'Peek under the cart',
          line: '{name} peeks under the little green cart. No key there.',
        },
      ],
    },
  ],
} satisfies StarterStory;
