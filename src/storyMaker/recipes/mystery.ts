import { line } from '../template';

import type { Recipe } from './types';

/**
 * Little mysteries: something strange, clues, then a surprising discovery;
 * curious and satisfying at the end. The new friend stays hidden until the
 * big moment, so no page before it names them.
 */
export const mystery: Recipe = {
  kind: 'mystery',
  tones: ['curious', 'dreamy', 'happy', 'nonchalant'],
  styles: ['kindness', 'clever', 'patience', 'together'],
  premises: [
    {
      id: 'missing-thing',
      titles: ['The Case of the Missing {thing.kind}', 'Where Did It Go?'],
      blurb: 'Something precious goes missing, and a trail of little clues leads to a surprise.',
      problem: 'the missing {thing.kind}',
      goal: 'find the missing {thing.kind}',
      fixed:
        'the {thing.kind} {thing.was} safely back where it belonged, and a new friendship had begun',
      trigger: line(
        'The {thing.kind} {thing.is} gone!',
        'Every morning, {thing} sat on the windowsill, shining in the sun. But this morning, it was gone! Only a tiny smudge was left behind.',
      ),
      grow: [
        line(
          'A clue! Tiny footprints!',
          '{name} knelt down with a magnifying glass. There were tiny footprints on the sill, leading out the window and away.',
        ),
        line(
          'Another clue! A crumb!',
          'Further on, they found a crumb of {food} and a little scrap of string. “Whoever took it was hungry,” said {buddy}, “and maybe a little bit cold.”',
        ),
      ],
      clever: line(
        'Leave a note! Wait!',
        '{name} left a kind note: “You can visit any time. Please bring it back.” Then everyone waited quietly behind a bush.',
      ),
      reveal: line(
        'It was {friend}!',
        'There, curled up with the {thing.kind} like a blanket, was {friend}! “I’m sorry,” {friend} whispered. “It was so shiny, and I’d never had anything shiny before.”',
      ),
      words: ['missing', 'lost', 'gone', 'stolen', 'took', 'where', 'find', 'found'],
      leansOn: ['thing'],
    },
    {
      id: 'midnight-sound',
      titles: ['The Mystery of the {sound} Sound', 'What Goes {sound}?'],
      blurb: 'A strange sound every night leads to a hidden friend who needs help.',
      problem: 'the mystery sound',
      goal: 'find out what was making the sound',
      fixed: 'the sound turned into a happy, quiet hum, and everyone could rest',
      trigger: line(
        '{sound}! What was that?',
        '{sound}! There it was again. Every evening the same strange sound came from somewhere {place}. Nobody knew what it was.',
      ),
      grow: [
        line(
          'Follow the sound!',
          '{name} and {buddy} followed it. {sound}! Louder now. It came from behind the old wall, then from under the bridge, then from somewhere up high.',
        ),
        line(
          'A clue! A feather!',
          'Then they found a clue: a single, fluffy feather, still warm, and a trail of crumbs going round and round in circles.',
        ),
      ],
      clever: line(
        'Listen... up there!',
        '{name} closed both eyes and listened very carefully. “It isn’t a scary sound at all,” said {name}. “It’s someone asking for help.”',
      ),
      reveal: line(
        '{friend} was stuck!',
        'At the top of the tallest tree, tangled in an old kite string, was {friend}! The {sound} sound was {friend} calling for help, as loudly as possible.',
      ),
      words: ['sound', 'noise', 'heard', 'hear', 'strange', 'spooky', 'night'],
    },
    {
      id: 'glowing-trail',
      titles: ['The Glowing Footprints', 'Follow the Glow'],
      blurb: 'Glowing footprints appear overnight, and following them leads somewhere magical.',
      problem: 'the glowing trail',
      goal: 'see where the glowing trail ended',
      fixed: 'the trail glowed softly, a path between two homes that friends could follow any time',
      trigger: line(
        'Glowing footprints!',
        'In the morning, there were glowing footprints across the grass. Little ones, sparkly ones, going round the house and off into the trees.',
      ),
      grow: [
        line(
          'They go on and on!',
          'The footprints went over a stream, under a fence and through a field. “Whoever made these has very little feet,” whispered {buddy}.',
        ),
        line(
          'They are getting dim!',
          'But the footprints were fading as the sun rose higher. “Hurry,” said {name}, “before they disappear!”',
        ),
      ],
      clever: line(
        'Use the shade!',
        '{name} noticed the footprints glowed brighter in the shade. So they followed the shadows, from tree to tree, all the way to the end.',
      ),
      reveal: line(
        '{friend} made them!',
        'At the end of the trail was a tiny door in a hill. Out peeked {friend}, with glowing paint on every foot. “I was hoping someone would follow me,” {friend} said shyly. “I wanted a friend.”',
      ),
      words: ['footprints', 'glow', 'glowing', 'trail', 'tracks', 'follow'],
    },
    {
      id: 'secret-door',
      titles: ['The Door That Wasn’t There Yesterday', 'The Secret Door'],
      blurb: 'A little door appears where no door should be. What is behind it?',
      problem: 'the secret door',
      goal: 'open the secret door',
      fixed: 'the little door stayed, and behind it was a new place to visit whenever they liked',
      trigger: line(
        'A tiny door!',
        '{name} was {place} when something caught {name}’s eye: a tiny blue door at the bottom of a wall. It had not been there yesterday. {name} was sure of it.',
      ),
      grow: [
        line(
          'Knock, knock. No answer.',
          'They knocked. Nobody answered. But a smell of warm {food} drifted out from under the door, and someone inside was humming.',
        ),
        line(
          'A key! But where?',
          'Above the door, tiny letters said: “The key is where the sun sleeps.” {buddy} scratched an ear. “Where does the sun sleep?”',
        ),
      ],
      clever: line(
        'The sun sleeps... west!',
        '“The sun goes down in the west!” said {name}. They looked on the west side of the wall, under a flat stone, and there was a little golden key.',
      ),
      reveal: line(
        'Hello, {friend}!',
        'Click! The door swung open. Inside was the coziest little room, and sitting at a table set for guests was {friend}. “At last!” {friend} cried. “I’ve been baking for you for days!”',
      ),
      words: ['door', 'secret', 'hidden', 'key', 'room', 'portal'],
    },
    {
      id: 'moved-things',
      titles: ['Who Moved Everything?', 'The Mixed-Up Morning'],
      blurb: 'Every night, things get moved around. Who is doing it, and why?',
      problem: 'the moving-things mystery',
      goal: 'catch the night-time tidier',
      fixed: 'everything was in a new, much better place, and the tidy-up friend had a home',
      trigger: line(
        'Things moved in the night!',
        'When {name} woke up, everything had moved. The shoes were in the bookcase. {toy} {toy.was} sitting on the lamp. And all the spoons were in a neat little row on the floor.',
      ),
      grow: [
        line(
          'It happened again!',
          'The next night it happened again. This time the socks were sorted by color and the books were stacked like a staircase.',
        ),
        line(
          'Let’s stay awake!',
          '“Let’s stay awake and watch,” said {name}. {buddy} made a cozy lookout spot behind the curtain, with blankets and a snack of {food}.',
        ),
      ],
      clever: line(
        'Leave a mess on purpose!',
        '{name} left one sock on the floor, right in the moonlight. “Whoever it is,” whispered {name}, “won’t be able to resist.”',
      ),
      reveal: line(
        '{friend}! Tidying!',
        'At midnight, in tiptoed {friend}, picked up the sock and folded it into a perfect square. “Oh!” said {friend}, seeing them. “I just love tidying. Nobody at my house lets me.”',
      ),
      words: ['moved', 'mess', 'messy', 'tidy', 'clean', 'night', 'who'],
      leansOn: ['toy'],
    },
    {
      id: 'message-bottle',
      titles: ['The Message in a Bottle', 'A Letter from Far Away'],
      blurb: 'A message arrives from someone far away, with a puzzle inside.',
      problem: 'the puzzle in the message',
      goal: 'solve the puzzle in the message',
      fixed: 'the puzzle was solved, and a new pen pal had a real friend at last',
      trigger: line(
        'A bottle! A letter!',
        'A little glass bottle rolled up right to {name}’s feet. Inside was a letter, curled up tight. It said: “Can anyone find me?”',
      ),
      grow: [
        line(
          'There is a map!',
          'On the back was a map drawn in crayon: a wiggly line, a big X, and a picture of {thing}. “It’s a treasure map!” said {buddy}.',
        ),
        line(
          'The map is tricky!',
          'But the map was tricky. The wiggly line went in circles, and the X was drawn in two places. “Which X is the real one?” wondered {name}.',
        ),
      ],
      clever: line(
        'Fold the map! Aha!',
        '{name} folded the map in half. The two X marks landed right on top of each other, over the picture of {thing}. “That’s where we go!”',
      ),
      reveal: line(
        'It was {friend}!',
        'They found the spot, and there was {friend}, waving with both arms. “You found me! I’ve sent a hundred bottles, and you’re the first to come.”',
      ),
      words: ['message', 'letter', 'bottle', 'map', 'treasure', 'note', 'puzzle'],
      leansOn: ['thing'],
    },
    {
      id: 'shrinking-garden',
      titles: ['The Nibbled Garden', 'Who Nibbled the Garden?'],
      blurb: 'Someone is nibbling the garden every night, and the answer is a happy surprise.',
      problem: 'the nibbled garden',
      goal: 'find out who was nibbling the garden',
      fixed: 'the garden was growing again, with a special corner just for a hungry friend',
      trigger: line(
        'Who nibbled the {plant}?',
        'Someone had been nibbling the garden! The {plant} had little bites taken out of it, and three strawberries were missing.',
      ),
      grow: [
        line(
          'More bites!',
          'The next day, even more was nibbled. But the nibbles were very neat, and whoever did it had left a tiny thank-you leaf behind.',
        ),
        line(
          'A clue in the mud!',
          'In the soft mud there was a clue: a little round print, and next to it, a drawing of a smiley face.',
        ),
      ],
      clever: line(
        'Plant a snack patch!',
        '{name} had an idea. “If someone is that hungry, let’s give them their own patch!” They planted a row of treats, with a sign: FOR YOU.',
      ),
      reveal: line(
        'It was {friend}!',
        'The next morning, munching happily in the new patch, was {friend}. “Is this really for me?” {friend} asked, cheeks full. “Nobody’s ever made me a garden before.”',
      ),
      words: ['garden', 'nibble', 'eaten', 'plants', 'vegetables', 'carrots', 'flowers'],
    },
    {
      id: 'stars-shapes',
      titles: ['The Stars That Spelled a Word', 'A Message in the Stars'],
      blurb: 'The stars start forming letters, and someone up there is trying to say something.',
      problem: 'the star message',
      goal: 'read the message in the stars',
      fixed: 'the stars twinkled back into their places, and a new friend was found',
      trigger: line(
        'The stars made a letter!',
        'One evening, the stars began to move. Slowly, they made a letter in the sky: H. Then E. Then L...',
      ),
      grow: [
        line(
          'H... E... L... P!',
          '“H-E-L-P,” read {name}. “Help! Someone needs help!” {buddy} jumped up so fast that a blanket went flying.',
        ),
        line(
          'An arrow in the sky!',
          'Then the stars made an arrow, pointing to the top of the tallest hill. “Up there,” said {name}. “Let’s go.”',
        ),
      ],
      clever: line(
        'Flash a light back!',
        '{name} flashed a flashlight on and off, on and off. The stars flashed back! They were talking. “We’re coming,” {name} signaled.',
      ),
      reveal: line(
        '{friend} needed help!',
        'On the hilltop, holding the strings of all the moving stars like kites, was {friend}. “I tangled them all,” {friend} sighed. “I just wanted to make a star-shaped picture.”',
      ),
      words: ['stars', 'star', 'sky', 'letters', 'message', 'night', 'twinkle'],
    },
  ],
  middles: [
    line(
      '{pal} wanted to help.',
      '{pal} came along with a notebook. “Every good mystery needs a notebook,” {pal} said, writing down CLUE in big letters.',
    ),
    line(
      'They looked everywhere.',
      'They searched high and low, past {place.see}. Every corner might hold a clue.',
    ),
    line(
      'Was it a ghost? No!',
      '“Maybe it’s a ghost,” said {buddy}, eyes wide. {name} laughed. “Ghosts don’t eat snacks. This is someone real.”',
    ),
    line(
      'Hmm. A list of ideas.',
      'They made a list of ideas. A sneaky squirrel? The wind? A wizard? {name} crossed them out one by one.',
    ),
  ],
  tries: [
    line(
      'They waited. Nothing!',
      'They hid and waited for a very long time. Nothing happened, except that {buddy} fell asleep and snored.',
    ),
    line(
      'A wrong guess!',
      '“I know who it is!” said {buddy}, pointing at a cat. The cat just yawned. It had been asleep all day. Wrong guess.',
    ),
    line(
      'The clue went cold.',
      'Then the trail stopped. No more footprints, no more crumbs. They were stuck.',
    ),
    line(
      'Hmm. Not that way.',
      'They tried going left, but it was a dead end. They tried going right, but it went in a circle.',
    ),
  ],
  climaxes: [
    line(
      'Shh! There it is!',
      'Then, at last, {name} heard something. Everyone held their breath. Slowly, slowly, {name} peeked around the corner...',
    ),
    line(
      'The answer was close!',
      'All the clues pointed to one spot. {name} took a step closer, then another. The answer was right there.',
    ),
    line(
      'Look! Who is that?',
      'Something moved. {buddy} grabbed {name}’s hand. Together they pushed the leaves aside and looked...',
    ),
  ],
  aftermaths: [
    line(
      'Mystery solved!',
      '“Mystery solved!” said {name}. {pal} cheered and drew a big gold star in the air with one paw.',
    ),
    line(
      'A new friend!',
      'The mystery was over, but something better had begun. {friend} came over to visit, and everyone shared {food}.',
    ),
    line(
      'All the clues made sense.',
      'Now every clue made sense: the tracks, the crumbs, the little sounds. {name} smiled. The best mysteries end with a friend.',
    ),
  ],
  endings: [
    {
      line: line(
        'What will they find next?',
        'That night, {name} looked out the window and wondered what the next mystery would be. Somewhere out there, there was always another one. The end.',
      ),
      tones: ['curious', 'dreamy'],
    },
    {
      line: line(
        'Happy, and the end.',
        '{name}, {buddy} and {friend} sat together as the sun went down, the best detectives in town. The end.',
      ),
    },
    {
      line: line(
        'Case closed. Snack time!',
        '“Case closed,” said {name}, and shut the notebook with a snap. “Now,” said {buddy}, “is anyone else hungry?” The end.',
      ),
      tones: ['nonchalant', 'happy'],
    },
  ],
};
