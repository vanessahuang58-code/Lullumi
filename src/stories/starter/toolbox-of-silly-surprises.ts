import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Hi, {name}! Hic!',
  'Help? Say YES!',
  'Swing broke. Pick one!',
  'Wheee! Hic! A whisk.',
  'Goat on the roof!',
  'Squeak! Down she comes.',
  'Mud! Hic! Hic! Stuck!',
  'Pat my lid. Breathe.',
  'Ahh. Open!',
  'Granny gets through!',
  'Whisk, whisk. Toot!',
  'You were right. Again!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Hello, {name}! I’m a toolbox, and I can talk. I have silly things inside me. Hic! Excuse me. I have the hiccups.',
  'There’s a tree house on the hill. Lots of things are going wrong there! Will you help me fix them? Say YES! Say it louder! Good!',
  'The swing broke! We need something to sit on. I have a duck, a ladder and a giant spoon. Which one will you pick? Point to it!',
  'Wheee! It works! Good pick! Hic! Oops. When I go too fast, I hiccup, and silly things fly out of me!',
  'Now Figgy the goat is stuck on the roof! She can’t get down. Which tool will help her? Point to it! Quick!',
  'We put up the ladder. The rubber duck goes SQUEAK! Figgy loves that sound. She walks right down the ladder to get it!',
  'Now Granny Plum is stuck in the mud! Hurry, hurry! Hic! Hic! Hic! Oh no. My lid won’t open!',
  'I went too fast, and now I’m full of hiccups! Please help me, {name}. Pat my lid softly. Tell me to take a big breath.',
  'Ahhh. Thank you, {name}. My lid is open again! We don’t have to hurry. Now pick one more tool, nice and slow.',
  'The rubber duck floats in front and shows her where the water isn’t deep. Granny Plum gets out of the mud! And she has a pie!',
  'Look at the silly things I hiccuped out! This one makes whipped cream for the pie. This one plays music. Toot! They help too!',
  'You did such a good job, {name}! You always picked the right tool. Now please don’t close the… Hic!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Oh! Hello, {name}. Yes, you. I am the Toolbox of Silly Surprises. Not a regular toolbox. Hic! Ignore that kazoo. It just happens.',
  'Up there is the Tree House on Thimble Hill, and today everything is going wrong. Will you help? Say yes. Say it LOUDER. Good.',
  'Problem one: the swing rope snapped! I have three tools: a rubber duck, a ladder and a giant spoon. Point to one. Go on, pick!',
  'Wheee! See? Perfect. I am an excellent toolbox. Hic! Oh no, a whisk popped out. When I hurry, I hiccup out silly things.',
  'Problem two: Figgy the goat climbed onto the roof. Goats love going up. Goats do not love coming down. Point to a tool. Quick! Hic! A sock.',
  'You picked the ladder? Up it goes. The duck? SQUEAK! Figgy loves that squeak, and trots right down the ladder. Everyone was right!',
  'Problem three: Granny Plum is stuck in the mud with a pie! Hurry, hurry! Hic! Hic! Hic! Oh no. I’m too full. My lid is stuck shut!',
  'This is the worst day of my whole box life. Please, {name}. Pat my lid. Three times. Gently. Now tell me: “Take a breath, Toolbox.”',
  'Ahhh. The hiccups stop. My lid pops open. I don’t have to hurry. You don’t either. Now, pick one more tool. Slowly.',
  'And the rubber duck floats across the biggest puddle, showing the shallow way. Granny Plum and her pie roll right through!',
  'And look: my hiccup things help too! The whisk whips cream for the pie. The sock is a pie warmer. The kazoo plays a song.',
  'You were right every single time, {name}. Now, please don’t close the book. You’re closing it. Fine. Gently, please. Hic.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Oh! Hello, {name}. Yes, you, holding this book. I am the Toolbox of Silly Surprises. Not a regular toolbox. A much better one. Hic! Please ignore that kazoo. It just happens sometimes.',
  'Up there is the Tree House on Thimble Hill, and today everything there is going wrong. Will you help me? Say yes. No, say it LOUDER. Much better. We are a team now.',
  'Problem number one: the swing rope snapped! Luckily, I have three tools: a rubber duck, a ladder and a giant spoon. Point to the one you want. Go on. Pick!',
  'Wheee! See? Perfect choice. I knew it would be. I am an excellent toolbox. Hic! Oh dear, a whisk just popped out. When I hurry, I hiccup out silly things. It’s embarrassing.',
  'Problem number two: Figgy the goat climbed onto the tree house roof. Goats love going up. Goats do not love coming down. Point to a tool. Quick, quick! Hic! That was a sock.',
  'You picked the ladder? Up it goes against the wall. You picked the duck? SQUEAK! Figgy loves that squeak, and trots right down the ladder to find it. Everyone was right!',
  'Problem number three: Granny Plum is stuck in the mud at the bottom of the hill, with a pie! Hurry, hurry, hurry! Hic! Hic! Hic! Oh no. I’m too full of hiccups. My lid is stuck shut!',
  'This is the worst day of my whole box life. Please, {name}, help me. Pat my lid. Three times. Gently. Now tell me, nice and slow: “Take a breath, Toolbox.” Did you say it? Thank you.',
  'Ahhh. The hiccups stop. My lid creaks open. I don’t have to hurry, it turns out. And neither do you. Now, please pick one more tool for that mud. Slowly. Take your time.',
  'And the rubber duck floats across the biggest puddle, bobbing along the shallow part, showing the way. Granny Plum and her wobbly cart and her pie roll right through!',
  'And look: even my hiccup things help! The whisk whips cream for the pie. The sock keeps the pie warm. The kazoo plays a song for the tea party. Toot, toot!',
  'You were right every single time, {name}. Every. Single. Time. Now, please don’t close the book. You’re closing it, aren’t you? Fine. But gently, please. Gently. Hic.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Oh! Hello, {name}. Yes, you, the one holding this book. I am the Toolbox of Silly Surprises. Not a regular toolbox. A much, much better one. Hic! Please ignore that kazoo. It just happens sometimes.',
  'Up there, at the top of the big oak, is the Tree House on Thimble Hill, and today everything there is going wrong. Will you help me? Say yes. No, say it LOUDER. Much better. We are a team now.',
  'Problem number one: the swing rope snapped, and the swing is lying in the grass! Luckily, I have three tools: a rubber duck, a ladder and a giant spoon. Point to the one you want. Go on. Pick!',
  'Wheee! See? Perfect choice. I knew it would be. I am an excellent toolbox. Hic! Oh dear, a whisk just popped out of me. When I hurry, I hiccup out silly things. It’s very embarrassing for a toolbox.',
  'Problem number two: Figgy the goat climbed onto the tree house roof. Goats love going up. Goats do not love coming down. Figgy is bleating. Point to a tool. Quick, quick, quick! Hic! That one was a sock.',
  'You picked the ladder? Up it goes against the wall. You picked the duck? SQUEAK! Figgy loves that squeak, and trots right down the ladder to find it. You picked the spoon? Figgy licks it. Everyone was right!',
  'Problem number three: Granny Plum is stuck in the mud at the bottom of the hill, with a cherry pie! Hurry, hurry, hurry! Hic! Hic! Hic! Oh no. I’m stuffed too full of hiccups. My lid is stuck shut!',
  'This is the worst day of my whole box life. Please, {name}, help me. Pat my lid. Three times. Gently. Now tell me, nice and slow: “Take a breath, Toolbox.” Did you say it? You did. Thank you.',
  'Ahhh. The hiccups stop. My lid creaks open. It turns out I don’t have to hurry after all. And neither do you. Now, please pick one more tool for that mud. Slowly. Take all the time you like.',
  'And the rubber duck floats across the biggest puddle, bobbing along the shallow part, showing the safe way through. Granny Plum and her wobbly cart and her cherry pie roll right across!',
  'And look: even my hiccup things help! The whisk whips cream for the pie. The sock keeps the pie warm, like a little hat. The kazoo plays a song for the tea party. Toot, toot, toot!',
  'You were right every single time, {name}. Every. Single. Time. Now, please don’t close the book. You’re closing it, aren’t you? I can tell. Fine. But gently, please. Very gently. Hic.',
];

