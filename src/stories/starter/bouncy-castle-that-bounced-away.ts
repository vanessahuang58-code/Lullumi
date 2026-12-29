import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Bounce, {name}!',
  'More air! Puff!',
  'Boing! Away!',
  'Over the cars!',
  'Over the school!',
  'Cows and goat jump in!',
  'Bigger! Bigger!',
  'A squirrel!',
  'Click. Pump off!',
  'Bouncy cows!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'It’s {name}’s birthday party. There is a big bouncy castle to jump in!',
  'Lumi wants more bounce. So Lumi turns up the air pump. Puff, puff! The castle gets bigger.',
  'Now it has too much bounce. BOING! The castle bounces out of the garden, with everyone inside!',
  'Boing, boing! The castle bounces down the street. It goes right over the cars!',
  'Boing! Now it bounces right over the school. The teacher looks up. “Was that a castle?”',
  'It lands at a farm. Some cows and a goat want to bounce too, so they jump in. Moo! Baa!',
  'But the castle keeps getting bigger and bigger. It bounces higher and higher! Why won’t it stop?',
  '{name} looks back. The air pump is still on! A squirrel is sleeping on the ON button.',
  '{name} gives the squirrel a nut. It hops off the button to eat. Click! The pump stops, and so does the castle.',
  'Now everyone can walk home. But the cows won’t get out. They love bouncing too much!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'It’s {name}’s birthday party, and there’s a big bouncy castle in the garden! Lumi the fox and Dream the bunny bounce first.',
  'Lumi turns the pump dial to MORE BOUNCE. Puff, puff, puff! The castle grows bigger and bouncier.',
  'BOING! The whole bouncy castle bounces right out of the garden, with all the kids still inside!',
  'Boing, boing! It bounces down the street, over cars and buses. The drivers wave in surprise.',
  'It bounces right over the school roof. The teacher looks up from her desk. “Was that a castle?”',
  'It lands at the farm, and three cows, a pig and a goat jump in. Moo! Oink! Baa! Everyone bounces together.',
  'But the castle keeps getting bigger and bigger, and bouncing higher and higher!',
  '{name} looks back. The pump is bouncing along behind on its long hose, and a squirrel is asleep on the ON button!',
  '{name} offers the squirrel a nut. It hops off to eat it. Click! The pump stops, and the castle settles down gently.',
  'Everyone walks home happily. But the cows won’t get out. They love bouncing too much!',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'It’s {name}’s birthday party, and there’s a big red-and-yellow bouncy castle in the garden, with towers and flags! {name}, Lumi the fox, Dream the bunny and all the party guests pile in.',
  'Lumi spots the dial on the pump. It says BOUNCE, then MORE BOUNCE, then TOO MUCH BOUNCE. Lumi turns it all the way. Puff, puff, PUFF! The castle swells bigger and bouncier.',
  'BOING! The whole bouncy castle springs up into the air and bounces right out of the garden, over the hedge, with all the kids still inside, squealing with delight!',
  'Boing, boing, boing! It bounces down the street, right over cars, buses and an ice cream van. The drivers stare up and wave. A man drops his shopping. Apples bounce everywhere.',
  'It bounces right over the school roof. The teacher looks up from her marking. “Was that a castle full of children? On a Saturday?” She shakes her head and goes back to her work.',
  'It lands in a field at the farm with a big, squishy THWUMP. Three cows, a pig and a very surprised goat jump in. Moo! Oink! Baa! Everyone bounces together in a happy, noisy heap.',
  'But the castle keeps getting bigger and bigger, and bouncing higher and higher. Soon it’s as big as the barn, and the flags are tickling the clouds. “It won’t stop!” shouts Dream.',
  '{name} looks back over the castle wall and notices something. The pump has been bouncing along behind them on its long hose the whole time. And there’s a fat squirrel fast asleep on the ON button!',
  '{name} reaches out and offers the squirrel a nut from a party bag. The squirrel wakes up, grabs it and hops off to eat it. Click! The pump stops. The castle gives a long sigh and settles gently on the grass.',
  'Everyone climbs out and walks home through the fields, still bouncing a little. But the three cows, the pig and the goat refuse to get out. They’ve decided bouncing is the best thing ever!',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'It’s {name}’s birthday party, and there’s a big red-and-yellow bouncy castle in the garden, with towers, turrets and flags on top! {name}, Lumi the fox, Dream the bunny and all the party guests pile in, giggling.',
  'Lumi spots the dial on the pump. It says BOUNCE, then MORE BOUNCE, then TOO MUCH BOUNCE. Lumi turns it all the way round, just to see. Puff, puff, PUFF! The castle swells bigger and bouncier and wobblier.',
  'BOING! The whole bouncy castle springs up into the air and bounces right out of the garden, over the hedge and the fence, with all the kids still inside, squealing with delight!',
  'Boing, boing, boing! It bounces down the street, right over cars, buses and an ice cream van. The drivers stare up and wave. A man drops his shopping bag, and apples go bouncing everywhere too.',
  'It bounces right over the school roof. The teacher looks up from her marking. “Was that a castle full of children? On a Saturday?” She shakes her head, sips her tea and goes back to her work.',
  'It lands in a field at the farm with a big, squishy THWUMP. Three cows, a pig and a very surprised goat jump in. Moo! Oink! Baa! Everyone bounces together in a happy, noisy, muddy heap.',
  'But the castle keeps getting bigger and bigger, and bouncing higher and higher. Soon it’s as big as the barn, and the little flags are tickling the bottoms of the clouds. “It won’t stop growing!” shouts Dream.',
  '{name} looks back over the castle wall and notices something important. The pump has been bouncing along behind them on its long hose the whole time. And there’s a fat, fluffy squirrel fast asleep on the ON button!',
  '{name} leans out and offers the squirrel a nut from a party bag. The squirrel wakes up, grabs it and hops off to eat it. Click! The pump stops at last. The castle gives a long, wheezy sigh and settles gently onto the grass.',
  'Everyone climbs out and walks home across the fields, still bouncing a little with every step. But the three cows, the pig and the goat refuse to get out. They’ve decided that bouncing is the very best thing in the world!',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'It’s {name}’s birthday party, and there’s a big red-and-yellow bouncy castle in the garden, with towers, turrets and little flags fluttering on top! {name}, Lumi the fox, Dream the bunny and all the party guests pile in, giggling and kicking off their shoes.',
  'Lumi spots the dial on the pump. It says BOUNCE, then MORE BOUNCE, then TOO MUCH BOUNCE in red letters. Lumi turns it all the way round, just to see what happens. Puff, puff, PUFF! The castle swells bigger and bouncier and wobblier.',
  'BOING! The whole bouncy castle springs up into the air and bounces right out of the garden, over the hedge and the fence, with all the kids still inside, squealing with delight and holding onto the walls!',
  'Boing, boing, boing! It bounces down the street, right over cars, buses and an ice cream van that plays a surprised little tune. The drivers stare up and wave. A man drops his shopping bag, and apples go bouncing down the hill too.',
  'It bounces right over the school roof. The teacher looks up from her marking through the window. “Was that a castle full of children? On a Saturday?” She shakes her head, sips her tea and decides not to think about it.',
  'It lands in a field at the farm with a big, squishy THWUMP. Three cows, a pig and a very surprised goat jump in to see what’s going on. Moo! Oink! Baa! Everyone bounces together in a happy, noisy, slightly muddy heap.',
  'But the castle keeps getting bigger and bigger, and bouncing higher and higher. Soon it’s as big as the barn, and the little flags are tickling the bottoms of the clouds. “It won’t stop growing!” shouts Dream, bouncing past upside down.',
  '{name} looks back over the castle wall and notices something important that nobody else has. The pump has been bouncing along behind them on its long hose the whole time, like a puppy on a lead. And there’s a fat, fluffy squirrel fast asleep on the ON button!',
  '{name} leans out and offers the squirrel a nut from a party bag. The squirrel wakes up, sniffs, grabs it and hops off to eat it on a fence post. Click! The pump stops at last. The castle gives a long, wheezy sigh and settles gently onto the grass.',
  'Everyone climbs out and walks home across the fields, still bouncing a little with every step, for the best birthday ever. But the three cows, the pig and the goat refuse to get out. They’ve decided that bouncing is the very best thing in the whole world!',
];

