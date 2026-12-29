import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Figs! Any minute now!',
  'A stool. Wait!',
  'Stool, flask. Wait!',
  'Stool, flask, calendar!',
  'Stool, flask, calendar, telescope!',
  'Ding! “Not till summer!”',
  'Bottle! Trumpet! Toot!',
  'Up, up! Wibble, wobble!',
  'One snowflake… CRASH!',
  'Rumble. Oh.',
  '{name}: “Look behind!”',
  'Berries! Crunch! Yum!',
  'Summer figs! Ding!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'It’s winter, and there’s snow. Pettifer the bird sees a tree with six green figs. You can’t eat them yet. “They’ll be ready any minute now!” he says.',
  'So he gets a stool to sit on. He sits, and he waits for the figs. {name} sits down too.',
  'He still has to wait. So he gets a hot drink. Now he has a stool and a hot drink. He waits.',
  'He gets a calendar too, so he can count the days. Now he has a stool, a hot drink and a calendar. He waits and waits.',
  'He gets a telescope too, so he can see the figs up close. He looks and looks. They’re not growing at all!',
  'Ding! Here comes Hazeltine the fox on her bike. “Pettifer, it’s winter!” she says. “Figs are ready in summer.” But he doesn’t listen.',
  '“Any minute now!” he says. He gets a warm water bottle too. He even gets a horn to toot when they’re ready! That’s a lot of things.',
  'He wants to get closer to the figs. So he puts all his things in a tall pile, and he sits on top. Wibble, wobble!',
  'One tiny snowflake lands on him. CRASH! It all falls down! Pettifer falls down too, into the soft snow.',
  '“You can hope for figs in winter,” says Hazeltine. “But that won’t fill up your tummy.” Rumble! He’s so hungry.',
  '{name} looks behind the stool. There’s a bush there, with lots of red berries! You can eat them right now. They were there the whole time!',
  'They all share the berries. Yum! “I only looked at the figs,” says Pettifer. “So I didn’t see what was right here.”',
  'Now it’s summer, and Pettifer comes back with his stool. The figs are almost ready! Ding! “NOW it’s a good time to wait,” says Hazeltine.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'On snowy Frostmoon Hill stands a fig tree with six hard, green figs. “Figs!” says Pettifer Snapwing the jackdaw. “They’ll be ripe any minute now!”',
  'So Pettifer fetches a stool, for waiting. Here is the stool. Here is Pettifer, waiting for the figs. {name} sits down to watch. Pettifer really thinks they’ll be ready soon.',
  'Here is the stool, and a flask of cocoa, for warm waiting. Here is Pettifer, waiting for the figs.',
  'Here is the stool, the flask, and a calendar, for counting the days. Here is Pettifer, still waiting for the figs. It has been a very long wait.',
  'Here is the stool, the flask, the calendar, and a telescope, for watching the figs grow. They do not grow.',
  'Ding-ding! Hazeltine Truebrush the fox pedals up. She always rings her bell before she tells the truth. “Pettifer, figs ripen in summer.” But Pettifer doesn’t listen.',
  '“Any minute now!” says Pettifer. Here is the stool, the flask, the calendar, the telescope, a hot-water bottle, and a trumpet, for when the figs arrive!',
  'He stacks it all up to sit closer to the figs. Stool, flask, calendar, telescope, bottle, trumpet, Pettifer! Wibble, wobble, wibble.',
  'Then one tiny snowflake lands on his beak. Just one. CRASH! Down tumbles the whole pile into the snow.',
  'Ding-ding! “Hoping for winter figs,” says Hazeltine kindly, “fills your head but never your tummy.” Pettifer’s tummy rumbles.',
  'Then {name} looks behind the stool and gasps. A snowberry bush, full of plump red berries, ripe right now! It was there all along. Pettifer had only ever looked up at the figs.',
  'Pettifer shares the snowberries with Hazeltine and {name}. “I was so busy waiting,” says Pettifer, “I forgot to look around.”',
  'And in summer, when the figs really are ripe, Pettifer comes back with just his stool. Ding-ding! “NOW,” says Hazeltine, “is a good time to wait.”',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'On snowy Frostmoon Hill, where winter lasts for ages, stands a fig tree with six hard, green little figs. “Figs!” says Pettifer Snapwing, a skinny, hungry jackdaw in a patchwork waistcoat. “They’ll be ripe any minute now!”',
  'So Pettifer fetches a three-legged stool, for comfy waiting. Here is the stool. Here is Pettifer, sitting on the stool, waiting for the figs. {name} sits down in the snow to watch.',
  'Here is the stool, and a flask of hot cocoa, for warm waiting. Here is Pettifer, sipping on the stool, waiting for the figs. The figs stay hard and green.',
  'Here is the stool, the flask, and a calendar, for crossing off the days. Here is Pettifer, crossing and sipping on the stool, still waiting for the figs. Cross. Cross. Cross.',
  'Here is the stool, the flask, the calendar, and a telescope, for watching the figs grow. Pettifer peers through it all afternoon. The figs do not grow. Not even a smidge.',
  'Ding-ding! Hazeltine Truebrush the fox pedals up on her creaky tricycle. She always rings her bell before she tells the truth. “Pettifer, my feathery friend, figs ripen in summer. Not now.”',
  '“Any minute now!” says Pettifer. Here is the stool, the flask, the calendar, the telescope, a hot-water bottle, AND a trumpet, for tooting when the figs are ready! Toot!',
  'He stacks it all up to sit closer to the figs. Stool, flask, calendar, telescope, bottle, trumpet, and Pettifer on top! The tower goes wibble, wobble, wibble, wobble.',
  'Then one tiny snowflake floats down and lands on his beak. Just one. That’s all it takes. CRASH! Down tumbles the whole pile into a snowdrift. Poomf.',
  'Ding-ding! “Hoping for winter figs,” says Hazeltine, kindly brushing snow off him, “is a hope that fills your head but never fills your tummy.” Pettifer’s tummy rumbles loudly.',
  'Then {name} looks behind the fallen stool and gasps. There’s a snowberry bush, heavy with plump red berries, ripe right now! It was right behind Pettifer the whole time.',
  'Pettifer shares the snowberries with Hazeltine and {name}, and they are sweet and crunchy. “I was so busy waiting for what wasn’t coming,” says Pettifer, “I forgot to look around.”',
  'And in summer, when the figs really are soft and purple and ripe, Pettifer comes back with just his stool. Ding-ding! “NOW,” says Hazeltine, grinning, “is a very good time to wait.”',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'On snowy Frostmoon Hill, where winter lasts for ages and ages, stands a fig tree with six hard, green little figs. “Figs!” says Pettifer Snapwing, a skinny, hungry jackdaw in a patchwork waistcoat. “They’ll be ripe any minute now! I can feel it in my feathers!”',
  'So Pettifer fetches a three-legged stool, for comfy waiting. Here is the stool. Here is Pettifer, sitting on the stool, waiting for the figs. {name} sits down on a snowy log to watch, because this could take a while.',
  'Here is the stool, and a flask of hot cocoa, for warm waiting. Here is Pettifer, sipping on the stool, waiting for the figs. The figs stay hard and green, like six little buttons.',
  'Here is the stool, the flask, and a calendar, for crossing off the days. Here is Pettifer, crossing and sipping on the stool, still waiting for the figs. Cross. Cross. Cross. Sip.',
  'Here is the stool, the flask, the calendar, and a telescope, for watching the figs grow. Pettifer peers through it all afternoon, with one eye squeezed shut. The figs do not grow. Not even a smidge.',
  'Ding-ding! Hazeltine Truebrush the fox pedals up on her creaky tricycle, delivering parcels. She always rings her bell before she tells the truth. “Pettifer, my feathery friend, figs ripen in summer. Not now. Not soon.”',
  '“Any minute now!” says Pettifer. Here is the stool, the flask, the calendar, the telescope, a hot-water bottle, AND a shiny trumpet, for tooting the good news when the figs are ready! Toot-toot!',
  'Then he stacks it all up, to sit closer to the figs. Stool, flask, calendar, telescope, bottle, trumpet, and Pettifer right on the top! The tower goes wibble, wobble, wibble, wobble, faster and faster.',
  'Then one tiny snowflake floats down and lands on the tip of his beak. Just one. That’s all it takes. CRASH! Down tumbles the whole teetering pile into a deep, soft snowdrift. Poomf.',
  'Ding-ding! “Hoping for winter figs,” says Hazeltine gently, brushing the snow off his waistcoat, “is the sort of hope that fills your head but never, ever fills your tummy.” Pettifer’s tummy rumbles loudly in agreement.',
  'Then {name} looks behind the fallen stool and gasps. There is a snowberry bush, heavy with plump red berries, ripe right now and ready to eat! It has been right behind Pettifer the whole time.',
  'Pettifer shares the snowberries with Hazeltine and {name}, and they are sweet and cold and crunchy. “I was so busy waiting for what wasn’t coming,” says Pettifer, with his beak full, “that I forgot to look around.”',
  'And in summer, when the figs really are soft and purple and ripe, Pettifer comes back with just his stool, nothing else. Ding-ding! “NOW,” says Hazeltine, grinning her toothy grin, “is a very good time to wait.”',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'On snowy Frostmoon Hill, where winter lasts for ages and ages and the moon wears a frosty ring, stands a fig tree with six hard, green little figs. “Figs!” says Pettifer Snapwing, a skinny, hungry jackdaw in a patchwork waistcoat. “They’ll be ripe any minute now! I can feel it in my feathers!”',
  'So Pettifer fetches a three-legged stool, for comfy waiting. Here is the stool. Here is Pettifer, sitting on the stool, waiting for the figs. {name} sits down on a snowy log to watch, because something says this could take quite a while.',
  'Here is the stool, and a flask of hot cocoa with three marshmallows, for warm waiting. Here is Pettifer, sipping on the stool, waiting for the figs. The figs stay exactly as they are: hard and green, like six little buttons on a coat.',
  'Here is the stool, the flask, and a calendar, for crossing off the days. Here is Pettifer, crossing and sipping on the stool, still waiting for the figs. Cross. Cross. Cross. Sip. The calendar is getting rather full of crosses.',
  'Here is the stool, the flask, the calendar, and a brass telescope, for watching the figs grow. Pettifer peers through it all afternoon, with one eye squeezed shut and his tongue poking out. The figs do not grow. Not even a smidge of a smidge.',
  'Ding-ding! Hazeltine Truebrush the fox pedals up on her creaky tricycle, delivering parcels along the hill. She always rings her bell before she tells the truth, so everyone gets ready. “Pettifer, my feathery friend, figs ripen in summer. Not now. Not soon. Summer.”',
  '“Any minute now!” says Pettifer, not listening at all. Here is the stool, the flask, the calendar, the telescope, a hot-water bottle, AND a shiny trumpet, for tooting the good news to the whole hill when the figs are ready! Toot-toot-a-toot!',
  'Then he stacks it all up, to sit as close to the figs as a jackdaw possibly can. Stool, flask, calendar, telescope, bottle, trumpet, and Pettifer right on the very top! The tower goes wibble, wobble, wibble, wobble, faster and faster and faster.',
  'Then one tiny snowflake floats down from the sky and lands on the tip of his beak. Just one. That is all it takes. CRASH! Down tumbles the whole teetering, tottering pile into a deep, soft snowdrift. Poomf. One trumpet pokes out.',
  'Ding-ding! “Hoping for winter figs,” says Hazeltine gently, brushing the snow off his waistcoat with her tail, “is the sort of hope that fills your head right up but never, ever fills your tummy.” Pettifer’s tummy rumbles loudly, as if to agree.',
  'Then {name} looks behind the fallen stool and gasps. There is a snowberry bush, heavy with plump red berries, ripe right now and ready to eat! It has been right there, just behind Pettifer, the whole entire time he was staring up.',
  'Pettifer shares the snowberries with Hazeltine and {name}, and they are sweet and cold and crunchy, like frozen jam. “I was so busy waiting for what wasn’t coming,” says Pettifer, with his beak completely full, “that I forgot to look around at what was already here.”',
  'And in summer, when the figs really are soft and purple and ripe at last, Pettifer comes back with just his stool, and nothing else at all. Ding-ding! “NOW,” says Hazeltine, grinning her toothy grin, “is a very good time to wait.” And it is.',
];

