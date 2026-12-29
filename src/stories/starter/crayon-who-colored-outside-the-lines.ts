import type { PageTexts, StarterStory } from './types';

/** Ages 4-5 at the hardest level and ages 6-7 at the easiest share these words. */
const fourToFiveChallenging: PageTexts = [
  'In {name}’s crayon box live lots of crayons. Red, Yellow and Green always color neatly inside the lines. But Wiggles, the little purple crayon, always colors outside them, with zigzags and loops everywhere.',
  'When {name}, Lumi the fox and Dream the bunny color a picture, Wiggles tries super hard, tongue poking out. But wobble! Outside the lines again. Wiggles feels so embarrassed and rolls away under the sofa.',
  '{name} finds Wiggles under the sofa, next to a dust bunny. “I always make mistakes,” says Wiggles. “I’m a bad crayon.” {name} picks her up gently. “Everyone makes mistakes,” says {name}.',
  'Tomorrow is Grandma’s birthday, and they want to make her a giant picture of a castle. “I’ll be extra careful,” promises Wiggles. “I won’t make a single mistake.”',
  'Red colors the roof. Yellow colors the sun. Green colors the grass. Wiggles colors the door, very, very slowly. Then Dream sneezes. ACHOO! Wiggles slips, and a giant wobbly purple line zooms right across the picture!',
  'Everyone gasps. The picture is ruined! Wiggles cries little waxy tears. “I spoiled everything,” she sniffs. “I knew I would.”',
  'But {name} looks very closely at the wobbly line. The bumps look like scales. And the end curls up, just like a happy tail. “Wait!” says {name}. “This isn’t a mistake. It’s a dragon!”',
  '{name} adds two eyes and a smile. Wiggles adds loops for scales and wings. And now a friendly purple dragon curls around the castle! The other crayons color outside the lines too: swirly skies and polka-dot clouds!',
  'It’s the most wonderful picture anyone has ever made. When Grandma opens it, she laughs and claps. “A castle with a dragon! My favorite part is the dragon,” she says.',
  'Now Wiggles isn’t scared of mistakes. She calls them “beautiful oopses.” The picture hangs on Grandma’s fridge. And if you look very closely, {name}, the purple dragon is winking.',
];

/** Ages 6-7 at the middle level and ages 8-9 at the easiest share these words. */
const sixToSevenHarder: PageTexts = [
  'In {name}’s crayon box live lots and lots of crayons. Red, Yellow and Green always color neatly inside the lines. But Wiggles, the little purple crayon, always colors outside them, with zigzags and loops and curls everywhere.',
  'When {name}, Lumi the fox and Dream the bunny color a picture, Wiggles tries super hard, with her tongue poking out. But wobble! Outside the lines again. Wiggles feels so embarrassed that she rolls away under the sofa.',
  '{name} finds Wiggles under the sofa, next to a fluffy dust bunny. “I always make mistakes,” says Wiggles sadly. “I’m a bad crayon.” {name} picks her up gently. “Everyone makes mistakes,” says {name}.',
  'Tomorrow is Grandma’s birthday, and they want to make her a giant picture of a castle. “I’ll be extra, extra careful,” promises Wiggles. “I won’t make a single mistake. Not one.”',
  'Red colors the roof. Yellow colors the sun. Green colors the grass. Wiggles colors the door, very, very slowly. Then Dream sneezes. ACHOO! Wiggles slips, and a giant wobbly purple line zooms right across the whole picture!',
  'Everyone gasps. The picture is ruined! Wiggles cries little waxy tears. “I spoiled everything,” she sniffs. “I knew I would. I always do.”',
  'But {name} looks very closely at the wobbly line. The bumps look a bit like scales. And the end curls up, just like a happy tail. “Wait!” says {name}. “This isn’t a mistake at all. It’s a dragon!”',
  '{name} adds two eyes and a smile. Wiggles adds loops for scales and two little wings. Now a friendly purple dragon curls around the castle! The other crayons color outside the lines too: swirly skies and polka-dot clouds!',
  'It’s the most wonderful picture anyone has ever made. When Grandma opens it, she laughs and claps her hands. “A castle with a dragon! My very favorite part is the dragon,” she says.',
  'Now Wiggles isn’t scared of mistakes anymore. She calls them “beautiful oopses.” The picture hangs on Grandma’s fridge. And if you look very closely, {name}, the purple dragon is winking.',
];

