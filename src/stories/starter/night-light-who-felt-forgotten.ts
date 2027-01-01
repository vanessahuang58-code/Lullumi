import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Glow, Nell! Night, {name}!',
  'Big kid now.',
  'Into a box.',
  'Dark attic.',
  'Hello, mice!',
  'Glow for moth.',
  'Waa! Baby!',
  'Where’s Nell?',
  'Glow, Nell!',
  'Night, Nell!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Nell is a little night light. She looks like a moon. Every night, she glows next to {name}’s bed.',
  'Now {name} is getting big. One night, {name} says, “I don’t need a night light anymore!”',
  'So Nell goes into a box. The box goes up to the attic, the room at the very top of the house. “Goodbye,” she whispers.',
  'The attic is dark and dusty. “Nobody needs me now,” says Nell. She feels so sad that her light gets very small.',
  'Squeak, squeak! It’s a mouse family. It is so dark that they can’t see their dinner. Nell glows a little. Now they can see it! “Hooray!”',
  'Then a little moth gets lost in the dark. Nell glows brighter, and the moth finds the window. “Thank you!”',
  'Downstairs, baby cousin Pip has come to stay. Pip is scared of the dark and cries and cries.',
  '{name} thinks and thinks. What could help Pip in the dark? Then {name} remembers. “Nell!”',
  '{name} runs up to the attic and brings Nell down to Pip’s room. Nell glows a soft, warm glow. Pip stops crying and smiles!',
  'Nell isn’t sad now. Pip needs her. And every night, {name} comes in to say, “Goodnight, Nell.”',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Nell is a little night light shaped like a moon. Every night, she glows softly beside {name}’s bed.',
  'But {name} is growing bigger. One night, {name} says, “I don’t need a night light anymore!” Nell’s glow gives a sad little flicker.',
  'So Nell is put into a box and carried up to the attic. “Goodbye,” she whispers. Nobody hears.',
  'The attic is dark and dusty. “Nobody needs me now,” Nell sighs. Her glow goes very dim. She is so sad that she can hardly shine.',
  'Then she hears squeaks. A mouse family can’t see their dinner! Nell glows a little, and they cheer. It feels good to help.',
  'Then a tiny moth gets lost. Nell glows a little brighter, and the moth finds the window. “Thank you!”',
  'Downstairs, baby cousin Pip has come to stay. But Pip is scared of the dark and cries and cries.',
  '{name}, Lumi the fox and Dream the bunny think hard. Then {name} remembers. “Nell!” A night light is just what Pip needs!',
  '{name} climbs to the attic and brings Nell down to Pip’s room. Nell glows her softest glow. Pip smiles.',
  'Nell isn’t forgotten. She’s needed again. And {name} still pops in every night to wave goodnight.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Nell is a little night light shaped like a crescent moon. Every night, for years and years, she has glowed softly beside {name}’s bed, keeping the shadows friendly.',
  'But {name} is growing bigger. One night, {name} stands up tall and says, “I’m a big kid now. I don’t need a night light anymore!” And {name} switches her off.',
  'The next day, Nell is wrapped in tissue paper, put into a shoebox and carried up the creaky stairs to the attic. “Goodbye,” she whispers. But nobody hears her.',
  'The attic is dark and dusty and full of old things. “Nobody needs me now,” Nell sighs. “I’m just old and forgotten.” Her little glow goes dimmer and dimmer.',
  'Then she hears squeaking. A family of mice is trying to eat their cheese supper, but they can’t see a thing. Nell glows, just a little, and they cheer tiny cheers.',
  'Then a tiny moth flutters past, lost and bumping into boxes. Nell glows a little brighter, and the moth finds its way to the round attic window. “Thank you, moon!” it calls.',
  'Downstairs, baby cousin Pip has come to stay for the week. But when the lights go out, Pip is scared of the dark and cries and cries. Nothing helps.',
  '{name}, Lumi the fox and Dream the bunny try singing and rocking and patting. Then {name} stops. “I know who can help,” says {name}. “Nell!”',
  '{name} climbs the creaky stairs, opens the shoebox and carries Nell down to Pip’s room. Click. Nell glows her softest, kindest glow. Pip stops crying, looks up and smiles.',
  'Nell isn’t forgotten after all. She’s needed again, and she glows brighter than ever. And even though {name} is a big kid now, {name} pops in every night to wave goodnight to her.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Nell is a little night light shaped like a crescent moon. Every night, for years and years, she has glowed softly beside {name}’s bed, keeping the shadows friendly and the monsters away.',
  'But {name} is growing bigger. One night, {name} stands up very tall and says, “I’m a big kid now. I don’t need a night light anymore!” And {name} switches her off with a click.',
  'The next day, Nell is wrapped in tissue paper, put into a shoebox and carried up the creaky stairs to the attic. “Goodbye,” she whispers from inside the box. But nobody hears her.',
  'The attic is dark and dusty and full of old forgotten things: a rocking horse, a broken lamp, a box of baby clothes. “Nobody needs me now,” Nell sighs. Her little glow goes dimmer and dimmer.',
  'Then she hears squeaking. A family of mice is trying to eat their cheese supper, but they can’t see a thing and keep bumping noses. Nell glows, just a little, and they cheer tiny cheers.',
  'Then a tiny moth flutters past, lost and bumping into boxes. Nell glows a little brighter, and the moth finds its way to the round attic window and out into the night. “Thank you, little moon!” it calls.',
  'Downstairs, baby cousin Pip has come to stay for the whole week. But when the lights go out, Pip is scared of the dark and cries, and cries, and cries. Nothing helps at all.',
  '{name}, Lumi the fox and Dream the bunny try singing and rocking and patting and making funny faces. Then {name} stops and thinks. “I know exactly who can help,” says {name}. “Nell!”',
  '{name} climbs the creaky stairs, opens the dusty shoebox and carries Nell carefully down to Pip’s room. Click. Nell glows her softest, kindest glow. Pip stops crying, looks up at her and smiles.',
  'Nell isn’t forgotten after all. She’s needed again, and she glows brighter than she has in years. And even though {name} is a big kid now, {name} still pops in every night to wave goodnight to her.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'Nell is a little night light shaped like a crescent moon, with a sleepy smile painted on. Every night, for years and years, she has glowed softly beside {name}’s bed, keeping the shadows friendly and the monsters far away.',
  'But {name} is growing bigger, the way children do. One night, {name} stands up very tall and says, “I’m a big kid now. I really don’t need a night light anymore!” And {name} switches her off with a small click.',
  'The next day, Nell is wrapped in tissue paper, tucked into a shoebox and carried up the creaky stairs to the attic. “Goodbye,” she whispers from inside the box. “Goodbye, {name}.” But nobody hears her.',
  'The attic is dark and dusty and full of old forgotten things: a rocking horse with one ear, a broken lamp, a box of tiny baby clothes. “Nobody needs me now,” Nell sighs. “I’m just old and forgotten, like everything up here.” Her little glow goes dimmer and dimmer.',
  'Then she hears squeaking. A family of mice is trying to eat their cheese supper, but they can’t see a thing and keep bumping noses and dropping crumbs. Nell glows, just a little, and they cheer tiny cheers and raise their cheese.',
  'Then a tiny moth flutters past, lost and bumping into boxes in the dark. Nell glows a little brighter, and the moth finds its way to the round attic window and out into the starry night. “Thank you, little moon!” it calls back.',
  'Downstairs, baby cousin Pip has come to stay for the whole week. But when the lights go out, Pip is scared of the big, dark room and cries, and cries, and cries. Nothing anybody does helps at all.',
  '{name}, Lumi the fox and Dream the bunny try singing and rocking and patting and making their very funniest faces. Then {name} stops and thinks about what used to help, a long time ago. “I know exactly who can help,” says {name}. “Nell!”',
  '{name} climbs the creaky stairs, opens the dusty shoebox and carries Nell carefully down to Pip’s room. Click. Nell glows her softest, kindest, most moony glow. Pip stops crying, looks up at her and gives a sleepy, gummy smile.',
  'Nell isn’t forgotten after all. She’s needed again, and she glows brighter than she has in years. And even though {name} is a big kid now, with a big kid’s room, {name} still pops in every single night to wave goodnight to her.',
];

