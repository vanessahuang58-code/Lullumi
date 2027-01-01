import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Lumi’s tail glows. Super-Glow!',
  '“I can do it all alone!”',
  'Zoom! No help, thanks.',
  'Flicker… The glow goes out!',
  'A little lost star. Boo hoo.',
  '“We’ll help,” says {name}.',
  'Map! Carry! Listen!',
  'Lumi knows the path.',
  'Help a friend. Flicker!',
  'Glow, glow, brighter!',
  'Home, little star!',
  'Team hug. Goodnight!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Lumi the fox is a superhero. Lumi’s tail glows in the dark! When someone is lost, Lumi lights the way home.',
  'But one day, Lumi says, “I’m the best hero of all. I don’t need help from anyone!”',
  'So Lumi goes to help people all alone. {name}, Nova, Dream and Luna want to come, too. “No, thanks!” says Lumi.',
  'Then Lumi’s tail starts to blink. On, off, on, off. Then it goes dark! “Oh no! My glow is gone!”',
  'That night, a little star named Twink is lost. Twink is crying. “I can’t find my way home! It’s too dark!”',
  '“I can’t help you,” says Lumi. “My tail doesn’t glow.” “You don’t have to do it alone,” says {name}. “We’ll all help!”',
  'So everyone helps. Nova the cat reads the map. Luna the wolf pup carries Twink. Dream the bunny listens for Twink’s family.',
  'Now they have to walk through the dark woods. “I know the way!” says Lumi. “Come with me!”',
  'There’s a big log on the path. Lumi helps Dream get over it. And look! Lumi’s tail blinks a little!',
  'Then Luna helps Lumi up a hill. Now the tail glows more! When friends help each other, the glow gets brighter and brighter.',
  'At last, Twink is home! Twink’s family is so happy. And now Lumi’s tail is as bright as the sun!',
  '“I’m sorry I went without you,” says Lumi. “It’s better when we help each other.” They all have a big hug. Goodnight!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Lumi the fox has a superpower called Super-Glow. Lumi’s tail lights up to show lost friends the way home.',
  'But one day, Lumi gets a big idea. “I’m the best hero in Star City. I don’t need any help from anyone!”',
  'Lumi zooms off alone to every rescue. “No thanks! I’ve got it!” says Lumi, even when {name}, Nova, Dream and Luna want to help.',
  'Then something strange happens. Lumi’s tail flickers, fizzles and goes dark. “Oh no! My Super-Glow is gone!”',
  'That night, a tiny lost star called Twink is crying in the dark. “I can’t find my way home to the Star Nest!”',
  'Lumi wants to hide. “I can’t help without my glow.” {name} says, “You don’t have to do it alone. We’ll all help.”',
  'Nova reads the star map. Luna carries Twink gently. Dream’s long ears listen for Twink’s family singing far away.',
  'And Lumi knows the secret path through the Whispering Woods. “This way, everybody! Follow me!”',
  'Lumi helps Dream over a mossy log, and Luna helps Lumi up a hill. Lumi’s tail flickers, just a tiny bit.',
  'Every time Lumi helps a friend or lets a friend help, the glow grows brighter. Flicker, glimmer, GLOW! Now Lumi understands. Super-Glow runs on friendship, and Lumi had been all alone!',
  'At the Star Nest, Twink’s family cheers. Lumi’s tail shines brighter than ever. “Super-Glow is a team power!”',
  '“I’m sorry I ran off without you,” says Lumi. “Heroes are better together.” Big team hug. Goodnight!',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Lumi the fox has a very special superpower called Super-Glow. When anyone in Star City is lost in the dark, Lumi’s tail lights up like a lantern and shows them the way home.',
  'But one day, Lumi gets a big, puffed-up idea. “I’m the best hero in all of Star City. I can do everything by myself. I don’t need any help from anyone!”',
  'So Lumi zooms off alone to every rescue. “No thanks! I’ve got it!” says Lumi, again and again, even when {name}, Nova, Dream and Luna offer to help. The friends feel a little left out.',
  'Then something strange happens. In the middle of a rescue, Lumi’s tail flickers, fizzles and goes completely dark. “Oh no!” cries Lumi. “My Super-Glow is gone!”',
  'That very night, they hear crying. A tiny lost star called Twink has fallen out of the sky. “I can’t find my way home to the Star Nest,” Twink sobs, “and it’s so dark!”',
  'Lumi wants to curl up and hide. “I can’t help without my glow.” But {name} kneels down. “You don’t have to do it alone, Lumi. That’s what friends are for. We’ll all help, together.”',
  'So everyone helps in their own way. Nova reads the star map. Luna carries Twink gently in her big paws. Dream lifts her long ears to listen for Twink’s family, singing far away.',
  'And Lumi remembers something useful. “I know the secret path through the Whispering Woods! This way, everybody! Follow me!”',
  'Along the path, Lumi helps Dream climb over a mossy log, and Luna helps Lumi up a steep hill. And look! Lumi’s tail gives a tiny flicker of light.',
  'Every time Lumi helps a friend, or lets a friend help, the glow grows a little brighter. Flicker. Glimmer. Shimmer. GLOW!',
  'At last they reach the Star Nest, and Twink’s family cheers and twinkles. Lumi’s tail shines brighter than it ever has before. “Now I get it,” says Lumi. “Super-Glow is a team power!”',
  'Lumi turns to the friends. “I’m sorry I ran off without you. Heroes are so much better together.” And they all share the biggest, warmest team hug in Star City. Goodnight!',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Lumi the fox has a very special superpower called Super-Glow. When anyone in Star City is lost in the dark, Lumi’s tail lights up like a golden lantern and shows them the way safely home.',
  'But one day, Lumi gets a big, puffed-up idea. “I’m the best hero in all of Star City. I can do everything by myself. I don’t need any help from anyone, ever!”',
  'So Lumi zooms off alone to every rescue. “No thanks! I’ve got it!” says Lumi, again and again, even when {name}, Nova, Dream and Luna offer to help. The friends feel a little left out and a little sad.',
  'Then something strange happens. In the middle of a rescue, Lumi’s tail flickers, fizzles and goes completely dark, like a lamp with no bulb. “Oh no!” cries Lumi. “My Super-Glow is gone!”',
  'That very night, they hear crying. A tiny lost star called Twink has tumbled out of the sky. “I can’t find my way home to the Star Nest,” Twink sobs, “and it’s so very dark down here!”',
  'Lumi wants to curl up and hide. “I can’t help without my glow.” But {name} kneels down beside Lumi. “You don’t have to do it alone, Lumi. That’s what friends are for. We’ll all help, together.”',
  'So everyone helps in their own way. Nova reads the star map with her clever green eyes. Luna carries Twink gently in her big paws. Dream lifts her long ears to listen for Twink’s family, singing far away.',
  'And Lumi remembers something useful. “I know the secret path through the Whispering Woods! I’ve walked it a hundred times. This way, everybody! Follow me!”',
  'Along the path, Lumi helps Dream climb over a mossy log, and Luna helps Lumi up a steep, slippery hill. And look! Lumi’s tail gives a tiny flicker of light.',
  'Every time Lumi helps a friend, or lets a friend help, the glow grows a little brighter. Flicker. Glimmer. Shimmer. GLOW! Soon the whole path is lit up gold.',
  'At last they reach the Star Nest, and Twink’s family cheers and twinkles. Lumi’s tail shines brighter than it ever has before. “Now I understand,” says Lumi. “Super-Glow is a team power!”',
  'Lumi turns to the friends. “I’m sorry I ran off without you. Heroes are so much better together.” And they all share the biggest, warmest team hug in Star City, with Twink in the middle. Goodnight!',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'Lumi the fox has a very special superpower called Super-Glow. When anyone in Star City is lost in the dark, Lumi’s tail lights up like a golden lantern and shows them the way safely home, step by step.',
  'But one day, after a big rescue and a lot of cheering, Lumi gets a big, puffed-up idea. “I’m the best hero in all of Star City. I can do everything by myself. I don’t need any help from anyone, ever!”',
  'So Lumi zooms off alone to every rescue. “No thanks! I’ve got it!” says Lumi, again and again, even when {name}, Nova, Dream and Luna offer to help. The friends feel a little left out and a little sad.',
  'Then something strange happens. In the middle of a rescue, Lumi’s tail flickers, fizzles and goes completely dark, like a lamp with no bulb. “Oh no!” cries Lumi, spinning around to look. “My Super-Glow is gone!”',
  'That very night, they hear crying. A tiny lost star called Twink has tumbled out of the sky and landed in the long grass. “I can’t find my way home to the Star Nest,” Twink sobs, “and it’s so very dark down here!”',
  'Lumi wants to curl up and hide. “I can’t help without my glow.” But {name} kneels down beside Lumi. “You don’t have to do it alone, Lumi. That’s what friends are for. We’ll all help, together, the way a team does.”',
  'So everyone helps in their own way. Nova reads the star map with her clever green eyes. Luna carries Twink gently in her big, soft paws. Dream lifts her long ears to listen for Twink’s family, singing very far away.',
  'And Lumi remembers something useful, something nobody else knows. “I know the secret path through the Whispering Woods! I’ve walked it a hundred times. This way, everybody! Follow me!”',
  'Along the path, Lumi helps Dream climb over a mossy log, and Luna helps Lumi up a steep, slippery hill. And look! Lumi’s tail gives a tiny flicker of light, like the first star of the evening.',
  'Every time Lumi helps a friend, or lets a friend help, the glow grows a little brighter. Flicker. Glimmer. Shimmer. GLOW! Soon the whole path through the Whispering Woods is lit up gold.',
  'At last they reach the Star Nest, and Twink’s family cheers and twinkles and spins with joy. Lumi’s tail shines brighter than it ever has before. “Now I understand,” says Lumi. “Super-Glow is a team power!”',
  'Lumi turns to the friends. “I’m sorry I ran off without you. Heroes are so much better together.” And they all share the biggest, warmest team hug in Star City, with Twink twinkling happily in the middle. Goodnight!',
];

