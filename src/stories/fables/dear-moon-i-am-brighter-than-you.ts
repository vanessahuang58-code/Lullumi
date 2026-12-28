import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Dear Moon, I’m brightest!',
  'Dear Lamp, how lovely!',
  'Fill me up, {name}!',
  'Oops! Wrong letter.',
  'No nightie fits.',
  'Open the window!',
  'LOOK AT ME!',
  'Whoo… out!',
  'Dear {name}, don’t worry.',
  'Shine, and hush.',
  'Sorry, Moon.',
  'Brrr! Chilly!',
  'A cloud nightie?',
  'Click, click, knit!',
  'It fits!',
  'Glow low, Lionel.',
  'Goodnight, {name}.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Lionel is a lamp. He writes to the Moon. “Dear Moon, I’m the brightest light of all! I’m brighter than you! Love, Lionel.”',
  'The Moon writes back. “Dear Lionel, You ARE bright! I’m very thin tonight. Only a little bit of me is showing. Love, Moon.”',
  '“I never get thin!” says Lionel. “I’m always the same! {name} fills me up with oil every night.”',
  'Oops! Lionel gets a letter that isn’t for him. “Dear Mother Night, I’m cold up here. Will you make me a nightgown? Love, Moon.”',
  '“Dear Moon, I can’t! You’re thin one week, and you’re round the next. Nothing will fit you! Love, Mother Night.”',
  '“Dear Moon, You always change. I never do! {name}, please open the window. I want the Moon to see me shine!”',
  '“Dear Moon, LOOK AT ME!” Lionel makes his flame bigger and bigger. It starts to wobble.',
  'Whoo! The wind blows in the window. It blows out Lionel’s flame! Now it’s all dark in the room.',
  '“Dear {name}, Don’t worry. I’ll shine in your window. Everyone gets dark sometimes. I do too! Love, Moon.”',
  '{name}’s grandad comes in and lights Lionel again. “You don’t have to tell everyone you’re bright,” he says. “Just shine. The stars do.”',
  '“Dear Moon, I’m sorry. I was showing off. The stars are bright, and they never say so. Love, Lionel.”',
  '“Dear Lionel, Thank you. That was so nice! But I’m still cold. Do you know what I can do? Love, Moon.”',
  '{name} has an idea! “Dear Mother Night, Can you knit a nightgown out of a cloud? Clouds can stretch! Love, {name}.”',
  '“Dear {name}, What a smart idea! I’m making it right now. Click, click go my needles! Love, Mother Night.”',
  '“It fits! When I’m thin, it’s small. When I’m round, it stretches! Now I’m warm. Love, Moon.”',
  '“{name}, please make my light small now,” says Lionel. “I don’t need to be the brightest.” He gives a soft little glow.',
  '“Goodnight, {name}. Goodnight, Lionel. Love, Moon.”',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  '“Dear Moon, I am the brightest light in the night. Brighter than you! Yours dazzlingly, Lionel Flickerwick, Lamp.” {name} flies it out as a paper plane.',
  'A letter floats down on a moonbeam. “Dear Lionel, how lovely! You ARE bright. I’m only a thin slice tonight. Love, Moon (thin).”',
  '“Dear Moon, thin! Ha! I am the same bright every night, because {name} fills me to the brim. Yours dazzlingly, Lionel, Champion Glower.”',
  'Oops! The Moon posts the wrong letter. “Dear Mother Night, I’m chilly up here. Please knit me a nightie. Love, Moon (half).”',
  'Then Mother Night’s answer comes too. “My darling, one week you’re thin, the next you’re round. No nightie could ever fit! Love, Mother Night.”',
  '“Dear Moon, you keep changing! I never change. I am the BEST light. Open the window, {name}, so the Moon can see me!”',
  'Lionel’s flame grows taller and wobblier. “Dear Moon, LOOK AT ME! Yours very dazzlingly, Lionel, Champion Glower, Never Changes.”',
  'Whoo! A puff of night wind blows in, and Lionel goes out. Dark. A tiny curl of smoke. {name} writes, “Dear Moon, Lionel went out.”',
  '“Dear {name}, don’t worry. I’ll shine in for a while. Everybody goes dim sometimes. I’m thin half the month! Love, Moon (rounder).”',
  'Grandad comes in and relights Lionel. A note hangs on the handle: “Dear Lionel, shine, and hush. The stars never need relighting. Love, Grandad.”',
  'Lionel looks at the stars, twinkling quietly. “Dear Moon, I’m sorry I boasted. The stars just shine. Love, Lionel (a bit smaller).”',
  '“Dear Lionel, thank you. That was a lovely letter. But I’m still chilly. Has anybody got an idea? Love, Moon (shivering).”',
  '{name} writes a letter. “Dear Mother Night, what about a nightie made of cloud? Clouds stretch thin, and clouds stretch round! Love, {name}.”',
  '“Dear {name}, what a clever idea! I’m knitting it now with my starlight needles. Click, click, click. Love, Mother Night.”',
  '“Dear everybody, it fits! Thin or round, it stretches with me. P.S. Lionel, you look lovely when you glow softly. Love, Moon (cosy).”',
  '“Dear Moon, goodnight. I’ve asked {name} to turn my wick down low, just right for one sleepy reader. Yours glowingly, Lionel, Lamp.”',
  'A last note lands on the pillow. “Goodnight, {name}. Shine, and hush. Love, Moon.” Lionel glows low. The stars twinkle. Sleep tight.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  '“Dear Moon, I am the brightest light in the whole night. Brighter than you, I should think! Yours dazzlingly, Lionel Flickerwick, Brightest Lamp in Dimmity Cottage.” {name} folds it into a paper plane and flies it out.',
  'A letter floats back down on a moonbeam. “Dear Lionel, how lovely! You ARE bright. I’m only a thin slice tonight, so I’m glad you’re shining. Love, Moon (thin).”',
  '“Dear Moon, thin! Ha! I am the same bright every single night, because {name} fills me right to the brim. Yours dazzlingly, Lionel Flickerwick, Brightest Lamp, Champion Glower.”',
  'Oops! The next letter isn’t for Lionel at all. “Dear Mother Night, I’m chilly up here. Please could you knit me a nightie? Love, your Moon (half).” Lionel snorts. “She can’t even post properly!”',
  'Then Mother Night’s answer lands on the windowsill too. “My darling Moon, I would knit you a hundred. But one week you’re thin as a fingernail, the next round as a plate. No nightie could fit!”',
  '“Dear Moon, I couldn’t help reading your post. You keep changing! I never change. A nightie would fit ME perfectly. I am the BEST light. {name}, open the window, so the Moon can see me!”',
  'Lionel’s flame grows taller and wobblier. His letters get bigger and bigger. “DEAR MOON, LOOK AT ME! Yours very dazzlingly, Lionel Flickerwick, Brightest Lamp, Champion Glower, Never Changes.”',
  'Whoo! A puff of night wind blows in from the sea, and Lionel goes out. Dark. Silence. A tiny curl of smoke. {name} writes by moonlight, “Dear Moon, Lionel went out.”',
  '“Dear {name}, don’t worry. I’ll shine in through the window for a while. Everybody goes dim sometimes. I’m thin for half of every month! Love, Moon (getting rounder).”',
  'Grandad comes in and gently relights Lionel. Next morning, a note is tied to the brass handle: “Dear Lionel, shine, and hush. The stars never need relighting. Love, Grandad.”',
  'Lionel looks at the stars, twinkling quietly. Nobody fills them up. They never boast. “Dear Moon, I’m sorry I boasted. The stars just shine. Love, Lionel (a bit smaller).”',
  '“Dear Lionel, thank you. That was a lovely letter. But I’m still chilly up here, and Mother is still puzzling. Has anybody got an idea? Love, Moon (shivering a little).”',
  '{name} writes a letter. “Dear Mother Night, what about a nightie made of cloud? Clouds can stretch thin, and clouds can stretch round. Love, {name}.”',
  '“Dear {name}, what a clever idea! I am knitting it now with my starlight needles. Click, click, click. It stretches thin and it stretches round! Love, Mother Night.”',
  '“Dear everybody, it fits! Thin or round, it stretches right along with me. Cosy at last! P.S. Lionel, you look lovely from up here when you glow softly. Love, Moon (snug).”',
  '“Dear Moon, goodnight. I’ve asked {name} to turn my wick down low, just enough light for one sleepy reader. Yours glowingly, Lionel Flickerwick, Lamp.” All the titles are crossed out.',
  'A last note drifts onto the pillow. “Goodnight, {name}. Shine, and hush. Love, Moon.” Lionel glows low and golden. The stars twinkle, never needing a thing. Sleep tight.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  '“Dear Moon, I am the brightest light in the whole night sky. Brighter than you, I should think! Yours dazzlingly, Lionel Flickerwick, Brightest Lamp in Dimmity Cottage.” {name} folds it into a paper plane and flies it out of the window.',
  'A letter floats back down on a moonbeam. “Dear Lionel, how lovely to hear from you! You ARE bright. I’m only a thin slice tonight, so I’m glad you’re shining down there. Love, Moon (thin).”',
  '“Dear Moon, thin! Ha! I am the same bright every single night, because {name} fills me right to the brim, and a little bit more. Yours dazzlingly, Lionel Flickerwick, Brightest Lamp, Champion Glower.”',
  'Oops! The next letter isn’t for Lionel at all. “Dear Mother Night, I’m chilly up here. Please could you knit me a nightie? Love, your Moon (half).” Lionel snorts. “She can’t even post properly!”',
  'Then Mother Night’s answer lands on the windowsill too. “My darling Moon, I would knit you a hundred nighties. But one week you’re thin as a fingernail, the next round as a dinner plate. No nightie could ever fit!”',
  '“Dear Moon, I couldn’t help reading your post. You keep changing! I never change. A nightie would fit ME perfectly. I am simply the BEST light.” Then Lionel calls, “{name}, open the window, so the Moon can see me!”',
  'Lionel’s flame grows taller and wobblier, full of all that extra oil. His letters get bigger and bigger. “DEAR MOON, LOOK AT ME! Yours very dazzlingly, Lionel Flickerwick, Brightest Lamp, Champion Glower, Never Changes.”',
  'Whoo! A little puff of night wind blows in from the sea, and Lionel goes out. Dark. Silence. One tiny curl of smoke. {name} writes by moonlight, “Dear Moon, Lionel went out. Love, {name}.”',
  '“Dear {name}, don’t worry. I’ll shine in through the window for a while. Everybody goes dim sometimes. Why, I’m thin for half of every month, and the sky doesn’t mind a bit! Love, Moon (getting rounder).”',
  'Grandad comes in, yawning, and gently relights Lionel. Next morning, a note is tied to the brass handle: “Dear Lionel, shine, and hush. The stars never need relighting. Love, Grandad.”',
  'Lionel looks out at the stars, twinkling quietly. Nobody fills them up. Nobody relights them. They never boast at all. “Dear Moon, I’m sorry I boasted. The stars just shine. Love, Lionel (a bit smaller).”',
  '“Dear Lionel, thank you. That was a very lovely letter. But I’m still chilly up here, and Mother is still puzzling over her knitting. Has anybody got an idea? Love, Moon (shivering a little).”',
  '{name} thinks hard, then writes a letter. “Dear Mother Night, what about a nightie made of cloud? Clouds can stretch thin, and clouds can stretch round. Love, {name}.”',
  '“Dear {name}, what a clever idea! I am knitting it right now with my starlight needles. Click, click, click. It stretches thin and it stretches round. Love, Mother Night (needles clicking).”',
  '“Dear everybody, it fits! Thin or round, it stretches right along with me. Cosy at last! P.S. Lionel, you look lovely from up here when you glow softly. Love, Moon (round and snug).”',
  '“Dear Moon, goodnight. I’ve asked {name} to turn my wick down low, just enough light for one sleepy reader. Yours glowingly, Lionel Flickerwick, Lamp.” All the long titles are neatly crossed out.',
  'A last note drifts onto the pillow. “Goodnight, {name}. Shine, and hush. Love, Moon.” Lionel glows low and golden. The Moon snuggles into her cloud. The stars twinkle on, never needing a thing. Sleep tight.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  '“Dear Moon, I am the brightest light in the whole night sky. Brighter than you, I should think! Yours dazzlingly, Lionel Flickerwick, Brightest Lamp in Dimmity Cottage.” {name} folds the letter into a paper plane and flies it out of the bedroom window, up towards the sky.',
  'A letter floats back down on a moonbeam, in silvery, curly handwriting. “Dear Lionel, how lovely to hear from you! You ARE bright. I’m only a thin slice tonight, so I’m glad you’re shining down there. Love, Moon (thin).”',
  '“Dear Moon, thin! Ha! I am exactly the same bright every single night, because {name} polishes my brass and fills me right to the brim, and a little bit more. Yours dazzlingly, Lionel Flickerwick, Brightest Lamp, Champion Glower.”',
  'Oops! The next letter isn’t for Lionel at all. “Dear Mother Night, I’m chilly up here. Please could you knit me a nightie? Love, your Moon (half).” Lionel snorts a little puff of smoke. “She can’t even post her letters properly!”',
  'Then Mother Night’s answer lands on the windowsill too, smelling of lavender. “My darling Moon, I would knit you a hundred nighties. But one week you’re thin as a fingernail, the next round as a dinner plate. No nightie could ever fit!”',
  '“Dear Moon, I couldn’t help reading your post. You keep changing! I never change. A nightie would fit ME perfectly. I am simply the BEST light there is.” Then Lionel calls, “{name}, open the window, so the Moon can see me properly!”',
  'Lionel’s flame grows taller and wobblier, fizzing with all that extra oil. His handwriting gets bigger and bigger. “DEAR MOON, LOOK AT ME! Yours very dazzlingly, Lionel Flickerwick, Brightest Lamp, Champion Glower, Never Changes, Never Ever.”',
  'Whoo! A little puff of night wind blows in from the sea, and Lionel goes out. Dark. Silence. One tiny curl of smoke, like a question mark. {name} writes by moonlight, in wobbly letters, “Dear Moon, Lionel went out. Love, {name}.”',
  '“Dear {name}, don’t worry. I’ll shine in through the window for a while. Everybody goes dim sometimes. Why, I’m thin for half of every month, and the sky doesn’t mind one bit. Love, Moon (getting rounder).”',
  'Grandad pads in, yawning in a dressing gown, and gently relights Lionel. Next morning, a note is tied to the brass handle with string: “Dear Lionel, shine, and hush. The stars never need relighting. Love, Grandad.”',
  'That night, Lionel looks out at the stars, twinkling quietly. Nobody fills them up. Nobody relights them. They never write a single boast. “Dear Moon, I’m sorry I boasted. The stars just shine. Love, Lionel (a bit smaller).”',
  '“Dear Lionel, thank you. That was a very lovely letter, and very brave. But I’m still chilly up here, and Mother is still puzzling over her knitting. Has anybody got an idea? Love, Moon (shivering a little).”',
  '{name} chews the end of a crayon and thinks very hard, then writes a letter. “Dear Mother Night, what about a nightie made of cloud? Clouds can stretch thin, and clouds can stretch round. Love, {name}.”',
  '“Dear {name}, what a clever, clever idea! I am knitting it right now with my starlight needles. Click, click, click. It stretches thin and it stretches round, and it is softer than anything. Love, Mother Night (needles clicking).”',
  '“Dear everybody, it fits! Thin or round, it stretches right along with me. I am cosy at last! P.S. Lionel, you look lovely from up here when you glow softly. Like a little star. Love, Moon (round and snug).”',
  '“Dear Moon, goodnight. I’ve asked {name} to turn my wick down low, just enough light for one sleepy reader and one last page. Yours glowingly, Lionel Flickerwick, Lamp.” All the long, fancy titles are neatly crossed out.',
  'A last note drifts down onto the pillow. “Goodnight, {name}. Shine, and hush. Love, Moon.” Lionel glows low and golden. The Moon snuggles into her cloud nightie. The stars twinkle on and on, never needing a thing. Sleep tight.',
];

