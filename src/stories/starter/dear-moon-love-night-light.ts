import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Night-night, {name}. Glow.',
  '“Dear Moon, am I good?”',
  '“Be soft.” Love, Moon.',
  'Soft, soft glow.',
  '“Be steady.”',
  '“Don’t blink.”',
  'Flicker, flicker. Oh.',
  '{name} sends love.',
  '“You light {name}.”',
  'Slipper. Bear. Curtain.',
  'Big light. Small light.',
  'Goodnight, {name}.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  '{name} has a little night-light. It looks like a lighthouse. Tonight it writes a letter to the Moon. Luna the star pup will take it up to the sky.',
  'The letter says, “Dear Moon, I’m a very small light. Am I doing a good job? Love, Night-Light.”',
  'The Moon writes a letter back. “Dear Night-Light, I can help you. First, be soft. Don’t be too bright.”',
  'So the night-light makes its light soft and warm. {name} starts to feel sleepy. Yawn!',
  '“I was soft! What do I do next?” asks the night-light. The Moon writes, “Stay on all night. Don’t hurry.”',
  '“Should I blink, like a real lighthouse?” “No,” writes the Moon. “{name} is going to sleep. Just glow.”',
  'But the little light is worried. “You light up the whole sky. I just light up one small room.” Its light starts to shake.',
  'Now the night-light knows that {name} loves it. It isn’t worried anymore. Its light is warm and still again.',
  'Then the Moon writes one more letter. “I light up the sky. But you light up {name}. That’s the best job of all!”',
  'The night-light looks at all the things it lights up. A slipper. A bear’s soft ear. A glass of water.',
  'Outside, the big Moon glows. Inside, the little night-light glows. They’re both doing a good job.',
  'There’s one more letter on the pillow. “Goodnight, {name}. Love, the Moon and Night-Light.”',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'On {name}’s shelf glows a little night-light shaped like a lighthouse. Tonight it writes a letter, and Luna the star pup carries it up to the sky.',
  '“Dear Moon, I am a very small light. Am I doing a good job? PS How do you do it? PPS Is it hard? Love, Night-Light.”',
  'The Moon writes back in big silver letters: “Dear Night-Light, I light the hills and the sea. Here is my first tip: be soft. Love, the Moon.”',
  'So the night-light glows softer, warm as honey. {name}’s blanket looks like a quiet hill. {name} yawns a long yawn.',
  '“Dear Moon, I was soft. What next?” The Moon writes: “Be steady. I cross the whole sky and I never hurry.”',
  '“Should I blink, like real lighthouses?” “Lighthouses blink so faraway ships know which one they see. You have only one sailor. Don’t blink.”',
  '“But you light the whole sky, and I light one small room.” The little light worries, and its glow flickers. The shadows wobble.',
  '{name} sees the flicker. {name} sends the night-light a little something, and its glow goes warm and still again.',
  'The Moon’s last letter comes, a little chewed by Luna: “Dear Night-Light, I light the sky. You light the most important thing of all: {name}.”',
  'So the night-light looks, slowly, at all it lights. A slipper. A bear’s soft ear. A glass of water. The curtain, breathing in and out.',
  'Outside, the big light glows. Inside, the small light glows. Both steady. Both soft. Nobody hurries.',
  'And on the pillow, one more note: “Goodnight, {name}. Love, the Moon and Night-Light.” Luna curls up. Sleep tight.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'On {name}’s shelf glows a little night-light shaped like a lighthouse, with a red roof and one round window. Tonight it writes a letter, and Luna the star pup carries it out the window, up to the sky.',
  '“Dear Moon, I am a very small light, and I worry. Am I doing a good job? PS How do you do it? PPS Is it hard? PPPS Sorry about all the PSes. Love, Night-Light.”',
  'The Moon writes back in big silver letters, so big they barely fit: “Dear Night-Light, I light the hills, the sea and the owls. My first tip: be soft. Love, the Moon (most of me, tonight).”',
  'So the night-light glows softer and softer, warm as honey in a spoon. {name}’s blanket looks like a quiet hill in the evening. {name} yawns a long, slow yawn.',
  '“Dear Moon, I was soft. What next?” The answer floats down: “Be steady. I cross the whole sky every night, and I never, ever hurry. Love, the Moon (a bit less of me).”',
  '“Should I blink, like a real lighthouse?” “Lighthouses blink in their own pattern so faraway ships know which one they are seeing. But you have only one sailor. Don’t blink.”',
  '“But you light the whole sky,” writes the night-light, “and I light one small room.” And because it worries, its glow begins to flicker. The shadows on the wall wobble.',
  '{name} sees the flicker and knows that kind of wobble. So {name} sends the night-light a little something. Slowly, its glow goes warm and still again.',
  'The Moon’s last letter comes, a little chewed at one corner by Luna: “Dear Night-Light, I light the whole sky. But you light the most important thing of all: {name}. Love, the Moon.”',
  'So the night-light looks, very slowly, at everything it lights. A slipper by the bed. A bear’s soft ear. A glass of water. The curtain, breathing gently in and out.',
  'Outside, the big light glows over the rooftops. Inside, the small light glows over the bed. Both steady. Both soft. Neither one hurries, and neither one blinks.',
  'And on the pillow, one more note: “Goodnight, {name}. Love, the Moon and Night-Light.” Luna curls up at the foot of the bed. Everything is still. Sleep tight.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'On {name}’s shelf glows a little night-light shaped like a lighthouse, with a red roof and one round window. Tonight, while the house goes quiet, it writes a letter, and Luna the star pup carries it out the window, up to the sky.',
  '“Dear Moon, I am a very small light, and I worry a lot. Am I doing a good job? PS How do you do it? PPS Is it hard? PPPS Sorry about all the PSes. I can’t help it. Love, Night-Light.”',
  'The Moon writes back in big silver letters, so big they barely fit on the page: “Dear Night-Light, I light the hills, the sea and the owls. Here is my first tip: be soft. Love, the Moon (most of me, tonight).”',
  'So the night-light glows softer and softer, warm as honey in a spoon. {name}’s blanket looks like a quiet hill in the evening. {name} yawns a long, slow, stretchy yawn.',
  '“Dear Moon, I was soft. What next?” Luna brings the answer back, a little sniffly from the cold: “Be steady. I cross the whole sky every night, and I never, ever hurry. Love, the Moon (a bit less of me).”',
  '“Should I blink, like a real lighthouse?” The Moon replies: “Lighthouses blink in their own pattern so faraway ships know which one they are seeing. But you have only one sailor. Don’t blink.”',
  '“But you light the whole sky,” writes the night-light, “and I light one small room.” And because it worries, its glow begins to flicker. The shadows on the wall wobble like jelly.',
  '{name} sees the flicker and knows that kind of wobble, the worried kind. So {name} sends the night-light a little something. Slowly, slowly, its glow goes warm and still again.',
  'The Moon’s last letter comes, a little chewed at one corner, because Luna stopped to sniff a comet: “Dear Night-Light, I light the whole sky. But you light the most important thing of all: {name}.”',
  'So the night-light looks, very slowly, at everything it lights. A slipper by the bed. A bear’s soft ear. A glass of water with a tiny moon inside it. The curtain, breathing gently in and out.',
  'Outside, the big light glows over the rooftops. Inside, the small light glows over the bed. Both steady. Both soft. Neither one hurries, and neither one blinks. The whole house sighs.',
  'And on the pillow, one more note: “Goodnight, {name}. Love, the Moon and Night-Light.” Luna curls up at the foot of the bed, nose on paws. Everything is still. Sleep tight.',
];