export default {
  id: 'lumi-and-the-lost-super-glow',
  title: 'Lumi and the Lost Super-Glow',
  mood: 'bedtime',
  genre: 'heroes',
  blurb:
    'Lumi decides to be a hero all alone, until the Super-Glow fizzles out on the very night a tiny lost star needs help, and {name} shows Lumi what real superpowers are made of.',
  lesson: 'It’s brave to ask for help, and we shine brightest when we work together.',
  artStyle:
    'Soft, glowing galaxy picture-book art in watercolor and gouache with a touch of comic-book fun: Star City’s rounded towers at dusk, a dark but friendly Whispering Woods with mossy logs and fireflies, a golden glowing fox tail that lights the path, a tiny round star with a sweet face, a Star Nest of twinkling stars in the treetops, warm golds against deep indigo, calm and heartwarming, never scary. Lumi is a small orange fox with a tiny cape and a tail that can glow; Dream a white bunny with long ears; Nova a fluffy grey cat with green eyes; Luna a small grey wolf pup with a glowing gold star on her head. The child wears a hero cape.',
  scenes: [
    'Lumi in a tiny cape, tail glowing like a lantern, guiding a lost traveler home through Star City.',
    'Lumi standing tall and proud on a rooftop; the friends behind.',
    'Lumi zooming off alone; the child, Nova, Dream and Luna reaching out to help, left behind.',
    'Lumi’s tail flickering and going dark; Lumi looking shocked.',
    'Twink, a tiny round lost star, crying in the long grass at night.',
    'The child kneeling beside a sad Lumi; the friends gathering round.',
    'Nova reading a star map, Luna carrying Twink, Dream’s ears lifted to listen.',
    'Lumi pointing the way into the Whispering Woods.',
    'Lumi helping Dream over a mossy log and Luna helping Lumi up a hill; a first flicker of light.',
    'Lumi’s tail glowing brighter and brighter, lighting up the forest path gold.',
    'The Star Nest of twinkling stars in the treetops; Twink’s family cheering; Lumi shining.',
    'A big team hug with Twink in the middle; the child yawning.',
  ],
  text: {
    '2-3': { simple: step1, harder: step2, challenging: step3 },
    '4-5': { simple: step2, harder: step3, challenging: step4 },
    '6-7': { simple: step3, harder: step4, challenging: step5 },
    '8-9': { simple: step4, harder: step5, challenging: step6 },
  },
  choices: [
    {
      afterPage: 5,
      ask: 'How should {name} comfort little Twink: with a gentle hug, or by saying, “Don’t worry, we’ll get you home”?',
      options: [
        {
          icon: '🤗',
          label: 'A gentle hug',
          line: '{name} gives Twink a gentle hug. Twink stops crying and gives a tiny, hopeful twinkle.',
        },
        {
          icon: '💬',
          label: '“We’ll get you home”',
          line: '“Don’t worry, Twink,” says {name}. “We’ll get you home.” Twink gives a tiny, hopeful twinkle.',
        },
      ],
    },
    {
      afterPage: 9,
      ask: 'What should {name} and the friends sing as they walk through the woods: a stompy marching song, or a soft twinkle song?',
      options: [
        {
          icon: '🥁',
          label: 'Marching song',
          line: '{name} starts a stompy marching song. Left, right, left, right, everyone marches along.',
        },
        {
          icon: '✨',
          label: 'Twinkle song',
          line: '{name} starts a soft twinkle song, and Twink hums along in a tiny, tinkly voice.',
        },
      ],
    },
  ],
} satisfies StarterStory;
