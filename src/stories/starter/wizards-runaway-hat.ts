import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'A wizard!',
  'Achoo! Hat hops away.',
  'Bouncy apples!',
  'A pink cow!',
  'A floaty dog!',
  'Bread ducks! Quack!',
  'Up the tower!',
  '{name} sees a star.',
  'Poor hat.',
  'Star on!',
  'All fixed.',
  'Lemonade! Ha!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'A wizard comes to the fair to do magic tricks. {name}, Lumi and Dream watch him.',
  'ACHOO! The wizard sneezes. His magic hat flies off his head and hops away!',
  'The hat does magic on everything it bumps. Boing! Now the apples are bouncy balls!',
  'Boing! It bumps a cow. Now the cow is pink with spots!',
  'Boing! It bumps a dog. Now the dog floats like a balloon!',
  'Boing! It bumps some bread. Now the bread is ducks! Quack!',
  'The hat zooms up to the top of the clock tower!',
  '{name} looks at the hat. It has a hole like a star. And there’s a star stuck on Dream’s foot!',
  '“The hat lost its star when the wizard sneezed,” says {name}. “It’s looking for it!”',
  '{name} holds up the star, and the hat comes down. {name} puts the star back on.',
  'Whoosh! Now the ducks are bread again. The cow is brown again.',
  'But lemonade still comes out of the fountain. Yum!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Wizard Wobblebeard comes to the village fair. {name}, Lumi and Dream watch his tricks.',
  '“ACHOO!” The wizard sneezes. His tall hat flies off and hops away all by itself!',
  'The hat bounces through the market. Everything it touches goes wonky. Apples turn into bouncy balls!',
  'Boing! It bumps a cow. Now the cow is pink with purple spots. “Moo?” says the cow.',
  'Boing! It bumps a dog. The dog floats up like a balloon, wagging its tail.',
  'Boing! It bumps the bakery. The loaves of bread turn into ducks and waddle off. Quack!',
  'Then the hat zooms right up the clock tower. The clock hands spin round and round!',
  '{name} notices something. The hat has a star-shaped hole. And there’s a gold star stuck to Dream’s foot!',
  '“The hat isn’t naughty,” says {name}. “It lost its star in the sneeze. It’s looking for it!”',
  '{name} holds up the star. The hat floats down, and {name} sticks the star back on.',
  'The hat spins, and whoosh! The ducks become bread. The cow turns brown. The dog lands.',
  'The wizard says thank you. But the fountain still sprays lemonade. Nobody minds.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Wizard Wobblebeard has come to the village fair, with his long white beard and a tall blue hat covered in moons. {name}, Lumi the fox and Dream the bunny sit right at the front.',
  '“ACHOO!” In the middle of a trick, the wizard gives an enormous sneeze. His tall hat flies right off his head, lands on the grass, and hops away all by itself!',
  'The hat bounces through the market, and everything it touches goes wonky. Boing! A whole cart of apples turns into bouncy balls that boing away down the street.',
  'Boing! It bumps into a cow. Now the cow is bright pink with purple spots. “Moo?” says the cow, looking down at itself in surprise.',
  'Boing! It bumps into a dog. The dog floats up into the air like a balloon, wagging its tail happily, while its owner hangs on to the lead.',
  'Boing! It bounces into the bakery. All the loaves of bread turn into ducks, and they waddle out of the door in a long line, quacking.',
  'Then the hat zooms right up to the top of the clock tower. The clock hands start spinning round and round so fast that nobody knows what time it is!',
  'Then {name} notices two small things. The hat has an empty, star-shaped patch on the front. And stuck to the bottom of Dream’s foot is a little glittering star!',
  '“The hat isn’t being naughty,” says {name}. “It lost its star when the wizard sneezed. Without it, its magic goes wonky. It’s been looking for its star!”',
  '{name} holds up the star high. The hat stops, floats gently down from the tower, and {name} presses the star back into place with a click.',
  'The hat gives a happy spin, and whoosh! The ducks turn back into bread. The cow turns brown. The dog lands softly. The apples stop bouncing.',
  'Wizard Wobblebeard puts his hat back on and thanks {name} with a bow. Everything is back to normal, except the fountain, which still sprays lemonade. Nobody minds.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Wizard Wobblebeard has come to the village fair, with his long white beard and a tall blue hat covered in silver moons. {name}, Lumi the fox and Dream the bunny sit right at the very front to watch his magic.',
  '“ACHOO!” In the middle of his best trick, the wizard gives an enormous, beard-rattling sneeze. His tall hat flies right off his head, lands on the grass, and then hops away all by itself!',
  'The hat bounces through the market, and everything it touches goes completely wonky. Boing! A whole cart of shiny apples turns into bouncy balls that boing away down the street.',
  'Boing! It bumps into a cow eating hay. Now the cow is bright pink with big purple spots. “Moo?” says the cow, looking down at itself in great surprise.',
  'Boing! It bumps into a little dog. The dog floats up into the air like a party balloon, wagging its tail happily, while its owner hangs on tightly to the lead.',
  'Boing! It bounces into the bakery. All the loaves of bread on the shelves turn into ducks, and they waddle out of the door in a long, tidy line, quacking.',
  'Then the hat zooms right up to the very top of the clock tower. The clock hands start spinning round and round, so fast that nobody in the whole village knows what time it is!',
  'Then {name} notices two small things. The hat has an empty, star-shaped patch on the front of it. And stuck to the bottom of Dream’s furry foot is a little glittering star!',
  '“The hat isn’t being naughty,” says {name}. “It lost its star when the wizard sneezed. Without its star, all its magic goes wonky. It’s just been looking for it everywhere!”',
  '{name} holds up the little star, high and bright. The hat stops spinning, floats gently down from the tower, and {name} presses the star back into place. Click.',
  'The hat gives a happy spin, and whoosh! The ducks turn back into bread. The cow turns brown again. The dog lands softly on its paws. And the apples stop bouncing.',
  'Wizard Wobblebeard puts his hat back on and thanks {name} with a deep bow. Everything is back to normal, except the fountain, which still sprays lemonade. Nobody minds one bit.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'Wizard Wobblebeard has come to the village fair, with his long white beard that reaches his knees and a tall blue hat covered in little silver moons. {name}, Lumi the fox and Dream the bunny sit right at the very front, so they can see every bit of his magic.',
  '“ACHOO!” Right in the middle of his very best trick, the wizard gives an enormous, beard-rattling, window-shaking sneeze. His tall hat flies clean off his head, lands on the grass with a plop, and then hops away all by itself!',
  'The hat bounces off through the market, and everything it touches goes completely, gloriously wonky. Boing! A whole cart of shiny red apples turns into bouncy balls, which go boinging away down the street, with the fruit seller running after them.',
  'Boing! It bumps into a cow who is peacefully munching hay. Now the cow is bright bubblegum pink with big purple spots. “Moo?” says the cow, looking down at itself in great surprise, and then, after a moment, rather proudly.',
  'Boing! It bumps into a little scruffy dog. The dog floats up into the air like a party balloon, wagging its tail happily and paddling its paws, while its owner hangs on tightly to the lead with both hands.',
  'Boing! It bounces straight into the bakery. All the loaves of bread on the shelves turn into ducks, and they waddle out of the door in a long, tidy line, quacking politely, while the baker stares with her mouth wide open.',
  'Then the hat zooms right up to the very top of the clock tower. The clock hands start spinning round and round and round, so fast that the bell bongs nonstop and nobody in the whole village knows what time it is anymore!',
  'Then, in all the chaos, {name} notices two small things. The hat has an empty, star-shaped patch on the front of it, where something used to be. And stuck to the bottom of Dream’s furry foot is a little glittering star!',
  '“The hat isn’t being naughty at all,” says {name}. “It lost its star when the wizard sneezed. Without its star, all its magic goes wonky. It’s just been hopping everywhere, looking for it!”',
  '{name} peels the star off Dream’s foot and holds it up, high and bright. At once, the hat stops spinning, floats gently down from the tower like a falling leaf, and {name} presses the star back into place. Click.',
  'The hat gives a happy little spin, and whoosh! The ducks turn back into bread. The cow turns brown again, looking a little disappointed. The dog lands softly on its paws. And the apples stop bouncing and settle back in their cart.',
  'Wizard Wobblebeard puts his hat back on, very carefully this time, and thanks {name} with a deep, sweeping bow. Everything is back to normal, except the village fountain, which still sprays fizzy lemonade. And honestly, nobody minds one bit.',
];