/** Ages 8-9 challenging. */
const step6: PageTexts = [
  'On {name}’s shelf glows a little night-light shaped like a lighthouse, with a red roof and one round window. Tonight, while the house goes quiet and the stairs stop creaking, it writes a letter, and Luna the star pup carries it out the window, up to the sky.',
  '“Dear Moon, I am a very small light, and I worry a lot. Am I doing a good job? PS How do you do it? PPS Is it hard? PPPS Sorry about all the PSes. I can’t seem to help it. Love, Night-Light.”',
  'The Moon writes back in big silver letters, so big they barely fit on the page: “Dear Night-Light, I light the hills, the sea, the owls and the tops of a thousand roofs. Here is my first tip: be soft. Love, the Moon (most of me, tonight).”',
  'So the night-light glows softer and softer, warm as honey in a spoon. {name}’s blanket looks like a quiet hill at the end of the evening. {name} yawns a long, slow, stretchy yawn, all the way down to the toes.',
  '“Dear Moon, I was soft. What next?” Luna brings the answer back, a little sniffly from the cold up there: “Be steady. I cross the whole sky every single night, and I never, ever hurry. Love, the Moon (a bit less of me).”',
  '“Should I blink, like a real lighthouse?” The Moon replies: “Lighthouses blink in their own pattern so that ships far away know exactly which one they are seeing. But you have only one sailor to look after. So don’t blink.”',
  '“But you light the whole sky,” writes the night-light, “and I light one small room.” And because it worries, its glow begins to flicker, just a little. The shadows on the wall wobble like jelly on a plate.',
  '{name} sees the flicker and knows that kind of wobble: the worried kind, the kind that comes at night. So {name} sends the night-light a little something. Slowly, slowly, its glow goes warm and still again.',
  'The Moon’s last letter comes, a little chewed at one corner, because Luna stopped on the way to sniff a comet: “Dear Night-Light, I light the whole sky. But you light the most important thing of all: {name}.”',
  'So the night-light looks, very slowly, at everything it lights. A slipper by the bed, waiting for morning. A bear’s soft ear. A glass of water with a tiny moon floating inside it. The curtain, breathing gently in and out.',
  'Outside, the big light glows over the rooftops. Inside, the small light glows over the bed. Both steady. Both soft. Neither one hurries, and neither one blinks. The whole house lets out a long, slow sigh.',
  'And on the pillow, one more note, in one big hand and one small one: “Goodnight, {name}. Love, the Moon and Night-Light.” Luna curls up at the foot of the bed, nose on paws. Everything is still. Sleep tight.',
];

