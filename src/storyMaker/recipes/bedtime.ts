import { line } from '../template';

import type { Recipe } from './types';

/** Bedtime adventures: a gentle problem interrupts rest; peaceful at the end. */
export const bedtime: Recipe = {
  kind: 'bedtime',
  tones: ['cozy', 'dreamy', 'bittersweet'],
  styles: ['kindness', 'patience', 'together', 'clever'],
  premises: [
    {
      id: 'cant-sleep-friend',
      titles: ['{friend} Can’t Sleep', 'Too Wide Awake'],
      blurb: 'A new friend can’t fall asleep, and everyone finds a gentle way to help.',
      problem: 'the wide-awake feeling',
      goal: 'help {friend} feel sleepy',
      fixed: '{friend} gave one last tiny yawn and drifted off to sleep',
      trigger: line(
        'Knock, knock. Who is it?',
        'Tap, tap, tap. Someone was at the window. It was {friend}, wide awake, eyes as round as saucers. “I can’t sleep,” {friend} whispered. “Not even a little bit.”',
      ),
      grow: [
        line(
          'Count sheep? No.',
          'They tried counting sheep. But {friend} kept counting past a hundred, then a thousand, and got even more awake.',
        ),
        line(
          'Still awake. Hmm.',
          'They tried warm milk. They tried a song. {friend} was still wide awake, and now a little worried too. “What if I never sleep again?”',
        ),
      ],
      clever: line(
        'Slow breaths. Sleepy now.',
        '{name} noticed {friend} was breathing fast, like after a run. “Let’s breathe like the waves,” said {name}. In... and out... slow and soft.',
      ),
      words: ['sleep', 'awake', 'bed', 'tired', 'yawn', 'night', 'cant'],
      leansOn: ['friend'],
    },
    {
      id: 'lost-blanket',
      titles: ['The Lost Snuggle Blanket', 'Where Is Blankie?'],
      blurb: 'A favorite blanket goes missing at bedtime, and a sleepy search begins.',
      problem: 'the missing blanket',
      goal: 'find the snuggle blanket',
      fixed: 'the blanket was back, soft and warm, tucked right up to {name}’s chin',
      trigger: line(
        'Where is the blanket?',
        'It was time for bed. Pajamas on, teeth brushed, story read. But where was the snuggle blanket? It wasn’t under the pillow. It wasn’t on the chair.',
      ),
      grow: [
        line(
          'Not here. Not there.',
          '{name} and {buddy} tiptoed around the house with a little flashlight. Not in the bath. Not in the toy box. Not behind the door.',
        ),
        line(
          'A trail of fluff! And {friend}!',
          'Then {buddy} found a clue: a trail of soft fluff, leading out to the garden. There in the moonlight sat {friend}. “Are you looking for something soft?” {friend} asked. “I saw it float by.”',
        ),
      ],
      clever: line(
        'Sniff! It smells like home!',
        '{name} remembered the blanket smelled like home. {buddy} sniffed the air, gently, gently, and followed the cozy smell all the way.',
      ),
      words: ['blanket', 'blankie', 'lost', 'missing', 'snuggle', 'cozy', 'teddy'],
      leansOn: ['friend', 'toy'],
    },
    {
      id: 'noisy-night',
      titles: ['The Night That Was Too Loud', 'Shh, Night'],
      blurb: 'Something keeps making noise at bedtime, and the answer is surprisingly sweet.',
      problem: 'the too-loud night',
      goal: 'make the night quiet again',
      fixed: 'the night was soft and quiet, with only a gentle hum, like a lullaby',
      trigger: line(
        '{sound}! Too loud!',
        '{name} was nearly asleep when {sound}! Then again, {sound}! It was too loud for sleeping. {buddy} pulled a pillow over both ears.',
      ),
      grow: [
        line(
          'Who is making noise?',
          'They peeked outside. It was {friend}, trying to practice music on {instrument}, very loudly, in the middle of the night.',
        ),
        line(
          'Practice is important!',
          '“I’m sorry,” said {friend}. “The big concert is tomorrow, and I’m so nervous. I have to practice!”',
        ),
      ],
      clever: line(
        'Play it soft! A lullaby!',
        '{name} had an idea. “What if you practiced the slowest, softest song you know?” {friend} played a lullaby, very gently, and the whole street began to yawn.',
      ),
      words: ['noise', 'loud', 'noisy', 'sound', 'music', 'quiet', 'shh'],
      leansOn: ['friend', 'instrument'],
    },
    {
      id: 'sleepy-star',
      titles: ['The Little Star Who Fell', 'Back to the Sky'],
      blurb: 'A sleepy little star tumbles down and needs help getting home before morning.',
      problem: 'the fallen star',
      goal: 'help the little star home',
      fixed: 'the little star was back in the sky, twinkling sleepily among its family',
      trigger: line(
        'A star fell down!',
        'Something twinkly drifted down past the window and landed in the grass with a soft plip. It was a very small, very sleepy star.',
      ),
      grow: [
        line(
          '“I fell asleep,” it said.',
          '“I fell asleep and rolled off my cloud,” the star yawned. {friend} came over to see. “We need to get it home before the sun comes up!”',
        ),
        line(
          'The sky is so high.',
          'But the sky was so high. They stood on tiptoes. They stood on a chair. It was still much too far.',
        ),
      ],
      clever: line(
        'Ask the moon! It helped.',
        '{name} looked up at the moon. “Moon, could you help?” The moon lowered a long, silver moonbeam, like a slide going up instead of down.',
      ),
      words: ['star', 'fell', 'falling', 'sky', 'moon', 'twinkle', 'wish'],
      leansOn: ['friend'],
    },
    {
      id: 'dream-lost',
      titles: ['The Dream That Got Away', 'Catching Dreams'],
      blurb: 'A happy dream escapes before bedtime, and needs to be caught gently.',
      problem: 'the runaway dream',
      goal: 'catch the runaway dream',
      fixed: 'the dream was safely tucked under the pillow, ready for tonight',
      trigger: line(
        'The dream flew away!',
        'Every night, a happy dream waited under {name}’s pillow. But tonight, when {name} lifted the pillow, the dream fluttered out the window like a bubble!',
      ),
      grow: [
        line(
          'Follow the dream!',
          'The dream floated over the garden, glowing softly. Inside it, {name} could see {food}, {toy} and a sunny day at the beach.',
        ),
        line(
          '{friend} saw it too.',
          'It drifted past {friend}, who was out for a night walk. “Is that your dream?” {friend} asked. “It looks like a lovely one. I’ll help you catch it.”',
        ),
      ],
      clever: line(
        'Hum a lullaby. It came!',
        '{name} remembered that dreams love lullabies. So {name} hummed the softest tune, and the dream floated back down, as gentle as a feather.',
      ),
      words: ['dream', 'dreams', 'pillow', 'sleep', 'bubble', 'night'],
      leansOn: ['friend', 'food', 'toy'],
    },
    {
      id: 'moon-hiccups',
      titles: ['The Moon Has Hiccups', 'Hic, Says the Moon'],
      blurb: 'The moon gets the hiccups, and the whole sky wobbles until a quiet fix is found.',
      problem: 'the moon’s hiccups',
      goal: 'help the moon stop hiccuping',
      fixed: 'the moon was still and calm, glowing softly over everyone',
      trigger: line(
        'Hic! The moon wobbled.',
        'The moon was just rising when it went, “Hic!” and jumped up a little. “Hic!” And down a little. All the night shadows wobbled.',
      ),
      grow: [
        line(
          'Hic! Hic! So bumpy!',
          'Every “hic” made the night bumpy. The stars jiggled. The owls fell off their branches. {friend} came out, rubbing sleepy eyes. “What’s all the bouncing?”',
        ),
        line(
          'Nobody can sleep!',
          '“Nobody can sleep with a hiccuping moon,” sighed {friend}. The moon looked embarrassed. “I’m trying to stop,” it said. “Hic!”',
        ),
      ],
      clever: line(
        'A sip of cool water!',
        '{name} remembered that a slow sip of water helps with hiccups. They filled a cup from the starlit pond and held it up high. The moon took a long, slow sip.',
      ),
      words: ['moon', 'hiccup', 'hiccups', 'night', 'sky', 'wobble'],
      leansOn: ['friend'],
    },
    {
      id: 'lights-wont-dim',
      titles: ['The Lamp That Wouldn’t Rest', 'Time to Dim'],
      blurb:
        'A night-light is afraid of the dark and won’t turn down. Everyone helps it feel brave.',
      problem: 'the too-bright night-light',
      goal: 'help the night-light feel brave enough to dim',
      fixed: 'the night-light glowed soft and low, just right for sleeping',
      trigger: line(
        'The lamp is too bright!',
        'The little night-light by {name}’s bed was shining as bright as the sun. “I don’t want to dim,” it said. “I’m scared of the dark!”',
      ),
      grow: [
        line(
          'So bright! Nobody sleeps.',
          'It was so bright that the moths came to visit, and the birds thought it was morning. {friend} flew in, blinking. “Is it breakfast time already?”',
        ),
        line(
          'The lamp was scared.',
          '“The dark is so big,” the night-light whispered. “What if I’m all alone in it?”',
        ),
      ],
      clever: line(
        'Look! The stars are there!',
        '{name} opened the curtain. “Look,” said {name}. “The dark is full of friends: the stars, the moon, and us.” The night-light peeked out and saw them all twinkling.',
      ),
      words: ['light', 'lamp', 'dark', 'scared', 'afraid', 'bright', 'nightlight'],
      leansOn: ['friend'],
    },
    {
      id: 'snack-before-sleep',
      titles: ['One Last Snack', 'The Midnight Snack'],
      blurb: 'A hungry friend’s tummy rumbles so loudly that nobody can sleep.',
      problem: 'the rumbly tummy',
      goal: 'quiet the rumbly tummy',
      fixed: 'the tummy was full and quiet, and everyone was ready for sleep',
      trigger: line(
        'Grrrumble! A tummy!',
        'GRRRUMBLE! The whole bedroom shook. It wasn’t thunder. It was the tummy of {friend}, who had forgotten to eat dinner.',
      ),
      grow: [
        line(
          'So hungry. So loud!',
          '“I’m so sorry,” said {friend}. GRRRUMBLE! The pictures on the wall jiggled. {buddy} giggled into a pillow.',
        ),
        line(
          'The kitchen is dark.',
          'The kitchen was dark and very quiet. They tiptoed in, trying not to wake anybody, step by careful step.',
        ),
      ],
      clever: line(
        'A small, warm snack!',
        '{name} knew a big meal before bed makes tummies grumpy, but a small, warm snack makes them sleepy. So they shared a little bowl of {food} and warm milk.',
      ),
      words: ['hungry', 'snack', 'food', 'tummy', 'eat', 'midnight', 'kitchen'],
      leansOn: ['friend', 'food'],
    },
  ],
  middles: [
    line(
      '{pal} came, very sleepy.',
      '{pal} padded over in slippers, yawning. “I heard whispering,” {pal} said softly. “Can I help too?”',
    ),
    line(
      'Quiet, quiet, tiptoe.',
      'They tiptoed through the quiet night, past {place.see}. Everything was hushed and silvery.',
    ),
    line(
      'The moon lit the way.',
      'The moon lit a soft path for them. Somewhere, {place.hear}. It was peaceful, even in the middle of a problem.',
    ),
  ],
  tries: [
    line(
      'Not yet. Try again.',
      'The first idea didn’t work. “That’s alright,” said {name} softly. “We have all night. Well, almost all night.”',
    ),
    line(
      'Too fast. Slow down.',
      'They tried to hurry, but hurrying made everyone wobbly and wide awake. “Slow is better at night,” said {buddy}.',
    ),
    line(
      'Yawn. Still not fixed.',
      '{buddy} gave a big yawn. The problem still wasn’t fixed, and everyone was getting very sleepy.',
    ),
  ],
  climaxes: [
    line(
      'Just as they got sleepy...',
      'Just as everyone was getting cozy, it started again, worse than before. Nobody could rest until they could {goal}.',
    ),
    line(
      'A sleepy, wobbly moment.',
      'The night grew quiet and still, and {name} knew this was the moment: if they could {goal} now, everyone could sleep.',
    ),
    line(
      'One more try.',
      'It was very late. The stars were blinking slowly. “Just one more try,” whispered {name}, “nice and gently.”',
    ),
  ],
  aftermaths: [
    line(
      'All was calm.',
      'Everything was calm now. The breeze hummed. The stars blinked slowly. {friend} whispered, “Thank you.”',
    ),
    line(
      'Big yawns for everyone.',
      'Everyone yawned the biggest, widest, happiest yawn. Even {buddy}, who never admits to being sleepy.',
    ),
    line(
      'Cozy, cozy, cozy.',
      'They all snuggled up close, warm and cozy, under one big blanket that smelled like home.',
    ),
  ],
  endings: [
    {
      line: line(
        'Goodnight, {name}. Sleep tight.',
        '{name} closed both eyes, warm and safe and happy. “Goodnight, {buddy},” whispered {name}. “Goodnight, {name},” whispered {buddy}. And the night tucked everyone in. Goodnight.',
      ),
    },
    {
      line: line(
        'Shh. Sleep now. Goodnight.',
        'The moon smiled down. The stars hummed. And {name} drifted off into the softest, happiest dream. Goodnight.',
      ),
      tones: ['dreamy', 'cozy'],
    },
    {
      line: line(
        'Goodnight. See you tomorrow.',
        '{friend} waved a sleepy goodbye. {name} felt a tiny bit sad to see a new friend go, but knew they’d meet again, maybe even in a dream. Goodnight.',
      ),
      tones: ['bittersweet'],
    },
  ],
};
