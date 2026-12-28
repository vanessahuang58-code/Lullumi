import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Big green grass!',
  'Saraa’s horse.',
  'Call it! Giingoo!',
  'Go! Gallop!',
  'Munch, munch.',
  'Flowers! Munch.',
  'Oh, Tsetseg!',
  '{name} remembers the song.',
  'Giingoo! Go, go!',
  'Last! Yay!',
  'Yum! Crunch!',
  'Munch! Lumi’s flowers!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'It’s Naadam! That is a big summer festival in a country called Mongolia. It has games and races.',
  'Children ride horses in the big race. Saraa will ride her horse, Tsetseg.',
  'The riders sing a special song to their horses. “Giingoo!” Tsetseg’s ears pop straight up. She loves that song!',
  'Ready, go! The race starts, and all the horses gallop away.',
  'But Tsetseg loves flowers, and there are flowers in the grass. She stops to eat some!',
  'Munch, munch! Tsetseg eats more flowers. The other horses are far away now.',
  '“Please run, Tsetseg!” says Saraa. But Tsetseg just eats.',
  '{name} thinks hard. What does Tsetseg love even more than flowers? The song! It made her ears pop up.',
  'So everyone calls as loud as they can. “Giingoo!” Tsetseg’s ears pop up, and off she gallops!',
  'Tsetseg comes in last. But that’s okay! Here, the last horse gets its own funny song, to wish it good luck.',
  'After the race, everyone eats hot, crispy meat pies. Yum!',
  'Now Lumi has a crown made of yellow flowers. Munch! Oh, Tsetseg! She ate it right off Lumi’s head!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'It’s summer on the wide green grasslands of Mongolia, and it’s time for Naadam, the biggest festival of the year!',
  'There is wrestling, archery and horse racing. And in Mongolia, children ride in the races! Saraa will ride her horse, Tsetseg.',
  'Before the race, the riders sing a special song to their horses: “Giingoo!” Tsetseg’s ears pop straight up.',
  'Ready, go! The horses gallop off across the grass, with the young riders holding on tight.',
  'But Tsetseg’s name means “flower,” and she loves flowers. She stops to munch some. Munch, munch!',
  'The other horses are getting smaller and smaller. Tsetseg wanders into a whole field of yellow flowers.',
  '“Please run, Tsetseg!” calls Saraa. But Tsetseg just keeps on munching.',
  'Then {name} remembers something. When the riders sang “Giingoo,” Tsetseg’s ears popped right up!',
  'So {name}, Lumi and everyone on the hill call as loud as they can: “Giingoo!” And Tsetseg gallops off!',
  'Tsetseg comes last. But in Mongolia, the last horse gets its own funny song, wishing it luck next year!',
  'Then everyone eats crispy meat pies called khuushuur and watches the wrestlers do their eagle dance.',
  'That evening, Lumi wears a crown of yellow flowers. Munch! Guess who eats it? Happy Naadam, {name}!',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'It’s summer on the wide green grasslands of Mongolia, where Saraa’s family lives in a round white tent called a ger. And it’s time for Naadam, the biggest festival of the year!',
  'At Naadam there are three big games: wrestling, archery and horse racing. And in Mongolia, children ride in the horse races! Saraa will ride her little brown horse, Tsetseg.',
  'Before the race, the young riders circle their horses and sing a special song to get them ready: “Giingoo, giingoo!” Tsetseg’s ears pop straight up.',
  'Ready, go! The horses thunder off across the grassland in a cloud of dust, with the young riders in their bright helmets holding on tight.',
  'But Tsetseg’s name means “flower” in Mongolian, and she loves flowers more than anything. She slows down… and stops to munch a big mouthful. Munch, munch!',
  'The other horses are getting smaller and smaller in the distance. And Tsetseg wanders right into a whole field of yellow flowers, swishing her tail happily.',
  '“Please run, Tsetseg!” calls Saraa, patting her neck. But Tsetseg just keeps on munching, as happy as a horse can be.',
  'Then {name} remembers something small. Before the race, when the riders sang “Giingoo,” Tsetseg’s ears popped right up, like she was ready to go!',
  'So {name}, Lumi and everyone on the hill call together as loudly as they can: “Giingoo, giingoo!” Tsetseg’s ears pop up, and off she gallops!',
  'Tsetseg comes in last. But in Mongolia, even the last horse gets its own special song, with a funny name that means “full tummy,” wishing it luck next year!',
  'Then everyone eats crispy fried meat pies called khuushuur, drinks warm milky tea and watches the wrestlers flap their arms in a slow eagle dance.',
  'That evening, Lumi wears a crown of yellow flowers outside the ger. Then, munch! Guess who sneaks up and eats it? Happy Naadam, {name}!',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'It’s summer on the wide green grasslands of Mongolia, where the sky is huge and blue and the grass goes on forever. Saraa’s family lives in a round white tent called a ger. And it’s time for Naadam, the biggest festival of the year!',
  'At Naadam there are three big games: wrestling, archery and horse racing. And in Mongolia, children ride in the horse races! Saraa is seven, and she will ride her little brown horse, Tsetseg, wearing her blue racing clothes and a helmet.',
  'Before the race, the young riders slowly circle their horses and sing a special song to wake them up and get them ready: “Giingoo, giingoo!” Tsetseg’s ears pop straight up, and she stamps a hoof.',
  'Ready, go! The horses thunder off across the grassland in a cloud of dust, with the young riders leaning forward and holding on tight. {name}, Lumi and Saraa’s grandpa watch from a hill.',
  'But Tsetseg’s name means “flower” in Mongolian, and she loves flowers more than anything in the world. She slows down… and down… and stops to munch a big mouthful. Munch, munch!',
  'The other horses are getting smaller and smaller in the distance, like tiny ants. And Tsetseg wanders right into a whole field of yellow flowers, swishing her tail happily at the butterflies.',
  '“Please run, Tsetseg!” calls Saraa, patting her neck kindly. But Tsetseg just keeps on munching, as happy as a horse can possibly be.',
  'Then {name} remembers something small. Before the race, when the riders sang their special song, Tsetseg’s ears popped right up, as if she was saying, “I’m ready!”',
  'So {name}, Lumi, Grandpa and everyone on the hill call together as loudly as they can: “Giingoo, giingoo!” Tsetseg’s ears pop up, her head lifts, and off she gallops across the grass!',
  'Tsetseg comes in last. But in Mongolia, even the last horse gets its own special song, with a funny name that means “full tummy,” wishing it better luck next year! Everyone cheers for Tsetseg.',
  'Then everyone eats crispy fried meat pies called khuushuur, drinks warm, salty milk tea and watches the wrestlers in their tall hats flap their arms in a slow, proud eagle dance.',
  'That evening, outside the ger, Saraa makes Lumi a crown of yellow flowers. Lumi looks very grand. Then, munch! Guess who sneaks up behind and eats it? Happy Naadam, {name}!',
];

