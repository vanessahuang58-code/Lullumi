import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Up. Hi, {name}.',
  'Down is boring.',
  'Dig, dig. Holes.',
  'A hole. Missed it.',
  'A picnic. Squish.',
  '“Look down!” says {name}.',
  'A new star!',
  'Follow the star.',
  'Plop.',
  '“Hm,” says Dimpsey.',
  'Dig a ramp.',
  'Look down. Oh!',
  'Up and down. Bonk.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'The professor is a giraffe. He loves the sky, so he always looks up. {name} looks up too, for a little bit.',
  '“There’s nothing to see down there,” he says. But there is! Three snails are having a race.',
  'This is Dimpsey. She’s a mole, and she digs holes. She dug a lot of them today. “Watch out for the holes!” she says.',
  'The professor steps right over a hole. He didn’t even see it! He was just lucky.',
  'Then he steps on a picnic. Squish! Now all the food is flat. He didn’t see that either.',
  '“Look down, Professor!” says {name}. “Why?” he says. “There’s nothing down there.” He still looks up.',
  'Then he sees a new star. It’s round and shiny. He gives it his own name, Quincy. He loves it!',
  'The star floats away, and he walks after it. He looks up, up, up. He doesn’t see the biggest hole of all!',
  'Plop! He falls in. Now just his neck and his head stick out. “I’m fine,” he says. “I can still see the sky.”',
  'Dimpsey pops up. “You always look up at the sky,” she says. “So you don’t see what’s by your feet!”',
  'How can he get out? Dimpsey digs a ramp. That’s a little hill for him to walk up. Dig, dig, dig!',
  'He has to look down to walk up it. Oh! There’s a beetle! There’s a daisy! And the snails are still racing. “It’s nice down here!” he says.',
  'Now he looks up AND down. Well, most of the time. Bonk! He bumped into a tree. He’s still learning.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Professor Quincy Loftwhistle is a giraffe. He studies the sky. He is looking up. {name} looks up too, for a bit.',
  '“Down is not interesting,” says the professor. Down there, three snails are having a race. It is very exciting.',
  'This is Dimpsey Dugworth, a mole. She digs holes. She has dug a lot of holes today. “Mind the holes,” she says.',
  '“I am minding the stars,” says the professor. He steps over a hole. He did not see the hole. It was luck.',
  'Then he steps on a picnic. It was a lovely picnic. It is a flat picnic now. He did not notice.',
  '“Look down, Professor,” says {name}. The professor does not look down. “Why?” he says. “Down is just down.”',
  'Then the professor finds a new star. It is round and shiny. “I will name it Quincy,” he says. It is a very good star.',
  'The star floats away over the meadow. The professor follows it, looking up, up, up. He does not see the biggest hole.',
  'Plop. Now the professor is in the hole. Only his neck and head stick out. “I am fine,” he says. “I can still see the sky.”',
  'Dimpsey peeps up. “Hm,” she says. “You look at the sky all day, but you never see what is right under your feet.”',
  '{name} has an idea. “Dimpsey, can you dig a gentle slope?” Dimpsey can. Dig, dig, dig. A ramp, nice and slow.',
  'To walk up a ramp, you must look down. So the professor looks down. A beetle. A daisy. The snails, still racing. “Oh,” he says.',
  'Now the professor looks up and down. Mostly. Bonk. That was a branch. He is working on it.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Professor Quincy Loftwhistle is a giraffe. He studies the sky, even in the daytime, because the stars are still up there. He is looking up. {name} looks up too, for a bit.',
  '“Down is not interesting,” says the professor. Down there, three snails are having a race. One is winning. It is the most exciting race the meadow has ever seen.',
  'This is Dimpsey Dugworth, a mole with a lamp on her helmet. She digs holes. She has dug a lot of holes today. Eleven, so far. “Mind the holes,” she says.',
  '“I am minding the stars,” says the professor. He has named most of them Quincy. He steps over a hole. He did not see the hole. It was just luck.',
  'Then he steps on a picnic. It belonged to a family of rabbits. It was a lovely picnic. It is a flat picnic now. He did not notice. The rabbits did.',
  '“Look down, Professor,” says {name}. The professor does not look down. “Why would I?” he says. “Down is just down. Up is where the important things are.”',
  'Then the professor spots a new star. It is round and shiny and low in the sky. “I will name it Quincy Forty-Two,” he says. It is a very good star.',
  'The new star floats away over the meadow, bobbing on the breeze. The professor follows it, looking up, up, up. He does not see the biggest hole. Hole number twelve.',
  'Plop. Now the professor is in the hole. Only his long neck and his head stick out. “I am fine,” he says. “I can still see the sky. This is a very good spot.”',
  'Dimpsey pokes her nose out of the ground. “Hm,” she says. “You look at the sky all day long, Professor, but you never see what is right under your feet.”',
  '{name} has an idea. “Dimpsey, can you dig a gentle slope, like a ramp, so he can walk out?” Dimpsey can. Dig, dig, dig. It is a very good ramp.',
  'To walk up a ramp, you have to look down. So the professor looks down. A beetle. A daisy. The snails, still racing. A flat sandwich. “Oh,” he says. “Down is… quite interesting.”',
  'The new star was a balloon. He gives it back. He names a crater after Dimpsey. Now he looks up and down. Mostly. Bonk. That was a branch. He is working on it.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Professor Quincy Loftwhistle is a giraffe. He studies the sky, even in the daytime, because the stars are still up there, just hiding in the sunshine. He is looking up. {name} looks up too, for a bit.',
  '“Down is not interesting,” says the professor. Down there, three snails are having a race. One of them is winning, by a whisker. It is the most exciting race the meadow has ever seen.',
  'This is Dimpsey Dugworth, a mole with a little lamp on her helmet. She digs holes. She has dug a lot of holes today. Eleven, so far. “Mind the holes, Professor,” she says.',
  '“I am minding the stars,” says the professor. He has named most of them Quincy. He steps over a hole. He did not see the hole. It was just luck. He does not know he was lucky.',
  'Then he steps on a picnic. It belonged to a family of rabbits. It was a lovely picnic, with sandwiches. It is a flat picnic now. He did not notice. The rabbits noticed.',
  '“Look down, Professor,” says {name}. The professor does not look down. “Why would I?” he says. “Down is just down. Up is where all the important things are. Everybody knows that.”',
  'Then the professor spots a brand-new star. It is round and shiny and quite low in the sky. “I will name it Quincy Forty-Two,” he says proudly. It is a very good star.',
  'The new star floats away over the meadow, bobbing on the breeze. The professor follows it, looking up, up, up. He does not see the biggest hole of the day. Hole number twelve.',
  'Plop. Now the professor is in the hole. Only his long neck and his head stick out, like a lamp post. “I am fine,” he says. “I can still see the sky. This is a very good spot.”',
  'Dimpsey pokes her nose out of the ground beside him. “Hm,” she says. “You look at the sky all day long, Professor, but you never see what is right under your own feet.”',
  '{name} has an idea. “Dimpsey, can you dig a gentle slope, like a ramp, so he can walk out?” Dimpsey can. Dig, dig, dig. It is a very good ramp. It is the best hole she has dug all day.',
  'To walk up a ramp, you have to look down. So the professor looks down. A beetle. A daisy. The snails, still racing. A flat sandwich, which he is sorry about. “Oh,” he says. “Down is… quite interesting.”',
  'The new star was a balloon. He gives it back to a small rabbit. He names a crater after Dimpsey. Now he looks up and down. Mostly. Bonk. That was a branch. He is working on it.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'Professor Quincy Loftwhistle is a giraffe. He studies the sky, even in the daytime, because the stars are still up there, just hiding in the bright sunshine. He is looking up. He is always looking up. {name} looks up too, for a bit.',
  '“Down is not interesting,” says the professor. Down there, three snails are having a race. One of them is winning, by a whisker, and the crowd of ants is going wild. It is the most exciting race the meadow has ever seen.',
  'This is Dimpsey Dugworth, a mole with a little lamp on her helmet and very muddy paws. She digs holes. She has dug a lot of holes today. Eleven, so far. “Mind the holes, Professor,” she says.',
  '“I am minding the stars,” says the professor. He has named most of them Quincy, to keep things simple. He steps over a hole. He did not see the hole. It was just luck. He does not know he was lucky.',
  'Then he steps on a picnic. It belonged to a family of rabbits. It was a lovely picnic, with cucumber sandwiches and a cake. It is a flat picnic now. He did not notice. The rabbits noticed.',
  '“Look down, Professor,” says {name}. The professor does not look down. “Why would I?” he says. “Down is just down. Up is where all the important things are. Everybody knows that. I wrote a book about it.”',
  'Then the professor spots a brand-new star. It is round and shiny and quite low in the sky, and it seems to have a string. “I will name it Quincy Forty-Two,” he says proudly. It is a very good star.',
  'The new star floats away over the meadow, bobbing on the breeze. The professor follows it, looking up, up, up, taking notes. He does not see the biggest hole of the day. Hole number twelve.',
  'Plop. Now the professor is in the hole. Only his long neck and his head stick out, like a spotty lamp post. “I am fine,” he says. “I can still see the sky. In fact, this is a very good spot.”',
  'Dimpsey pokes her nose out of the ground beside him and blinks. “Hm,” she says. “You look at the sky all day long, Professor, but you never once see what is right under your own feet.”',
  '{name} has an idea. “Dimpsey, can you dig a gentle slope, like a ramp, so he can walk out by himself?” Dimpsey can. Dig, dig, dig. It is a very good ramp. It is the best hole she has dug all day.',
  'To walk up a ramp, you have to look down. So the professor looks down. A beetle. A daisy. The snails, still racing. A flat cucumber sandwich, which he is very sorry about. “Oh,” he says. “Down is… quite interesting.”',
  'The new star was a balloon. He gives it back to a small rabbit. He names a crater on the moon after Dimpsey. Now he looks up and down. Mostly. Bonk. That was a branch. He is working on it.',
];

