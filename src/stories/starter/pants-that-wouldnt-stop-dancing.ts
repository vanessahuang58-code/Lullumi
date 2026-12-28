import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Party time, {name}!',
  'Grandpa’s pants!',
  'Dance, dance!',
  'Into the cake!',
  'Pants run away!',
  'Everyone dances!',
  'Up the tower!',
  'A music box!',
  'Click. Stop!',
  'One more dance!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'It’s Grandpa’s birthday party! {name}, Lumi and Dream help hang up the lanterns.',
  'Grandpa puts on his old, sparkly dancing pants. He hasn’t worn them for a long, long time!',
  'The music starts. Then the pants start to dance all by themselves! Grandpa’s legs kick and spin, and he can’t make them stop!',
  'The pants dance him across the grass. They dance him right into his birthday cake! SPLAT!',
  'Then the pants wiggle off Grandpa. Good thing he has shorts on under them! The pants dance away down the street with nobody in them!',
  'Everyone runs after the pants. But there is music coming from them. It’s so good that the whole town starts to dance too!',
  'The pants dance all the way up the tall clock tower! How can anyone stop them now?',
  '{name} listens. Where is that music coming from? It’s coming from the back pocket! There is a tiny music box in it. The music makes the pants dance!',
  'Lumi climbs up and closes the music box. Click. The music stops, so the pants stop too. Flop!',
  'Grandpa puts his pants back on. Then Grandma opens the music box again. “One more dance!” And everyone dances!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'It’s Grandpa’s birthday party in the garden. {name}, Lumi the fox and Dream the bunny hang up lanterns.',
  'Grandpa comes out wearing his old, sparkly dancing pants from the attic. “I haven’t worn these for years!” he laughs.',
  'The band starts to play, and the pants start to dance all by themselves! Grandpa’s legs kick and twirl. “Whoa!”',
  'The pants cha-cha him across the lawn, tango him past the lemonade and dance him right into the birthday cake! SPLAT!',
  'Then the pants wriggle off Grandpa, who has shorts on underneath, and dance away down the street by themselves!',
  'Everyone chases them, but the music is so catchy that the whole town starts dancing too. Even the mail carrier!',
  'The pants dance all the way up the clock tower and do a high kick on the top. Everyone gasps!',
  '{name} hears a tinkly tune coming from the pants. There’s a tiny music box in the back pocket, still playing!',
  '{name} calls up from the square, and Lumi climbs the tower, reaches into the pocket and closes the lid. Click. The music stops. The pants flop down.',
  'Grandpa puts his pants back on, laughing. Then Grandma opens the music box. “One more dance!” Everyone dances!',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'It’s Grandpa’s birthday party in the garden. {name}, Lumi the fox and Dream the bunny hang up paper lanterns, the band tunes up and the cake has eighty candles on it.',
  'Grandpa comes out wearing his old dancing pants from the attic. They’re sparkly purple, with gold stars down the sides. “I haven’t worn these for fifty years!” he laughs.',
  'The band starts to play a bouncy tune, and the pants start to dance all by themselves! Grandpa’s legs kick and twirl and jiggle. “Whoa! Whoa! I’m not doing this!” he shouts.',
  'The pants cha-cha him across the lawn, tango him past the lemonade table and boogie him right into the birthday cake. SPLAT! Cream flies everywhere. Lumi gets a cherry on the nose.',
  'Then the pants wriggle right off Grandpa, who luckily has his long shorts on underneath, and go dancing away down the street all by themselves, legs kicking high!',
  'Everyone chases after the pants. But the music is so catchy that soon the whole town is dancing too: the baker, the mail carrier, a dog and three grandmas in a conga line!',
  'The pants dance all the way up the stairs of the clock tower, out onto the very top, and do a high kick right on the edge. Everyone in the square gasps. “Come down, pants!”',
  'Then {name} notices something. Even when the band stops playing, a tinkly little tune keeps coming from the pants. {name} looks closer. There’s a tiny music box in the back pocket, still playing!',
  '{name} stays safely in the square and calls up, “Lumi, close the lid!” Lumi climbs the tower, very carefully, reaches into the pocket and closes the music box lid. Click. The music stops. The pants give a happy sigh and flop down, still and quiet.',
  'Grandpa laughs and puts his pants back on, with cream still on his nose. Then Grandma winks, takes the music box and opens the lid. “One more dance!” she says. And everybody dances.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'It’s Grandpa’s birthday party in the garden. {name}, Lumi the fox and Dream the bunny hang up paper lanterns, the band tunes up its trumpets and the cake has eighty candles, which is a lot of candles.',
  'Grandpa comes out wearing his old dancing pants from a trunk in the attic. They’re sparkly purple, with gold stars running down the sides. “I haven’t worn these for fifty years!” he laughs. “I used to be quite the dancer.”',
  'The band starts to play a bouncy tune, and the pants start to dance all by themselves! Grandpa’s legs kick and twirl and jiggle. “Whoa! Whoa! I’m not doing this!” he shouts, holding onto his hat.',
  'The pants cha-cha him across the lawn, tango him past the lemonade table and boogie him right into the birthday cake. SPLAT! Cream flies everywhere. Lumi gets a cherry right on the nose.',
  'Then the pants wriggle right off Grandpa, who luckily has his long stripy shorts on underneath, and go dancing away down the street all by themselves, legs kicking high and stars glittering!',
  'Everyone chases after the pants. But the music is so catchy that soon the whole town is dancing too: the baker, the mail carrier, a dog on its back legs and three grandmas in a long, wiggly conga line!',
  'The pants dance all the way up the winding stairs of the clock tower, out onto the very top, and do an enormous high kick right on the edge. Everyone in the square gasps. “Come down, pants! It’s dangerous!”',
  'Then {name} notices something. Even when the band stops playing, a tinkly little tune keeps coming from the pants. {name} looks closer. There’s a tiny music box tucked in the back pocket, still playing away!',
  '{name} stays safely in the square and calls up, “Lumi, please close the lid!” Lumi climbs the tower, very carefully, step by step, reaches into the pocket and closes the music box lid. Click. The music stops. The pants give a happy little sigh and flop down, still and quiet at last.',
  'Grandpa laughs and laughs and puts his pants back on, with cream still on his nose. Then Grandma winks, takes the little music box and opens the lid. “One more dance!” she says. And everybody in the whole town dances.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'It’s Grandpa’s birthday party in the garden, and it’s a big one. {name}, Lumi the fox and Dream the bunny hang up paper lanterns, the band tunes up its trumpets and the cake has eighty candles on it, which is an awful lot of candles to blow out.',
  'Grandpa comes out wearing his old dancing pants from a dusty trunk in the attic. They’re sparkly purple, with gold stars running all the way down the sides. “I haven’t worn these for fifty years!” he laughs. “I used to be quite the dancer, you know.”',
  'The band starts to play a bouncy, toe-tapping tune, and the pants start to dance all by themselves! Grandpa’s legs kick and twirl and jiggle and wiggle. “Whoa! Whoa! I’m not doing this!” he shouts, holding onto his hat with both hands.',
  'The pants cha-cha him across the lawn, tango him dramatically past the lemonade table and boogie him right into the birthday cake. SPLAT! Cream flies everywhere, like a snowstorm. Lumi gets a cherry right on the end of the nose.',
  'Then the pants wriggle right off Grandpa, who luckily has his long stripy shorts on underneath, and go dancing away down the street all by themselves, legs kicking high and gold stars glittering in the sunshine!',
  'Everyone chases after the pants. But the music is so catchy that soon the whole town is dancing too: the baker in his apron, the mail carrier with her bag, a dog on its back legs and three grandmas in a long, wiggly conga line!',
  'The pants dance all the way up the winding stairs of the clock tower, out onto the very top, and do an enormous high kick right on the edge, next to the clock hands. Everyone in the square gasps. “Come down, pants! It’s dangerous up there!”',
  'Then {name} notices something that nobody else has. Even when the band stops playing, a tinkly little tune keeps coming from the pants. {name} listens carefully, then looks closer. There’s a tiny silver music box tucked in the back pocket, still playing away all by itself!',
  '{name} stays safely in the square and calls up, “Lumi, please close the lid in the back pocket!” Lumi climbs the tower, very carefully, step by winding step, reaches into the pocket and closes the music box lid. Click. The music stops. The pants give a happy little sigh, as if they’d had the best day ever, and flop down, still and quiet at last.',
  'Grandpa laughs and laughs and puts his pants back on, with cream still on his nose. “I left that music box in there fifty years ago!” Then Grandma winks, takes the little music box and opens the lid. “One more dance!” she says. And everybody in the whole town dances.',
];

