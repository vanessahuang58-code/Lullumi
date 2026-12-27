import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'A big balloon!',
  'Up, up, up! A tiny Ferris wheel!',
  'A fizzy cloud!',
  'HIC! Up!',
  'HIC! Sideways!',
  'Honk! Geese!',
  'DONG! A bell!',
  'Boo! HIC!',
  'The tower!',
  'A feather!',
  'Pull! Phew.',
  'Hic, Lumi! Ha, {name}!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  '{name}, Lumi and Dream go for a ride in a stripy hot-air balloon. Her name is Bessie.',
  'Captain Puff the badger makes the balloon go up. Now the people down there look tiny! They see houses and a big Ferris wheel.',
  'Bessie floats into a pink cloud. It’s fizzy, like soda pop! Gulp! She drinks some.',
  'HIC! The fizz gives Bessie the hiccups! She jumps up high!',
  'HIC! She jumps to the side! HIC! She jumps back! Everyone holds on tight.',
  'HIC! She bumps into some geese. Honk, honk! Feathers fly all around!',
  'HIC! She bumps into a big bell. DONG!',
  'How do you stop hiccups? Lumi tries to scare them away. “BOO!” HIC! That didn’t work!',
  'Oh no! Bessie is hiccuping right at the tall clock tower!',
  'Then {name} sees a goose feather stuck to Bessie. It’s tickling her! That’s why she can’t stop!',
  '{name} pulls out the feather. Hic… Then it’s quiet. The hiccups are gone!',
  'They land softly on the grass. But now Lumi has the hiccups! Hic!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'At the fair, {name}, Lumi and Dream ride a stripy hot-air balloon called Bessie.',
  'Captain Puff the badger lights the burner. Whoosh! Up they float, over the fair and its tiny Ferris wheel.',
  'Then they float through a pink cloud that’s as fizzy as soda. Gulp! Bessie swallows a big mouthful of bubbles!',
  'HIC! The fizz gives Bessie the hiccups! She jumps up high. “Oh dear,” says Captain Puff. “Hold on!”',
  'HIC! Sideways! HIC! Backwards! Everyone holds on tight.',
  'HIC! They bump into a flock of geese. Honk, honk! Feathers everywhere!',
  'HIC! They bonk the church bell. DONG! The whole town looks up.',
  'They try to cure the hiccups. “BOO!” shouts Lumi, to scare them away. HIC! Now they’re even louder!',
  'HIC! HIC! Now they’re bouncing toward the tall clock tower!',
  '{name} notices a goose feather stuck in the balloon. It’s tickling Bessie! That’s why the hiccups won’t stop!',
  '{name} pulls the feather out. One tiny “hic”… and then quiet. Phew!',
  'They float down softly. But now, whenever Lumi laughs, Lumi hiccups. Hic!',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'At the summer fair, {name}, Lumi the fox and Dream the bunny get a ride in a big stripy hot-air balloon called Bessie. Her pilot is Captain Puff, a badger with goggles.',
  'Captain Puff pulls a lever. Whoosh! The burner roars, and Bessie floats gently up, up, up. The fair below looks like a toy town, with a tiny Ferris wheel.',
  'Then they drift through a fluffy pink cloud that smells exactly like fizzy strawberry soda. Bessie takes a big, bubbly gulp of it.',
  'HIC! The whole balloon jumps straight up. “Oh dear,” says Captain Puff, holding on to his goggles. “Bessie has the hiccups!”',
  'HIC! Sideways. HIC! Backwards. HIC! Up again. The basket swings, and everyone holds on tight. Dream’s ears flap like flags.',
  'HIC! They bounce right into a flock of flying geese. “HONK!” say the geese, very crossly. Feathers float everywhere, like a pillow fight in the sky.',
  'HIC! They bonk the church bell. DONNNG! The whole town looks up, and a man drops his ice cream. HIC! They spin the weathervane round and round.',
  'They try to cure the hiccups. “BOO!” shouts Lumi, to give Bessie a fright. HIC! Even louder! Dream tells Bessie to hold her breath. HIC! Nothing works.',
  'HIC! HIC! HIC! Now Bessie is bouncing straight toward the tall, pointy clock tower! “Do something!” cries Dream.',
  'Then {name} looks up inside the balloon and spots something. A long, fluffy goose feather is stuck at the bottom of the balloon, tickling, tickling, every time the wind blows.',
  '{name} reaches up very carefully and plucks the feather out. Bessie gives one last tiny “hic…”, then a long, happy sigh. The hiccups are gone!',
  'They float down softly, right beside the pie contest, and win a ribbon for best landing. They keep the feather. But now, whenever Lumi laughs, Lumi hiccups. Hic!',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'At the summer fair, {name}, Lumi the fox and Dream the bunny get a ride in a big red-and-yellow stripy hot-air balloon called Bessie. Her pilot is Captain Puff, a cheerful badger with flying goggles and a scarf.',
  'Captain Puff pulls a lever. Whoosh! The burner roars, and Bessie floats gently up, up, up into the blue sky. The fair below looks like a toy town, with a tiny Ferris wheel and tiny people waving.',
  'Then they drift right through a fluffy pink cloud that smells exactly like fizzy strawberry soda. Bessie takes a big, bubbly gulp of it, and her stripes shiver.',
  'HIC! The whole balloon jumps straight up in the air. “Oh dear, oh dear,” says Captain Puff, holding on to his goggles. “Bessie has the hiccups! She always gets them from fizzy clouds!”',
  'HIC! Sideways. HIC! Backwards. HIC! Up again. The basket swings like a swing, and everyone holds on as tight as they can. Dream’s long ears flap in the wind like two white flags.',
  'HIC! They bounce right into a flock of flying geese. “HONK!” say the geese, very crossly indeed. Feathers float everywhere, as if someone had a pillow fight in the sky.',
  'HIC! They bonk the church bell. DONNNG! The whole town looks up, and a man drops his ice cream on his shoe. HIC! They spin the weathervane round and round like a top.',
  'They try every hiccup cure they know. “BOO!” shouts Lumi, to give Bessie a fright. HIC! Even louder! Dream tells Bessie to hold her breath and count to ten. HIC! Nothing works at all.',
  'HIC! HIC! HIC! Now Bessie is bouncing straight toward the tall, pointy clock tower in the middle of town! “Do something!” cries Dream, covering her eyes.',
  'Then {name} looks up inside the balloon and spots something nobody else has noticed. A long, fluffy goose feather is stuck at the bottom of the balloon, tickling, tickling, every time the wind blows.',
  '{name} stretches up very carefully and plucks the feather out. Bessie gives one last tiny “hic…”, then a long, happy, whooshing sigh. The hiccups are gone! Captain Puff steers them safely past the tower.',
  'They float down softly, right beside the pie contest, and the judges give them a ribbon for best landing. They keep the goose feather as a souvenir. But now, whenever Lumi laughs, Lumi hiccups. Hic!',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'At the summer fair, {name}, Lumi the fox and Dream the bunny get the best prize of all: a ride in a big red-and-yellow stripy hot-air balloon called Bessie. Her pilot is Captain Puff, a cheerful badger with flying goggles, a long scarf and a very fine moustache.',
  'Captain Puff pulls a shiny lever. Whoosh! The burner roars like a dragon, and Bessie floats gently up, up, up into the wide blue sky. The fair below looks like a toy town, with a tiny Ferris wheel, tiny tents and tiny people waving tiny hands.',
  'Then they drift right through a fluffy pink cloud that smells exactly like fizzy strawberry soda. Bessie takes a big, bubbly gulp of it as she passes through, and all her stripes give a little shiver from top to bottom.',
  'HIC! The whole balloon jumps straight up in the air like a startled cat. “Oh dear, oh dear, oh dear,” says Captain Puff, holding on to his goggles. “Bessie has the hiccups! She always gets them from fizzy clouds, and they are very hard to stop!”',
  'HIC! Sideways. HIC! Backwards. HIC! Up again, higher than before. The basket swings like a playground swing, and everyone holds on as tight as they possibly can. Dream’s long ears flap in the wind like two white flags at a sailing race.',
  'HIC! They bounce right into the middle of a flock of flying geese. “HONK!” say the geese, very crossly indeed, and give them a stern look. Feathers float everywhere, as if someone had just had an enormous pillow fight in the sky.',
  'HIC! They bonk the church bell with the bottom of the basket. DONNNG! The whole town looks up, and a man drops his ice cream right on his shoe. HIC! They spin the weathervane on the bakery roof round and round like a top.',
  'They try every hiccup cure anyone has ever heard of. “BOO!” shouts Lumi, to give Bessie a fright. HIC! Even louder than before! Dream tells Bessie to hold her breath and count slowly to ten. HIC! Nothing works at all.',
  'HIC! HIC! HIC! Now Bessie is bouncing, out of control, straight toward the tall, pointy clock tower in the middle of town, the pointiest thing for miles! “Do something!” cries Dream, covering her eyes with her ears.',
  'Then {name} looks up inside the balloon and spots something that nobody else has noticed. A long, fluffy goose feather is stuck at the bottom of the balloon, wiggling and tickling, tickling and wiggling, every single time the wind blows.',
  '{name} stretches up as high as possible and very carefully plucks the feather out. Bessie gives one last tiny “hic…”, then a long, happy, whooshing sigh of relief. The hiccups are gone! Captain Puff steers them gracefully past the clock tower.',
  'They float down softly, right beside the pie contest, and the judges are so impressed that they give them a blue ribbon for best landing. They keep the goose feather as a souvenir. But now, for some reason, whenever Lumi laughs, Lumi hiccups. Hic!',
];

