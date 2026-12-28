import type { PageTexts, StarterStory } from '../types';

// A slow, steady refrain book (“And Mossy kept going”), cutting between the
// friends who rush the short way and the old turtle who takes the long one.

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Mossy is old. A hundred!',
  'Mossy is slow. Gerald the snail rides.',
  '“Hurry!” Mossy goes slow. {name} too.',
  'Step. Step. Mossy keeps going.',
  'A ladybug rides too.',
  'Pebble zooms. Oops! Lost.',
  'A frog follows Mossy.',
  'Liberty flies. Wrong pond!',
  'Listen! A bird sings.',
  'Fog on the hill!',
  'Mmm-mmm-mmm, hums Mossy.',
  '“That’s Mossy!”',
  'Everyone follows!',
  'The pond! The moon!',
  'The Moon Lily opens.',
  'Goodnight, Mossy. Goodnight, {name}.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'This is Mossy the turtle. He’s very, very old. Some turtles live for a hundred years!',
  'Mossy does everything slowly. He walks slowly. He talks slowly. Soft green moss grows on his shell, and Gerald the snail lives there!',
  'Tonight, a special flower will open at the pond. It only opens when the moon comes up! “Let’s run over the hill!” say his friends. “It’s faster!” But {name} stays with Mossy.',
  'Mossy doesn’t go over the hill. He goes the long way, around the water. Step… step… step. And Mossy kept going.',
  'They see a ladybug. She’s too tired to fly. So Mossy gives her a ride on his shell. And Mossy kept going.',
  'The other friends are on the hill. Pebble the otter runs fast. But then he sees a fish and chases it. Now he doesn’t know which way to go!',
  'Mossy finds a baby frog who is lost. “Come… with… me,” says Mossy. The frog hops along behind him. And Mossy kept going.',
  'Liberty the eagle flies ahead, but she goes to the wrong pond! Storm the wolf pup stops to count the stars. They are not at the flower yet!',
  'A bird is singing a pretty song. Mossy stops to listen to all of it. Then Mossy kept going.',
  'Uh-oh. Thick fog comes over the hill. The friends can’t see anything! They don’t know where the pond is.',
  'Down below, Mossy hums a slow, low song as he walks. Mmm-mmm-mmm.',
  'The friends can’t see. But they can hear! “That’s Mossy!” they say. They walk to the sound of his song.',
  'They come out of the fog, one by one. Now they all walk in a line behind Mossy. And Mossy kept going.',
  'They get to the pond. And look! The moon is just coming up. “Right… on… time,” says Mossy.',
  'Now the flower opens, very slowly. It’s white, and it glows. You can’t make a flower hurry!',
  '“How did you know the way?” asks {name}. “I go this way every time,” says Mossy. “If you take the long way, you don’t get lost.” Goodnight, {name}.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Mossy the turtle is old. Very old. A hundred years old, maybe more. Some turtles really do live that long.',
  'Mossy does everything slowly. He talks slowly. He blinks slowly. On his shell grows a little garden of moss, where Gerald the snail lives.',
  'Tonight, the Moon Lily will open at Old Mossy Pond, right at moonrise. “Hurry!” say the friends. “Over the hill is quicker!” But {name} stays with Mossy. “I… take… the long way,” says Mossy.',
  'Mossy takes one step. Then another. Around the reeds, along the water, under the willow. And Mossy kept going.',
  'A tired ladybug lands on his shell. “Need… a ride?” asks Mossy. She climbs aboard, next to Gerald. And Mossy kept going.',
  'Meanwhile, over the hill, Pebble zooms ahead. Then he chases a fish. Then he forgets where he was going.',
  'On the long way, a baby frog is lost and can’t find the pond. “Follow… me,” says Mossy. The frog hops along behind. And Mossy kept going.',
  'Meanwhile, Liberty flies ahead to find the best spot, and lands at the wrong pond. Storm stops to count the stars, loses count, and starts again.',
  'On the long way, Mossy stops. “Why are we stopping?” “Listen.” A nightingale is singing. They listen to the whole song. Then Mossy kept going.',
  'Meanwhile, fog rolls over the hill, thick and grey. Pebble, Liberty and Storm can’t see a thing. “Where’s the pond?” Nobody knows.',
  'On the long way, Mossy hums his slow, low song, the one he has hummed on this path for a hundred years. Mmm-mmm-mmm.',
  'Up in the fog, the friends hear it. Mmm-mmm-mmm. “That’s Mossy!” they say. They follow the sound down the hill.',
  'Out of the fog they come, one by one, and join the line. Turtle, child, snail, ladybug, frog, otter, eagle and wolf pup. And Mossy kept going.',
  'They reach Old Mossy Pond just as the moon peeks over the trees. “Right… on… time,” says Mossy.',
  'The Moon Lily opens, slowly, petal by petal, white and glowing. Nobody hurries. Nobody can hurry a flower.',
  '“How did you know the way?” asks {name}. “I’ve taken it… for a hundred years,” says Mossy. “The long way… is the way you don’t get lost.” Goodnight, {name}.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Mossy the turtle is old. Very, very old. A hundred years old, maybe even more. Some turtles really do live that long, and Mossy is one of them.',
  'Mossy does everything slowly. He talks slowly. He blinks slowly. He even yawns slowly. On his shell grows a little green garden of moss, where Gerald the snail lives.',
  'Tonight, the Moon Lily will open at Old Mossy Pond, right at moonrise, once a year. “Hurry!” say the friends. “Over the hill is quicker!” But {name} stays with Mossy. “I… take… the long way,” says Mossy.',
  'Mossy takes one step. Then another step. Around the reeds, along the water’s edge, under the drooping willow tree. And Mossy kept going.',
  'A tired ladybug lands on his shell. “Need… a ride?” asks Mossy. She climbs aboard and settles in next to Gerald. And Mossy kept going.',
  'Meanwhile, over the hill, Pebble the otter zooms ahead of everyone. Then he stops to chase a fish. Then he forgets where he was going.',
  'On the long way, a baby frog is lost and can’t find the pond. “Follow… me,” says Mossy. The little frog hops along behind, hop, hop, hop. And Mossy kept going.',
  'Meanwhile, Liberty the eagle flies ahead to find the best spot, and lands at the wrong pond. Storm the wolf pup stops to count the stars, loses count, and has to start again.',
  'On the long way, Mossy stops. “Why are we stopping?” whispers {name}. “Listen.” A nightingale is singing. They listen to the whole song, right to the end. Then Mossy kept going.',
  'Meanwhile, fog rolls over the hill, thick and grey and soft. Pebble, Liberty and Storm can’t see a thing, not even their own paws. “Where’s the pond?” Nobody knows.',
  'On the long way, Mossy hums his slow, low song, the one he has hummed on this very path for a hundred years. Mmm-mmm-mmm.',
  'Up in the fog, the friends hear it. Mmm-mmm-mmm. “That’s Mossy!” they say. They follow the sound, carefully, down the hill.',
  'Out of the fog they come, one by one, and join the line. Turtle, child, snail, ladybug, frog, otter, eagle and wolf pup, all in a row. And Mossy kept going.',
  'They reach Old Mossy Pond just as the moon peeks over the trees, round and silver. “Right… on… time,” says Mossy.',
  'The Moon Lily opens, slowly, petal by petal, white and glowing in the moonlight. Nobody hurries. Nobody can hurry a flower.',
  '“How did you know the way?” asks {name}. “I’ve taken it… for a hundred years,” says Mossy. “The long way… is the way you don’t get lost.” Goodnight, {name}.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Mossy the turtle is old. Very, very old. A hundred years old, maybe even more; he stopped counting a long time ago. Some turtles really do live that long, and Mossy is one of them.',
  'Mossy does everything slowly. He talks slowly. He blinks slowly. He even yawns slowly, which takes quite a while. On his shell grows a little green garden of moss, where Gerald the snail lives.',
  'Tonight, the Moon Lily will open at Old Mossy Pond, right at moonrise, just once a year. “Hurry!” say the friends. “Over the hill is quicker!” But {name} stays with Mossy. “I… take… the long way,” says Mossy.',
  'Mossy takes one step. Then another step. Around the whispering reeds, along the water’s edge, under the drooping willow tree. And Mossy kept going.',
  'A tired ladybug lands on his shell, all out of breath. “Need… a ride?” asks Mossy. She climbs aboard and settles in next to Gerald, in the moss. And Mossy kept going.',
  'Meanwhile, over the hill, Pebble the otter zooms ahead of everyone. Then he stops to chase a fish in a puddle. Then he forgets where he was going in the first place.',
  'On the long way, a baby frog is lost and can’t find the pond, and is very worried about it. “Follow… me,” says Mossy. The little frog hops along behind, hop, hop, hop. And Mossy kept going.',
  'Meanwhile, Liberty the eagle flies ahead to find the very best spot, and lands at the wrong pond entirely. Storm the wolf pup stops to count the stars, loses count, and has to start all over again.',
  'On the long way, Mossy stops. “Why are we stopping?” whispers {name}. “Listen,” says Mossy. A nightingale is singing in the willow. They listen to the whole song, right to the very end. Then Mossy kept going.',
  'Meanwhile, fog rolls over the hill, thick and grey and soft as a blanket. Pebble, Liberty and Storm can’t see a thing, not even their own paws. “Where’s the pond?” Nobody knows.',
  'On the long way, Mossy hums his slow, low song, the one he has hummed on this very path for a hundred years, every single Moon Lily night. Mmm-mmm-mmm.',
  'Up in the fog, the friends hear it, low and steady. Mmm-mmm-mmm. “That’s Mossy!” they say. They follow the sound, carefully, step by step, down the hill.',
  'Out of the fog they come, one by one, and join the line. Turtle, child, snail, ladybug, frog, otter, eagle and wolf pup, all in a long, slow row. And Mossy kept going.',
  'They reach Old Mossy Pond just as the moon peeks over the trees, round and silver and bright. “Right… on… time,” says Mossy, who is never early and never late.',
  'The Moon Lily opens, slowly, petal by petal, white and glowing in the moonlight. Nobody hurries. Nobody talks. Nobody can hurry a flower.',
  '“How did you know the way?” asks {name}. “I’ve taken it… for a hundred years,” says Mossy. “The long way… is the way you don’t get lost.” Goodnight, Mossy. Goodnight, {name}.',
];

