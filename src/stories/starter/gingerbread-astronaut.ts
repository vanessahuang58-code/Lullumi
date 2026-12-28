import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Ten, nine, eight… DING!',
  'Three, two, one… blink!',
  'Run, run, Spaceman!',
  '“Three, two, one… ladder!”',
  'Three, two, one… BLAST OFF!',
  'Float, flip, boing!',
  '“Three, two, one…?” Nobody.',
  '{name} hears it!',
  '“BLAST OFF!” says {name}.',
  'Home we go!',
  'A star on the tree!',
  'Three, two, one… SHINE!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'There’s a tiny bakery right next to a place where rockets fly. “Ten, nine, eight…” goes the oven timer. DING! What did Baker Bettina bake?',
  'It’s a gingerbread spaceman! His name is Snap. The timer counts down, so Snap counts down too. “Three, two, one… blink!”',
  '“Three, two, one… HOP!” Snap jumps down and runs away. “Run, run, as fast as you can! I’m the Gingerbread Spaceman!”',
  'Everyone runs after him! But Snap always says where he’s going. “Three, two, one… LADDER!” Look! He’s climbing up a rocket!',
  'Snap gets in the rocket. Say it with him! “Three! Two! One! BLAST OFF!” Up, up, up he goes into the sky!',
  'Now Snap is in space. He floats and he flips and he spins. He bounces on the moon. Boing! What fun!',
  '“Three, two, one…?” says Snap. But nobody says “BLAST OFF!” There’s nobody else on the moon. Snap is lonely. And his arm starts to crumble!',
  'Back at home, {name} sees cookie crumbs in the sky. “Snap needs help!” {name} makes a rocket out of a tray, a bowl and a spoon.',
  '{name} finds Snap sitting on the moon. “Three, two, one…?” he whispers. “BLAST OFF!” shouts {name}. Somebody answered! Snap smiles!',
  '{name} fixes Snap’s arm with sticky white icing. It works just like glue! “Come home with us, Snap. Hold on tight!”',
  'The bakery has a tree with lights on it. But it doesn’t have a star on top. Snap climbs up, hop, hop, hop! Now he’s the star!',
  'Every night, Snap counts for everyone. “Three, two, one…” And they all shout, “SHINE!” Then the lights come on. Snap isn’t lonely now!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Beside the rocket field, where the tall rockets stand, is the tiniest bakery in all of the land. The oven timer counts: “Ten, nine, eight…” DING!',
  'Out sits Snap, a gingerbread spaceman in an icing helmet. He has learned to count from the timer, and now he counts down EVERYTHING. “Three, two, one… blink!”',
  '“Three, two, one… HOP!” He jumps off the tray. “Run, run, as fast as you can! You can’t catch me, I’m the Gingerbread Spaceman!”',
  'Baker Bettina and Milo the milk carton chase him. “Three, two, one… LADDER!” shouts Snap. “Well,” sighs Milo, “at least we know where he’s going.”',
  '“Three! Two! One!” Can you shout it with me? “BLAST OFF!” goes the rocket, as loud as can be! Snap waves from the window.',
  'Up in the dark, Snap floats out on a string. He flips and he twirls like a kid on a swing, and bounces off the moon. Boing!',
  '“Three, two, one…?” says Snap. But in space, nobody shouts back. It is very quiet. And his arm goes crumble, crumble, crack.',
  'Down below, {name} spots crumbs floating bright. “Snap is lonely!” They build a rocket: a tray, a bowl and a spoon. Next stop, the moon!',
  'In a crater sits Snap, hugging his knees. “Three, two, one…?” he whispers. “BLAST OFF!” shouts {name}. And Snap smiles a crumbly smile.',
  '{name} patches Snap’s arm with icing so white. “Come home with us, Snap!” says {name}. “We need a good counter. Hold on tight!”',
  'The bakery tree has no star at the top. So up climbs Snap, hop, hop, hop! He stretches out wide. He’s a STAR!',
  'Now every night Snap counts, “Three, two, one…” and everyone shouts, “SHINE!” and the lights turn on. Milo is always one second late.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Beside the rocket field, where the tall rockets stand, is the tiniest bakery in all of the land. Baker Bettina is baking spacemen today, and the timer counts down: “Ten, nine, eight…” DING! Hooray!',
  'The oven door opens. Mmm, ginger and spice! Out sits Snap, a spaceman all golden and nice. He heard the timer counting, and now he counts down EVERYTHING: “Three, two, one… blink! Three, two, one… sneeze!”',
  '“Three, two, one… HOP!” He skips off the tray and out of the door with a big icing grin! “Run, run, as fast as you can! You can’t catch me, I’m the Gingerbread Spaceman!”',
  'Past Baker Bettina, past Milo the milk carton, glug-glug, flap-flap! “Three, two, one… LADDER!” shouts Snap. Milo sighs a long, milky sigh. “He tells us every single move. And we’re STILL too slow.”',
  '“Three! Two! One!” Can you shout it with me? “BLAST OFF!” goes the rocket, as loud as can be! It roars and it rattles, it rumbles and rises. Snap waves at the window: “I’m full of surprises!”',
  'Up in the dark, Snap floats out on a string. He flips and he twirls like a kid on a swing! He somersaults round a planet with stripes, then bounces off the moon. Boing, boing! Yipes!',
  '“Three, two, one…?” says Snap. He waits. But in space, nobody shouts “Blast off!” back. Nobody shouts anything. And bit by bit, in the cold and the black, his arm goes crumble and crack.',
  'Down on the ground, {name} looks up at the night and spots tiny crumbs floating, sparkly and bright. “Snap is lonely!” They build a rocket: a tray, a bowl and a spoon. “Three! Two! One!” Next stop: the moon!',
  'There in a crater sits Snap, hugging his knees, as small as a crumb and as sad as you please. “Three, two, one…?” he whispers to nobody. “BLAST OFF!” shouts {name}, landing right beside him.',
  '{name} patches his arm with icing so white, and pats it, and smooths it, and gets it just right. “Come home with us, Snap,” says {name}. “We need somebody who’s good at counting.”',
  'Back in the bakery a tall green tree stands, with ribbons and lights and paper-chain bands. But the top is still empty. So up climbs Snap, far, and stretches out wide. Now Snap is a STAR!',
  'And every night, Snap does the countdown. “Three, two, one…” “SHINE!” shout Bettina and {name}, and the lights flick on. A second later: “…shine,” says Milo. “Glug. Did I miss it again?”',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Beside the rocket field, where the tall rockets stand, is the tiniest bakery in all of the land. Its window is round like a porthole, you see. Baker Bettina is baking spacemen for tea, and the timer counts down: “Ten, nine, eight…” DING!',
  'The oven door opens. Mmm, ginger and spice! Out sits Snap, a spaceman all golden and nice, with an icing-white helmet and buttons of clove. He heard the timer counting, and now he counts down EVERYTHING: “Three, two, one… blink! Three, two, one… sneeze!”',
  '“Three, two, one… HOP!” He skips off the tray and out of the door with a big icing grin! “Run, run, as fast as you can! You can’t catch me, I’m the Gingerbread Spaceman!” The baker runs after, her apron flapping wide.',
  'Past Baker Bettina, past Milo the milk carton, glug-glug, flap-flap! “Three, two, one… LADDER!” shouts Snap, scrambling up a real, rumbly rocket. Milo sighs a long, milky sigh. “He tells us every single move. And we’re STILL too slow.”',
  '“Three! Two! One!” Can you shout it with me? “BLAST OFF!” goes the rocket, as loud as can be! It roars and it rattles, it rumbles and rises. Snap waves at the window: “I’m full of surprises! You can’t catch me!”',
  'Up in the dark, Snap floats out on a string. He flips and he twirls like a kid on a swing! He somersaults round a planet with stripes, then bounces off the moon. Boing, boing! Yipes! The stars twinkle back, but they don’t say a word.',
  '“Three, two, one…?” says Snap. He waits. But in space, nobody shouts “Blast off!” back. Nobody shouts anything at all. And bit by bit, in the cold and the black, his arm goes crumb, crumbly, crumble and crack.',
  'Down on the ground, {name} looks up at the night and spots tiny crumbs floating, sparkly and bright. “Snap is lonely!” So {name}, Bettina and Milo build a rocket: a cookie tray, a bowl and a spoon. “Three! Two! One!” Next stop: the moon!',
  'There in a crater sits Snap, hugging his knees, as small as a crumb and as sad as you please. “Three, two, one…?” he whispers to nobody at all. “BLAST OFF!” shouts {name}, landing the cookie tray right beside him with a bump.',
  '{name} patches his arm with icing so white, and pats it, and smooths it, and gets it just right. “Come home with us, Snap,” says {name}. “We need somebody who’s really good at counting.” Snap holds on tight.',
  'Back in the bakery a tall green tree stands, with ribbons and lights and paper-chain bands. But the very top’s empty. There’s nothing up there! So up climbs Snap, branch by branch, stair by stair. He stretches out wide. Now Snap is a STAR!',
  'And every night, Snap does the countdown. “Three, two, one…” “SHINE!” shout Bettina and {name}, and the tree lights flick on. A sign below says, “Please don’t nibble the star.” A second later: “…shine,” says Milo. “Glug. Did I miss it again?”',
];

