import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Bonjour, bakery!',
  'Crackle, crackle, pop!',
  'The bread sings!',
  'Tap! Toot-toot! Shake! Boom!',
  '{name} leads!',
  'March to market!',
  'Bon… JOUR!',
  'Crumbs! Crumbs!',
  'FREEZE!',
  'Soft and slow…',
  'Clap your hands!',
  'Crumby, happy band!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'It’s early in the morning in Paris. {name} is helping Madame Anouk in her bakery. It smells so good!',
  'She takes the baguettes out of the oven. They’re long, crunchy loaves of bread. They’re hot, and they make little sounds as they cool down. Crackle, crackle, pop!',
  '“Listen,” says Madame Anouk. “The bread is singing!” And today, it really is! “Bon-jour!” say the baguettes. That means hello.',
  'Now everything in the bakery wants to play! Two baguettes tap like drumsticks. A croissant toots like a horn. A jam jar shakes. It’s a band!',
  'A band needs a leader to show it when to play. {name} picks up a long, thin breadstick and waves it. {name} is the leader!',
  'The band goes out the door and marches down the hill. {name} goes first. Crumbs fall all over the street!',
  'They come to a busy market. Everyone wants to sing too! When {name} says “Bon,” they all say “JOUR!”',
  'The band plays faster and faster, and louder and louder! Crumbs fly everywhere. A man’s hat flies off! It’s too fast!',
  '{name} is the leader, so {name} can stop them. {name} holds the breadstick up high. “FREEZE!” And everyone stops!',
  'Now {name} waves the breadstick very softly. The band plays soft and slow. Little birds come to dance and eat the crumbs.',
  '“Tap your toes and clap your hands! Here comes the Baguette Band!” Now everyone at the market joins in.',
  'They go back to the bakery. They all have crumbs on their noses! Madame Anouk laughs. “What a good song!” she says.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Early one morning in Paris, {name} helps Madame Anouk open her little bakery on Rue des Martyrs. It smells warm and toasty.',
  'Long, golden baguettes cool on the rack. Crackle, crackle, pop! Their crusts make tiny noises as they cool.',
  '“Listen,” says Madame Anouk. “Bakers say the bread is singing.” And today, it really is! “Bon-jour!” say the baguettes.',
  'Two baguettes tap like drumsticks. A croissant toots like a horn, and then once more. A jam jar goes shake-shake. “Tap your toes and clap your hands, here comes the Baguette Band!”',
  '“Every band needs a leader,” booms the big round loaf. {name} picks up a skinny breadstick and holds it up high.',
  'Out the door and down the hill goes the band, with {name} in front. Crumbs fall on the street like snow.',
  'At the morning market, there are stinky cheeses and fuzzy peaches. “When I say Bon, you say jour!” calls {name}. “Bon!” “JOUR!”',
  'Faster! Louder! Every extra toot from the croissant makes the band speed up. Crumbs fly everywhere. A man’s hat spins off and lands on a cabbage!',
  '{name} lifts the breadstick high. “FREEZE!” The drums stop. The horn stops. The whole market stands as still as statues.',
  'Then {name} waves the breadstick softly, slowly. The band plays a gentle song, and brown sparrows hop in to dance on the crumbs.',
  '“Tap your toes and clap your hands, here comes the Baguette Band!” The whole market joins in, and the croissant’s extra toot is the perfect ending.',
  'Back at the bakery, there are crumbs on every nose. Madame Anouk laughs. “Lots of crumbs means a very good song!”',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Early one morning in Paris, while the streets are still sleepy, {name} helps Madame Anouk open her little bakery on Rue des Martyrs. The whole shop smells warm and toasty.',
  'Long, golden baguettes cool on the wire rack. Crackle, crackle, pop! As they cool, their crispy crusts make tiny cracking noises, like rain on a roof.',
  '“Listen,” says Madame Anouk, cupping her ear. “Bakers in Paris say that when the crust crackles, the bread is singing.” And today, it really is! “Bon-jour!” say the baguettes.',
  'Two baguettes tap on the counter like drumsticks. A croissant toots like a little curly horn, and then once more, just because. A jam jar goes shake-shake-shake. “Tap your toes and clap your hands, here comes the Baguette Band!”',
  '“Every band needs a leader,” booms the big round loaf, who plays the bass drum. {name} picks up a skinny breadstick and holds it up high, just like a real conductor.',
  'Out the door and down the hill goes the band, with {name} in front and Madame Anouk hurrying behind, brushing up crumbs with her tiny brush. More crumbs fall like snowflakes.',
  'At the morning market there are stinky cheeses, bright flowers and fuzzy peaches. “When I say Bon, you say jour!” calls {name}. “Bon!” “JOUR!” shout the cheese man and the flower lady.',
  'Faster! Louder! Every extra toot from the croissant makes the drums go faster. Crumbs fly everywhere, and a gentleman’s hat spins off his head and lands on a cabbage!',
  '{name} lifts the breadstick high and calls, “FREEZE!” The drums stop. The horn stops. The jam jar stops mid-shake. The whole market stands as still as statues. Can you freeze too?',
  'Then {name} waves the breadstick softly and slowly. The band plays a gentle song, and little brown sparrows hop out from under the stalls to dance on the crumbs.',
  '“Tap your toes and clap your hands, here comes the Baguette Band!” The whole market joins in, and this time the croissant’s extra toot is the perfect ending. A boy nibbles the tip of his baguette on the way home, the way kids in Paris do.',
  'Back at the bakery, there are crumbs on every nose and in every pocket. Madame Anouk just laughs. “Lots of crumbs,” she says, “means it was a very good song.”',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Early one morning in Paris, while the streets are still sleepy and blue, {name} helps Madame Anouk open her little bakery on Rue des Martyrs. The whole shop smells warm, buttery and toasty.',
  'Long, golden baguettes cool on the wire rack by the window. Crackle, crackle, pop! As they cool, their crispy crusts make tiny cracking noises, like rain tapping on a roof.',
  '“Listen,” says Madame Anouk, cupping her ear. “Bakers in Paris say that when the crust crackles, the bread is singing.” And today, for the very first time, it really is! “Bon-jour!” say the baguettes.',
  'Two baguettes tap on the counter like drumsticks. A croissant toots like a little curly horn, and then once more, just because. A jar of apricot jam goes shake-shake-shake. “Tap your toes and clap your hands, here comes the Baguette Band!”',
  '“Every band needs a leader,” booms the big round loaf, who plays the bass drum with his tummy. {name} picks up a skinny breadstick and holds it up high, just like a real conductor.',
  'Out the door and down the hill goes the band, with {name} in front and Madame Anouk hurrying behind, brushing up crumbs with the tiny brush she keeps in her apron. More crumbs fall like golden snowflakes.',
  'At the morning market there are stinky cheeses, bright buckets of flowers and fuzzy peaches. “When I say Bon, you say jour!” calls {name}. “Bon!” “JOUR!” shout the cheese man and the flower lady.',
  'Faster! Louder! The croissant keeps adding extra toots, so the baguettes drum faster on the melons. Crumbs fly everywhere, and a gentleman’s hat spins right off his head and lands on a cabbage!',
  '{name} lifts the breadstick high and calls, “FREEZE!” The drums stop. The horn stops. The jam jar stops in the middle of a shake. The whole market stands as still as statues. Can you freeze too?',
  'Then {name} waves the breadstick softly and slowly, like stirring honey. The band plays a gentle song, and little brown sparrows hop out from under the stalls to dance on the crumbs.',
  '“Tap your toes and clap your hands, here comes the Baguette Band!” The whole market joins in, and this time the croissant’s extra toot is the perfect ending. A boy nibbles the crunchy tip of his baguette on the way home, the way kids in Paris do.',
  'Back at the bakery, there are crumbs on every nose, in every pocket and in Madame Anouk’s hair. She just laughs. “Lots of crumbs,” she says, “means it was a very good song.”',
];

