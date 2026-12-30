import { line as l, slotsIn, type Line } from './template';
import type { StoryKind } from './types';

/**
 * A small adventure on the way, over two pages: something they meet, and how
 * it turns out. Longer books have more of them, so they tell more instead of
 * saying the same things slower. Each reads well in the middle of any plot, and most are
 * about something in the cast, so what the family added gets its own moment.
 */
export interface Scene {
  readonly id: string;
  readonly lines: readonly [Line, Line];
  /** Gentle enough for a bedtime story. */
  readonly calm: boolean;
  /** Where it can happen; left out when it fits anywhere. No streams on the moon. */
  readonly where?: SceneWhere;
  /** Plots (by id) it would contradict, like a chat with a friend who is across the river. */
  readonly notWith?: readonly string[];
}

export type SceneWhere = 'outdoors' | 'space' | 'cozy';

/** Where each kind of story is by the time its small adventures come. */
export const sceneWhere: Readonly<Record<StoryKind, SceneWhere>> = {
  galaxy: 'space',
  silly: 'outdoors',
  teamwork: 'outdoors',
  mystery: 'outdoors',
  bedtime: 'cozy',
};

export const scenes: readonly Scene[] = [
  {
    id: 'turtle-ferry',
    calm: false,
    where: 'outdoors',
    notWith: ['broken-bridge'],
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
    where: 'outdoors',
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
    where: 'outdoors',
    notWith: ['heavy-load'],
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
    where: 'outdoors',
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
    where: 'outdoors',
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
    where: 'outdoors',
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
    where: 'outdoors',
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
    where: 'outdoors',
    lines: [
      l(
        'Snack time! Who took some?',
        'Everyone was hungry, so they stopped to share some {food}. {name} looked away for a moment. When {name} looked back, there was a little less than before.',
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
    notWith: ['stuck-friend', 'broken-bridge', 'rainbow-bridge'],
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
    where: 'outdoors',
    notWith: ['stuck-friend', 'broken-bridge'],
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
    where: 'outdoors',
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
    where: 'outdoors',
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
    where: 'outdoors',
    notWith: ['secret-door'],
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
    where: 'outdoors',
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
  {
    id: 'floating-snack',
    calm: true,
    where: 'space',
    lines: [
      l(
        'Snacks float in space!',
        'It was time for a snack. But in space, nothing stays where you put it. {name} let go for one second, and away the {food} floated, turning slowly.',
      ),
      l(
        'Chomp! Got it!',
        '{buddy} swam after it through the air, paws paddling, and caught a bite. Then another. “Best snack ever,” said {buddy}, floating upside down. After that, everyone wanted to eat that way.',
      ),
    ],
  },
  {
    id: 'star-crossing',
    calm: true,
    where: 'space',
    lines: [
      l(
        'Stop! Stars go first!',
        'A very small alien with a very big whistle held up one hand. “Stop, please,” it said. “Baby stars crossing.” They stopped. They waited.',
      ),
      l(
        'Hello, baby stars!',
        'Nine baby stars went by in a wobbly line. The last one stopped to look at {name}, forgot what it was doing, and had to be reminded. “Every single day,” said the alien, and waved them on.',
      ),
    ],
  },
  {
    id: 'ticklish-rock',
    calm: true,
    where: 'space',
    lines: [
      l(
        'A rock to rest on.',
        'They sat down to rest on a big, round space rock. The rock giggled. “Sorry,” it said. “I am very ticklish, and nobody ever sits here.”',
      ),
      l(
        'Tee-hee! Bye, rock!',
        '{name} sat very, very still, to be polite. The rock told them a shortcut past the next three planets. Then {buddy} wagged by mistake, and the rock laughed so hard that they all slid off.',
      ),
    ],
  },
  {
    id: 'late-letter',
    calm: true,
    where: 'space',
    lines: [
      l(
        'Space mail! It is late.',
        'A mail rocket pulled up beside them. “Letter for the moon,” said the pilot, who looked tired. “It is only a hundred years late. Do you know where the moon is?”',
      ),
      l(
        'That way! Thank you!',
        '{name} pointed. “Oh, the big round one,” said the pilot. “I went past it twice.” The letter said, “You look nice tonight.” Everyone agreed that it was still true.',
      ),
    ],
  },
  {
    id: 'quiet-space',
    calm: true,
    where: 'space',
    lines: [
      l(
        'Shh. Space is quiet.',
        'Space was very big and very quiet. It was so quiet that {name} could hear {buddy} thinking. So {name} took out {instrument} and played one small note.',
      ),
      l(
        'A star hummed back!',
        'Far away, a star hummed it back. Then another did, a bit lower. Soon there was a song all around them, and space did not feel so big anymore.',
      ),
    ],
  },
  {
    id: 'space-lost-found',
    calm: true,
    where: 'space',
    lines: [
      l(
        'Come back!',
        'Oops! Out of the bag floated {thing}. They all swam after, right into a cloud of lost things: one mitten, some buttons and a great many spoons. “So this is where things go,” said {name}.',
      ),
      l(
        'Whose is it?',
        'A small robot was putting the lost things in order. “This is yours,” it said, “and please take a mitten. I have so many.” {name} gave the mitten to {buddy}, who wore it as a hat all the way.',
      ),
    ],
  },
  {
    id: 'shadow-shapes',
    calm: true,
    where: 'cozy',
    notWith: ['lights-wont-dim'],
    lines: [
      l(
        'A rabbit on the wall!',
        'A bit of moonlight made a bright patch on the wall. {name} held up two fingers and made a shadow rabbit. {buddy} held up a paw and made a shadow paw.',
      ),
      l(
        'The rabbit waved!',
        '“That is a very good paw,” said {name} kindly. Then the shadow rabbit wiggled its ears, which was odd, because {name} had not moved. It waved goodnight and hopped off into the dark.',
      ),
    ],
  },
  {
    id: 'traveling-yawn',
    calm: true,
    where: 'cozy',
    lines: [
      l(
        'Yaaawn!',
        '{name} yawned. {buddy} saw it and yawned too. The yawn went out of the window, along the fence, and into a passing cat.',
      ),
      l(
        'It came back!',
        'The cat gave it to an owl. The owl gave it to the moon, who has the biggest yawn of all. By the time it came back to {name}, it was so big that it took two tries.',
      ),
    ],
  },
  {
    id: 'quiet-contest',
    calm: true,
    where: 'cozy',
    notWith: ['noisy-night'],
    lines: [
      l(
        'Who can be the quietest?',
        '“Let’s see who can be the quietest,” whispered {name}. They sat without a sound. They heard a clock. They heard the wind. They heard {buddy} trying not to laugh.',
      ),
      l(
        'The snail won.',
        '“I win,” whispered somebody very small. It was a snail on the windowsill, who had been there the whole time. Nobody could say that was not fair.',
      ),
    ],
  },
  {
    id: 'tuck-in-toy',
    calm: true,
    where: 'cozy',
    lines: [
      l(
        'Goodnight, toy!',
        '{name} tucked in {toy} under a tiny blanket. A minute later, the blanket was on the floor. {name} tucked it in again. The blanket slid off again.',
      ),
      l(
        'Now it can see the moon.',
        '“Maybe the blanket is not the problem,” said {name}, and turned everything around to face the window. After that, the blanket stayed right where it was. Some just like to see the moon.',
      ),
    ],
  },
  {
    id: 'soft-song',
    calm: true,
    where: 'cozy',
    lines: [
      l(
        'Play a soft, soft song.',
        '{name} played {instrument} as softly as anyone can. It was a slow song with only four notes. {buddy} hummed along and got three of them right.',
      ),
      l(
        'The crickets joined in.',
        'Outside, the crickets stopped to listen. Then they joined in, very quietly, and they knew the fourth note. So the song was finished after all.',
      ),
    ],
  },
  {
    id: 'late-crumbs',
    calm: true,
    where: 'cozy',
    lines: [
      l(
        'A little bedtime bite.',
        '{name} and {buddy} shared a small plate of {food}. “Just one bite each,” said {name}. They each took one bite. {buddy}’s was very large.',
      ),
      l(
        'One bite for the moth.',
        'One tiny bit was left. A moth landed beside it and looked at {name} politely. “You are right,” said {name}. “One bite each.” The moth ate it all up and did a slow, happy loop.',
      ),
    ],
  },
];

/** What leads from a small adventure back to the trouble, so the story never forgets it. */
export const wayBack: readonly Line[] = [
  l('On we go!', '“That was fun,” said {buddy}. “But we still have to {goal}.”'),
  l('What now?', '“Now,” said {name}, “how do we {goal}?”'),
  l(
    'Back to it!',
    'Nobody had forgotten about {problem}. Not even for a minute. Well, maybe for one.',
  ),
  l('Time to help!', 'Then {name} remembered {problem}, and it was time to get back to it.'),
];

/** What a scene is about: the cast it names besides the child and the mascot beside them. */
export function sceneSlots({ lines }: Scene): readonly string[] {
  return slotsIn(lines.map((line) => line.core).join(' ')).filter(
    (slot) => slot !== 'name' && slot !== 'buddy',
  );
}
