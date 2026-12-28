import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Shh. Hello, {name}.',
  'A swan. La-la.',
  'A goose. HONK.',
  'HONK. HONK. HONK.',
  'Bye-bye, goose?',
  'Lights out. Dark.',
  'Got you.',
  'La-la-laaa.',
  'Not a honk.',
  'HONK. Yes.',
  'Creak… HONK!',
  'Good honk.',
  'One small candle.',
  'Goodnight, {name}. Honk.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'This is a hotel by a pond. Mr Lampwick runs it. He’s a bear, and he likes it quiet. {name} is staying here. Shh.',
  'This is Lirabel. She’s a swan. Every night, she sings everyone to sleep. Mr Lampwick likes that.',
  'This is Wilmetta. She’s a goose. HONK! She’s so loud! Mr Lampwick doesn’t like that.',
  'Wilmetta honks at bugs. She honks at pots. Mr Lampwick puts up a sign that says NO HONKING. She honks at the sign!',
  '“Tonight, the goose has to go away,” says Mr Lampwick. Oh no! {name} looks at Wilmetta.',
  'It’s eight o’clock. Mr Lampwick turns out all the lights. Now it’s so dark that you can’t see a thing.',
  'He goes to the pond to get the goose. He picks up a big white bird. “I got you,” he says. But is it the goose?',
  'The bird doesn’t honk. The bird sings! La-la-laaa. It’s so pretty.',
  'Mr Lampwick listens. “That’s not a honk,” he says. It’s Lirabel! He got the wrong bird in the dark.',
  'He puts Lirabel back in the water. He picks up the other white bird. HONK! “THAT’S a honk,” he says.',
  'Creak! What’s that? A tortoise is walking in his sleep! He’s going to fall in the pond! HONK! HONK!',
  'The honk wakes him up just in time. He’s safe! “That was a good honk,” says Mr Lampwick.',
  'So Wilmetta gets to stay! Mr Lampwick puts on one little light too, so they can all see.',
  'Lirabel sings. Wilmetta stays awake to keep everyone safe. Goodnight, {name}. Honk.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'This is the Quiet Moon Hotel. This is Mr Lampwick. He is a bear. He likes it quiet. {name} is a guest. Shh.',
  'This is Lirabel the swan. Every night, she sings the guests to sleep. Mr Lampwick likes Lirabel.',
  'This is Wilmetta the goose. HONK. Mr Lampwick does not like Wilmetta. Nobody’s hair is where it was.',
  'Wilmetta honks at moths. She honks at the kettle. Mr Lampwick makes a sign: NO HONKING. She honks at the sign.',
  '“Tonight,” says Mr Lampwick, “the goose goes to Honk Island.” {name} looks at Wilmetta. Wilmetta looks at {name}.',
  'Eight o’clock. Lights out. Mr Lampwick snuffs every candle. Even the guests’ candles. Even his own. It is very dark.',
  'Mr Lampwick goes down to the pond. He picks up a white bird with a long neck. “Got you,” he says.',
  'The bird does not flap. The bird does not honk. The bird sings, a soft silver song. La-la-laaa.',
  'Mr Lampwick stops. He listens. “That is not a honk,” he says. It is not.',
  'He puts Lirabel back, very carefully. He picks up another white bird. HONK. “That is a honk,” he says.',
  'Creak. {name} hears it. A sleepy tortoise is walking in his sleep, straight toward the pond. Nobody can see him. HONK! HONK!',
  'The tortoise wakes up, one step from the water. He is dry. Mr Lampwick looks at Wilmetta. “Good honk,” he says.',
  'Mr Lampwick puts Wilmetta down. Nobody goes to Honk Island. He lights one small candle. Only one.',
  'Lirabel sings. Wilmetta keeps watch, one eye open. Mr Lampwick is asleep. Goodnight, {name}. Honk. A small one.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'This is the Quiet Moon Hotel, on a small moon at the end of the Milky Way. This is Mr Grizzwold Lampwick. He is a bear. He likes it quiet. {name} is a guest. Shh.',
  'This is Lirabel the swan. Every night, she glides across the pond and sings the guests to sleep. Mr Lampwick likes Lirabel. He does not say so. He just closes his eyes.',
  'This is Wilmetta Honkford the goose. HONK. Mr Lampwick does not like Wilmetta. Every guest’s hair is now sticking straight back. One guest has lost a slipper.',
  'Wilmetta honks at moths. She honks at the kettle. Mr Lampwick paints a sign: NO HONKING. Wilmetta reads the sign. She honks at the sign. She honks at the paint.',
  '“Tonight,” says Mr Lampwick, “the goose goes to Honk Island, where all the loud birds live.” {name} looks at Wilmetta. Wilmetta looks at {name}. Nobody says anything.',
  'Eight o’clock. Lights out. Mr Lampwick has a big brass candle snuffer. He snuffs every candle. The guests’ candles. The hall candles. His own candle. It is very, very dark.',
  'Mr Lampwick goes down to the pond in the dark. He feels for a white bird with a long neck. He finds one. He picks it up. “Got you,” he says. He has not got the goose.',
  'The bird does not flap. The bird does not honk. The bird lifts her long neck and sings, a soft silver song, like moonlight on water. La-la-laaa.',
  'Mr Lampwick stops. He listens for quite a long time. “That,” he says, “is not a honk.” It is not a honk. It was never a honk.',
  'He puts Lirabel back on the pond, very carefully, and pats her once. He feels for another white bird with a long neck. HONK. “That,” he says, “is a honk.”',
  'Creak. Creak. {name} hears it. A sleepy tortoise from Room Four is walking in his sleep, straight toward the pond. In the dark, nobody can see him. Except a goose. HONK! HONK! HONK!',
  'The tortoise wakes up, one step from the water. He is dry. He blinks. He goes back to bed. Mr Lampwick looks at Wilmetta for a long time. “Good honk,” he says.',
  'Mr Lampwick puts Wilmetta down by the pond. Nobody goes to Honk Island. He paints a new sign: SONGS FOR SLEEPING, HONKS FOR HELP. Then he lights one small candle. Only one.',
  'Lirabel sings. Wilmetta keeps watch, one eye open. The tortoise snores. Mr Lampwick is asleep in his chair. Goodnight, {name}. Honk. It is a very small one.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'This is the Quiet Moon Hotel, on a small grey moon at the very end of the Milky Way. This is Mr Grizzwold Lampwick. He is a large brown bear. He likes it quiet. {name} is a guest. Shh.',
  'This is Lirabel the swan. Every night, she glides across the hotel pond and sings the guests to sleep. Mr Lampwick likes Lirabel. He does not say so. He just closes his eyes and sways a little.',
  'This is Wilmetta Honkford the goose. HONK. Mr Lampwick does not like Wilmetta. Every guest’s hair is now sticking straight back. One guest has lost a slipper. It is on the chandelier.',
  'Wilmetta honks at moths. She honks at the kettle. Mr Lampwick paints a large sign: NO HONKING. Wilmetta reads the sign carefully. She honks at the sign. Then she honks at the paint pot.',
  '“Tonight,” says Mr Lampwick, “the goose goes to Honk Island, where all the loud birds live.” {name} looks at Wilmetta. Wilmetta looks at {name}. Nobody says anything at all.',
  'Eight o’clock. Lights out. Mr Lampwick has a very big brass candle snuffer. He snuffs every candle. The guests’ candles. The hall candles. The bathroom candle. His own candle. It is very, very dark.',
  'Mr Lampwick goes down to the pond in the dark. He feels for a white bird with a long neck. He finds one. He tucks it under his arm. “Got you,” he says. He has not got the goose.',
  'The bird does not flap. The bird does not honk. The bird lifts her long neck under his arm and sings, a soft silver song, like moonlight on still water. La-la-laaa.',
  'Mr Lampwick stops on the path. He listens for quite a long time. “That,” he says, slowly, “is not a honk.” It is not a honk. It has never been a honk. It will never be a honk.',
  'He puts Lirabel back on the pond, very carefully, and pats her once on the head. He feels for another white bird with a long neck. HONK. “That,” he says, “is a honk.” He is quite sure.',
  'Creak. Creak. {name} hears it. A sleepy tortoise from Room Four is walking in his sleep, in his pyjamas, straight toward the pond. In the dark, nobody can see him. Nobody except a goose. HONK! HONK! HONK!',
  'The tortoise wakes up, one step from the water. He is dry. He blinks. He says “Oh.” He goes back to bed. Mr Lampwick looks at Wilmetta for a long, long time. “Good honk,” he says.',
  'Mr Lampwick puts Wilmetta down by the pond. Nobody goes to Honk Island. He paints a new sign: SONGS FOR SLEEPING, HONKS FOR HELP. Then he lights one small candle by the pond. Only one.',
  'Lirabel sings. Wilmetta keeps watch, one eye open. The tortoise snores. Mr Lampwick is asleep in his big chair, snuffer in his lap. Goodnight, {name}. Honk. It is a very, very small one.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'This is the Quiet Moon Hotel, on a small grey moon at the very end of the Milky Way. This is Mr Grizzwold Lampwick. He is a large brown bear in a velvet waistcoat. He likes it quiet. He likes it dark. {name} is a guest. Shh.',
  'This is Lirabel the swan. Every night, she glides across the hotel pond and sings the guests to sleep. Mr Lampwick likes Lirabel. He does not say so. He does not say much. He just closes his eyes and sways a little.',
  'This is Wilmetta Honkford the goose. HONK. Mr Lampwick does not like Wilmetta. Every guest’s hair is now sticking straight back, as if a train went by. One guest has lost a slipper. It is on the chandelier.',
  'Wilmetta honks at moths. She honks at the kettle. She honks at her own reflection. Mr Lampwick paints a large sign: NO HONKING. Wilmetta reads the sign carefully. She honks at the sign. Then she honks at the paint pot.',
  '“Tonight,” says Mr Lampwick, “the goose goes to Honk Island, where all the loud birds live, very far away from me.” {name} looks at Wilmetta. Wilmetta looks at {name}. Nobody says anything at all. Not even Wilmetta.',
  'Eight o’clock. Lights out. Mr Lampwick has a very big brass candle snuffer, polished every morning. He snuffs every candle. The guests’ candles. The hall candles. The bathroom candle. His own candle. It is very, very dark.',
  'Mr Lampwick goes down to the pond in the dark. He feels around for a white bird with a long neck. He finds one. He tucks it firmly under his arm. “Got you,” he says. He has not got the goose.',
  'The bird does not flap. The bird does not honk. The bird lifts her long neck from under his arm and sings, a soft silver song, like moonlight on still water, like a blanket being folded. La-la-laaa.',
  'Mr Lampwick stops on the path. He listens for quite a long time. “That,” he says, slowly, “is not a honk.” It is not a honk. It has never been a honk. It will never, ever be a honk.',
  'He puts Lirabel back on the pond, very carefully, and pats her once on the head, which is new. He feels around for another white bird with a long neck. HONK. “That,” he says, “is a honk.” He is quite sure.',
  'Creak. Creak. {name} hears it. A sleepy tortoise from Room Four is walking in his sleep, in striped pyjamas, straight toward the pond. In the dark, nobody can see him. Nobody except a goose, who has been watching everything. HONK! HONK! HONK!',
  'The tortoise wakes up, one step from the water. He is dry. He blinks. He says, “Oh.” He goes back to bed. Mr Lampwick looks at Wilmetta for a long, long time. Wilmetta looks back. “Good honk,” he says.',
  'Mr Lampwick puts Wilmetta down by the pond. Nobody goes to Honk Island. He paints a new sign: SONGS FOR SLEEPING, HONKS FOR HELP. Then, for the first time ever, he lights one small candle by the pond. Only one.',
  'Lirabel sings. Wilmetta keeps watch, one eye open. The tortoise snores. Mr Lampwick is asleep in his big chair, snuffer in his lap, slipper still on the chandelier. Goodnight, {name}. Honk. It is a very, very small one.',
];