export default {
  id: 'wizards-runaway-hat',
  title: 'The Wizard’s Runaway Hat',
  mood: 'daytime',
  genre: 'magic',
  blurb:
    'At the village fair, Wizard Wobblebeard gives an enormous sneeze, and his tall magic hat hops away on its own. Everything it bumps goes wonky: bouncy apples, a pink spotty cow, bread that turns into ducks!',
  lesson:
    'Things that seem naughty are often just lost. Noticing small details helps us help them.',
  artStyle:
    'Whimsical, fever-dream magical picture-book art in bright watercolor and ink with exaggerated scale and motion lines: a sunny village fair with striped tents, a wizard with a knee-length white beard, a tall blue hat with silver moons and a star-shaped gap hopping on its own, apples boinging like balls, a bubblegum-pink cow with purple spots, a dog floating like a balloon, loaves turning into a line of ducks, a clock tower with spinning hands, a fountain spraying lemonade. Sky blue, sunshine yellow, bright pink and grass green. Lumi is a small orange fox with a glowing tail, Dream a white bunny. Bouncy, funny and clear.',
  scenes: [
    'A sunny village fair; Wizard Wobblebeard doing tricks; the child, Lumi the orange fox and Dream the white bunny at the front.',
    'The wizard sneezing hugely; his tall blue hat flying off and hopping away on its own.',
    'The hat bouncing through the market; apples turning into bouncy balls.',
    'A surprised cow turned bright pink with purple spots.',
    'A little dog floating like a balloon, its owner holding the lead.',
    'Loaves of bread turning into ducks waddling out of the bakery in a line.',
    'The hat on top of the clock tower; the clock hands spinning wildly.',
    'Close-up: a star-shaped gap on the hat, and a glittering star stuck to Dream’s foot.',
    'The child explaining, pointing from the hat to the star.',
    'The child holding up the star; the hat floating gently down.',
    'Everything turning back: ducks to bread, cow to brown, dog landing, apples settling.',
    'The wizard bowing to the child; the village fountain still spraying fizzy lemonade.',
  ],
  text: {
    '2-3': { simple: step1, harder: step2, challenging: step3 },
    '4-5': { simple: step2, harder: step3, challenging: step4 },
    '6-7': { simple: step3, harder: step4, challenging: step5 },
    '8-9': { simple: step4, harder: step5, challenging: step6 },
  },
  choices: [
    {
      afterPage: 2,
      ask: 'How should {name} chase the hat: running fast, or hopping like the hat?',
      options: [
        {
          icon: '🏃',
          label: 'Running fast',
          line: '{name} runs after the hat as fast as can be, with Lumi and Dream right behind.',
        },
        {
          icon: '🐸',
          label: 'Hopping like the hat',
          line: '{name} hops after the hat, boing, boing, just like it does. Dream is very impressed.',
        },
      ],
    },
    {
      afterPage: 6,
      ask: 'How should {name} try to catch the hat: with a butterfly net, or by holding out a cozy hat hook?',
      options: [
        {
          icon: '🦋',
          label: 'A butterfly net',
          line: '{name} swings a butterfly net. Whoosh! The hat dodges, just in time.',
        },
        {
          icon: '🪝',
          label: 'A cozy hat hook',
          line: '{name} holds out a cozy hat hook. The hat stops to look, then hops away again.',
        },
      ],
    },
  ],
} satisfies StarterStory;