/** Ages 8-9 challenging. */
const step6: PageTexts = [
  'Beside the rocket field, where the tall rockets stand, is the tiniest bakery in all of the land. Its window is round like a porthole, you see, so the cookies can watch every launch, all for free. Baker Bettina is baking spacemen for tea, and the timer counts down: “Ten, nine, eight…” DING!',
  'The oven door opens. Mmm, ginger and spice! Out sits Snap, a spaceman all golden and nice, with an icing-white helmet and buttons of clove. He heard the timer counting the whole time he baked, and now he counts down EVERYTHING: “Three, two, one… blink! Three, two, one… sneeze!”',
  '“Three, two, one… HOP!” He skips off the tray and out of the door with a big icing grin! “Run, run, as fast as you can! You can’t catch me, I’m the Gingerbread Spaceman!” The baker runs after, her apron flapping wide, and sugar sprinkles scatter on every side.',
  'Past Baker Bettina, past Milo the milk carton, glug-glug, flap-flap! “Three, two, one… LADDER!” shouts Snap, scrambling up a real, rumbly rocket. Milo sighs a long, milky sigh. “He tells us every single move before he makes it. And we’re STILL too slow.”',
  '“Three! Two! One!” Can you shout it with me? “BLAST OFF!” goes the rocket, as loud as can be! It roars and it rattles, it rumbles and rises, and Snap waves at the window: “I’m full of surprises! Run, run, as fast as you can! You can’t catch me, I’m the Gingerbread Spaceman!”',
  'Up in the dark, Snap floats out on a string. He flips and he twirls like a kid on a swing! He somersaults round a planet with stripes, then bounces off the moon. Boing, boing! Yipes! The stars twinkle back at the little brown flier, but they don’t say a word, and they don’t come any nigher.',
  '“Three, two, one…?” says Snap. He waits. But in space, nobody shouts “Blast off!” back. Nobody shouts anything at all. A countdown with nobody to finish it is the loneliest sound there is. And bit by bit, in the cold and the black, his arm goes crumb, crumbly, crumble and crack.',
  'Down on the ground, {name} looks up at the night and spots tiny crumbs floating, sparkly and bright, like a little brown comet. “Snap is lonely!” So {name}, Bettina and Milo build a rocket out of a cookie tray, a mixing bowl and a very brave spoon. “Three! Two! One!” Next stop: the moon!',
  'There in a crater sits Snap, hugging his knees, as small as a crumb and as sad as you please. The moon dust is gray, and the quiet is deep. “Three, two, one…?” he whispers to nobody at all. “BLAST OFF!” shouts {name}, landing the cookie tray right beside him with a bump.',
  '{name} patches his arm with icing so white, and pats it, and smooths it, and gets it just right. “Come home with us, Snap,” says {name}. “We need somebody who’s really, truly good at counting.” Snap climbs aboard the cookie tray and holds on tight, all the way down through the clouds.',
  'Back in the bakery a tall green tree stands, with ribbons and lights and paper-chain bands. But the very top’s empty. There’s nothing up there! So up climbs Snap, branch by branch, stair by stair. He stretches his arms and his legs out so far… He’s not just a spaceman. Now Snap is a STAR!',
  'And every night, Snap does the countdown. “Three, two, one…” “SHINE!” shout Bettina and {name}, and the tree lights flick on. A sign below says, “Please don’t nibble the star.” A whole second later: “…shine,” says Milo, dripping a little. “Glug. Did I miss it again? I always miss it.”',
];