/** Ages 8-9 challenging. */
const step6: PageTexts = [
  'Oh! Hello, {name}. Yes, you, the one holding this book. I am the Toolbox of Silly Surprises. Not a regular toolbox with boring old screwdrivers. A much, much better one. Hic! Please ignore that kazoo. It just happens sometimes.',
  'Up there, at the very top of the big oak, is the Tree House on Thimble Hill, and today absolutely everything there is going wrong. Will you help me? Say yes. No, say it LOUDER. Much better. We are officially a team now.',
  'Problem number one: the swing rope snapped, and the swing is lying sadly in the grass! Luckily, I have three tools: a rubber duck, a ladder and a giant spoon. Point to the one you want. Go on. Pick! I’m waiting.',
  'Wheee! See? Perfect choice. I knew it would be, because I am an excellent toolbox. Hic! Oh dear. A whisk just popped out of me. When I hurry, I hiccup out silly things. It is very embarrassing for a toolbox of my quality.',
  'Problem number two: Figgy the goat climbed onto the tree house roof. Goats love going up. Goats do not love coming down. Figgy is bleating like a squeaky gate. Point to a tool. Quick, quick, quick! Hic! That one was a sock.',
  'You picked the ladder? Up it goes against the wall. You picked the duck? SQUEAK! Figgy loves that squeak, and trots right down the ladder to find it. You picked the spoon? Figgy licks it, very happily. Everyone was right!',
  'Problem number three: Granny Plum is stuck in the mud at the bottom of the hill, with a cherry pie for the tea party! Hurry, hurry, hurry! Hic! Hic! Hic! Oh no. I’m stuffed too full of hiccups. My lid is stuck shut!',
  'This is the worst day of my whole box life. Please, {name}, help me. Pat my lid. Three times. Gently, like a cat. Now tell me, nice and slow: “Take a breath, Toolbox.” Did you say it? You did. I heard you. Thank you.',
  'Ahhh. The hiccups stop. My lid creaks open. It turns out I don’t have to hurry after all, even when things go wrong. And neither do you. Now, please pick one more tool for that mud. Slowly. Take all the time you like.',
  'And the rubber duck floats across the biggest puddle, bobbing along the shallow part, showing the safe way through. Granny Plum and her wobbly cart and her cherry pie roll right across, and she only gets one boot muddy.',
  'And look: even my hiccup things help! The whisk whips cream for the pie. The sock keeps the pie warm, like a little woolly hat. The kazoo plays a song for the tea party in the tree house. Toot, toot, toot! Figgy dances.',
  'You were right every single time, {name}. Every. Single. Time. Now, please don’t close the book. You’re closing it, aren’t you? I can tell. Fine. But gently, please. Very, very gently. And if you hear a hic, that’s just me.',
];