/** Ages 8-9 challenging. */
const step6: PageTexts = [
  'Mossy the turtle is old. Very, very old. A hundred years old, maybe even more; he stopped counting a long, long time ago. Some turtles really do live that long, and Mossy is one of them.',
  'Mossy does everything slowly. He talks slowly. He blinks slowly. He even yawns slowly, which takes quite a while and is worth watching. On his shell grows a little green garden of moss, where Gerald the snail lives.',
  'Tonight, the Moon Lily will open at Old Mossy Pond, right at moonrise, just once a year. “Hurry!” say the friends. “Over the hill is quicker!” But {name} stays with Mossy. “I… take… the long way,” says Mossy.',
  'Mossy takes one step. Then another step. Around the whispering reeds, along the water’s edge, under the drooping willow tree, past the old stone bridge. And Mossy kept going.',
  'A tired ladybug lands on his shell, all out of breath. “Need… a ride?” asks Mossy. She climbs aboard and settles in next to Gerald, in the soft moss. And Mossy kept going.',
  'Meanwhile, over the hill, Pebble the otter zooms ahead of everyone. Then he stops to chase a fish in a puddle. Then he forgets where he was going in the first place, and sits down to think about it.',
  'On the long way, a baby frog is lost and can’t find the pond, and is very worried about it. “Follow… me,” says Mossy. The little frog hops along behind, hop, hop, hop, feeling much better. And Mossy kept going.',
  'Meanwhile, Liberty the eagle flies ahead to find the very best spot, and lands at the wrong pond entirely. Storm the wolf pup stops to count the stars, loses count at forty-two, and has to start all over again.',
  'On the long way, Mossy stops. “Why are we stopping?” whispers {name}. “Listen,” says Mossy. A nightingale is singing in the willow. They listen to the whole song, every trill, right to the very end. Then Mossy kept going.',
  'Meanwhile, fog rolls over the hill, thick and grey and soft as a blanket. Pebble, Liberty and Storm can’t see a thing, not even their own paws in front of their faces. “Where’s the pond?” Nobody knows.',
  'On the long way, Mossy hums his slow, low song, the one he has hummed on this very path for a hundred years, every single Moon Lily night, rain or shine. Mmm-mmm-mmm.',
  'Up in the fog, the friends hear it, low and steady and kind. Mmm-mmm-mmm. “That’s Mossy!” they say. They follow the sound, carefully, step by step, all the way down the hill.',
  'Out of the fog they come, one by one, and join the line. Turtle, child, snail, ladybug, frog, otter, eagle and wolf pup, all in a long, slow, happy row. And Mossy kept going.',
  'They reach Old Mossy Pond just as the moon peeks over the trees, round and silver and bright. “Right… on… time,” says Mossy, who has never once been early, and never once been late.',
  'The Moon Lily opens, slowly, petal by petal, white and glowing in the moonlight, and smelling of something sweet. Nobody hurries. Nobody talks. Nobody can hurry a flower.',
  '“How did you know the way?” asks {name}. “I’ve taken it… for a hundred years,” says Mossy. “The long way… is the way you don’t get lost.” Goodnight, Mossy. Goodnight, Gerald. Goodnight, {name}.',
];

