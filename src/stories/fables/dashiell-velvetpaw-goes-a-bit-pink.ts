import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Easy breezy, {name}!',
  'Signs, signs, signs!',
  'DO PICK? Yum!',
  '“THIEF!” Easy breezy.',
  'Clip! Pink paint!',
  'Drip, drip, drip.',
  'PINK! Oh no!',
  '{name} finds NOT!',
  '“I should have asked.”',
  'A pink ribbon!',
  'New sign: ASK FIRST.',
  'Easy breezy, {name}!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  '{name} meets Dashiell the fox. He never gets mad about anything. He just says, “Easy breezy, no big deal!”',
  'Hepzibah is a grumpy goat with a farm. She puts up lots of signs. She loves her big field of white cotton.',
  'There’s a sign by her strawberries. It says DO PICK. So Dashiell picks some and eats them. Yum! “Easy breezy!”',
  '“THIEF!” shouts Hepzibah. She’s so mad! Dashiell tries to tell her about the sign. But she won’t listen.',
  'Hepzibah wants to get him back. So she hangs a can of pink paint on his tail. It drips!',
  'Drip, drip, drip! Dashiell walks home through the cotton field. Pink paint drips all over. “Easy breezy!”',
  'Oh no! Now all of Hepzibah’s white cotton is PINK! And the fair is tomorrow! She wanted to win a prize for it.',
  '{name} looks in the grass by the sign. There’s a word! It says NOT. It fell off the sign!',
  'The sign used to say DO NOT PICK! “So Dashiell didn’t know,” says Hepzibah. “I didn’t ask him. I just got mad. And now my cotton is pink.”',
  'At the fair, Hepzibah doesn’t win for the best white cotton. But she wins a new prize, for the PINKEST field ever!',
  '“I’m sorry,” says Hepzibah. “I’m sorry I ate your strawberries,” says Dashiell. She makes a new sign. It says IF YOU’RE MAD, ASK FIRST.',
  '“Easy breezy, no big deal!” they say together. {name} joins in!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Dashiell Velvetpaw is the calmest fox on Turnip Lane. Whatever happens, he says, “Easy breezy, no big deal.” {name} likes Dashiell already.',
  'Farmer Hepzibah Clodwhistle is a grumpy goat who loves signs. Her best thing is her snow-white moon-cotton field.',
  'Her strawberry sign says DO NOT PICK. But a bee licks the jam glue, and NOT falls off. DO PICK! So Dashiell picks.',
  '“THIEF!” shouts Hepzibah. Dashiell tries to explain, but she will not listen. He just says, “Easy breezy, no big deal.”',
  'Hepzibah wants to get even. She clips a leaky tin of bright pink paint to his tail. “Now EVERYONE will know!”',
  'Drip, drip, drip. Dashiell takes the shortcut home, right through the cotton field. “Pink is a good look. Easy breezy.”',
  'Hepzibah looks at her cotton field and gasps. It is PINK. Every bit of it. And the Moon Fair is tomorrow!',
  '{name} looks in the grass by the strawberry sign and finds three sticky letters: N, O, T. Oh.',
  '“The sign said DO PICK,” Hepzibah whispers. “I got even, and it came right back at me. I should have asked.”',
  'At the Moon Fair, Hepzibah does not win the blue ribbon. But the judge gives her a ribbon for Pinkest Field Ever.',
  'Dashiell says sorry for eating forty-one strawberries. Hepzibah makes a new sign, with real glue: IF CROSS, ASK FIRST.',
  '“Easy breezy, no big deal,” say Dashiell and Hepzibah, side by side. {name} says it the loudest of all.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Dashiell Velvetpaw is a lanky fox with heart-shaped sunglasses and a tiny ukulele, and he is the calmest fox on Turnip Lane. Whatever happens, he strums and says, “Easy breezy, no big deal.” {name} likes Dashiell already.',
  'Farmer Hepzibah Clodwhistle is a grumpy goat in a straw hat who LOVES signs. KEEP OFF. NO HUMMING. THIS IS A SIGN. Her pride and joy is her snow-white moon-cotton field.',
  'Her strawberry patch has a sign: DO NOT PICK. But she glued the NOT on with jam. A bee licks the jam, and NOT drops into the grass. DO PICK! “Don’t mind if I do,” says Dashiell.',
  '“THIEF!” shouts Hepzibah, stamping her hooves. Dashiell tries to explain about the sign, but she is far too cross to listen. He just strums and says, “Easy breezy, no big deal.”',
  'Hepzibah wants to get even. So she clips a leaky tin of bright pink paint onto the end of his tail. “There! Now EVERYONE will know you are the strawberry thief!”',
  'Drip, drip, drip. Dashiell does not run. He never runs. He takes the shortcut home, slowly, right through the middle of the cotton field. “Pink is a good look,” he says. “Easy breezy.”',
  'Hepzibah looks over at her prize cotton field and gasps. It is PINK. Every fluffy bit of it, pink as a flamingo. And the Moon Fair is tomorrow!',
  '{name} looks in the grass under the strawberry sign. There, sticky with jam, lie three little letters: N, O, T. {name} holds them up for Hepzibah to see.',
  '“The sign said DO PICK,” Hepzibah whispers. Her ears droop. “I tried to get even, and it came right back at me. If I had just asked, my cotton would still be white.”',
  'At the Moon Fair, Hepzibah does not win the blue ribbon for Whitest Cotton. But the judge laughs so hard that she gives her a special ribbon: Pinkest Field Ever.',
  'Dashiell says sorry for eating forty-one strawberries. Hepzibah says sorry for the paint. Then she makes a brand-new sign, with real glue this time: IF CROSS, ASK FIRST.',
  '“Easy breezy, no big deal,” say Dashiell and Hepzibah, side by side on the fence. It is the first time Hepzibah has ever joined in. {name} says it the loudest of all.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Dashiell Velvetpaw is a lanky fox with heart-shaped sunglasses and a tiny ukulele, and he is the calmest fox on Turnip Lane. Whatever happens, he just strums and says, “Easy breezy, no big deal.” {name} likes Dashiell already.',
  'Farmer Hepzibah Clodwhistle is a grumpy goat in a straw hat who LOVES signs. KEEP OFF. NO HUMMING. THIS IS A SIGN. Her pride and joy is her snow-white moon-cotton field, ready for the Moon Fair.',
  'Her strawberry patch has a sign: DO NOT PICK. But she glued the NOT on with strawberry jam. A bee licks the jam, and NOT drops into the grass. DO PICK! “Well, don’t mind if I do,” says Dashiell.',
  '“THIEF!” shouts Hepzibah, stamping her hooves so hard her hat bounces. Dashiell tries to explain about the sign, but she is far too cross to listen. He just strums and says, “Easy breezy, no big deal.”',
  'Hepzibah wants to get even, right now. So she clips a leaky tin of bright pink paint onto the end of his fluffy tail. “There! Now EVERYONE will know you are the strawberry thief!”',
  'Drip, drip, drip. Dashiell does not run. He never runs. He takes the shortcut home, slowly, swishing right through the middle of the cotton field. “Pink is a good look on me,” he says. “Easy breezy.”',
  'Hepzibah looks over at her prize cotton field and gasps. It is PINK. Every single fluffy bit of it, as pink as a flamingo in a bubblegum bath. And the Moon Fair is tomorrow morning!',
  '{name} looks carefully in the grass under the strawberry sign. There, sticky with jam, lie three little letters: N, O, T. {name} holds them up high so Hepzibah can see.',
  '“The sign said DO PICK,” Hepzibah whispers. Her ears droop low. “I tried to get even, and it came right back at me. If I had just asked first, my cotton would still be white.”',
  'At the Moon Fair, Hepzibah does not win the blue ribbon for Whitest Cotton. But the judge, an old llama, laughs so hard that she gives Hepzibah a special ribbon: Pinkest Field Ever.',
  'Dashiell says sorry for eating forty-one strawberries without asking. Hepzibah says sorry for the paint. Then she makes a brand-new sign, with real glue this time: IF CROSS, ASK FIRST.',
  '“Easy breezy, no big deal,” say Dashiell and Hepzibah, side by side on the fence, swinging their legs. It is the very first time Hepzibah has ever joined in. {name} says it the loudest of all.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'Dashiell Velvetpaw is a lanky fox with heart-shaped sunglasses and a tiny ukulele, and he is the calmest fox on Turnip Lane, a dusty road on a planet with two lazy suns. Whatever happens, he just strums and says, “Easy breezy, no big deal.” {name} likes Dashiell already.',
  'Farmer Hepzibah Clodwhistle is a grumpy goat in a straw hat with a sunflower on it, and she LOVES signs. KEEP OFF. NO HUMMING. THIS IS A SIGN. Her pride and joy is her snow-white moon-cotton field, ready for tomorrow’s Moon Fair.',
  'Her strawberry patch has a sign: DO NOT PICK. But she glued the NOT on with strawberry jam, because she ran out of glue. A bee licks the jam, and NOT drops into the grass. DO PICK! “Well, don’t mind if I do,” says Dashiell.',
  '“THIEF!” shouts Hepzibah, stamping her hooves so hard her sunflower hat bounces. Dashiell tries to explain about the sign, very politely, but she is far too cross to listen. He just strums and says, “Easy breezy, no big deal.”',
  'Hepzibah wants to get even, right now, this minute. So she clips a leaky tin of bright pink paint onto the end of his fluffy tail. “There! Now EVERYONE on Turnip Lane will know you are the strawberry thief!”',
  'Drip, drip, drip. Dashiell does not run. He never runs. He takes the shortcut home, slowly, swishing his tail right through the middle of the cotton field, row after row. “Pink is a really good look on me,” he says. “Easy breezy.”',
  'Hepzibah looks over at her prize cotton field and gasps so loudly that a crow falls off the scarecrow. It is PINK. Every single fluffy bit of it, as pink as a flamingo in a bubblegum bath. And the Moon Fair is tomorrow morning!',
  '{name} looks carefully in the grass under the strawberry sign. There, sticky with jam and a little bit licked, lie three small wooden letters: N, O, T. {name} holds them up high so Hepzibah can see.',
  '“The sign said DO PICK,” Hepzibah whispers. Her ears droop all the way down. “I tried to get even, and it came right back around at me, like a boomerang. If I had just asked first, my cotton would still be white.”',
  'At the Moon Fair, Hepzibah does not win the blue ribbon for Whitest Cotton. But the judge, a very old llama with a monocle, laughs so hard that she gives Hepzibah a special ribbon anyway: Pinkest Field Ever.',
  'Dashiell says sorry for eating forty-one strawberries without asking, even with the sign. Hepzibah says sorry for the paint. Then she makes a brand-new sign, with real glue this time: IF CROSS, ASK FIRST.',
  '“Easy breezy, no big deal,” say Dashiell and Hepzibah, side by side on the fence, swinging their legs in the evening sun. It is the very first time Hepzibah has ever joined in out loud. {name} says it the loudest of all.',
];

