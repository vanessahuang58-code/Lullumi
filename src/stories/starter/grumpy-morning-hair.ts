import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Grumpy, {name}?',
  'Grumpy hair!',
  'Grr! No brush!',
  'Grab the cereal!',
  'Bigger hair!',
  'Birds move in!',
  'Stuck at the bus!',
  'Silly face!',
  'Ha ha! Soft hair!',
  'Tweet! Good morning!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  '{name} wakes up grumpy. The sun is too bright. The socks are too itchy. Hmph!',
  '{name} looks in the mirror. {name}’s hair is grumpy too! It has a little face with a big frown!',
  'Lumi tries to brush the hair. But the grumpy hair grabs the brush and throws it out the window! Grr!',
  '{name} sits down to eat. The hair reaches out and takes the cereal! Crunch, crunch!',
  'That makes {name} even more grumpy. And when {name} gets grumpy, the hair grows! It gets bigger and bigger!',
  'Now the hair is as big as a bush. Some birds think it is a tree! They build a nest in it, and Dream the bunny gets lost in there!',
  'It’s time for the bus. But the hair is too big! {name} can’t fit through the bus door!',
  '{name} wants to cry. “Grumpy makes it grow,” says Lumi. “Let’s try silly!” Lumi makes a very silly face.',
  '{name} laughs and laughs. The more {name} laughs, the softer the hair gets! Now it is small and curly. It isn’t grumpy at all!',
  'It turned into a good day after all. Dream pops out of the curls. Then a baby bird peeks out too. “Good morning!” it peeps.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  '{name} wakes up on the wrong side of the bed. Everything feels grumpy: the socks, the sun, everything.',
  'In the mirror, {name}’s hair is sticking up everywhere. And it has a grumpy little face! “Hmph!” it says.',
  'Lumi the fox tries to brush it. The hair grabs the brush and throws it out of the window! Grr!',
  'At breakfast, the hair snatches the cereal and crunches it. “No milk!” it grumbles, spraying crumbs.',
  'Every time {name} feels grumpy, the hair grows bigger and wilder, like a giant fuzzy bush! The grumpy feeling is making it grow!',
  'A family of birds flies in. They think it’s a tree, so they build a nest on top. Dream the bunny gets lost in there!',
  'At the bus stop, the hair is so big that {name} can’t fit through the bus door. Stuck!',
  '{name} wants to cry. Then Lumi pulls the silliest face ever. Cross-eyes, tongue out, ears flat! “Let’s try silly!”',
  '{name} laughs and laughs. And with every laugh, the hair goes soft and bouncy and curly, until it isn’t grumpy at all. Boing!',
  'The bad morning becomes a good day after all. Dream pops out of the curls. Then, from the nest, a baby bird hatches and peeps, “Good morning!”',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  '{name} wakes up on the wrong side of the bed. The socks are itchy, the sun is too bright and the pillow was lumpy all night. Everything feels grumpy.',
  'In the bathroom mirror, {name}’s hair is sticking up in every direction. And then it opens two little eyes and frowns. It has a grumpy face! “Hmph!” says the hair.',
  'Lumi the fox tries to brush it. But the hair grabs the hairbrush, wrestles it away and throws it right out of the window. Grr! “No brushing!” it growls.',
  'At breakfast, the hair snatches {name}’s cereal bowl and crunches the cereal noisily. “Too crunchy! Too soggy! No milk!” it grumbles, spraying crumbs everywhere.',
  'And every time {name} feels grumpier, the hair grows bigger and wilder, like a giant fuzzy bush. It knocks the lampshade sideways and tickles the ceiling.',
  'A family of birds flies in through the window, takes one look and builds a cozy nest right on top. Dream the bunny goes in to look for the hairbrush and gets lost in there!',
  'At the bus stop, the hair is so big and so grumpy that it won’t fit through the bus door. They push, they squeeze, they wiggle. Stuck! The bus driver scratches her head.',
  '{name} feels like crying. Then Lumi pulls the silliest face in the history of faces: cross-eyes, tongue out, ears flat and cheeks puffed like a hamster.',
  '{name} laughs. Then {name} laughs harder, and harder. And with every laugh, the grumpy hair goes softer and bouncier, until it settles into happy curls. Boing! It fits through the door!',
  'The bad morning turns into a good day after all. Dream pops out with the hairbrush. And from the little nest on top, a baby bird hatches, looks around and peeps, “Good morning!”',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  '{name} wakes up on the wrong side of the bed. The socks are itchy, the sun is far too bright and the pillow was lumpy all night long. Everything, absolutely everything, feels grumpy.',
  'In the bathroom mirror, {name}’s hair is sticking up in every possible direction. And then it opens two little eyes and frowns at {name}. It has its own grumpy face! “Hmph!” says the hair.',
  'Lumi the fox tries to brush it smooth. But the hair grabs the hairbrush, wrestles it away and throws it right out of the window. Grr! “No brushing!” it growls. “Not today!”',
  'At breakfast, the hair snatches {name}’s cereal bowl and crunches the cereal noisily. “Too crunchy! Too soggy! Why is there no milk?” it grumbles, spraying crumbs all over the table.',
  'And every time {name} feels a little grumpier, the hair grows bigger and wilder, like a giant fuzzy bush. It knocks the lampshade sideways and tickles the ceiling and tangles the curtains.',
  'A family of birds flies in through the open window, takes one look and builds a cozy nest right on top. Dream the bunny dives in to look for the hairbrush and gets completely lost in there!',
  'At the bus stop, the hair is so big and so grumpy that it won’t fit through the bus door. They push, they squeeze, they wiggle it sideways. Stuck! The bus driver scratches her head in wonder.',
  '{name} feels like crying. Then Lumi pulls the silliest face in the history of faces: cross-eyes, tongue out, ears flat and cheeks puffed up like a hamster with a mouthful of nuts.',
  '{name} laughs. Then {name} laughs harder, and harder still. And with every laugh, the grumpy hair goes softer and bouncier, until it settles into happy, springy curls. Boing! Now it fits through the door!',
  'The bad morning turns into a good day after all. Dream pops out holding the hairbrush. And from the little nest on top, a baby bird hatches, looks around at everyone and peeps, “Good morning!”',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  '{name} wakes up on the wrong side of the bed. The socks are itchy, the sun is far too bright, the toothpaste is too minty and the pillow was lumpy all night long. Everything, absolutely everything, feels grumpy.',
  'In the bathroom mirror, {name}’s hair is sticking up in every possible direction, like a startled hedgehog. And then it opens two little eyes and frowns right at {name}. It has its very own grumpy face! “Hmph!” says the hair.',
  'Lumi the fox tries to brush it smooth. But the hair grabs the hairbrush, wrestles it away with a tangle of strands and throws it right out of the window. Grr! “No brushing!” it growls. “Not today, not ever!”',
  'At breakfast, the hair snatches {name}’s cereal bowl and crunches the cereal noisily. “Too crunchy! Too soggy! Why is there no milk? Who invented breakfast anyway?” it grumbles, spraying crumbs all over the table.',
  'And every time {name} feels a little grumpier, the hair grows bigger and wilder, like a giant fuzzy bush in a rainstorm. It knocks the lampshade sideways, tickles the ceiling and tangles itself in the curtains.',
  'A family of birds flies in through the open window, takes one look at all that hair and builds a cozy nest right on top. Dream the bunny dives in to look for the hairbrush and gets completely, hopelessly lost in there!',
  'At the bus stop, the hair is so big and so grumpy that it won’t fit through the bus door. They push, they squeeze, they try wiggling it sideways and folding it in half. Stuck! The bus driver scratches her head in wonder.',
  '{name} feels like crying. Then Lumi pulls the silliest face in the whole history of faces: cross-eyes, tongue out sideways, ears flat and cheeks puffed up like a hamster with a mouthful of nuts.',
  '{name} laughs. Then {name} laughs harder, and harder still, until there are happy tears. And with every laugh, the grumpy hair goes softer and bouncier, until it settles into happy, springy curls. Boing! Now it fits through the door!',
  'A bad morning doesn’t have to mean a bad day. Dream pops out of the curls holding the hairbrush. And from the little nest on top, a baby bird hatches, looks around at everyone on the bus and peeps, “Good morning!”',
];