export default {
  id: 'mossy-takes-the-long-way',
  title: 'Mossy Takes the Long Way',
  mood: 'bedtime',
  genre: 'friends',
  blurb:
    'Everyone rushes over the hill to see the Moon Lily open, but Mossy the hundred-year-old turtle takes the long way, with {name} beside him. Guess who gets lost in the fog, and who knows the way?',
  lesson: 'Slow and steady, and kind along the way, gets you there.',
  artStyle:
    'Slow, calm moonlit pond picture-book art in soft watercolour and ink, in the Lullumi Storybook Galaxy look (Night mode). Mossy is a big, ancient, gentle green turtle with a mossy shell growing tiny ferns, sleepy kind eyes; Gerald is a tiny snail living in the moss; passengers collect on his shell along the way. Pages alternate between the long path (reeds, willow, stone bridge, fireflies) and the hill (Pebble the otter zooming, Liberty the eagle at the wrong pond, Storm the wolf pup counting stars), then fog. The refrain “And Mossy kept going” in soft hand-lettering. The white Moon Lily glowing on the pond at moonrise.',
  scenes: [
    'Mossy, ancient and kind, beside the pond.',
    'Close-up of Mossy’s mossy shell with Gerald the snail.',
    'The friends rushing up the hill; the child staying with Mossy.',
    'Mossy walking slowly along the reeds.',
    'A tired ladybug climbing onto Mossy’s shell.',
    'Pebble chasing a fish on the hill, forgetting the way.',
    'A baby frog hopping behind Mossy.',
    'Liberty at the wrong pond; Storm counting stars.',
    'Mossy and the child listening to a nightingale.',
    'Thick fog over the hill; friends lost in it.',
    'Mossy humming, little sound lines drifting up.',
    'The lost friends hearing the hum in the fog.',
    'A long, slow parade of friends behind Mossy.',
    'Arriving at the pond as the moon rises.',
    'The Moon Lily opening, petal by petal.',
    'Everyone asleep around the glowing lily.',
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
      ask: 'How should {name} travel with Mossy: walk beside him, or ride on his shell?',
      options: [
        {
          icon: '👣',
          label: 'Walk beside him',
          line: '{name} walks beside Mossy, step by slow step.',
        },
        {
          icon: '🐢',
          label: 'Ride on his shell',
          line: '{name} climbs up onto Mossy’s big, soft, mossy shell. “Hello, Gerald.”',
        },
      ],
    },
    {
      afterPage: 12,
      ask: 'How can {name} help the lost friends find the way: hum along with Mossy, or call their names?',
      options: [
        {
          icon: '🎶',
          label: 'Hum along',
          line: '{name} hums along with Mossy, low and slow: mmm-mmm-mmm.',
        },
        {
          icon: '📣',
          label: 'Call their names',
          line: '“Pebble! Liberty! Storm! This way!” calls {name}.',
        },
      ],
    },
  ],
} satisfies StarterStory;
