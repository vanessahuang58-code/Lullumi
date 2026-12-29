import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  '{name}’s teacup boat!',
  'Frog: “One more?” Hop, hop!',
  'Goose: “One more?” Flap!',
  'Sheep: “One more?” Click, click!',
  'Bear: “Sorry! One more?”',
  'So low!',
  'Ah… ah… AH-CHOO!',
  'Spin, spin. Slosh!',
  'Frog dives in!',
  'Kick, kick. Bump!',
  'Tea and buns.',
  '“Room for one more?”',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  '{name} has a very funny boat. It’s a giant teacup! {name} uses a spoon to row it down the river.',
  'A little frog named Fennick calls, “Is there room for one more?” “Yes!” says {name}. He hops in. Hop, hop, hop! He can’t sit still!',
  'Next, a goose calls, “Is there room for one more?” She has three baskets of buns! She gets in too. The teacup sinks down a little.',
  'Then a sheep calls, “Is there room for one more?” She gets in and knits some socks. Click, click! The teacup sinks down a little more.',
  'Last, a big bear says, “I’m so sorry. Is there room for one more?” “We’ll make room!” says {name}. The bear squeezes in.',
  'Now there is a frog, a goose, a sheep, a bear and {name}, all in one teacup! It’s so heavy that it’s very low in the water.',
  'Some fluff floats by and tickles the bear’s nose. He doesn’t want to sneeze on his friends. He holds it in and in… AH-CHOO!',
  'What a big sneeze! The teacup rocks, and water splashes in. Now it’s spinning down the river, and {name} can’t stop it!',
  '{name} looks at the frog. “You hop all day long! Your legs are so strong! Can you push us?” Plop! The frog jumps in the water.',
  'Kick, kick, kick! Fennick pushes the teacup with his strong legs. Slowly, it turns around. Bump! They are safe on the grass!',
  'They all sit on the grass and have tea and buns. “I’m sorry I sneezed,” says the bear. He says it nine times! Nobody is mad.',
  'Then a little beetle peeks out. “Is there room for one more?” “ALWAYS!” they all say.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'On a lazy blue morning, {name} set sail down the River Lollygag in a giant teacup, with a spoon for an oar.',
  'A tiny frog called out, “Is there room for one more?” In hopped Fennick. He hopped on the rim. He hopped on the spoon. He could not sit still!',
  'Next came a goose with three baskets of buns. “Is there room for one more? And my buns?” In she flapped. The teacup sank a little more.',
  'Then a sheep, knitting green socks. “Is there room for one more?” In she bounced, still knitting. Click, click. The teacup sank lower.',
  'Last came a big bear. “So sorry. Sorry to ask. Is there room for one more?” “We’ll squeeze you in,” said {name}.',
  'A frog on the handle, a goose on the spoon, a sheep on the saucer and a bear in the middle. The teacup sat so low! It was very heavy.',
  'Then willow fluff tickled the bear’s nose. Sneezing is rude, he thought, so he held it in… and in… “AH-CHOO!”',
  'It was the biggest sneeze ever. Water sloshed in. Buns flew. The teacup spun away from the bank, too heavy to steer.',
  '{name} looked at the wriggly frog. “Fennick! All that hopping has made your legs so strong! Can you push us?” And Fennick dived in. Plop!',
  'Kick, kick, kick went Fennick’s big webbed feet as he pushed. Slowly the teacup turned, and bump! It nudged the soft grassy bank.',
  'Everyone had tea and buns on the bank. The bear said sorry nine times. The sheep had knitted a cosy for the teapot.',
  'Then a beetle in a bowler hat peeped out of the reeds. “Is there room for one more?” “ALWAYS!”',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'On a lazy blue morning, {name} set sail down the River Lollygag in a giant teacup, with a spoon for an oar, a saucer for shade and a pot of warm tea. Paddle and drift.',
  'Round the first bend, a frog as small as a sugar cube called, “Is there room for one more?” In hopped Fennick, and then he hopped on the rim, the spoon and the saucer. He could not sit still.',
  'Round the next bend stood a goose in a bonnet with three baskets of buns. “One for now, one for later, one in case. Is there room for one more?” The teacup sank by the width of a thumb.',
  'Round the third bend sat a sheep knitting socks in pistachio green. “Is there room for one more?” In bounced Bettina, needles still clicking, and the teacup sank by the width of a drum.',
  'Round the last bend, a large bear bowed low. “So sorry. Sorry for being big. Sorry for asking. Is there room for one more?” The water was nearly at the rim. “We’ll squeeze you in,” said {name}.',
  'A frog on the handle, a goose on the spoon, a sheep on the saucer, a bear like a big furry moon, and {name} in the middle. The teacup sat as low as a teacup could be.',
  'Then willow fluff tickled the bear’s nose. A sneeze would be rude, so he held it in. He went pink. He went purple. “Ah… ah… AH-CHOO!” It was the biggest sneeze the river had ever heard.',
  'The teacup went tip! It went tilt! Water sloshed in, and buns flew everywhere. The bear said, “Oh, SORRY!” And the teacup spun away from the bank, too heavy to row and too wobbly to steer.',
  '{name} looked at Fennick, wriggling as usual. “Fennick! All morning you couldn’t sit still. Your legs are ready!” Fennick grinned. “There’s always room for a frog in the river!” Plop!',
  'Kick, kick, kick went his big webbed feet. The teacup stopped spinning. It turned and it slid, and it bumped the soft bank with a gentle thud. “Land!” honked the goose.',
  'On the warm grass they drank what was left of the tea and ate the buns that didn’t fly. The bear said sorry nine times. And Bettina had knitted a cosy for the teapot, without dropping one stitch.',
  'Then a beetle in a bowler hat peeped out of the reeds. “Excuse me. Is there room for one more?” And everyone shouted, “ALWAYS!”',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'On a lazy blue morning on the River Lollygag, {name} set sail in a teacup with a tea towel for a flag. There was a spoon for an oar and a saucer for shade, and a pot of warm tea. Paddle and drift, paddle and drift.',
  'Round the very first bend, by a lily-pad shore, a small frog called out, “Is there room for one more?” In hopped Fennick, and then hop, on the rim, hop, on the spoon. That frog could not sit still. The teacup rocked: wibble.',
  'Round the next bend stood a goose in a bonnet and bow, with three baskets of buns. “One for now, one for later, one just in case. Is there room for one more?” In flapped Mrs. Honkworth, and the teacup sank down by the width of a thumb.',
  'Round the third bend sat a sheep on a stile, knitting socks in pistachio green. “Is there room for one more?” In bounced Bettina, as soft as a hum, needles still clicking, and the teacup sank down by the width of a drum.',
  'Round the last bend stood a bear who bowed low to the floor. “So sorry. Sorry I’m big. Sorry to bother you, I’m sure. Is there room for one more?” The water was nearly up to the rim. “Of course,” said {name}. “We’ll squeeze you in.”',
  'So a frog on the handle, a goose on the spoon, a sheep on the saucer, a bear like a big furry moon, and {name} in the middle with the teapot on one knee: the teacup sat as low as a teacup could be.',
  'Then willow fluff drifted by on the breeze and tickled the nose of the bear. A sneeze would be rude, so he held it in tight. He went pink. He went purple. He went the color of plums. “Ah… ah… AH-CHOO!”',
  'The teacup went tip, and the teacup went tilt, and the tea and the buns (all three baskets) spilt! The bear said, “Oh, SORRY!” and held on to his seat. And the teacup went spinning, too heavy to row and too wobbly to steer.',
  '{name} looked at Fennick, still wriggling. “Fennick! All morning you couldn’t sit still. Your legs are ready!” Fennick grinned. “Is there room for one more in the river? There’s always room for a frog!” Plop!',
  'Behind the teacup went kick, kick, kick: a frog with webbed feet who was small, strong and quick. The teacup stopped spinning. It turned and it slid, and it bumped the soft bank with a gentle thud. “Land!” honked the goose.',
  'Then out on the grass, by the willow tree’s door, they poured out the tea, and they poured a bit more. The bear said sorry nine times, and once to the willow. And Bettina had knitted a cosy for the teapot, without dropping one stitch.',
  'And who was the hero? The wriggliest of all, who, for once, sat quite still in the teacup, curled up in a ball. Then a beetle in a bowler hat peeped from the reeds: “Excuse me. Is there room for one more?” And everyone shouted, “ALWAYS!”',
];