export default {
  id: 'hiccuping-hot-air-balloon',
  title: 'The Hiccuping Hot-Air Balloon',
  mood: 'daytime',
  genre: 'funny',
  blurb:
    'You win a ride in Bessie, a big stripy hot-air balloon. But after she gulps a fizzy pink cloud, Bessie gets the hiccups, and every HIC sends you bouncing across the sky!',
  lesson:
    'When nothing seems to work, stop and look closely: a tiny thing can be the cause of a big problem.',
  artStyle:
    'Breezy, fever-dream comic picture-book art with exaggerated scale and dramatic bird’s-eye and worm’s-eye perspectives: a big red-and-yellow stripy hot-air balloon with a woven basket, a cheerful badger pilot with goggles and a long scarf, a toy-like summer fair far below with a Ferris wheel, a fluffy pink soda-pop cloud with bubbles, the balloon jolting with big comic HIC lines, cross honking geese and swirling feathers, a church bell going DONG, a spinning weathervane, a tall pointy clock tower, a long goose feather tickling the balloon’s opening, a pie contest landing with a blue ribbon. Bright summer blues, candy pinks and stripy reds and yellows. Lumi is a small orange fox with a softly glowing tail, Dream a white bunny. Bouncy, silly and clear.',
  scenes: [
    'A summer fair: the child, Lumi the orange fox and Dream the white bunny climbing into a stripy hot-air balloon with Captain Puff the badger.',
    'The balloon floating up; the fair below like a toy town with a tiny Ferris wheel.',
    'The balloon drifting through a fluffy pink soda-pop cloud, gulping it, stripes shivering.',
    'The balloon jolting straight up with a big HIC; Captain Puff holding his goggles.',
    'The basket swinging sideways and backwards; Dream’s ears flapping like flags.',
    'The balloon bouncing into a flock of cross, honking geese; feathers everywhere.',
    'The basket bonking a church bell; a man dropping his ice cream; a weathervane spinning.',
    'Lumi shouting boo at the balloon; Dream counting; the balloon hiccuping even louder.',
    'The balloon bouncing toward a tall pointy clock tower; Dream covering her eyes.',
    'The child looking up inside the balloon and spotting a long goose feather tickling it.',
    'The child plucking the feather out; the balloon sighing happily, steered past the tower.',
    'A soft landing beside a pie contest; a blue ribbon; Lumi laughing and hiccuping.',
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
      ask: 'What should {name} look for from high in the sky: {name}’s own house, or the giant Ferris wheel?',
      options: [
        {
          icon: '🏠',
          label: 'My own house',
          line: '{name} spots home, with a tiny cat on the tiny roof. {name} waves, and the cat yawns.',
        },
        {
          icon: '🎡',
          label: 'The Ferris wheel',
          line: '{name} spots the Ferris wheel. From up here it looks like a twinkly bicycle wheel.',
        },
      ],
    },
    {
      afterPage: 7,
      ask: 'Which hiccup cure should {name} try on Bessie: tickle her stripes, or sing her a slow song?',
      options: [
        {
          icon: '🤭',
          label: 'Tickle her stripes',
          line: '{name} tickles a stripe. Bessie giggles: “Hee-HIC!” That made it worse!',
        },
        {
          icon: '🎵',
          label: 'Sing a slow song',
          line: '{name} sings a slow, sleepy song. Bessie sways along, then goes: “HIC!” Oh dear.',
        },
      ],
    },
  ],
} satisfies StarterStory;