export default {
  id: 'dear-moon-love-night-light',
  title: 'Dear Moon, Love Night-Light',
  mood: 'bedtime',
  genre: 'sleepy',
  voice: 'letters',
  touches: ['objects-with-feelings', 'slow-down'],
  blurb:
    'A worried little lighthouse night-light writes to the Moon: am I doing a good job? Luna the star pup carries the letters back and forth, and the Moon sends gentle tips, until {name} shows the little light what it lights best.',
  lesson: 'Small, steady kindness matters most to the people right beside us.',
  artStyle:
    'Hushed, velvety pastel and soft chalk on deep blue paper, with glowing edges and lots of quiet dark space: a cozy bedroom with a sloping ceiling, a bookshelf, a window open a crack to a starry sky over rooftops. The night-light is a tiny white lighthouse with a red roof and one round glowing window, its light drawn as a warm honey halo. The Moon is a big, kind silver face whose shape changes a little each letter. The letters are drawn as real notes: tiny cramped writing with many PSes from the night-light, huge silver loopy handwriting from the Moon. Luna is a small grey wolf pup with a glowing gold star on her head and a star-tipped tail, carrying letters in her mouth. Blues, lavenders and warm amber; the room grows dimmer and softer toward the end.',
  scenes: [
    'The little lighthouse night-light writing a note; Luna at the open window.',
    'A tiny letter crowded with PSes.',
    'The Moon’s huge silver letter drifting down with Luna.',
    'The night-light glowing soft as honey; the child yawning under a hill-shaped blanket.',
    'Luna bringing a second letter, frosty and sniffly.',
    'A faraway lighthouse blinking at sea in a thought bubble.',
    'The night-light flickering; wobbly shadows on the wall.',
    'The child sending a little something to the night-light; its glow steadying.',
    'The Moon’s last letter, chewed at one corner; Luna sniffing a comet.',
    'Small things in warm light: a slipper, a bear’s ear, a glass of water, the curtain.',
    'The big moon outside and the small light inside, both glowing.',
    'The child asleep, a note on the pillow, Luna curled at the foot of the bed.',
  ],
  text: {
    '2-3': { simple: step1, harder: step2, challenging: step3 },
    '4-5': { simple: step2, harder: step3, challenging: step4 },
    '6-7': { simple: step3, harder: step4, challenging: step5 },
    '8-9': { simple: step4, harder: step5, challenging: step6 },
  },
  choices: [
    {
      afterPage: 1,
      ask: 'How should Luna carry the letter up to the Moon for {name}’s night-light: in her mouth, or tied to her starry tail?',
      options: [
        {
          icon: '🐶',
          label: 'In her mouth',
          line: 'Luna takes the letter gently in her mouth and floats up, up, up.',
        },
        {
          icon: '⭐',
          label: 'On her tail',
          line: 'Luna ties the letter to her starry tail and floats up, up, up.',
        },
      ],
    },
    {
      afterPage: 7,
      ask: 'What should {name} send the worried night-light: a drawing, or a whispered thank you?',
      options: [
        {
          icon: '🖍️',
          label: 'A drawing',
          line: '{name} draws a little lighthouse with a big heart and props it by the light.',
        },
        {
          icon: '🤫',
          label: 'A whispered thanks',
          line: '{name} whispers, “Thank you, little light,” very softly.',
        },
      ],
    },
  ],
} satisfies StarterStory;
