import { line as l, type Line } from './template';

/**
 * A small adventure on the way, over two pages: something they meet, and how
 * it turns out. A long book has three, so it tells more instead of saying the
 * same things slower. Each reads well in the middle of any plot, and most are
 * about something in the cast, so what the family added gets its own moment.
 */
export interface Scene {
  readonly id: string;
  readonly lines: readonly [Line, Line];
  /** Gentle enough for a bedtime story. */
  readonly calm: boolean;
}

export const scenes: readonly Scene[] = [
  {
    id: 'turtle-ferry',
    calm: false,
    lines: [
      l(
        'A stream! Will it float?',
        'They came to a wide stream with no bridge. “We need a boat,” said {name}. {buddy} looked in the bag and pulled out {thing}. “Worth a try,” said {buddy}, and in it went.',
      ),
      l(
        'Glug! Hello, turtles!',
        'Glug, glug, glug. Up came a turtle with {thing} on its head, like a hat. “Need a lift?” it asked. Six of its cousins lined up, and everyone hopped across, saying thank you seven times.',
      ),
    ],
  },
  {
    id: 'badger-toll',
    calm: false,
    lines: [
      l(
        'Stop! Tell a joke!',
        'A badger in a tiny hat stood in the way. “Nobody goes by without paying,” it said. “The price is one joke.” {name} told one about {food}. The badger did not laugh.',
      ),
      l(
        'Ha ha ha! Go on!',
        '{buddy} told one next, and forgot the ending. The badger laughed so hard that its hat fell off. “That is the worst joke I ever heard,” it said, wiping its eyes. “Go on through!”',
      ),
    ],
  },
  {
    id: 'backward-hill',
    calm: false,
    lines: [
      l(
        'Up, up, up the hill!',
        'The path went up, and up, and up. Halfway along stood {ride}, with a note that said, “Please borrow me.” So they all climbed on.',
      ),
      l(
        'Backward we go!',
        'The trouble was, it only went backward. So they went up the whole hill backward, waving to everything after they had passed it. {buddy} said it was a very good view of where they had been.',
      ),
    ],
  },
  {
    id: 'tunnel-song',
    calm: true,
    lines: [
      l(
        'A dark tunnel. One note.',
        'The next part of the way was a long, dark tunnel, and nobody wanted to go first. Then {name} picked up {instrument} and played one small, wobbly note.',
      ),
      l(
        'The tunnel sang back!',
        'The tunnel played it back, only better. So {name} played another, and the tunnel added a bit at the end. By the time they had a whole song, they were standing in the light on the other side.',
      ),
    ],
  },
  {
    id: 'lost-mood',
    calm: true,
    lines: [
      l(
        'Someone looked glum.',
        '{helper} sat on a bench, looking glum. “I have lost my good mood,” said {helper}. “I had it this morning.”',
      ),
      l(
        'Oops! Ha ha! Found it!',
        '{name} looked under the bench. {buddy} looked behind it, leaned too far and rolled into a bush, feet up. {helper} laughed out loud. “There it is!” said {helper}, and showed them a shortcut to say thank you.',
      ),
    ],
  },
  {
    id: 'small-cloud',
    calm: true,
    lines: [
      l(
        'A tiny, sad cloud.',
        'They met a very small cloud, sitting on the ground and sniffling. “I am too little to rain,” it said. {name} let it hold {toy} for a while.',
      ),
      l(
        'One drop! Just right!',
        'The cloud tried very hard, and made one drop of rain. It landed on a flower, and the flower stood up straight. “One drop is just right for a flower,” said {name}. The cloud floated off, humming.',
      ),
    ],
  },
  {
    id: 'silly-sign',
    calm: true,
    lines: [
      l(
        'Which way?',
        'They came to a sign with two arrows. One said, “This way.” The other said, “Not that way.” They were pointing the same way. {name} read it three times.',
      ),
      l(
        'Look behind it!',
        '“Somebody was very tired when they made this,” said {name}. On the back was one more arrow, painted very small. It said, “Oh, all right. This way.” So they followed that one.',
      ),
    ],
  },
  {
    id: 'ant-picnic',
    calm: true,
    lines: [
      l(
        'Snack time! Who took some?',
        'Everyone was hungry, so they stopped to share some {food}. {name} looked away for a moment. When {name} looked back, there was a little less of it than before.',
      ),
      l(
        'A tiny ant!',
        '“It was me,” said a tiny voice. An ant was carrying a bite ten times its own size. “It is for my grandmother.” {name} gave the ant a second bite, for the walk, and the ant told them a quicker way through the grass.',
      ),
    ],
  },
  {
    id: 'shared-secret',
    calm: true,
    lines: [
      l(
        'A secret. Shh!',
        '“Can I tell you a secret?” asked {friend}. “I do not know what I am doing.” {name} thought about it. “I do not know either,” said {name}.',
      ),
      l(
        'Me too! Me too!',
        '“I have been making it up since breakfast,” said {buddy}. They all felt much better. Not knowing together was a lot nicer than not knowing alone.',
      ),
    ],
  },
  {
    id: 'deep-puddle',
    calm: false,
    lines: [
      l(
        'Only a puddle. Splash!',
        'There was a puddle in the way. “It is only a puddle,” said {friend}, and stepped right in. {friend} went down, and down, and stopped at the chin.',
      ),
      l(
        'Pull! And a frog!',
        '“It is a deep puddle,” said {friend}, very calmly. {name} held out a branch, {buddy} held on to {name}, and they all pulled. Out came {friend}, with a frog on top who had been enjoying the company.',
      ),
    ],
  },
  {
    id: 'owl-crossing',
    calm: true,
    lines: [
      l(
        'Stop, said the owl.',
        'An owl stood at a crossing with one wing up. “Stop!” said the owl. They stopped. They waited. Nothing at all went by.',
      ),
      l(
        'One slow beetle. Go!',
        'At last, one beetle crossed. It took a very long time, and it nodded to everybody. “Thank you for waiting,” said the owl. “You would be surprised how many don’t.” Then it waved them on.',
      ),
    ],
  },
  {
    id: 'pebble-map',
    calm: true,
    lines: [
      l(
        'A funny map!',
        '{pal} was drawing a map of the trip. “Here is where we started,” said {pal}, “and here is where I got a pebble between my toes.”',
      ),
      l(
        'Two trees! Right way!',
        'The map had the pebble, two nice trees and a very good sandwich on it. It did not have the way. But {name} looked up, and there were the two nice trees. They had been going the right way after all.',
      ),
    ],
  },
  {
    id: 'polite-door',
    calm: true,
    lines: [
      l(
        'A door! Knock, knock!',
        'A little door stood in the middle of the path, with no wall around it. {name} knocked. “Who is it?” said the door. “It’s {name},” said {name}.',
      ),
      l(
        'Come in! Come in!',
        '“Nobody ever knocks,” said the door. “They all just walk around me.” It opened wide, very proudly. On the other side was exactly the same path, but everyone agreed it was nicer to go through.',
      ),
    ],
  },
  {
    id: 'big-wind',
    calm: false,
    lines: [
      l(
        'Whoosh! Hold on!',
        'Then the wind picked up everything that was not held down. It took a leaf, a sock and very nearly {buddy}. {name} caught {buddy} just in time.',
      ),
      l(
        'Hold paws. All in a line.',
        'They walked the next part in a line, each one holding on to the one in front. “I was never worried,” said {buddy}, who did not let go for quite some time.',
      ),
    ],
  },
];

/** What a scene is about: the cast it names besides the child and the mascot beside them. */
export function sceneSlots({ lines }: Scene): readonly string[] {
  const words = lines.map((line) => line.core).join(' ');
  return [...new Set([...words.matchAll(/\{(\w+)\}/g)].map(([, slot]) => slot!))].filter(
    (slot) => slot !== 'name' && slot !== 'buddy',
  );
}