export default {
  id: 'professor-loftwhistle-is-looking-up',
  title: 'Professor Loftwhistle Is Looking Up (Plop)',
  mood: 'daytime',
  genre: 'fablesCareful',
  voice: 'deadpan',
  touches: ['slow-down', 'ask-why'],
  source: { tale: 'The Astronomer', origin: 'Aesop’s Fables (Townsend no. 63)' },
  blurb:
    'Professor Loftwhistle the giraffe studies the stars, even in the daytime, and down is simply not interesting. Dimpsey the mole has dug twelve holes. You can probably see where this is going. The professor cannot. {name} can.',
  lesson: 'Dream big and look up, but don’t forget to watch where you are going.',
  artStyle:
    'Flat, quiet digital gouache with soft grainy texture and lots of empty space, like a calm modern picture book where the funniest things happen at the edges. Palette: dusty sky blue, pale moss green, toast brown, giraffe ochre and a single pop of balloon red. Pottering Meadow is a wide, gently rolling meadow under a huge pale sky with a faint daytime moon, dotted with neat round mole holes (the reader can count them, up to twelve) and small mounds of earth. Professor Quincy Loftwhistle is a very tall giraffe with ochre patches, a small round brass telescope on a strap around his neck, a long star chart scroll that trails behind him and catches on everything, and a slightly lofty expression with his chin always pointed up; his eyes are never drawn looking down until the end. Dimpsey Dugworth is a small, round, velvety dark-grey mole with pink paws, a yellow miner’s helmet with a little lamp, and a calm, unimpressed face. The rabbits’ picnic is a checked blanket with cucumber sandwiches and a cake. The “new star” is a shiny red balloon with a dangling string that the reader can see and the professor cannot. Deadpan, dry and gentle.',
  scenes: [
    'A huge pale sky over Pottering Meadow; the very tall giraffe looking straight up through his little telescope; the child beside him, looking up too.',
    'Ground level: three snails racing, a crowd of ants cheering; far above, the professor’s chin pointing at the sky.',
    'Dimpsey the mole with her lamp helmet popping out of a hole; eleven holes dotted across the meadow.',
    'The professor stepping right over a hole without looking; the child wincing.',
    'The professor’s hoof on a flattened rabbit picnic; four rabbits staring at him; he is still looking up.',
    'The child pointing down; the professor pointing up, unimpressed.',
    'A shiny red balloon with a dangling string low in the sky; the professor writing “Quincy Forty-Two” on his scroll.',
    'The professor following the balloon across the meadow, looking up; hole number twelve right in front of his hoof.',
    'Only the professor’s long neck and head sticking up out of the ground like a lamp post, calmly looking at the sky.',
    'Dimpsey poking her nose out of the ground beside him, blinking.',
    'Dimpsey and the child digging a gentle ramp; earth flying.',
    'The professor walking up the ramp, looking down for the first time: a beetle, a daisy, the snails, a flat sandwich.',
    'The professor handing the balloon to a small rabbit; then walking along looking down and bonking his head softly on a branch, leaves falling.',
  ],
  text: {
    '2-3': { simple: step1, harder: step2, challenging: step3 },
    '4-5': { simple: step2, harder: step3, challenging: step4 },
    '6-7': { simple: step3, harder: step4, challenging: step5 },
    '8-9': { simple: step4, harder: step5, challenging: step6 },
  },
  choices: [
    {
      afterPage: 6,
      ask: 'The professor will not look down. What should {name} do?',
      options: [
        {
          icon: '👇',
          label: 'Point down',
          line: '{name} points down. The professor looks up.',
        },
        {
          icon: '🐌',
          label: 'Show him a snail',
          line: '{name} holds up a snail. The professor looks up.',
        },
      ],
    },
    {
      afterPage: 11,
      ask: 'Dimpsey is digging a ramp! How should {name} help?',
      options: [
        {
          icon: '🪣',
          label: 'Carry the earth',
          line: '{name} carries away the earth, bucket by bucket.',
        },
        {
          icon: '🔦',
          label: 'Hold the lamp',
          line: '{name} holds the lamp so Dimpsey can see.',
        },
      ],
    },
  ],
} satisfies StarterStory;