/** Ages 8-9 challenging. */
const step6: PageTexts = [
  'On a lazy blue morning on the River Lollygag, {name} set sail in a teacup with a tea towel for a flag. There was a spoon for an oar and a saucer for shade, and a pot of warm tea and a lemon cake, homemade. Paddle and drift, paddle and drift.',
  'Round the very first bend, by a lily-pad shore, a small frog called out, “Is there room for one more?” In hopped Fennick, and then hop, on the rim, and hop, on the spoon, and hop, on the saucer and back. That frog could not sit still. The teacup went wibble.',
  'Round the next bend, in a bonnet and bow, stood a goose with three baskets of buns in a row. “One for now, one for later, and one just in case. Is there room for one more?” In flapped Mrs. Honkworth, baskets and all, and the teacup sank down by the width of a thumb.',
  'Round the third bend, on a stile by the stream, sat a sheep knitting socks in pistachio green. “I’ve knitted all night, and my hooves are so sore. I’ll knit as we go! Is there room for one more?” In bounced Bettina, as soft as a hum, and the teacup sank down by the width of a drum.',
  'Round the last bend, by a willow tree’s door, stood a bear who bowed low, and he bowed to the floor. “So sorry. Sorry I’m big. Sorry to bother you, I’m sure. Is there room for one more?” The water was nearly up to the rim. “Of course,” said {name}. “We’ll squeeze you in.”',
  'So a frog on the handle, a goose on the spoon, a sheep on the saucer, a bear like a big furry moon, and {name} in the middle with the teapot on one knee: the teacup sat as low as a teacup could be. Paddle… and drift. Paddle… and drift.',
  'Then willow fluff drifted by on the breeze, and it tickled the nose of the bear. A sneeze would be rude, so he held it in tight. He went pink. He went purple. He went the color of plums. He held it so long that it grew and it grew. “Ah… ah… AH-CHOO!”',
  'The teacup went tip, and the teacup went tilt, and the tea and the buns (all three baskets) spilt! The goose gave a honk, and the sheep kept on knitting. The bear said, “Oh, SORRY!” and held on to his seat. And round went the teacup, too heavy to row and too wobbly to steer.',
  '{name} looked at Fennick, still wriggling about. “Fennick! All morning you couldn’t sit still. Your legs are ready for this!” Fennick grinned a wide grin. “Is there room for one more in the river? There’s always room for a frog!” And in he dived. Plop!',
  'Behind the teacup went kick, kick, kick: a frog with webbed feet who was small, strong and quick. The teacup stopped spinning. It turned and it slid, and it bumped the soft bank with a gentle thud. “Land!” honked the goose, and she stepped out in the mud.',
  'Then out on the grass, by the willow tree’s door, they poured out the tea, and they poured a bit more. The bear said sorry nine times to his friends, and once to the willow, just to be safe. And Bettina held up a cosy for the teapot. She hadn’t dropped one stitch.',
  'And who was the hero? The wriggliest of all, who, for once, sat quite still in the teacup, curled up in a ball. Then a beetle in a bowler hat peeped from the reeds and coughed. “Excuse me. Is there room for one more?” And everyone shouted, “ALWAYS!”',
];

