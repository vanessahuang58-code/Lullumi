import { line } from '../template';

import type { Recipe } from './types';

/** Silly adventures: an unexpected magical mishap; funny and cozy at the end. */
export const silly: Recipe = {
  kind: 'silly',
  tones: ['happy', 'nonchalant', 'exciting'],
  styles: ['clever', 'kindness', 'together', 'patience'],
  premises: [
    {
      id: 'runaway-food',
      titles: ['The Runaway {food}', 'Catch That {food}!'],
      blurb: 'Lunch grows legs and runs away, and the chase goes all over town.',
      problem: 'the runaway {food}',
      goal: 'catch the runaway {food}',
      fixed: 'the {food} {food.was} back on the plate, puffing and giggling',
      trigger: line(
        'The {food} ran away!',
        'Lunch was ready. But just as {name} picked up a fork, the {food} sprouted two tiny legs, shouted “See you later!” and ran right out the door.',
      ),
      grow: [
        line(
          '{friend} saw it! “That way!”',
          '{friend} came hurrying over. “I saw it!” {friend} puffed. “Your lunch went zooming past, laughing all the way!”',
        ),
        line(
          'Run, {food}, run!',
          'The {food} bounced over fences, slid down a slide and hid in a flower pot. Every time {name} got close, the {food} shouted “Too slow!” and zipped away again.',
        ),
      ],
      clever: line(
        'Hide! The {food} will come.',
        '“It only runs when we chase it,” said {name}. So everyone sat very still and pretended to look the other way. The curious {food} tiptoed back to see where they had gone.',
      ),
      words: ['run', 'runaway', 'escape', 'chase', 'lunch', 'dinner', 'breakfast', 'food', 'legs'],
      leansOn: ['food', 'friend'],
    },
    {
      id: 'sneeze-magic',
      titles: ['{friend} Sneezes', 'The Very Big Achoo'],
      blurb: 'Every time a new friend sneezes, something turns into something else.',
      problem: 'the magic sneezes',
      goal: 'stop the magic sneezes',
      fixed: 'the sneezes were just ordinary sneezes again, and everything was back to normal',
      trigger: line(
        'Achoo! Oh no!',
        '{friend} wiggled a nose and went, “Ah... ah... ACHOO!” In a puff of sparkles, the nearest tree turned into a giant stick of candy.',
      ),
      grow: [
        line(
          'Achoo! The {toy} can talk!',
          '“Oh dear,” said {friend}. “ACHOO!” Now {toy} could talk, and it would not stop telling jokes.',
        ),
        line(
          'Achoo! Everything is pink!',
          'ACHOO! The sky went pink. ACHOO! {buddy} grew bunny ears. ACHOO! It began to rain {food}. Everybody ran for a hat.',
        ),
      ],
      clever: line(
        'Tickle-tickle. No more achoo!',
        '{name} noticed that every sneeze came right after a flower tickled {friend}’s nose. So {name} gently tucked the flowers into a basket, and the sneezes stopped.',
      ),
      words: ['sneeze', 'achoo', 'sneezing', 'magic', 'spell', 'turn'],
      leansOn: ['friend', 'toy'],
    },
    {
      id: 'giant-thing',
      titles: ['The Enormous {thing.kind}', 'Too Big!'],
      blurb: 'A little thing starts growing and does not know how to stop.',
      problem: 'the growing {thing.kind}',
      goal: 'make the {thing.kind} small again',
      fixed: 'the {thing.kind} {thing.was} pocket-sized again, and very happy about it',
      trigger: line(
        '{name} found {thing}. It grew!',
        '{name} found {thing} on the path. It was very small and very shiny. Then it went boing, and suddenly it was as big as a car!',
      ),
      grow: [
        line(
          'Bigger! As big as a house!',
          'Boing! Now it was as big as a house. Boing! Bigger than a whale. {friend} had to climb on top to say hello.',
        ),
        line(
          'It is too big!',
          '“It’s blocking the sun!” cried {friend}. “It’s blocking the road!” laughed {buddy}. The {thing.kind} sat in the middle of everything, looking a bit embarrassed.',
        ),
      ],
      clever: line(
        'Whisper. It shrank!',
        '{name} noticed it grew every time someone shouted. So {name} whispered, “You’re just right the way you are.” Pop! Pop! Pop! It shrank, one size at a time.',
      ),
      words: ['big', 'giant', 'huge', 'grow', 'growing', 'enormous', 'tall'],
      leansOn: ['thing', 'friend'],
    },
    {
      id: 'toy-party',
      titles: ['When the {toy.kind} Woke Up', 'The Toy Who Wanted to Play'],
      blurb: 'A toy comes alive and throws the wildest party anyone has ever seen.',
      problem: 'the wild toy party',
      goal: 'calm down the wild toy party',
      fixed: 'the party became a calm, happy game that everybody could play',
      trigger: line(
        'The {toy.kind} woke up!',
        '{name} was playing with {toy} when it blinked, stretched and said, “Is it party time? I think it’s party time!”',
      ),
      grow: [
        line(
          'All the toys woke up!',
          'Soon every toy in sight was awake. Blocks stacked themselves into a tower. A spinning top did ballet. {friend} came to see what all the noise was.',
        ),
        line(
          'Too loud! Too fast!',
          'The party got louder and faster. Balls bounced off the walls. {buddy} got twirled around and around. “Wheee... whoa!”',
        ),
      ],
      clever: line(
        'A quiet game! Yes!',
        '{name} saw that the {toy.kind} just wanted someone to play with. “Let’s play a game where we freeze like statues!” Everyone froze, giggling, and the room went still.',
      ),
      words: ['toy', 'toys', 'party', 'alive', 'play', 'doll', 'teddy'],
      leansOn: ['toy', 'friend'],
    },
    {
      id: 'upside-down',
      titles: ['The Upside-Down Day', 'Topsy-Turvy'],
      blurb: 'Everything flips upside down, and a new friend needs help flipping it back.',
      problem: 'the upside-down day',
      goal: 'turn the day the right way up',
      fixed:
        'everything was the right way up again, except for one little cloud, which liked it upside down',
      trigger: line(
        'Flip! All upside down!',
        '{name} woke up on the ceiling! Outside, the trees were upside down, the rain fell up, and {friend} was walking on the sky, looking very confused.',
      ),
      grow: [
        line(
          'Up is down! Down is up!',
          '“Did you do this?” asked {friend}. “No!” said {buddy}, hanging by the tail. Even breakfast was upside down. The milk poured up out of the bowl.',
        ),
        line(
          'It got sillier!',
          'Then it got even sillier. Birds flew backwards. Fish swam in the clouds. A dog said “meow”. Nobody knew which way was up.',
        ),
      ],
      clever: line(
        'Do a flip! All better!',
        '{name} spotted the clue: the big clock in the town square was upside down too. “Let’s turn it over!” Together they gave it one great twist, and FLIP!',
      ),
      words: ['upside', 'down', 'backwards', 'flip', 'topsy', 'turvy', 'weird'],
      leansOn: ['friend'],
    },
    {
      id: 'hiccup-bounce',
      titles: ['{friend} and the Bouncing Hiccups', 'Hic! Hic! Hooray!'],
      blurb: 'A friend’s hiccups make everyone bounce like rubber balls.',
      problem: 'the bouncing hiccups',
      goal: 'stop the bouncing hiccups',
      fixed: 'the hiccups had stopped, and everyone landed softly on their feet',
      trigger: line(
        'Hic! {friend} bounced!',
        '“Hic!” went {friend}, and bounced right up into the air. “Hic!” Up again! These were no ordinary hiccups. These were bouncing hiccups.',
      ),
      grow: [
        line(
          'Hic! Now {buddy} bounced!',
          'Then {buddy} caught them too. “Hic! Whoa!” Boing! Then the whole town was bouncing, up over rooftops and down again.',
        ),
        line(
          'Hic! Hic! So high!',
          'Each hiccup was bigger than the last. {friend} bounced so high that a surprised bird asked for directions.',
        ),
      ],
      clever: line(
        'Boo! No more hiccups!',
        '{name} remembered a trick: a big surprise can stop hiccups. So {name} jumped out and shouted “Boo!” in the friendliest way. {friend} gasped, and the hiccups were gone!',
      ),
      words: ['hiccup', 'hiccups', 'bounce', 'bouncing', 'jump'],
      leansOn: ['friend'],
    },
    {
      id: 'color-swap',
      titles: ['The Day the Colors Swapped', 'Purple Grass, Green Sky'],
      blurb: 'All the colors get mixed up, and a new friend helps put them back.',
      problem: 'the mixed-up colors',
      goal: 'put all the colors back',
      fixed: 'every color was back where it belonged',
      trigger: line(
        'Oh! The grass is purple!',
        '{name} looked outside and blinked. The grass was purple! The sky was green! And {friend}, who was standing in the middle of it all, was polka-dotted.',
      ),
      grow: [
        line(
          'The {food} {food.is} blue!',
          'Things got stranger. The {food} turned bright blue. {buddy} went checkered. A rainbow came out, but it was only gray.',
        ),
        line(
          'Where did the colors go?',
          '“The colors are all mixed up!” said {friend}. “And I miss my real colors.” They followed a trail of drippy paint to find out why.',
        ),
      ],
      clever: line(
        'Mix, mix! Fixed!',
        'The trail ended at a big paint pot that had tipped over in the wind. {name} had a clever idea: they stirred the pot the other way, round and round, and the colors swirled back home.',
      ),
      words: ['color', 'colors', 'colour', 'paint', 'rainbow', 'purple', 'blue', 'green'],
      leansOn: ['friend'],
    },
    {
      id: 'shrunk',
      titles: ['The Shrinking Button', 'Small as a Bean'],
      blurb: 'A mix-up with a magic button shrinks everyone down to the size of a bean.',
      problem: 'the shrinking spell',
      goal: 'grow back to the right size',
      fixed: 'everyone was their own size again',
      trigger: line(
        'Pop! {name} is tiny!',
        '{name} pressed a shiny button on {thing}. POP! Suddenly {name} and {buddy} were as small as two beans.',
      ),
      grow: [
        line(
          'A big friend! Hello!',
          'Everything was giant now. A ladybug was as big as a bus. Then along came {friend}, who looked like a mountain, and nearly stepped on them!',
        ),
        line(
          'Too small! Help!',
          '“Up here!” called {name}. {friend} leaned down and squinted. “Oh my! Why are you so small?” A crumb of {food} was as big as a pillow.',
        ),
      ],
      clever: line(
        'Press it again! Pop!',
        '{name} looked at the button again. On the other side was a tiny word: GROW. So {friend} gently pressed it, and POP!',
      ),
      words: ['tiny', 'small', 'shrink', 'little', 'shrank', 'mini'],
      leansOn: ['thing', 'friend'],
    },
    {
      id: 'joke-weather',
      titles: ['The Day It Rained {food}', 'Cloudy with a Chance of {food}'],
      blurb: 'The sky starts raining lunch, and the town needs a lot of umbrellas.',
      problem: 'the storm of {food}',
      goal: 'stop the storm of {food}',
      fixed: 'the sky was clear again, and there was enough {food} for a town picnic',
      trigger: line(
        'It is raining {food}!',
        'Plip. Plop. {name} held out a hand. It wasn’t raining water. It was raining {food}!',
      ),
      grow: [
        line(
          'More and more {food}!',
          'It rained {food} on the roofs and {food} on the roads. {friend} opened an umbrella and giggled as it filled right up.',
        ),
        line(
          '{food} everywhere!',
          'Soon the {food} {food.was} up to everyone’s knees. {buddy} tried to eat a path through it, but there was just too much.',
        ),
      ],
      clever: line(
        'The cloud was hungry!',
        '{name} looked up and saw a little cloud with its mouth open. “I think it’s full!” said {name}. They gave it a drink of water, and it stopped raining {food} at once.',
      ),
      words: ['rain', 'raining', 'storm', 'cloud', 'sky', 'weather'],
      leansOn: ['food', 'friend'],
    },
    {
      id: 'swapped-voices',
      titles: ['Who Said Moo?', 'The Great Voice Swap'],
      blurb: 'Everyone wakes up with someone else’s voice, and nobody can stop laughing.',
      problem: 'the voice mix-up',
      goal: 'swap everyone’s voices back',
      fixed: 'everyone had their very own voice back',
      trigger: line(
        '{buddy} said “Moo!”',
        '“Good morning!” said {name}. But {buddy} answered, “MOO!” and then looked very surprised. {buddy}’s voice had swapped with a cow’s!',
      ),
      grow: [
        line(
          '{friend} said “Quack!”',
          'Then {friend} came by and said “Quack, quack!” And somewhere a duck was saying “Hello there!” in a very proper voice.',
        ),
        line(
          'Everyone swapped!',
          'Dogs meowed. Cats roared. A lion chirped like a sparrow. Nobody could say what they meant, and everyone giggled at once.',
        ),
      ],
      clever: line(
        'Sing! Voices back!',
        '{name} noticed the swap happened right after a big sneeze from the old wishing well. So {name} wished, “Everyone’s own voice, please!” and the well gave a happy gurgle.',
      ),
      words: ['voice', 'voices', 'talk', 'moo', 'quack', 'sound', 'swap'],
      leansOn: ['friend'],
    },
  ],
  middles: [
    line(
      'Then {pal} came along.',
      'On the way, they bumped into {pal}. “Can I come too?” {pal} asked. “The more the sillier!” said {name}.',
    ),
    line(
      'They went faster and faster.',
      'They hurried past {place.see}. Things were getting sillier every minute.',
    ),
    line(
      '{pal} had a plan.',
      '{pal} popped up from behind a bush. “I’ve seen this before,” {pal} said. “Follow me!” Nobody had seen this before, but they followed anyway.',
    ),
    line(
      'They took {ride}!',
      'They jumped onto {ride} to get there faster. It wobbled, it honked, and it went sideways, but it got them there.',
    ),
  ],
  tries: [
    line(
      'They tried. Oops!',
      '{name} tried to {goal} with a big net. Whoosh! The net caught {buddy} instead. “Hey!” laughed {buddy}.',
    ),
    line(
      'It did not work!',
      'They tried shouting “STOP!” as loudly as they could. But that only made everything worse, and a bit louder too.',
    ),
    line(
      'Oh no. Again!',
      'They built a trap out of pillows and string. It was a wonderful trap. It just caught all the wrong things.',
    ),
    line(
      'Nope. Still silly!',
      '{buddy} tried asking nicely. {friend} tried asking even more nicely. But it was still all wonderfully, terribly silly.',
    ),
  ],
  climaxes: [
    line(
      '{sound}! What a mess!',
      'Just as {name} was about to {goal}, there was a loud {sound}! Everything went topsy-turvy. Hats flew, spoons danced, and {buddy} ended up wearing a teapot.',
    ),
    line(
      'Everything floated up!',
      'Then the silliest thing of all happened: everything began to float! {name}, {buddy} and {friend} bobbed up into the air like balloons, still trying to {goal}.',
    ),
    line(
      'Oh no! It got bigger!',
      'Uh-oh. Instead of getting better, everything got bigger and sillier. It was the biggest mix-up anyone had ever seen, and they still had to {goal}!',
    ),
    line(
      'Everyone was stuck!',
      'Then everyone got stuck in a great big tangle. A paw here, a foot there, a tail somewhere it shouldn’t be. “We have to {goal},” giggled {name}, “but I can’t find my own elbow!”',
    ),
  ],
  aftermaths: [
    line(
      'Everyone laughed and laughed.',
      'Everyone laughed until their tummies hurt. Even {friend}, who had been in the middle of it all, couldn’t stop giggling.',
    ),
    line(
      'One more silly thing!',
      'Everything was back to normal. Well, almost. {buddy} still had one hiccup left, and it came out as a tiny squeak. Squeak!',
    ),
    line(
      'Time for a snack!',
      'After all that, everyone was very hungry. They sat down together and shared {food}, telling the story again and again.',
    ),
    line(
      'What a day!',
      '“That was the silliest day ever,” said {friend}. “Can we do it again tomorrow?” Everybody said, “NO!” and then, “Well... maybe.”',
    ),
  ],
  endings: [
    {
      line: line(
        'The end. Or is it?',
        'And that was the end of the mix-up. But as {name} walked home, {name} heard a tiny {sound} from somewhere. Was it starting again? {name} just smiled.',
      ),
      tones: ['nonchalant', 'happy'],
    },
    {
      line: line(
        'Best day ever. The end!',
        '{name} gave {friend} a big wave goodbye. “See you next time!” It had been a wonderfully silly day, and the best kind of tired.',
      ),
      tones: ['happy', 'exciting'],
    },
    {
      line: line(
        'Home, cozy and happy.',
        'That night, cozy in bed, {name} giggled one last time, thinking about the day. Then {name} snuggled down, happy and sleepy. The end.',
      ),
    },
    {
      line: line(
        '{buddy} said, “Again!”',
        '“Again! Again!” said {buddy}. {name} laughed. “Maybe tomorrow.” And somewhere, {friend} was already planning something even sillier.',
      ),
      tones: ['exciting', 'nonchalant', 'happy'],
    },
  ],
};