export default {
  id: 'gingerbread-astronaut',
  title: 'The Gingerbread Astronaut',
  mood: 'daytime',
  genre: 'funny',
  voice: 'rhyme-chant',
  touches: ['silly-food', 'shout-along'],
  blurb:
    'Snap the gingerbread spaceman counts down everything, so everyone always knows where he’s running next. He blasts off into space, but a countdown with nobody to shout “Blast off!” is lonely, so {name} flies up in a cookie-tray rocket to bring him home.',
  lesson: 'A countdown is best when someone shouts back: being together beats being fast.',
  artStyle:
    'Warm, toasty colored-pencil and crayon art on cream paper with a glowing, holiday feel: a tiny bakery with a round porthole window beside a rocket field of white listening dishes, a tall striped rocket, a deep blue space full of hand-drawn stars and a striped planet, a dusty gray moon with soft craters, and a cookie-tray rocket with a mixing-bowl nose and a wooden-spoon fin. Snap is a golden-brown gingerbread spaceman with a white icing helmet, two clove buttons and an icing grin. Baker Bettina is round and rosy with a floury apron and a red bandana; Milo is a cheerful blue-and-white milk carton with tiny legs who is always a step behind. Busy, bouncy and funny, nothing scary.',
  scenes: [
    'A little bakery with a porthole window beside the rocket field; the oven timer going DING.',
    'Snap sitting up on the baking tray in his icing helmet.',
    'Snap running out the bakery door, Bettina, Milo and {name} behind.',
    'Snap climbing the ladder of a tall rumbly rocket.',
    'The rocket blasting off; Snap waving from the window.',
    'Snap somersaulting in space past a striped planet and the moon.',
    'Snap alone in the quiet dark, a crumb floating off his arm.',
    '{name}, Bettina and Milo building a cookie-tray rocket.',
    'Snap sad in a moon crater, hugging his knees.',
    '{name} patching Snap’s arm with icing on the moon.',
    'Snap climbing to the top of the bakery’s holiday tree.',
    'Snap shining as the star; Milo arriving, puffing.',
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
      ask: 'How should {name} chase the Gingerbread Spaceman?',
      options: [
        {
          icon: '🛼',
          label: 'On roller skates',
          line: '{name} zooms after Snap on roller skates!',
        },
        {
          icon: '🦘',
          label: 'With big hops',
          line: '{name} hops after Snap in giant kangaroo hops!',
        },
      ],
    },
    {
      afterPage: 8,
      ask: 'What should {name} pack for Snap in the cookie-tray rocket?',
      options: [
        {
          icon: '🧣',
          label: 'A warm tea towel',
          line: '{name} packs a warm tea towel to wrap Snap up snug.',
        },
        {
          icon: '🎄',
          label: 'A string of lights',
          line: '{name} packs a string of lights so Snap can find the way.',
        },
      ],
    },
  ],
} satisfies StarterStory;