export default {
  id: 'who-else-fits-in-the-teacup-boat',
  title: 'Who Else Fits in the Teacup Boat?',
  mood: 'daytime',
  genre: 'adventure',
  voice: 'rhyme-chant',
  touches: ['pile-up', 'shout-along'],
  blurb:
    '{name} sails a giant teacup down a lazy river, and a wriggly frog, a goose with far too many buns, a knitting sheep and a very, very polite bear all ask the same question: “Is there room for one more?”',
  lesson: 'There is always room for one more friend, and even a wriggly habit can save the day.',
  artStyle:
    'Gentle riverbank picture-book art in soft watercolor and fine pen line, sunny and old-fashioned: a slow green river with lily pads, willow trees trailing their branches, a wooden stile in a meadow. The boat is a giant blue-and-white china teacup with a teaspoon oar, a saucer tilted up for shade and a tea towel flag. Fennick is a tiny lime-green frog with long springy legs, never in the same spot twice; Mrs. Honkworth is a white goose in a straw bonnet with three baskets of sticky buns; Bettina is a round cream sheep whose pistachio-green knitting gets longer on every page; the bear is huge, shy and brown, and who bows a lot; a beetle in a bowler hat at the end. Each page shows the waterline creeping up the teacup. Warm, funny, never scary.',
  scenes: [
    '{name} paddling a giant blue-and-white teacup down a lazy willow river.',
    'A tiny green frog hopping from rim to spoon to saucer; the teacup wobbling.',
    'A goose in a straw bonnet climbing in with three baskets of buns.',
    'A cream sheep bouncing in off a stile, still knitting.',
    'A huge shy bear bowing on the bank; the water almost at the rim.',
    'Everyone squeezed in: frog on the handle, goose on the spoon, bear in the middle.',
    'The bear going pink, then purple, holding in an enormous sneeze.',
    'Tea and buns flying; the sheep still knitting; the teacup spinning.',
    'The little frog diving into the river with a big plop.',
    'The frog kicking behind the teacup, pushing it to the grassy bank.',
    'A tea party on the grass; the teapot in a new green knitted cosy.',
    'A beetle in a bowler hat peeping from the reeds; everyone shouting “ALWAYS!”',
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
      ask: 'Which of the goose’s buns should {name} try: a sticky cinnamon bun, or a jammy one?',
      options: [
        {
          icon: '🌀',
          label: 'Sticky cinnamon',
          line: '{name} munches a sticky cinnamon bun. Yum!',
        },
        {
          icon: '🍓',
          label: 'Jammy bun',
          line: '{name} munches a jammy bun. Yum!',
        },
      ],
    },
    {
      afterPage: 9,
      ask: 'How should {name} help Fennick push: paddle with the spoon, or blow on the saucer sail?',
      options: [
        {
          icon: '🥄',
          label: 'Paddle hard',
          line: '{name} paddles hard with the spoon.',
        },
        {
          icon: '🌬️',
          label: 'Blow the sail',
          line: '{name} blows big puffs into the saucer sail.',
        },
      ],
    },
  ],
} satisfies StarterStory;
