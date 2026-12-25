import { line } from '../template';

import type { Recipe } from './types';

/** Teamwork adventures: friends must work together; heartwarming at the end. */
export const teamwork: Recipe = {
  kind: 'teamwork',
  tones: ['happy', 'bittersweet', 'exciting', 'cozy'],
  styles: ['together', 'together', 'kindness', 'clever', 'patience'],
  premises: [
    {
      id: 'stuck-friend',
      titles: ['Helping {friend}', 'A Friend in a Pickle'],
      blurb: 'A new friend is stuck, and it takes everyone to get them free.',
      problem: 'the stuck friend',
      goal: 'get {friend} unstuck',
      fixed: '{friend} was free at last',
      trigger: line(
        '{friend} was stuck!',
        '“Help! Over here!” {name} ran to look. It was {friend}, stuck fast in a muddy hole and wriggling as hard as possible.',
      ),
      grow: [
        line(
          'Pull! It did not work.',
          '{name} pulled. {buddy} pulled. But {friend} didn’t budge, and the mud just went squelch.',
        ),
        line(
          'Oh no, it is raining.',
          'Then it began to rain. The mud got deeper and slipperier. “Please don’t leave me,” said {friend} in a small voice.',
        ),
      ],
      clever: line(
        'Use a plank! Slide out!',
        '{name} spotted an old wooden plank. They laid it across the mud, and {friend} grabbed hold and slid out like a sled. Wheee!',
      ),
      words: ['stuck', 'help', 'trapped', 'mud', 'rescue', 'save', 'hole'],
      leansOn: ['friend'],
    },
    {
      id: 'build-together',
      titles: ['The Biggest {thing.kind} Ever Built', 'Build It Together'],
      blurb: 'The town needs something built by sunset, and nobody can do it alone.',
      problem: 'the big building job',
      goal: 'finish building before sunset',
      fixed:
        'it was finished just as the sun went down, and it was the most wonderful thing in town',
      trigger: line(
        'We need to build it today!',
        '{friend} came running with a drawing. “The big party is tonight, and the stage fell down! Can we build a new one before sunset?”',
      ),
      grow: [
        line(
          'So many pieces!',
          'There were planks and nails and ropes and paint. Far too much for one friend. {friend} looked at it all and gulped.',
        ),
        line(
          'Everyone wants to lead!',
          'Everyone started building at once, all different ways. The stage got lumpy and crooked. “This isn’t working,” said {buddy}.',
        ),
      ],
      clever: line(
        'Everyone gets one job!',
        '“Let’s each do the thing we’re best at,” said {name}. {buddy} measured, {friend} hammered, and {name} painted. One job each, and it all fit together.',
      ),
      words: ['build', 'building', 'make', 'stage', 'fort', 'house', 'together', 'team'],
      leansOn: ['friend', 'thing'],
    },
    {
      id: 'big-race',
      titles: ['The Great Race', 'Ready, Set, Together!'],
      blurb: 'A big race turns into a lesson in helping friends cross the line.',
      problem: 'the tricky race',
      goal: 'cross the finish line',
      fixed: 'everyone crossed the finish line together, arms linked, and the crowd went wild',
      trigger: line(
        'A race! Ready, set, go!',
        'It was the day of the big race {place}. {name}, {buddy} and {friend} lined up at the start. Ready... set... GO!',
      ),
      grow: [
        line(
          'Oh no! {friend} fell!',
          'Halfway there, {friend} tripped on a root and landed with a bump. “Ow,” said {friend}. “You go on without me.”',
        ),
        line(
          'Should we stop?',
          'Other racers zoomed past. {name} looked at the finish line, then at {friend}. Winning would be nice. But a friend is nicer.',
        ),
      ],
      clever: line(
        'Make a chair! Go!',
        '{name} and {buddy} held hands to make a chair. “Hop on!” {friend} climbed up, and off they went, step by careful step.',
      ),
      words: ['race', 'racing', 'run', 'win', 'fast', 'sports', 'game'],
      leansOn: ['friend'],
    },
    {
      id: 'lost-home',
      titles: ['{friend} Finds the Way Home', 'The Long Way Home'],
      blurb: 'A lost friend needs help finding home, and the trip makes everyone closer.',
      problem: 'the long way home',
      goal: 'get {friend} home',
      fixed: '{friend} was home at last, and the whole family came out to say thank you',
      trigger: line(
        '{friend} was lost.',
        'Under a bush, {name} found {friend}, all alone and very worried. “I followed a butterfly,” {friend} sniffled, “and now I can’t find my way home.”',
      ),
      grow: [
        line(
          'Which way? Nobody knew.',
          '“My home is near the big {plant},” said {friend}. But there were big plants everywhere. Which one could it be?',
        ),
        line(
          'It was getting late.',
          'The sun was going down. {friend} was getting tired, so {buddy} gave a piggyback ride, and {name} sang a walking song.',
        ),
      ],
      clever: line(
        'Climb up and look!',
        '{name} climbed a hill to look around. From up high, {name} could see a little path, and at the end of it, a light in a window. “There!”',
      ),
      words: ['lost', 'home', 'way', 'family', 'mom', 'dad', 'baby', 'find'],
      leansOn: ['friend'],
    },
    {
      id: 'heavy-load',
      titles: ['The Very Heavy {thing.kind}', 'Too Heavy for One'],
      blurb: 'Something important is far too heavy to carry alone.',
      problem: 'the too-heavy {thing.kind}',
      goal: 'carry the {thing.kind} all the way up the hill',
      fixed: 'the {thing.kind} {thing.was} at the top of the hill, right where it needed to be',
      trigger: line(
        'It is so heavy!',
        '{friend} was trying to push {thing} up a hill. “It has to get to the top by tonight,” {friend} puffed, “for the festival!”',
      ),
      grow: [
        line(
          'Push! It rolled back.',
          'They pushed together, but halfway up, it rolled all the way back down. Bump, bump, bump.',
        ),
        line(
          'They felt tired.',
          'Everyone sat down, tired and a bit sad. “Maybe it can’t be done,” sighed {friend}.',
        ),
      ],
      clever: line(
        'Wheels! Yes!',
        '{name} looked at {toy} and had an idea. “Wheels!” They put the {thing.kind} on top of it and rolled it up the hill, easy as pie.',
      ),
      words: ['heavy', 'carry', 'push', 'lift', 'move', 'hill', 'strong'],
      leansOn: ['thing', 'friend', 'toy'],
    },
    {
      id: 'band-show',
      titles: ['The Show Must Go On', 'The Little Band'],
      blurb: 'The big show is tonight, but the band is missing everything it needs.',
      problem: 'the show that might not happen',
      goal: 'get the show ready in time',
      fixed: 'the show began, and it was the best one anyone had ever seen',
      trigger: line(
        'The show is tonight!',
        '{friend} was in a flap. “The show is tonight, and the band has lost {instrument}! Without music, there’s no show!”',
      ),
      grow: [
        line(
          'No music! Oh no!',
          'They looked everywhere for it. Under seats. Behind curtains. Inside a very surprised tuba. Nothing.',
        ),
        line(
          'Make new music!',
          '“Maybe we can make our own music,” said {buddy}. But nobody knew how, and the show was starting soon.',
        ),
      ],
      clever: line(
        'Pots and pans! Music!',
        '{name} grabbed pots, pans and spoons. Bang, tap, ding! {friend} hummed, {buddy} clapped, and suddenly it sounded like a real band.',
      ),
      words: ['music', 'band', 'show', 'song', 'sing', 'dance', 'concert', 'instrument'],
      leansOn: ['instrument', 'friend'],
    },
    {
      id: 'new-kid',
      titles: ['The New Friend in Town', 'Room for One More'],
      blurb: 'A shy new friend wants to join in but doesn’t know how.',
      problem: 'the left-out feeling',
      goal: 'help {friend} feel at home',
      fixed: '{friend} was laughing and playing like they had always been friends',
      trigger: line(
        '{friend} was all alone.',
        'There was someone new {place}: {friend}, sitting all alone, watching everyone else play {game}.',
      ),
      grow: [
        line(
          '{friend} was shy.',
          '{name} waved, but {friend} looked down and said nothing. “Maybe they don’t want to play,” said {buddy}.',
        ),
        line(
          'The game was too hard.',
          'When {friend} finally tried to join in, the game was too fast and the rules were confusing. {friend} walked away, sad.',
        ),
      ],
      clever: line(
        'A game for everyone!',
        '{name} noticed {friend} was very good at drawing. “Let’s make up a new game,” said {name}, “and you can draw the map!”',
      ),
      words: ['new', 'shy', 'alone', 'lonely', 'friend', 'school', 'left', 'play'],
      leansOn: ['friend'],
    },
    {
      id: 'broken-bridge',
      titles: ['The Broken Bridge', 'How to Cross a River'],
      blurb: 'The only bridge is broken, and the other side is waiting.',
      problem: 'the broken bridge',
      goal: 'get everyone across the river',
      fixed: 'everyone was safely across, and the new bridge was stronger than the old one',
      trigger: line(
        'The bridge broke!',
        'Crack! The old bridge broke in two, right in the middle. On the other side, {friend} waved and called, “The party is over here! How will you get across?”',
      ),
      grow: [
        line(
          'The river is wide!',
          'The river was too wide to jump and too cold to swim. {buddy} tried a big run-up and stopped right at the edge.',
        ),
        line(
          'Nobody could reach.',
          '{friend} tried throwing a rope, but it was too short. They needed a new idea, and fast.',
        ),
      ],
      clever: line(
        'Stepping stones! Hop!',
        '{name} counted the big flat stones under the water. “If we move a few, we’ll have stepping stones!” Splash, splash, and they made a path.',
      ),
      words: ['bridge', 'river', 'cross', 'broken', 'water', 'other', 'side'],
      leansOn: ['friend'],
    },
  ],
  middles: [
    line(
      '{pal} came to help!',
      'Then {pal} came running. “I heard there was a problem. I’m very good at problems!” Now they were a team of four.',
    ),
    line(
      'They made a plan.',
      'They sat in a circle and made a plan. {name} drew it in the dirt with a stick: a circle, an arrow, and a big smiley face.',
    ),
    line(
      'Everyone said one idea.',
      'Everyone shared one idea, even the small ones. “Every idea is a good start,” said {name}.',
    ),
    line(
      '{pal} said, “Count me in!”',
      'Along came {pal}, who had been watching from a branch. “Count me in!” And with one more friend, everything felt possible.',
    ),
  ],
  tries: [
    line(
      'It did not work. Yet.',
      'They tried their first plan. It didn’t work. They tried again. Still no. “Not yet,” said {name}. “That’s different from not ever.”',
    ),
    line(
      'They got a bit grumpy.',
      'Everyone was tired, and a little bit grumpy. {buddy} bumped {pal}, and {pal} said, “Hey!” Then they both said, “Sorry.”',
    ),
    line(
      'One friend could not do it.',
      '{buddy} tried to do it all alone, very fast. Whoops! It all came tumbling down.',
    ),
  ],
  climaxes: [
    line(
      'Too big for one!',
      'Now it was the hardest part. It was much too big for one friend. {buddy} couldn’t do it. {pal} couldn’t do it. Even {name} couldn’t do it alone.',
    ),
    line(
      'It is now or never!',
      'There was only one chance left to {goal}. Everyone looked at each other. Could they really do it?',
    ),
    line(
      'They had to try together.',
      'The wind blew. The sky grew darker. “If we’re going to {goal},” said {name}, “we have to do it together, right now.”',
    ),
  ],
  aftermaths: [
    line(
      'Hooray! A team hug!',
      'Everyone cheered and squeezed into one enormous team hug, paws, wings and all.',
    ),
    line(
      'They had a party.',
      'That evening there was a party {place}, with {food} for everyone and music until the stars came out.',
    ),
    line(
      '{friend} said thank you.',
      '“Thank you,” said {friend}, eyes shining. “I couldn’t have done it without you.” “And we couldn’t have done it without YOU,” said {name}.',
    ),
  ],
  endings: [
    {
      line: line(
        'Friends together. The end.',
        'As the sun went down, the friends sat in a row, tired and happy. Some things are just too big for one, and just right for all. The end.',
      ),
    },
    {
      line: line(
        'Goodbye for now, {friend}.',
        'It was time for {friend} to go home. {name} felt a little sad to say goodbye, but it was a warm kind of sad, the kind that means you had a good time. “See you soon,” said {name}. The end.',
      ),
      tones: ['bittersweet', 'cozy'],
    },
    {
      line: line(
        'What next? Together!',
        '“What shall we do tomorrow?” asked {friend}. {name} grinned. “Whatever it is, we’ll do it together.” The end.',
      ),
      tones: ['happy', 'exciting'],
    },
  ],
};