export default {
  id: 'dashiell-velvetpaw-goes-a-bit-pink',
  title: 'Dashiell Velvetpaw Goes a Bit Pink',
  mood: 'daytime',
  genre: 'fablesCareful',
  voice: 'cool-and-calm',
  touches: ['grumpy-heart', 'shout-along'],
  source: { tale: 'The Farmer and the Fox', origin: "Aesop's Fables (Townsend no. 150)" },
  blurb:
    'A goat who loves signs. A fox who never, ever hurries. One sign glued on with jam. When grumpy Hepzibah tries to get even with cool Dashiell, her prize cotton field turns flamingo pink, and {name} finds the missing word.',
  lesson: 'Trying to get even often comes right back at you. When you are cross, ask first.',
  artStyle:
    'Sunny, loose risograph-style print with grainy texture and slightly off-register color layers: hot pink, sunflower yellow, sky turquoise and leaf green on warm cream paper. Setting: Turnip Lane, a dusty farm road on a planet with two lazy suns, a wooden fence, a strawberry patch, a scarecrow, and a big field of snow-white moon-cotton puffs (later bright pink). Hand-painted signs everywhere, in Hepzibah’s wobbly capital letters. Dashiell Velvetpaw is a long, lanky, laid-back red fox with heart-shaped turquoise sunglasses pushed up on his head, a tiny yellow ukulele, and half-closed relaxed eyes; from page 5 a small pink paint tin dangles from a clothes peg on the tip of his tail, leaving a pink trail. Farmer Hepzibah Clodwhistle is a stocky white goat in green overalls and a battered straw hat with a sunflower on the brim, with a tiny bell at her neck and a frown, always carrying a paintbrush and a blank sign. A fat striped bee with a jam-smeared face appears on several pages. Breezy, funny and bright.',
  scenes: [
    'Dashiell strolling down Turnip Lane strumming a tiny ukulele, sunglasses on his head; the child walking beside him; two suns in the sky.',
    'Hepzibah the goat surrounded by signs (KEEP OFF, NO HUMMING, THIS IS A SIGN) proudly showing her snow-white cotton field.',
    'A bee licking the jam off the strawberry sign; the word NOT dropping into the grass; Dashiell reading DO PICK and picking strawberries.',
    'Hepzibah stamping and shouting, hat bouncing; Dashiell calmly strumming, a strawberry in his mouth.',
    'Hepzibah clipping a leaky pink paint tin to the tip of Dashiell’s tail with a clothes peg; Dashiell admiring it.',
    'Dashiell sauntering through the white cotton field, a wide pink trail swishing behind him.',
    'The whole cotton field flamingo pink; Hepzibah gasping; a crow tumbling off the scarecrow.',
    'The child crouching in the grass under the sign, holding up three jammy letters N, O, T.',
    'Hepzibah reading the restored sign, ears drooping; the child and Dashiell beside her.',
    'The Moon Fair: rows of white cotton entries with blue ribbons, and Hepzibah’s pink cotton with a special ribbon from a laughing old llama judge with a monocle.',
    'Hepzibah nailing up a new sign, IF CROSS, ASK FIRST, with a big glue pot; Dashiell handing her a strawberry.',
    'Sunset: Dashiell, Hepzibah and the child sitting on the fence singing; a pink-tipped tail; the bee joining in.',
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
      ask: 'Dashiell is munching strawberries. Should {name} have one too, or read the sign again?',
      options: [
        {
          icon: '🍓',
          label: 'Have one too',
          line: '{name} reaches for a strawberry, and then a shout rings out.',
        },
        {
          icon: '🪧',
          label: 'Read the sign again',
          line: '{name} squints at the sign, and then a shout rings out.',
        },
      ],
    },
    {
      afterPage: 7,
      ask: 'Something is odd about that sign. Where should {name} look: under the sign, or behind the fence?',
      options: [
        {
          icon: '🔍',
          label: 'Under the sign',
          line: '{name} looks under the sign first.',
        },
        {
          icon: '🌿',
          label: 'Behind the fence',
          line: '{name} looks behind the fence, then under the sign.',
        },
      ],
    },
  ],
} satisfies StarterStory;