export default {
  id: 'bouncy-castle-that-bounced-away',
  title: 'The Bouncy Castle That Bounced Away',
  mood: 'daytime',
  genre: 'funny',
  blurb:
    'At {name}’s birthday party, Lumi turns the bouncy castle pump to TOO MUCH BOUNCE. BOING! The whole castle bounces out of the garden, over cars, over the school and all the way to the farm!',
  lesson: 'When something keeps going and going, look for what’s still switched on.',
  artStyle:
    'Bouncy fever-dream picture-book art with exaggerated scale, dizzy aerial views and big motion arcs: a birthday garden with a red-and-yellow bouncy castle with turrets and flags, a pump dial reading Bounce, More Bounce and Too Much Bounce, the castle bouncing over a hedge, down a street over cars, buses and an ice cream van, apples bouncing downhill, over a school roof past a surprised teacher, landing in a farm field with cows, a pig and a goat bouncing inside, the castle as big as a barn tickling the clouds, a pump bouncing behind on a long hose with a fat squirrel asleep on the ON button. Party red and yellow, grassy green and sky blue. Lumi is a small orange fox with a softly glowing tail, Dream a white bunny. Joyful, silly and clear.',
  scenes: [
    'A birthday garden with a red-and-yellow bouncy castle; the child, Lumi the orange fox, Dream the white bunny and guests piling in.',
    'Lumi turning the pump dial to Too Much Bounce; the castle swelling.',
    'The castle springing over the hedge with all the kids inside, squealing.',
    'The castle bouncing down a street over cars, buses and an ice cream van; apples bouncing.',
    'The castle bouncing over the school roof past a surprised teacher at her desk.',
    'Landing in a farm field; cows, a pig and a goat jumping in.',
    'The castle grown as big as a barn, its flags tickling the clouds.',
    'The child spotting the pump bouncing behind on its hose with a squirrel asleep on the button.',
    'The child offering a nut; the squirrel hopping off; the castle settling gently.',
    'Kids walking home across fields; cows, pig and goat still bouncing happily.',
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
      ask: 'How should {name} bounce on the runaway castle: big star jumps, or bottom bounces?',
      options: [
        {
          icon: '⭐',
          label: 'Star jumps',
          line: '{name} does a huge star jump and sees the whole town below. Wow!',
        },
        {
          icon: '🍑',
          label: 'Bottom bounces',
          line: '{name} does a bottom bounce, then another. Boing, boing, giggle!',
        },
      ],
    },
    {
      afterPage: 6,
      ask: 'Which farm animal should {name} bounce with: the cow, or the goat?',
      options: [
        {
          icon: '🐄',
          label: 'The cow',
          line: '{name} holds hooves with a cow, and they bounce together. Moo-hoo!',
        },
        {
          icon: '🐐',
          label: 'The goat',
          line: '{name} bounces with the goat, who tries to nibble the wall. Baa!',
        },
      ],
    },
  ],
} satisfies StarterStory;