export default {
  id: 'night-light-who-felt-forgotten',
  title: 'The Night Light Who Felt Forgotten',
  mood: 'bedtime',
  genre: 'feelings',
  blurb:
    'When {name} gets too big for a night light, Nell the little moon light is packed away in the attic. She feels old and forgotten, until somebody new needs her glow.',
  lesson: 'Growing up means things change, and the love we had can be passed on to someone new.',
  artStyle:
    'Soft, tender bedtime picture-book art in glowing watercolor and pastel: a child’s cozy bedroom with a little crescent-moon night light with a sleepy painted smile, a shoebox in tissue paper carried up creaky stairs, a dusty moonlit attic with a one-eared rocking horse and boxes of baby clothes, a family of mice eating cheese by a soft glow, a moth flying out of a round attic window into the stars, a baby in a crib smiling up at the glowing moon light. Deep night blues, dusty lavender and warm moon gold. Lumi is a small orange fox with a softly glowing tail, Dream a white bunny. Gentle, calm and cozy.',
  scenes: [
    'A cozy bedroom at night; a crescent-moon night light glowing beside the sleeping child.',
    'The child standing tall, switching the night light off.',
    'A shoebox with tissue paper carried up creaky attic stairs.',
    'A dark dusty attic of forgotten things; Nell’s glow dimming.',
    'A mouse family eating cheese supper by Nell’s little glow.',
    'A tiny moth finding the round attic window into the starry night.',
    'A baby cousin crying in a crib in a dark room downstairs.',
    'The child, Lumi the orange fox and Dream the white bunny trying to soothe the baby; the child having an idea.',
    'The child plugging Nell in beside the crib; the baby smiling up at her glow.',
    'The child peeking in to wave goodnight to Nell.',
  ],
  text: {
    '2-3': { simple: step1, harder: step2, challenging: step3 },
    '4-5': { simple: step2, harder: step3, challenging: step4 },
    '6-7': { simple: step3, harder: step4, challenging: step5 },
    '8-9': { simple: step4, harder: step5, challenging: step6 },
  },
  choices: [
    {
      afterPage: 2,
      ask: 'What should {name} whisper to Nell before the box closes: “Thank you,” or “See you someday”?',
      options: [
        {
          icon: '💛',
          label: 'Thank you',
          line: '“Thank you, Nell,” whispers {name}. But it’s so quiet that Nell doesn’t hear it.',
        },
        {
          icon: '👋',
          label: 'See you someday',
          line: '“See you someday,” whispers {name}. But it’s so quiet that Nell doesn’t hear it.',
        },
      ],
    },
    {
      afterPage: 7,
      ask: 'How should {name} try to help baby Pip first: sing a lullaby, or rock the crib gently?',
      options: [
        {
          icon: '🎶',
          label: 'Sing a lullaby',
          line: '{name} sings a soft lullaby. Pip sniffles, but still cries.',
        },
        {
          icon: '🛏️',
          label: 'Rock the crib',
          line: '{name} rocks the crib gently. Pip sniffles, but still cries.',
        },
      ],
    },
  ],
} satisfies StarterStory;