/** Ages 6-7 at the hardest level and ages 8-9 at the middle level share these words. */
const sixToSevenChallenging: PageTexts = [
  'In {name}’s crayon box live lots and lots of crayons, all in a neat row. Red, Yellow and Green always color perfectly inside the lines. But Wiggles, the little purple crayon, always colors outside them, with zigzags and loops and curls going everywhere.',
  'When {name}, Lumi the fox and Dream the bunny sit down to color a picture, Wiggles tries super hard, with her tongue poking out in concentration. But wobble! Outside the lines again. Wiggles feels so embarrassed that she rolls right off the table and under the sofa.',
  '{name} finds Wiggles under the sofa, next to a fluffy dust bunny and a lost raisin. “I always make mistakes,” says Wiggles sadly. “I’m a bad crayon.” {name} picks her up gently. “Everyone makes mistakes,” says {name}. “Even grown-ups.”',
  'Tomorrow is Grandma’s birthday, and they want to make her a giant picture of a castle, the biggest picture ever. “I’ll be extra, extra careful,” promises Wiggles. “I won’t make a single mistake. Not even one.”',
  'Red colors the pointy roof. Yellow colors the sun. Green colors the grass. Wiggles colors the castle door, very, very slowly. Then Dream’s nose twitches, and she sneezes. ACHOO! Wiggles slips, and a giant wobbly purple line zooms right across the whole picture!',
  'Everyone gasps. The picture is ruined! Wiggles cries little waxy purple tears. “I spoiled everything,” she sniffs. “I knew I would. I always do.” Even Lumi doesn’t know what to say.',
  'But {name} looks very closely at the wobbly line, tilting the paper this way and that. The bumps look a bit like scales. And the end curls up, just like a happy tail. “Wait!” says {name}. “This isn’t a mistake at all. It’s a dragon!”',
  '{name} adds two big eyes and a smile. Wiggles adds loops for scales and two little wings. And now a friendly purple dragon curls all around the castle! Then the other crayons color outside the lines too: swirly skies, polka-dot clouds and a stripy moon!',
  'It’s the most wonderful picture anyone has ever made. When Grandma opens it, she laughs and claps her hands. “A castle with a dragon! How marvelous. My very favorite part is the dragon,” she says.',
  'Now Wiggles isn’t scared of mistakes anymore. She calls them “beautiful oopses,” and sometimes she makes them on purpose. The picture hangs on Grandma’s fridge. And if you look very closely, {name}, the purple dragon is winking.',
];