/** Ages 8-9 challenging. */
const step6: PageTexts = [
  'It’s summer on the wide green grasslands of Mongolia, where the sky is huge and blue and the grass rolls on forever, all the way to the mountains. Saraa’s family lives in a round white felt tent called a ger. And it’s time for Naadam, the biggest festival of the whole year!',
  'At Naadam there are three big games: wrestling, archery and horse racing. And in Mongolia, children ride in the horse races, across the open grassland! Saraa is seven, and she will ride her little brown horse, Tsetseg, wearing her blue racing clothes and a helmet.',
  'Before the race, the young riders slowly circle their horses and sing a special song to wake them up and get them ready to run: “Giingoo, giingoo!” Tsetseg’s ears pop straight up, and she stamps a hoof in the grass.',
  'Ready, go! The horses thunder off across the grassland in a great cloud of dust, with the young riders leaning forward and holding on tight. {name}, Lumi and Saraa’s grandpa watch from the top of a hill with Grandpa’s old binoculars.',
  'But Tsetseg’s name means “flower” in Mongolian, and she loves flowers more than anything else in the world. She slows down… and down… and stops completely to munch a big, juicy mouthful. Munch, munch, munch!',
  'The other horses are getting smaller and smaller in the distance, until they look like tiny ants. And Tsetseg wanders right into a whole field of yellow flowers, swishing her tail happily at the butterflies.',
  '“Please run, Tsetseg!” calls Saraa, patting her neck kindly instead of getting cross. But Tsetseg just keeps on munching, as happy as a horse can possibly be, with a yellow flower sticking out of her mouth.',
  'Then {name} remembers something small. Before the race, when the riders sang their special song, Tsetseg’s ears popped right up and she stamped her hoof, as if she was saying, “I’m ready! Let’s go!”',
  'So {name}, Lumi, Grandpa and everyone on the hill take a deep breath and call together as loudly as they can: “Giingoo, giingoo!” Tsetseg’s ears pop up, her head lifts, and off she gallops across the grass like the wind!',
  'Tsetseg comes in last. But in Mongolia, even the very last horse gets its own special song, with a funny name that means “full tummy,” wishing it better luck next year! Everyone cheers and claps for Tsetseg, and Saraa hugs her neck.',
  'Then everyone eats crispy fried meat pies called khuushuur, drinks warm, salty milk tea and watches the wrestlers in their tall pointed hats flap their arms in a slow, proud eagle dance, while the archers aim at little targets far away.',
  'That evening, as the sun sets pink over the grassland, Saraa makes Lumi a crown of yellow flowers outside the ger. Lumi looks very grand indeed. Then, munch! Guess who sneaks up from behind and eats it? Happy Naadam, {name}!',
];