export default {
  id: 'pants-that-wouldnt-stop-dancing',
  title: 'The Pants That Wouldn’t Stop Dancing',
  mood: 'daytime',
  genre: 'funny',
  blurb:
    'At Grandpa’s birthday party, his old sparkly dancing pants start to dance all by themselves! They tango him into the cake, wriggle off and dance away, with the whole town dancing behind them.',
  lesson:
    'When something can’t stop, listen carefully: the clue might be playing right in front of you.',
  artStyle:
    'Bouncy, fever-dream comic picture-book art bursting with movement lines and musical notes: a garden birthday party with paper lanterns, a brass band and a cake with eighty candles, a delighted grandpa in sparkly purple pants with gold stars kicking and twirling, cream splattering everywhere, the pants dancing off down a storybook street on their own, the whole town in a conga line (a baker, a mail carrier, a dog on its back legs, three grandmas), the pants high-kicking on top of a tall clock tower, a tiny silver music box in a back pocket, everyone dancing at sunset. Party pinks, purple and gold, lantern light and sky blue. Lumi is a small orange fox with a softly glowing tail, Dream a white bunny. Joyful, silly and clear.',
  scenes: [
    'A garden party with paper lanterns, a brass band and a cake with eighty candles; the child, Lumi the orange fox and Dream the white bunny decorating.',
    'Grandpa proudly showing off sparkly purple pants with gold stars.',
    'The band playing; the pants kicking and twirling Grandpa’s legs; Grandpa holding his hat.',
    'The pants tangoing Grandpa into the cake; cream flying; a cherry on Lumi’s nose.',
    'The pants wriggling off (Grandpa in long stripy shorts) and dancing away down the street.',
    'The whole town dancing in a conga line after the pants.',
    'The pants high-kicking on top of the clock tower; the crowd gasping.',
    'The child listening closely, spotting a tiny music box in the back pocket.',
    'The child calling up from the square while Lumi at the top of the tower closes the music box; the pants flopping still.',
    'Grandpa in his pants with cream on his nose; Grandma opening the music box; everyone dancing at sunset.',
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
      ask: 'How should {name} try to help Grandpa: hold his hands to steady him, or turn the music down?',
      options: [
        {
          icon: '🤝',
          label: 'Hold his hands',
          line: '{name} holds Grandpa’s hands. But the pants just twirl them both around!',
        },
        {
          icon: '🔉',
          label: 'Turn it down',
          line: '{name} asks the band to play quietly. But the pants keep dancing anyway!',
        },
      ],
    },
    {
      afterPage: 6,
      ask: 'What dance should {name} do while chasing the pants: the wiggly worm, or the chicken flap?',
      options: [
        {
          icon: '🪱',
          label: 'The wiggly worm',
          line: '{name} wiggles down the street like a worm, giggling all the way.',
        },
        {
          icon: '🐔',
          label: 'The chicken flap',
          line: '{name} flaps down the street like a chicken. Bawk! Bawk!',
        },
      ],
    },
  ],
} satisfies StarterStory;