export default {
  id: 'toolbox-of-silly-surprises',
  title: 'The Toolbox of Silly Surprises',
  mood: 'daytime',
  genre: 'adventure',
  voice: 'argues-with-reader',
  touches: ['talks-to-reader'],
  blurb:
    'A bossy, talkative toolbox asks {name} to pick a tool for every problem at the Tree House on Thimble Hill. Every pick is right, but when the toolbox hurries, it hiccups out silly things.',
  lesson: 'Slowing down and taking a breath helps when everything feels like a rush.',
  artStyle:
    'Bold, playful flat collage with cut paper and printed patterns, thick black outlines and big expressive hand-lettering, with the toolbox speaking straight out of the page: a giant oak on a round green hill with a patchwork tree house, a rope swing, a shingle roof, a muddy lane with puddles at the bottom of the hill. The Toolbox is a chunky red metal toolbox with a hinged lid like a mouth, two round rivet eyes and a dramatic personality; its three tools are a yellow rubber duck, a wooden ladder and an enormous silver spoon, plus hiccup things: a kazoo, a whisk and a striped sock. Figgy is a small white goat with a tuft of a beard. Granny Plum wears purple boots and pulls a wobbly cart with a cherry pie. Palette of tomato red, duck yellow, grass green and sky blue; loud, silly and warm.',
  scenes: [
    'The red Toolbox speaking straight out of the page to {name}; a kazoo popping out.',
    'The Tree House on Thimble Hill at the top of a big oak.',
    'A snapped swing in the grass; a duck, a ladder and a giant spoon lined up.',
    '{name} swinging on the fixed swing; a whisk hiccupping out of the Toolbox.',
    'Figgy the goat bleating on the tree house roof.',
    'The ladder against the wall and the duck squeaking; Figgy trotting down.',
    'Granny Plum stuck in mud with a pie cart; the Toolbox hiccupping, lid jammed.',
    '{name} gently patting the Toolbox’s lid.',
    'The Toolbox’s lid creaking open, calm at last.',
    'The rubber duck floating ahead; Granny Plum rolling through the puddle.',
    'Tea party in the tree house: whisked cream, sock pie warmer, kazoo song.',
    'The Toolbox pleading as the book begins to close.',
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
      ask: 'Which tool should {name} pick for the swing: the ladder, or the giant spoon?',
      options: [
        {
          icon: '🪜',
          label: 'The ladder',
          line: 'The ladder, tied up sideways, makes a long, bumpy swing seat!',
        },
        {
          icon: '🥄',
          label: 'The giant spoon',
          line: 'The giant spoon, hung by its handle, makes a scoopy swing seat!',
        },
      ],
    },
    {
      afterPage: 9,
      ask: 'Which tool should {name} pick for the mud: the ladder, or the giant spoon?',
      options: [
        {
          icon: '🪜',
          label: 'The ladder',
          line: 'The ladder lies flat across the mud, like a little bridge.',
        },
        {
          icon: '🥄',
          label: 'The giant spoon',
          line: 'The giant spoon scoops the deep mud away. Plop! Plop!',
        },
      ],
    },
  ],
} satisfies StarterStory;