export default {
  id: 'crayon-who-colored-outside-the-lines',
  title: 'The Crayon Who Colored Outside the Lines',
  mood: 'daytime',
  genre: 'feelings',
  blurb:
    'Wiggles the little purple crayon always colors outside the lines. When an ACHOO turns Grandma’s birthday picture into one giant wobble, you help Wiggles see something wonderful in it.',
  lesson:
    'Mistakes are part of making things. Look again, and an oops can turn into something beautiful.',
  artStyle:
    'Bright, playful picture-book art drawn in real crayon and wax textures with loose scribbly lines: a box of friendly crayon characters, a small purple crayon named Wiggles with a wobbly smile, neat coloring inside the lines next to joyful zigzags and loops, a dust bunny under a sofa, a giant castle drawing with a sun and grass, a huge wobbly purple line across it that becomes a friendly purple dragon curled around the castle, swirly skies and polka-dot clouds, a picture on a fridge. Crayon primaries with lots of purple on warm paper. Lumi is a small orange fox with a softly glowing tail, Dream a white bunny. Cheerful, kind and creative.',
  scenes: [
    'A crayon box: neat Red, Yellow and Green crayons, and Wiggles the little purple crayon with zigzags and loops all around her.',
    'The child, Lumi the orange fox and Dream the white bunny coloring; Wiggles going outside the lines and rolling away under the sofa.',
    'Under the sofa: Wiggles next to a dust bunny; the child gently picking her up.',
    'The friends starting a giant castle picture for Grandma; Wiggles promising to be careful.',
    'Crayons coloring the castle; Dream sneezing ACHOO and Wiggles zooming a giant wobbly purple line across the picture.',
    'Everyone gasping at the picture; Wiggles crying little waxy tears.',
    'The child tilting the paper, seeing the wobbly line curl up like a happy tail.',
    'The wobbly line turned into a friendly purple dragon around the castle, with swirly skies and polka-dot clouds.',
    'Grandma opening the picture, laughing and clapping.',
    'The castle-and-dragon picture on Grandma’s fridge; the purple dragon winking.',
  ],
  text: {
    '2-3': {
      simple: [
        'Wiggles goes wiggle!',
        'Oops! Hide!',
        'It’s okay.',
        'A castle!',
        'ACHOO! Zoom!',
        'Oh no!',
        'Look! A tail!',
        'A dragon!',
        'Grandma claps!',
        'A wink for {name}!',
      ],
      harder: [
        'Wiggles colors all wiggly.',
        'Oops! Wiggles hides.',
        '{name} says, “It’s okay.”',
        'They draw a big castle.',
        'ACHOO! A big wobbly line!',
        'Wiggles feels so sad.',
        '{name} sees a dragon’s tail!',
        'Now it’s a purple dragon!',
        'Grandma loves the dragon!',
        'Hooray for beautiful oopses!',
      ],
      challenging: [
        'Wiggles the purple crayon colors outside the lines.',
        'Oops, again! Wiggles hides under the sofa.',
        '{name} says, “Everyone makes mistakes.”',
        'They make Grandma a big castle picture.',
        'ACHOO! Dream sneezes. A giant wobbly line!',
        'Wiggles cries. “I spoiled it!”',
        '{name} looks closely. It’s a dragon’s tail!',
        'They draw a friendly purple dragon!',
        'Grandma says, “I love the dragon best!”',
        'Wiggles loves her beautiful oopses now, {name}!',
      ],
    },
    '4-5': {
      simple: [
        'Wiggles is a purple crayon. The other crayons color inside the lines. But Wiggles always goes outside them. Oops!',
        'Wiggles tries very hard. But wobble! It happens again. Wiggles feels bad and hides under the sofa.',
        '{name} finds her there. “I always make mistakes,” says Wiggles. “Everyone makes mistakes,” says {name}. “Come and color with us!”',
        'It’s Grandma’s birthday. So they make her a big picture of a castle. “I’ll be so careful,” says Wiggles.',
        'Wiggles colors very slowly. Then Dream sneezes. ACHOO! Wiggles jumps and makes a giant wobbly line right across the castle!',
        '“I messed up the picture!” says Wiggles. She cries little tears made of wax.',
        '{name} looks closely at the line. It’s bumpy, and one end curls up like a tail. “It looks like a dragon!” says {name}.',
        'So they give the line two eyes and two wings. Now it isn’t a mistake. It’s a purple dragon!',
        'Grandma loves her picture. “The dragon is the best part!” she says.',
        'Now when Wiggles makes a mistake, she calls it a “beautiful oops.” What can it turn into?',
      ],
      harder: [
        'Red, Yellow and Green color neatly inside the lines. But Wiggles the purple crayon always zigzags outside them!',
        'Wiggles tries super hard. But wobble! Outside again. Wiggles feels embarrassed and rolls under the sofa.',
        '{name} finds her by a dust bunny. “I always make mistakes,” says Wiggles. “Everyone does,” says {name}.',
        'For Grandma’s birthday, they make a giant castle picture. “I’ll be extra careful,” promises Wiggles. She holds on tight to her wobble.',
        'Wiggles colors the door very slowly. Then Dream sneezes. ACHOO! It makes Wiggles jump, and a giant wobbly purple line zooms right across the picture!',
        'Everyone gasps. Wiggles cries waxy tears. “I spoiled everything!”',
        'But {name} looks closely. The line has bumps like scales and curls up like a tail. “It’s a dragon!”',
        'They add eyes, wings and scales. Now it isn’t a mistake. It’s a purple dragon! Then all the crayons color outside the lines: swirly skies, spotty clouds!',
        'Grandma laughs and claps. “A castle with a dragon! The dragon is my favorite part!”',
        'Now Wiggles calls mistakes “beautiful oopses.” And on Grandma’s fridge, the dragon winks at {name}.',
      ],
      challenging: fourToFiveChallenging,
    },
    '6-7': {
      simple: fourToFiveChallenging,
      harder: sixToSevenHarder,
      challenging: sixToSevenChallenging,
    },
    '8-9': {
      simple: sixToSevenHarder,
      harder: sixToSevenChallenging,
      challenging: [
        'In {name}’s crayon box live lots and lots of crayons, all lined up in a tidy row. Red, Yellow and Green always color perfectly inside the lines, never a smudge. But Wiggles, the little purple crayon, always colors outside them, with zigzags and loops and curls going absolutely everywhere.',
        'When {name}, Lumi the fox and Dream the bunny sit down to color a picture, Wiggles tries super hard, with her tongue poking out in concentration. But wobble! Outside the lines again. Wiggles feels so embarrassed that she rolls right off the table, across the rug, and under the sofa.',
        '{name} finds Wiggles under the sofa, next to a fluffy dust bunny and a long-lost raisin. “I always make mistakes,” says Wiggles in a tiny voice. “I’m a bad crayon.” {name} picks her up gently. “Everyone makes mistakes,” says {name}. “Even grown-ups. Even really good artists.”',
        'Tomorrow is Grandma’s birthday, and they want to make her a giant picture of a castle, the biggest picture they’ve ever drawn. “I’ll be extra, extra careful,” promises Wiggles, standing up very straight. “I won’t make a single mistake. Not even one.”',
        'Red colors the pointy roof. Yellow colors a beaming sun. Green colors the grass. Wiggles colors the castle door, very, very slowly, barely breathing. Then Dream’s nose twitches, and twitches, and she sneezes. ACHOO! Wiggles slips, and a giant wobbly purple line zooms right across the whole picture!',
        'Everyone gasps. The picture is ruined! Wiggles cries little waxy purple tears that roll down the paper. “I spoiled everything,” she sniffs. “I knew I would. I always do.” Even Lumi, who always knows what to say, doesn’t know what to say.',
        'But {name} looks very closely at the wobbly line, tilting the paper this way and that, like an art detective. The bumps look a bit like scales. And the end curls up, just like a happy tail. “Wait!” says {name}. “This isn’t a mistake at all. It’s a dragon!”',
        '{name} adds two big friendly eyes and a smile. Wiggles adds loops for scales and two little wings. And now a friendly purple dragon curls all around the castle, as if guarding it! Then the other crayons color outside the lines too: swirly skies, polka-dot clouds and a stripy moon!',
        'It’s the most wonderful picture anyone has ever made, full of surprises in every corner. When Grandma opens it, she laughs and claps her hands. “A castle with a dragon! How marvelous. My very favorite part,” she says, tapping it, “is the dragon.”',
        'Now Wiggles isn’t scared of mistakes anymore. She calls them “beautiful oopses,” and sometimes she even makes them on purpose, just to see what they’ll become. The picture hangs on Grandma’s fridge. And if you look very closely, {name}, the purple dragon is winking.',
      ],
    },
  },
  choices: [
    {
      afterPage: 3,
      ask: 'How should {name} help Wiggles feel better: draw a silly squiggle together, or give her a polish and a pep talk?',
      options: [
        {
          icon: '🌀',
          label: 'Draw a silly squiggle',
          line: '{name} and Wiggles draw the silliest squiggle ever. It looks like spaghetti. Wiggles giggles.',
        },
        {
          icon: '✨',
          label: 'A polish and pep talk',
          line: '{name} polishes Wiggles until she shines and says, “You’re a great crayon.” Wiggles beams.',
        },
      ],
    },
    {
      afterPage: 8,
      ask: 'What should {name} draw coming out of the dragon’s nose: rainbow fire, or sparkly bubbles?',
      options: [
        {
          icon: '🌈',
          label: 'Rainbow fire',
          line: '{name} draws rainbow fire, and every crayon gets to add its own color.',
        },
        {
          icon: '🫧',
          label: 'Sparkly bubbles',
          line: '{name} draws sparkly bubbles floating from the dragon’s nose. It looks very pleased.',
        },
      ],
    },
  ],
} satisfies StarterStory;