export default {
  id: 'dear-moon-i-am-brighter-than-you',
  title: 'Dear Moon, I Am Brighter Than You (Love, Lionel)',
  mood: 'bedtime',
  genre: 'fablesTruth',
  voice: 'letters',
  touches: ['objects-with-feelings', 'slow-down'],
  source: { tale: 'The Lamp', origin: 'Aesop’s Fables (Townsend no. 142)' },
  blurb:
    'Lionel Flickerwick, a very polished bedside lamp, writes to the Moon to say he is brighter. The Moon, busy trying to get a nightie that fits, writes back kindly. Then a small puff of wind blows in, and {name} has to help a lamp, a Moon and a knitting Mother Night.',
  lesson: 'You don’t need to boast about how bright you are: just shine quietly, like the stars.',
  artStyle:
    'Soft watercolour and coloured pencil on textured paper, laid out like a bedtime scrapbook: every page shows the actual letter or note (folded paper planes, a silvery moonbeam envelope, lavender-scented knitting-pattern paper, a note on string) over a small painted scene of a cosy seaside cottage bedroom. Palette: deep indigo night, lamplight amber, pearl silver and dusty lavender, growing softer and dimmer towards the end. Lionel Flickerwick is a small, round, polished brass oil lamp with a curly handle, a glass chimney and a flame that changes with his mood (tall and wobbly when he boasts, a tiny blue dot when he is out, a small soft golden glow at the end); his letters are in big gold loopy handwriting with a long list of titles that grows, then is crossed out. The Moon is a gentle silvery face who changes shape through the book (thin slice, half, nearly round, round) and writes in curly silver ink, signing with her shape. Mother Night is a tall, kind, indigo-blue figure with a starry shawl and glowing starlight knitting needles, seen in the sky. The cloud nightie is a fluffy, stretchy cloud with knitted edges. Grandad wears a striped dressing gown and slippers. The child has a paper-plane habit and a box of crayons on the windowsill.',
  scenes: [
    'Cosy bedroom at night by the sea: Lionel on the bedside table, flame proud; the child throwing a paper-plane letter out of the window towards a thin moon.',
    'A silvery letter floating down on a moonbeam onto the windowsill; the thin Moon smiling in the sky.',
    'Grandad topping up Lionel with oil right to the brim while the child holds the little can steady; Lionel’s flame puffed up; his letter with a growing list of titles.',
    'A half Moon looking flustered; a letter addressed to MOTHER NIGHT landing on the child’s windowsill by mistake; Lionel rolling his flame.',
    'Mother Night in the sky with starlight knitting needles, holding up a nightie that is too small for a round moon and too big for a thin one; her letter on the sill.',
    'Lionel blazing proudly; the child at the window, hand on the latch, sea air outside; his letter in large letters.',
    'Lionel’s flame tall and wobbly, almost touching the chimney top; a giant letter shouting LOOK AT ME, with a very long list of titles.',
    'Dark bedroom: Lionel out, one curl of smoke like a question mark; the child writing a small note by moonlight.',
    'Moonlight pouring through the window and filling the room silver; the nearly-round Moon’s kind letter on the pillow.',
    'Grandad in a striped dressing gown relighting Lionel; next morning, a note on string tied to Lionel’s brass handle.',
    'Lionel looking up at a sky full of quietly twinkling stars; his small, humble letter with a smaller signature.',
    'The round Moon shivering a little in the sky, little cold lines around her; her letter asking for ideas.',
    'The child at the windowsill with a crayon, writing to Mother Night; a drawing of a cloud nightie in the margin.',
    'Mother Night knitting a fluffy cloud with glowing starlight needles; click, click, click drawn in tiny stars.',
    'The Moon wrapped in a stretchy cloud nightie, looking snug; little drawings of the same nightie on a thin moon and a round moon.',
    'Lionel turned down to a small, soft golden glow; his last letter with all the fancy titles neatly crossed out.',
    'The child asleep, a last silver note on the pillow; Lionel glowing low; the Moon in her cloud nightie and calm stars in the window.',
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
      ask: 'Lionel wants the window open. How should {name} open it: just a crack, or all the way?',
      options: [
        {
          icon: '🪟',
          label: 'Just a crack',
          line: '{name} opens the window just a crack. That is all a breeze needs.',
        },
        {
          icon: '🌬️',
          label: 'All the way',
          line: '{name} opens the window wide. In comes the cool sea air.',
        },
      ],
    },
    {
      afterPage: 13,
      ask: 'What kind of cloud should Mother Night knit with, {name}: a fluffy pink sunset cloud or a soft silver one?',
      options: [
        {
          icon: '🌸',
          label: 'Pink sunset cloud',
          line: 'Mother Night picks the fluffiest pink sunset cloud in the sky.',
        },
        {
          icon: '☁️',
          label: 'Soft silver cloud',
          line: 'Mother Night picks the softest silver cloud in the sky.',
        },
      ],
    },
  ],
} satisfies StarterStory;