/** Ages 8-9 challenging. */
const step6: PageTexts = [
  'Early one morning in Paris, while the streets are still sleepy and blue, {name} helps Madame Anouk open her little bakery on Rue des Martyrs, a hilly street famous for its food shops. The whole shop smells warm, buttery and toasty.',
  'Long, golden baguettes cool on the wire rack by the window. Crackle, crackle, pop! As they cool, their crispy crusts make tiny cracking noises, like rain tapping on a roof or a fire popping in winter.',
  '“Listen,” says Madame Anouk, cupping her ear. “Bakers in Paris say that when the crust crackles, the bread is singing.” And today, for the very first time ever, it really is! “Bon-jour!” say the baguettes.',
  'Two baguettes tap on the counter like drumsticks. A croissant toots like a little curly horn, and then once more, because this croissant always plays one toot too many. A jar of apricot jam goes shake-shake-shake, like a maraca full of sunshine. “Tap your toes and clap your hands, here comes the Baguette Band!”',
  '“Every band needs a leader,” booms the big round loaf, who plays the bass drum with his round tummy. {name} picks up a ficelle, the skinniest bread in the shop, and holds it up high, just like a real conductor.',
  'Out the door and down the hill goes the band, with {name} in front and Madame Anouk hurrying behind, brushing up every crumb with the tiny brush she always keeps in her apron pocket. It is hopeless. More crumbs fall like golden snowflakes.',
  'At the morning market there are stinky cheeses, bright buckets of flowers and pyramids of fuzzy peaches. “When I say Bon, you say jour!” calls {name}. “Bon!” “JOUR!” shout the cheese man, the flower lady and a very surprised dog.',
  'Faster! Louder! The croissant keeps adding extra toots, so the baguettes drum faster and faster on the melons, bonk, bonk, bonk. Crumbs fly everywhere, and a gentleman’s hat spins right off his head and lands neatly on a cabbage!',
  '{name} lifts the breadstick high and calls, “FREEZE!” The drums stop. The horn stops. The jam jar stops in the middle of a shake. The whole market stands as still as the statues in the park. Can you freeze too? Hold it… hold it…',
  'Then {name} waves the breadstick softly and slowly, like stirring a pot of honey. The band plays a gentle, swaying song, and little brown sparrows hop out from under the stalls to dance on the crumbs, peck, hop, peck.',
  '“Tap your toes and clap your hands, here comes the Baguette Band!” The whole market joins in, and this time the croissant’s extra toot is the perfect ending. A boy nibbles the crunchy tip of his baguette on the way home, the way kids in Paris have done for a very long time.',
  'Back at the bakery, there are crumbs on every nose, in every pocket and all through Madame Anouk’s hair. She just laughs and reaches for her broom. “Lots of crumbs,” she says, “means it was a very good song. Same time tomorrow?”',
];