export default {
  id: 'grumpy-morning-hair',
  title: 'The Grumpy Morning Hair',
  mood: 'daytime',
  genre: 'feelings',
  blurb:
    '{name} wakes up grumpy, and {name}’s hair is grumpy too. It has its own frowny face! It throws the brush out of the window, steals the cereal and grows bigger with every grumble.',
  lesson: 'A grumpy morning doesn’t have to mean a grumpy day; a laugh can turn things around.',
  artStyle:
    'Wildly funny, exaggerated picture-book art in bold gouache and scribbly pencil: a sunny morning bedroom and bathroom mirror, a child’s enormous wild hair with its own little grumpy face and eyebrows, a hairbrush flying out of the window, hair crunching cereal and spraying crumbs, hair growing into a giant fuzzy bush tickling the ceiling, a family of birds building a nest on top, a bunny lost in the tangles, a school bus with the giant hair stuck in its door, a fox pulling the silliest cross-eyed face, the hair relaxing into bouncy happy curls, a baby bird hatching on top. Sunny yellows, cereal browns, school-bus yellow and soft sky blue. Lumi is a small orange fox with a softly glowing tail, Dream a white bunny. Silly and clear.',
  scenes: [
    'The child waking up grumpy in a messy bed with itchy socks and bright sun.',
    'The bathroom mirror: the child’s wild hair with its own grumpy little face.',
    'The hair snatching the hairbrush from Lumi the orange fox and throwing it out of the window.',
    'The hair crunching cereal at breakfast and spraying crumbs.',
    'The hair growing into a giant fuzzy bush, tickling the ceiling and tangling the curtains.',
    'Birds building a nest on top of the hair; Dream the white bunny lost in the tangles.',
    'The giant hair stuck in the school bus door; the bus driver scratching her head.',
    'Lumi pulling the silliest cross-eyed, puffed-cheek face.',
    'The child laughing as the hair softens into bouncy happy curls and fits through the door.',
    'On the bus: Dream popping out with the hairbrush; a baby bird hatching on top, peeping.',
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
      ask: 'How should {name} try to tame the grumpy hair: a big floppy hat, or lots of hair clips?',
      options: [
        {
          icon: '👒',
          label: 'A floppy hat',
          line: '{name} pulls on a floppy hat. The hair pushes it right off. “Hmph!”',
        },
        {
          icon: '🎀',
          label: 'Hair clips',
          line: '{name} tries ten hair clips. The hair spits them out one by one. Ping, ping, ping!',
        },
      ],
    },
    {
      afterPage: 6,
      ask: 'How should {name} find Dream in the giant hair: call her name, or wiggle a carrot?',
      options: [
        {
          icon: '📣',
          label: 'Call her name',
          line: '“Dream!” calls {name}. “I’m in here somewhere!” squeaks a tiny voice.',
        },
        {
          icon: '🥕',
          label: 'Wiggle a carrot',
          line: '{name} wiggles a carrot. Two long ears twitch deep in the tangles. There she is!',
        },
      ],
    },
  ],
} satisfies StarterStory;