export default {
  id: 'pettifer-snapwing-waits-for-winter-figs',
  title: 'Pettifer Snapwing Waits for Winter Figs (Any Minute Now!)',
  mood: 'daytime',
  genre: 'fablesEnough',
  voice: 'cumulative',
  touches: ['pile-up', 'slow-down'],
  source: { tale: 'The Jackdaw and the Fox', origin: 'Aesop’s Fables (Townsend no. 268)' },
  blurb:
    'Pettifer the jackdaw is SURE the winter figs will ripen any minute now. So he brings a stool. And a flask. And a calendar, a telescope, a hot-water bottle and a trumpet… while {name} spots what has been ripe behind him all along.',
  lesson:
    'Don’t wait forever for something that just can’t happen: look around at the good things already here.',
  artStyle:
    'Crisp printmaking-style linocut look with textured ink and a little hand-colouring, in snow white, ink black, berry red, pine green and a pale frosty violet sky, on Frostmoon Hill, a snowy hilltop where a big moon with a frosty halo hangs even in daytime and one bare, twisty fig tree holds six hard green figs. Pettifer Snapwing is a skinny grey-naped jackdaw with pale silver eyes and a patchwork waistcoat (squares of red, mustard and blue), always perched on a three-legged stool. Hazeltine Truebrush is a lanky russet fox with a white-tipped tail, a long knitted green jumper with a parcel-post badge, riding a creaky red tricycle with a big brass bell and a parcel basket. The pile grows on every page in the same order (stool, flask of cocoa with marshmallows, calendar full of crosses, brass telescope, hot-water bottle with a knitted cover, shiny trumpet) and wobbles higher, then crashes into a snowdrift. A snowberry bush heavy with bright red berries sits just behind the stool in every snowy picture, half-noticed, for children to spot. The last page turns to summer: green leaves and soft purple figs. Bright, graphic and funny.',
  scenes: [
    'Frostmoon Hill in deep snow: a twisty fig tree with six hard green figs; Pettifer pointing up excitedly; a red snowberry bush just behind him.',
    'Pettifer on a three-legged stool under the tree; the child sitting on a snowy log to watch.',
    'Pettifer sipping cocoa from a flask with marshmallows; the figs unchanged; the snowberry bush behind him.',
    'Pettifer crossing off days on a calendar, cocoa in his other wing; the calendar crowded with crosses.',
    'Pettifer squinting through a brass telescope at the figs, tongue poking out; the figs still hard and green.',
    'Hazeltine the fox ringing her tricycle bell as she pedals up with parcels; Pettifer waving her off.',
    'Pettifer adding a hot-water bottle and a shiny trumpet to his growing heap, tooting hopefully.',
    'A teetering tower: stool, flask, calendar, telescope, bottle, trumpet, with Pettifer perched on top, wobbling towards the figs.',
    'One tiny snowflake landing on Pettifer’s beak; the tower crashing into a snowdrift; only a trumpet poking out.',
    'Hazeltine brushing snow off Pettifer’s waistcoat with her tail; Pettifer’s tummy rumbling.',
    'The child behind the fallen stool, gasping at the snowberry bush full of ripe red berries.',
    'Pettifer, Hazeltine and the child sharing snowberries in the snow, beaks and paws full.',
    'Summer on the same hill: green leaves, soft purple figs; Pettifer on his stool alone; Hazeltine ringing her bell and grinning.',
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
      ask: 'What should {name} call to Pettifer: “Good luck!” or “Are you sure?”',
      options: [
        { icon: '🍀', label: 'Good luck!', line: '“Good luck!” “Thank you!” says Pettifer.' },
        {
          icon: '🤨',
          label: 'Are you sure?',
          line: '“Are you sure?” “Quite sure!” says Pettifer.',
        },
      ],
    },
    {
      afterPage: 10,
      ask: 'Where should {name} look for something to eat: up high or down low?',
      options: [
        { icon: '⬆️', label: 'Up high', line: 'Up high there are only hard green figs. Hmm.' },
        { icon: '⬇️', label: 'Down low', line: 'Down low there is only snow. Hmm. But wait…' },
      ],
    },
  ],
} satisfies StarterStory;