export default {
  id: 'littlest-rider-at-naadam',
  title: 'The Littlest Rider at Naadam',
  mood: 'daytime',
  genre: 'cultures',
  blurb:
    'At Naadam, Mongolia’s big summer festival, children ride in the horse races! Saraa is ready to race her horse, Tsetseg. There’s just one problem: Tsetseg would much rather eat flowers.',
  lesson:
    'Encouragement works better than getting cross, and finishing is something to cheer, even if you come last.',
  artStyle:
    'Wide, airy, sunlit picture-book art inspired by the Mongolian steppe, in soft gouache: endless rolling green grassland under a huge blue sky with distant mountains, round white felt gers with painted orange doors, a young girl rider in blue racing clothes and a helmet on a little brown horse munching yellow flowers, other horses galloping away in a cloud of dust, families watching from a hill, wrestlers in tall pointed hats doing a slow eagle dance, crispy meat pies and bowls of milk tea, a pink sunset over the grass. Lumi is a small orange fox with a white-tipped tail.',
  scenes: [
    'Saraa’s round white ger on the green grassland.',
    'Saraa and her little brown horse, Tsetseg.',
    'Young riders circling their horses, singing.',
    'The horses galloping off in a cloud of dust.',
    'Tsetseg stopping to munch flowers.',
    'Tsetseg in a field of yellow flowers; the other horses far away.',
    'Saraa patting Tsetseg’s neck; Tsetseg still munching.',
    'The child on the hill remembering the song.',
    'Everyone singing; Tsetseg galloping off.',
    'Tsetseg finishing last; everyone cheering.',
    'Meat pies, milk tea and the wrestlers’ eagle dance.',
    'Tsetseg munching Lumi’s flower crown at sunset.',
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
      ask: 'How should {name} help Saraa get Tsetseg ready: brush her mane, or tie ribbons in her tail?',
      options: [
        {
          icon: '🪮',
          label: 'Brush her mane',
          line: '{name} brushes Tsetseg’s mane until it shines. Now it’s time!',
        },
        {
          icon: '🎀',
          label: 'Tie tail ribbons',
          line: '{name} ties blue ribbons in Tsetseg’s tail. Now it’s time!',
        },
      ],
    },
    {
      afterPage: 7,
      ask: 'How should {name} help Tsetseg: wave a bright scarf, or clap and cheer?',
      options: [
        {
          icon: '🧣',
          label: 'Wave a scarf',
          line: '{name} waves a bright blue scarf. Tsetseg just keeps munching.',
        },
        {
          icon: '👏',
          label: 'Clap and cheer',
          line: '{name} claps and cheers. Tsetseg just keeps munching.',
        },
      ],
    },
  ],
} satisfies StarterStory;