export default {
  id: 'grizzwold-lampwick-says-lights-out',
  title: 'Grizzwold Lampwick Says Lights Out (Honk)',
  mood: 'bedtime',
  genre: 'fablesYourself',
  voice: 'deadpan',
  touches: ['grumpy-heart', 'slow-down'],
  source: { tale: 'The Swan and the Goose', origin: "Aesop's Fables (Townsend no. 136)" },
  blurb:
    'Mr Lampwick the bear likes his hotel quiet and his candles out. Lirabel the swan sings. Wilmetta the goose honks at everything, including the NO HONKING sign. Tonight the goose must go, and it is very, very dark. {name} is a guest. {name} is looking at the goose.',
  lesson: 'Your own voice is what makes you you, and every voice has its own good job.',
  artStyle:
    'Quiet, dry, very funny night-time picture-book art in matte gouache with soft pencil edges and big areas of deep, flat blue-black, in the deadpan style where the pictures say what the words don’t; characters have small dot eyes and tiny eyebrow changes carry the jokes. Palette: midnight blue, velvet plum, candle gold, pond silver and two whites (the swan a cool pearly white, the goose a warm creamy white). The Quiet Moon Hotel is a narrow, crooked little hotel on a small grey moon, with a round pond outside and the Milky Way behind. Mr Grizzwold Lampwick is a large, solemn brown bear in a plum velvet waistcoat, always holding a long polished brass candle snuffer; his face barely moves. Lirabel is a slender pearly-white swan with a black-tipped orange bill and a calm, dreamy expression. Wilmetta Honkford is a plump creamy-white goose with a bright orange bill with a knob on top, orange feet, and a beady, alert eye; motion lines and blown-back hair show her honks. The sleepwalking tortoise from Room Four wears striped pyjamas. One guest’s slipper hangs on the chandelier from page 3 to the end. In the dark pages, only outlines and eyes show, so the reader can see which bird is which before Mr Lampwick can.',
  scenes: [
    'The crooked Quiet Moon Hotel on a small grey moon; Mr Lampwick at the door with his brass snuffer; the child arriving with a little suitcase.',
    'Lirabel gliding on the pond singing; Mr Lampwick on the step with eyes closed, swaying very slightly.',
    'Wilmetta mid-HONK in the lobby; every guest’s hair blown straight back; one slipper flying up onto the chandelier.',
    'A NO HONKING sign, wet paint; Wilmetta honking at it; a little paint pot tipped over.',
    'Mr Lampwick pointing toward a far-off dot of an island full of loud birds; the child and Wilmetta looking at each other.',
    'Mr Lampwick snuffing candle after candle down the hall; the last panel almost all black except his eyes.',
    'Dark pond: only outlines; Mr Lampwick tucking a long-necked white bird under his arm; the reader can clearly see the black-tipped bill of the swan.',
    'Lirabel under his arm, neck raised, singing; soft silver lines of song curling up into the stars.',
    'Mr Lampwick stopped on the path, listening, one eyebrow slightly lowered.',
    'Mr Lampwick setting Lirabel back on the pond and patting her head; then lifting the knob-billed goose; a big HONK.',
    'A sleepwalking tortoise in striped pyjamas, arms out, heading for the dark pond; Wilmetta, wide-eyed, honking hard.',
    'The tortoise one step from the water, blinking; Mr Lampwick and Wilmetta looking at each other for a long time.',
    'A new sign by the pond: SONGS FOR SLEEPING, HONKS FOR HELP; one small candle glowing; Wilmetta standing proudly beside it.',
    'Lirabel singing on the pond, Wilmetta on watch with one eye open, the tortoise snoring, Mr Lampwick asleep in his chair with the snuffer in his lap, the slipper still on the chandelier, the child tucked up in a window.',
  ],
  text: {
    '2-3': { simple: step1, harder: step2, challenging: step3 },
    '4-5': { simple: step2, harder: step3, challenging: step4 },
    '6-7': { simple: step3, harder: step4, challenging: step5 },
    '8-9': { simple: step4, harder: step5, challenging: step6 },
  },
  choices: [
    {
      afterPage: 5,
      ask: 'Wilmetta is going away tonight. What should {name} do: give her a cracker, or pat her head?',
      options: [
        {
          icon: '🍘',
          label: 'Give a cracker',
          line: '{name} gives Wilmetta a cracker. Wilmetta honks at it.',
        },
        {
          icon: '🤚',
          label: 'Pat her head',
          line: '{name} pats Wilmetta. Wilmetta honks. Quietly, for once.',
        },
      ],
    },
    {
      afterPage: 8,
      ask: 'The bird is singing in the dark. What should {name} do: whisper “That’s Lirabel,” or hum along?',
      options: [
        {
          icon: '🤫',
          label: 'Whisper “Lirabel”',
          line: '“That’s Lirabel,” whispers {name}.',
        },
        {
          icon: '🎶',
          label: 'Hum along',
          line: '{name} hums along, very softly.',
        },
      ],
    },
  ],
} satisfies StarterStory;
