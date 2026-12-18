import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  '“Breakfast? Where are you?”',
  'Scratch, scratch… CLINK!',
  '“We’re RICH!” “Can I eat it?”',
  'Grumble: “Cock-a-doodle-FOOD!”',
  '“A pink queen!” “A hungry rooster.”',
  '“A castle!” “A corn castle?”',
  'Plop! Into the socks.',
  '“What’s it FOR?”',
  '{name} sees a dark lantern.',
  '“But it’s OUR treasure!”',
  'Click! Glow!',
  '“Hello, breakfast!”',
  '“I’m FABULOUS!” Splash!',
  '“Corn is my treasure.”',
  'Breakfast first!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Alfonso the rooster looks for breakfast. “Where are you, breakfast?”',
  'Scratch, scratch, CLINK! A big red jewel! “Not breakfast.”',
  '“We’re RICH!” says Apricotta the duck. “Can you eat rich?” “No.”',
  'Apricotta makes it a pillow. “Comfy?” “Like a doorknob.”',
  '“Look, a pink queen!” says Apricotta. “I see a hungry rooster.”',
  '“Let’s swap it for a castle!” “A castle made of corn?”',
  'At the market, Apricotta curtsies and tips into the socks.',
  '“Pretty! But what’s it FOR?” “Cock-a-doodle-FOOD!”',
  '{name} sees a dark lantern with a jewel-shaped hole.',
  '“But it’s OUR treasure!” “We can’t even use it.”',
  'Apricotta sighs. Click! The lantern glows rosy red.',
  'The mouse gives Alfonso a sack of corn. “Hello, breakfast!”',
  'In the rosy light, Apricotta glows pink. “I’m FABULOUS!”',
  '“A treasure is only treasure if you can use it.”',
  'The pals sit under the lantern. “But breakfast first.”',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Alfonso Scratchwell, a scrawny red rooster, is always cross before breakfast. “Morning, breakfast,” he mutters to the dirt. “Where are you?”',
  'Scratch, scratch, CLINK! A shiny red jewel, as big as a plum, winks up at him. “Hmm. That is not breakfast.”',
  'Apricotta Dabbleford the duck waddles over fast. “A JEWEL! Darling, we’re RICH!” “Can you eat rich?” “…No.” “Then I’m not interested.”',
  '“It could be a pillow!” says Apricotta. “Comfy?” “Like a doorknob.” Then his tummy rumbles: “Cock-a-doodle-FOOOOD!”',
  'Apricotta looks into the jewel. “Look, a tiny pink queen!” Alfonso looks. “I see a squashed, hungry rooster.”',
  '“Let’s swap it at Puddlefair Market tonight! We could get a castle!” Alfonso perks up. “A castle made of corn?”',
  'At the market, Apricotta curtsies to the tortoise and tips into the socks. “One castle, please.” “I only sell socks, dear.”',
  'The baker says, “Pretty! But I can’t bake with it.” And Alfonso’s tummy shouts, “Cock-a-doodle-FOOOOD!”',
  'Then {name} spots the big lantern over the gate. It’s dark, with an empty plum-shaped hole. “No red glass, no glow,” sighs a mouse.',
  'Apricotta hugs the jewel. “But it’s OUR treasure!” “Is it?” says Alfonso. “We can’t eat it, sleep on it or swap it.”',
  'Apricotta sighs. “Oh, all right, darling.” Clarabelle the mouse clicks it in, and the lantern glows rosy red.',
  '“Thank you!” squeaks Clarabelle, and gives Alfonso a whole sack of corn. “Hello, breakfast. I’ve been looking for you.”',
  '“Now I’ve got no jewel,” sighs Apricotta. But {name} points at a puddle. In the rosy light, Apricotta glows pink! “Darling, I’m FABULOUS!”',
  '“See?” says Alfonso, munching. “A jewel is only a treasure if you can use it. Mine is corn.” “Mine is this light!”',
  'Every evening, the two pals sit under the rosy lantern. “Same time tomorrow, darling?” “Fine. But breakfast first.”',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Dawn at Crookleg Farm. Alfonso Scratchwell, a scrawny red rooster with a floppy comb, is always cross before breakfast. “Morning, breakfast,” he mutters to the dirt. “Where are you hiding?”',
  'Scratch, scratch, scratch. CLINK. Something red and shiny, as big as a plum, is winking at him from the mud. “Hmm,” says Alfonso. “That is not breakfast.”',
  'Apricotta Dabbleford, a round white duck in a pink feather boa, waddles over at top speed. “A JEWEL! Alfonso, darling, we’re RICH!” “Can you eat rich?” “…No.” “Then I’m not interested.”',
  '“Think what it can do!” Apricotta tucks it under his head like a pillow. “Comfy?” “Like sleeping on a doorknob.” Then his tummy rumbles: “Cock-a-doodle-FOOOOD!”',
  'Apricotta admires herself in the jewel. “Look, darling. A tiny pink queen.” Alfonso looks. “I see a squashed, hungry rooster.” “You always say that.” “I always am.”',
  '“Let’s swap it at Puddlefair Market tonight!” says Apricotta. “We could get a castle!” Alfonso perks up. “Anything? Like… corn?” “Like a CASTLE.” “A castle made of corn?”',
  'The market glows under three moons. Apricotta curtsies to Mrs Hempshaw the tortoise and tips headfirst into a basket of socks. “One castle, please.” “I only sell socks, dear.”',
  'Everyone has a look. The baker says, “Lovely! But I can’t bake with it.” The bean badger says, “Pretty! But what’s it for?” And Alfonso’s tummy says, “Cock-a-doodle-FOOOOD!”',
  'Then {name} spots something. The lantern over the market gate is dark, with an empty, plum-shaped hole. Underneath, a little mouse with a ladder sighs. “No red glass, no glow tonight.”',
  'Apricotta hugs the jewel. “But it’s OUR treasure!” Alfonso shrugs. “Is it? We can’t eat it, sleep on it or swap it. To us, it’s a shiny pebble.” “A FANCY pebble.”',
  'Apricotta is quiet for a long moment. “Oh, all right, darling.” Clarabelle the mouse climbs up and clicks the jewel in. The lantern blooms with a warm, rosy glow.',
  '“Thank you!” squeaks Clarabelle. “It fell out in the last storm. Take this!” She gives Alfonso a whole sack of corn. He gasps. “Hello, breakfast. I’ve been looking everywhere for you.”',
  '“Now I haven’t got a jewel,” sighs Apricotta. But {name} points at the puddle. In the rosy light, every white feather glows pink. “Darling. I’m FABULOUS.” She curtsies. Splash.',
  '“See?” says Alfonso, munching. “A jewel is only a treasure if it’s useful to you. For Clarabelle, it’s a light. For me, it’s corn.” “And for me,” says Apricotta, “it’s this glow.”',
  'Every evening, the two pals sit under the rosy lantern. Alfonso eats. Apricotta glows. “Same time tomorrow, darling?” “Fine,” says Alfonso. “But breakfast first.” His tummy agrees: “Cock-a-doodle-YES.”',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Dawn at Crookleg Farm. Alfonso Scratchwell, a scrawny red rooster with a floppy comb, is looking for breakfast, and before breakfast he is always cross. “Morning, breakfast,” he mutters to the dirt. “Where are you hiding?”',
  'Scratch, scratch, scratch. CLINK. Alfonso peers down. Something red and shiny, as big as a plum, is winking at him from the mud. “Hmm,” he says. “That is definitely not breakfast.”',
  'Apricotta Dabbleford, a round white duck in a pink feather boa, comes waddling over at top speed. “A JEWEL! Alfonso, darling, we’re RICH!” “Can you eat rich?” “…No.” “Then I’m not interested.”',
  '“Think what it can do!” says Apricotta. “Fine. Show me.” She tucks it under his head like a pillow. “Comfy?” “Like sleeping on a doorknob.” Then his tummy rumbles: “Cock-a-doodle-FOOOOD!”',
  'Apricotta holds the jewel up and admires her reflection. “Look, darling. A tiny pink queen.” Alfonso looks. “I see a squashed, hungry rooster.” “You always say that.” “I am always a squashed, hungry rooster.”',
  '“Let’s swap it at Puddlefair Market tonight!” says Apricotta. “We could get anything! A castle! A boat!” Alfonso perks up. “Anything? Like… corn?” “Like a CASTLE, Alfonso.” “A castle made of corn?”',
  'The market glows under three moons. Apricotta curtsies grandly to Mrs Hempshaw the tortoise and tips headfirst into a basket of socks. “One castle, please.” “I only sell socks, dear.” “Oh.”',
  'Everyone has a look. The baker says, “Lovely! But I can’t bake with it.” The bean badger says, “Pretty! But what’s it for?” And Alfonso’s tummy, louder than ever: “Cock-a-doodle-FOOOOD!”',
  'Then {name} spots something. The big lantern over the market gate is dark, and it has an empty, plum-shaped hole. Underneath, a little mouse with a ladder sighs. “No red glass, no glow tonight.”',
  'Apricotta hugs the jewel. “But it’s OUR treasure!” Alfonso shrugs. “Is it? I can’t eat it. You can’t sleep on it. Nobody will swap it. To us, it’s a shiny pebble.” “…A FANCY pebble.”',
  'Apricotta is quiet for a long moment. Then she sighs. “Oh, all right, darling.” Clarabelle Wickstraw the mouse climbs her ladder and clicks the jewel in. The lantern blooms with a warm, rosy glow.',
  '“Thank you!” squeaks Clarabelle. “It fell out in the last storm. Take this!” She hands Alfonso a whole sack of corn. He opens it and gasps. “Hello, breakfast. I’ve been looking everywhere for you.”',
  '“Now I haven’t got a jewel,” sighs Apricotta. But {name} points at the puddle. In the rosy light, every white feather glows pink. Apricotta gasps. “Darling. I’m FABULOUS.” She curtsies. She falls in. Still fabulous.',
  '“See?” says Alfonso, munching. “A jewel is only a treasure if it’s useful to you. For Clarabelle, it’s a light. For me, it’s corn.” “And for me,” says Apricotta, “it’s looking fabulous in this glow.”',
  'So every evening, the two pals sit under the rosy lantern. Alfonso eats. Apricotta glows. “Same time tomorrow, darling?” “Fine,” says Alfonso. “But breakfast first.” His tummy agrees: “Cock-a-doodle-YES.”',
];