export default {
  id: 'baguette-band',
  title: 'The Baguette Band',
  mood: 'daytime',
  genre: 'cultures',
  voice: 'sing-along',
  touches: ['star-on-stage', 'silly-food'],
  blurb:
    'In a little Paris bakery, the fresh bread starts to sing, and {name} conducts a band of baguette drums, a croissant horn and a jam-jar shaker all the way to the morning market.',
  lesson: 'Making music together is messy, loud and worth every crumb.',
  artStyle:
    'Bright, bouncy risograph-style picture-book art in three inks (warm baguette gold, tomato red and Paris-roof blue) with slightly off-register edges and speckled grain, like a concert poster. A narrow cobbled street climbing a hill, shopfronts with striped awnings, a little bakery with a curly painted sign and baskets of long baguettes. The band: two slim baguettes with dotted eyes and wide singing mouths, a croissant with puffed cheeks blowing like a horn, a small jar of apricot jam with a gingham lid, and a big round loaf with a tummy-drum. Madame Anouk is tall, with a grey bun, round glasses, a floury blue apron and a tiny crumb brush always in her pocket. The child conducts with a very thin breadstick. Crumbs drawn as tiny gold dots everywhere. Joyful, musical, nothing scary.',
  scenes: [
    'Dawn on a cobbled hill street; the child and Madame Anouk unlock the little bakery.',
    'Golden baguettes cooling on a wire rack with tiny crackle marks around them.',
    'Madame Anouk cupping her ear as the baguettes open their mouths to sing.',
    'The band on the counter: baguette drums, croissant horn, jam-jar shaker, round-loaf drum.',
    'The child holding up a skinny breadstick like a conductor’s baton.',
    'The band marching downhill, crumbs falling like snow, Madame Anouk hurrying behind.',
    'The market: cheese stall, flower buckets, peaches, everyone shouting “JOUR!”',
    'Chaos: baguettes drumming on melons, crumbs flying, a hat landing on a cabbage.',
    'Everyone frozen mid-move like statues, the child’s breadstick held high.',
    'A gentle song; sparrows hopping out to dance on the crumbs.',
    'The whole market singing; a boy nibbling the tip of his baguette.',
    'Back in the bakery: crumbs on every nose, Madame Anouk laughing with a broom.',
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
      ask: 'How should {name} lead the band to market: on tiptoe or with big stomps?',
      options: [
        {
          icon: '🩰',
          label: 'Tiptoe',
          line: 'Tiptoe, tiptoe… then the drums can’t help it. STOMP!',
        },
        {
          icon: '🥾',
          label: 'Big stomps',
          line: 'Stomp, stomp, clap! Stomp, stomp, clap!',
        },
      ],
    },
    {
      afterPage: 9,
      ask: 'How should {name} start the music again: as soft as a whisper, or as slow as a snail?',
      options: [
        {
          icon: '🤫',
          label: 'Whisper soft',
          line: '“Shh,” whispers {name}. “Play it like a whisper.”',
        },
        {
          icon: '🐌',
          label: 'Snail slow',
          line: '“Now play it slow,” says {name}, “as slow as a snail.”',
        },
      ],
    },
  ],
} satisfies StarterStory;