/** Ages 8-9 challenging. */
const step6: PageTexts = [
  'Dawn at Crookleg Farm. Alfonso Scratchwell, a scrawny red rooster with a floppy comb, is looking for breakfast. He looks the way he always looks before breakfast: cross. “Morning, breakfast,” he mutters to the dirt. “Where are you hiding today?”',
  'Scratch, scratch, scratch. CLINK. Alfonso peers down. Something red and shiny, as big as a plum, is winking at him from the mud like it knows a secret. “Hmm,” he says. “That is definitely not breakfast.”',
  'Apricotta Dabbleford, a round white duck in a pink feather boa, comes waddling over at top speed, which is not very fast. “A JEWEL! Alfonso, darling, we’re RICH!” “Can you eat rich?” “…No.” “Then I’m not interested.”',
  '“Think what it can do!” says Apricotta. “Fine. Show me.” She tucks it under his head like a pillow. “Comfy?” “Like sleeping on a doorknob.” Then his tummy rumbles, loud enough to wake the pigs: “Cock-a-doodle-FOOOOD!”',
  'Apricotta holds the jewel up to the light and admires her reflection. “Look, darling. A tiny pink queen.” Alfonso looks. “I see a squashed, hungry rooster.” “You always say that.” “I am always a squashed, hungry rooster.”',
  '“Let’s swap it at Puddlefair Market tonight!” says Apricotta, flinging her boa. “We could get anything! A castle! A boat! A boat for the castle!” Alfonso perks up. “Anything? Like… corn?” “Like a CASTLE, Alfonso.” “A castle made of corn?”',
  'The market glows under three moons, all stripy awnings and little bells. Apricotta curtsies grandly to Mrs Hempshaw the tortoise and tips headfirst into a basket of socks. “One castle, please.” “I only sell socks, dear.” “Oh.”',
  'Everyone has a look. The baker says, “Lovely! But I can’t bake with it.” The bean badger says, “Pretty! But what’s it actually for?” And Alfonso’s tummy, louder than ever: “Cock-a-doodle-FOOOOD!” Apricotta hides her face in her boa.',
  'Then {name} spots something. The big lantern over the market gate is dark, and it has an empty, plum-shaped hole right in the middle. Underneath, a little mouse with a long ladder sighs. “No red glass, no glow tonight.”',
  'Apricotta hugs the jewel tight. “But it’s OUR treasure!” Alfonso shrugs. “Is it? I can’t eat it. You can’t sleep on it. Nobody will swap it for so much as a crumb. To us, it’s a shiny pebble.” “…A FANCY pebble.”',
  'Apricotta is quiet for a long, wobbly moment. Then she sighs. “Oh, all right, darling.” Clarabelle Wickstraw the mouse climbs her ladder and clicks the jewel into the hole. The lantern blooms with a warm, rosy glow over the whole market.',
  '“Thank you!” squeaks Clarabelle. “It fell out in the last storm, and I’ve searched for weeks. Take this!” She hands Alfonso a whole sack of corn. He opens it and gasps. “Hello, breakfast. I’ve been looking everywhere for you.”',
  '“Now I haven’t got a jewel,” sighs Apricotta. But {name} points at the puddle by the gate. In the rosy light, every white feather glows pink. Apricotta gasps. “Darling. I’m FABULOUS.” She curtsies. She falls into the puddle. Still fabulous.',
  '“See?” says Alfonso, munching happily. “A jewel is only a treasure if it’s useful to you. For Clarabelle, it’s a light. For me, it’s a sack of corn.” “And for me,” says Apricotta, dripping, “it’s looking fabulous in this glow.”',
  'So every evening, the two pals sit under the rosy lantern at Puddlefair Market. Alfonso eats. Apricotta glows. “Same time tomorrow, darling?” “Fine,” says Alfonso. “But breakfast first.” His tummy agrees, quite politely for once: “Cock-a-doodle-YES.”',
];

export default {
  id: 'alfonso-scratchwell-would-rather-have-breakfast',
  title: 'Alfonso Scratchwell Would Rather Have Breakfast',
  mood: 'daytime',
  genre: 'fablesEnough',
  voice: 'pals-dialogue',
  touches: ['opposite-pals', 'grumpy-heart', 'silly-food'],
  source: { tale: 'The Cock and the Jewel', origin: 'Aesop’s Fables (Townsend no. 7)' },
  blurb:
    'A hungry, grumpy rooster digs up a giant jewel. His duck pal says they’re rich. He asks if you can eat rich. With {name}’s sharp eyes, the jewel finds the one place it’s truly useful, and everyone gets the treasure they really need.',
  lesson: 'A treasure is only a treasure if it’s useful to you, so value what you really need.',
  artStyle:
    'Bold, cheerful cut-paper collage with visible paper edges, painted textures and a few scraps of patterned paper, like a lively picture book made at a kitchen table. Palette: warm dawn yellows and straw, barn red, duck-egg blue, inky night navy for the market, and one glowing ruby red for the jewel and later the rosy lantern light that turns everything pink. Crookleg Farm has a crooked fence and a muddy yard; Puddlefair Market is a night market of stripy awnings and tiny bells under three small moons, with a big iron lantern over the gate. Alfonso Scratchwell is a scrawny, long-legged red rooster with a floppy comb that flops over one eye, knobbly knees and a permanently cross face until he eats; his tummy rumbles are drawn as little crowing letters. Apricotta Dabbleford is a round white duck with an orange bill and a long pink feather boa she flings about, always mid-curtsy or mid-topple. Clarabelle Wickstraw is a tiny brown mouse lamplighter with a long ladder and a striped apron. Mrs Hempshaw is a slow tortoise with a stall of colourful socks. The jewel is a plum-sized ruby, the same shape in every picture as the hole in the lantern.',
  scenes: [
    'Dawn in a muddy farmyard: cross Alfonso with his floppy comb glaring at the dirt.',
    'Alfonso’s claw mid-scratch; a plum-sized red jewel winking in the mud; CLINK in paper letters.',
    'Apricotta waddling at full speed with her boa flying; Alfonso looking deeply unimpressed.',
    'Alfonso lying with his head on the jewel, eyes wide open; crowing tummy letters floating up.',
    'Apricotta gazing at her reflection in the jewel; in the jewel, a squashed rooster face.',
    'Apricotta dreaming in a thought bubble of a castle; Alfonso’s thought bubble shows a castle made of corn cobs.',
    'Night market under three moons: Apricotta upside down in a basket of socks, feet waving; Mrs Hempshaw blinking.',
    'Stallholders holding the jewel up, puzzled; Alfonso’s tummy letters shouting over everyone; Apricotta hiding in her boa.',
    'The child pointing at the dark lantern over the gate with an empty plum-shaped hole; Clarabelle the mouse sighing at the foot of her ladder.',
    'Apricotta hugging the jewel tight; Alfonso shrugging; the dark lantern looming above.',
    'Clarabelle at the top of the ladder clicking the jewel in; rosy light spilling over the whole market.',
    'Alfonso hugging an enormous sack of corn, eyes closed in bliss.',
    'Apricotta glowing pink in a puddle’s reflection, mid-curtsy, then splashing into the puddle; the child pointing.',
    'Alfonso munching corn and explaining; Apricotta dripping and beaming; Clarabelle waving from her ladder.',
    'The two pals side by side under the rosy lantern at night, Alfonso eating, Apricotta glowing pink.',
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
      ask: 'Apricotta wants to swap the jewel at the market. What should {name} do?',
      options: [
        { icon: '🏮', label: 'Off to market!', line: '“Off to Puddlefair Market!” says {name}.' },
        { icon: '🌽', label: 'Pack a snack', line: '{name} packs some corn, just in case.' },
      ],
    },
    {
      afterPage: 10,
      ask: 'The lantern needs the jewel. What should {name} say?',
      options: [
        { icon: '💡', label: 'Pop it in!', line: '“Let’s pop it in the lantern!” says {name}.' },
        {
          icon: '🦆',
          label: 'Ask Apricotta',
          line: '“What do you think, Apricotta?” asks {name}.',
        },
      ],
    },
  ],
} satisfies StarterStory;
