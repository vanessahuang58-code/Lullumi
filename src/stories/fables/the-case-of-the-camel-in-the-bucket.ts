import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Case time, {name}!',
  'Bucket head!',
  'Bonk! Palm tree.',
  '“Zenobia?” No answer.',
  'Big flat footprints.',
  '“A buffalo!” Hop!',
  'Hum, hum. Horns?',
  'Tiny horns! Tiny ears!',
  '“I made a wish.”',
  'Sand in ears. Sad.',
  '“Great camel, {name}!”',
  'Up the dune.',
  'Pop! Ears back!',
  'Case closed!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Gilly is a detective. She’s a jerboa, a tiny mouse with big ears. {name} helps her find out what’s going on!',
  'Here comes Oxley the buffalo. “Please help! My friend Zenobia has a bucket on her head!”',
  'There she is! Zenobia is a camel. She can’t see with that bucket on. Bonk! She walks into a palm tree. She leaves big footprints.',
  '“Zenobia!” calls Gilly. But Zenobia can’t hear her. That’s funny. Camels hear very well!',
  'They follow her big, flat footprints up a hill of sand. It’s called the Big Dune.',
  '“I know!” says Gilly. “She turned into a buffalo! She’s hiding big horns in there!” But she’s wrong.',
  'Gilly hears something sad from the bucket. “Oh, I wish I had horns like Oxley’s…”',
  '{name} lifts up the bucket. Zenobia has two tiny horns! And now her ears are tiny too!',
  '“I wished for horns,” she says. “I said I’d give anything for them. So the wish took some of my ears!”',
  'The horns are no good. And sand blows in her tiny ears. Now she can’t hear her friends!',
  '“You were great before!” says {name}. “Your long eyelashes keep the sand out! And your feet don’t sink in it!”',
  'So they all go up the Big Dune. Madam Dunesworth lives there. She’s the old tortoise who gave Zenobia her wish.',
  '“Please, I just want to be me again,” says Zenobia. Pop! Her big ears come back!',
  'Now she can hear all her friends cheer. And she gives the bucket back. Case closed! Hooray!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Inspector Gilly Sandhop is a jerboa with enormous ears. Partner: {name}. A new case at Twin Sun Oasis!',
  'Oxley the buffalo polishes his curly horns. “Detectives! My friend Zenobia has a bucket on her head!”',
  'Clue one: the well bucket is missing. There goes Zenobia the camel, wearing it. Bonk! Right into a palm tree.',
  'Clue two: “Zenobia!” Gilly calls. No answer. Fact: camels hear very well. So why can’t she hear?',
  'Clue three: big, flat footprints up the Big Dune. Fact: camel feet spread out like snowshoes, so they don’t sink.',
  'Gilly hops with excitement. “Aha! Zenobia has turned into a buffalo! The bucket hides big horns!” Oxley looks pleased.',
  'Gilly’s huge ears hear a sad hum inside the bucket: “Oh, to have horns like Oxley’s…” {name} gently lifts the bucket.',
  'Two teeny, wobbly horns, like buttons. And Zenobia’s ears have shrunk as small as peas! “Oh dear,” says Oxley.',
  '“I wished for horns,” says Zenobia. “I told Madam Dunesworth, ‘I’ll give ANYTHING!’ So she took some of my ears.”',
  'The tiny horns can’t do anything. Sand blows into her tiny ears. She can’t hear her friends. Gilly writes: wrong wish.',
  '{name} counts camel clues. “Two rows of eyelashes! Nostrils that close in sandstorms! Feet like snowshoes! You’re perfect here!”',
  'Oxley sighs. “I always wanted your eyelashes.” So up the Big Dune they go, to Madam Dunesworth, the old wish tortoise.',
  '“Please,” says Zenobia. “I’d like to be just me again.” The Wishing Star twinkles. Pop! The ears come back!',
  'Zenobia can hear everything: Gilly hopping, Oxley laughing, {name} cheering. She gives back the bucket. Gilly stamps the file: CASE CLOSED!',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Case file: The Camel in the Bucket. Inspector Gilly Sandhop is a jerboa with enormous ears and very springy legs. Partner: {name}. Hop to it, team!',
  'The client is Oxley the buffalo, polishing his curly horns with a cloth. “Detectives! My best friend Zenobia has a bucket on her head, and she won’t take it off!”',
  'Clue one: the bucket from the oasis well is missing. And there goes Zenobia the camel, wearing it like a helmet. BONK! Right into a palm tree. Coconuts everywhere.',
  'Clue two: “Zenobia!” Gilly calls. No answer. Gilly checks her notebook. Fact: camels have small ears, but they hear very well. So why can’t Zenobia hear?',
  'Clue three: big, flat, round footprints going up the Big Dune. Fact: a camel’s feet spread out wide, like snowshoes, so they don’t sink in soft sand.',
  'Gilly hops so high with excitement that she nearly lands in the well. “Aha! Zenobia has turned into a buffalo! The bucket is hiding big horns!” Oxley looks rather pleased.',
  'But Gilly’s huge ears pick up a sad little hum from inside the bucket: “Oh, to have horns like Oxley’s…” {name} tiptoes up and gently lifts the bucket.',
  'Under it are two teeny, wobbly horns, like buttons on a coat. And Zenobia’s ears have shrunk as small as two peas! “Oh dear,” says Oxley. “Oh, dear, dear.”',
  'Zenobia hangs her head. “I wanted horns like Oxley’s. I climbed up to Madam Dunesworth and wished, ‘I’ll give ANYTHING for horns!’ So she took some of my ears.”',
  'The tiny horns are no use at all. Sand blows straight into her tiny ears. She can’t hear her friends calling. Gilly writes in her notebook: wrong wish.',
  '{name} counts the camel clues out loud. “Two rows of eyelashes! Nostrils that close in a sandstorm! A hump full of energy for long walks! Zenobia, you’re perfect here!”',
  'Oxley sighs. “Funny. I always wanted your eyelashes.” So up the Big Dune they all go, to see Madam Dunesworth, the very old tortoise who keeps the Wishing Star.',
  '“Please,” says Zenobia, loud enough to hear herself. “I’d like to be just me again.” The Wishing Star twinkles in its jar. Pop! The horns go. The ears come back!',
  'Zenobia can hear everything: Gilly hopping, Oxley laughing, {name} cheering, even a beetle tiptoeing. She returns the bucket to the well. Gilly stamps the file: CASE CLOSED!',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Case file: The Camel in the Bucket. Inspector Gilly Sandhop is a jerboa with enormous ears and very springy legs. Partner: {name}. The place: Twin Sun Oasis, where two suns set. Hop to it!',
  'The client is Oxley the buffalo, polishing his curly horns with a cloth, as usual. “Detectives! My best friend Zenobia has a bucket on her head, and she won’t take it off!”',
  'Clue one: the bucket from the oasis well is missing. And there goes Zenobia the camel, wearing it like a helmet. BONK! Right into a palm tree. Dates rain down everywhere.',
  'Clue two: “Zenobia!” Gilly calls. No answer. Gilly checks her notebook. Fact: camels have small ears, furry inside to keep out sand, but they hear very well. So why can’t Zenobia hear?',
  'Clue three: big, flat, round footprints going up the Big Dune. Fact: a camel’s feet spread out wide, like snowshoes, so they don’t sink into soft sand. Someone went up there. But why?',
  'Gilly hops so high with excitement that she nearly lands in the well. “Aha! Zenobia has turned into a buffalo! The bucket is hiding big horns!” Oxley looks rather pleased about that.',
  'But Gilly’s huge ears pick up a sad little hum from inside the bucket: “Oh, to have horns like Oxley’s, curly and fine…” {name} tiptoes up and very gently lifts the bucket.',
  'Under it are two teeny, wobbly horns, like buttons on a coat. And Zenobia’s ears have shrunk as small as two peas! “Oh dear,” says Oxley. “Oh, dear, dear, dear.”',
  'Zenobia hangs her long neck. “I wanted horns like Oxley’s. I climbed up to Madam Dunesworth and wished, ‘I’ll give ANYTHING for horns!’ So she took some of my ears.”',
  'The tiny horns are no use at all. They can’t even hold a hat. Sand blows straight into her tiny ears, and she can’t hear her friends calling. Gilly writes in her notebook: very wrong wish.',
  '{name} counts the camel clues out loud. “Two rows of eyelashes! Nostrils that close in a sandstorm! A hump full of energy for long walks! Zenobia, you’re made perfectly for here!”',
  'Oxley sighs. “Funny. I always wanted your eyelashes.” So up the Big Dune they all go, to see Madam Dunesworth, the very old tortoise who keeps the Wishing Star in a jar.',
  '“Please,” says Zenobia, loud enough to hear herself. “I don’t want horns. I’d like to be just me again.” The Wishing Star twinkles in its jar. Pop! The horns go. The ears come back!',
  'Zenobia can hear everything: Gilly hopping, Oxley laughing, {name} cheering, even a beetle tiptoeing past. She takes the bucket back to the well. Gilly stamps the file: CASE CLOSED!',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'Case file: The Camel in the Bucket. Inspector Gilly Sandhop is a jerboa with enormous ears and very springy legs, and she jumps to conclusions. Partner: {name}. The place: Twin Sun Oasis, where two suns set. Hop to it!',
  'The client is Oxley the buffalo, polishing his curly horns with a cloth, as usual, until they gleam. “Detectives! My best friend Zenobia has a bucket on her head, and she won’t take it off!”',
  'Clue one: the bucket from the oasis well is missing. And there goes Zenobia the camel, wearing it like a helmet, walking a wobbly zigzag. BONK! Right into a palm tree. Dates rain down everywhere.',
  'Clue two: “Zenobia!” Gilly calls. No answer. Gilly flips open her notebook and licks her pencil. Fact: camels have small ears, furry inside to keep out blowing sand, but they hear very well. So why can’t Zenobia hear?',
  'Clue three: big, flat, round footprints going up the Big Dune. Fact: a camel’s feet spread out wide, like snowshoes, so they don’t sink into soft, slippery sand. Somebody went up there last night. But why?',
  'Gilly hops so high with excitement that she nearly lands in the well. “Aha! Case solved! Zenobia has turned into a buffalo! The bucket is hiding big horns!” Oxley looks rather pleased about that idea.',
  'But Gilly’s huge ears pick up a sad little hum from inside the bucket: “Oh, to have horns like Oxley’s, curly and fine…” {name} tiptoes up, taps twice on the tin to say hello, and very gently lifts the bucket.',
  'Underneath are two teeny, wobbly horns, like buttons on a winter coat, pointing in different directions. And Zenobia’s ears have shrunk as small as two peas! “Oh dear,” says Oxley, dropping his polishing cloth. “Oh, dear, dear, dear.”',
  'Zenobia hangs her long neck sadly. “I wanted horns like Oxley’s so very much. I climbed up to Madam Dunesworth and wished, ‘I’ll give ANYTHING for horns!’ So she took some of my ears in exchange.”',
  'The tiny horns are no use at all. They can’t even hold a sun hat. Sand blows straight into her tiny ears, tickling, and she can’t hear her friends calling her name. Gilly writes in her notebook: very, very wrong wish.',
  '{name} counts the camel clues out loud. “Two rows of eyelashes to keep out sand! Nostrils that close in a sandstorm! A hump full of energy for long walks! Zenobia, you’re made perfectly for here!”',
  'Oxley sighs. “Funny. I always wanted your eyelashes.” So up the Big Dune they all go, slowly, sliding back one step for every two, to see Madam Dunesworth, the very old tortoise who keeps the Wishing Star in a jar.',
  '“Please,” says Zenobia, loud enough to hear herself. “I don’t want horns after all. I’d like to be just me again.” The Wishing Star twinkles in its jar. Pop! The horns go. The ears come back!',
  'Zenobia can hear everything: Gilly hopping, Oxley laughing, {name} cheering, even a beetle tiptoeing past. She carries the bucket back to the well and flutters her famous eyelashes. Gilly stamps the file: CASE CLOSED!',
];

export default {
  id: 'the-case-of-the-camel-in-the-bucket',
  title: 'The Case of the Camel in the Bucket',
  mood: 'daytime',
  genre: 'fablesYourself',
  voice: 'case-file',
  touches: ['animal-detectives', 'ask-why'],
  source: { tale: 'The Camel and Jupiter', origin: 'Aesop’s Fables (Townsend no. 298)' },
  blurb:
    'Why is Zenobia the camel wearing a bucket on her head and bonking into palm trees? Inspector Gilly Sandhop jumps to a very wrong conclusion. Luckily {name} knows a lot about camels.',
  lesson:
    'Be happy being you. Wishing for what someone else has can cost you what makes you great.',
  artStyle:
    'Sunny risograph-style print with grainy overlapping inks, like a detective’s case file: warm sand orange, two-sun yellow, oasis teal, palm green and a deep plum for shadows, with clue labels in typewriter letters, little ink stamps and torn notebook pages. Twin Sun Oasis is a round blue pool ringed with date palms under two suns, with the tall Big Dune behind. Inspector Gilly Sandhop is a tiny sandy jerboa with enormous round ears, long springy back legs, a tufted tail, a small brown trench coat and a notebook tied to her tail with string; she is mid-hop in most scenes. Zenobia Lumpwell is a tall, elegant, honey-brown one-humped camel with two rows of very long curly eyelashes and a beaded red necklace; on pages 2 to 7 she wears a dented tin well bucket over her head; on pages 8 to 12 she has two tiny button horns and ears as small as peas. Oxley is a big, shaggy dark-brown buffalo with grand curly horns he is always polishing with a yellow cloth. Madam Dunesworth is a huge, ancient, slow tortoise with a shell like a dome, half-moon eyes, and a glass jar holding a twinkling star.',
  scenes: [
    'Gilly’s detective tent at Twin Sun Oasis: Gilly mid-hop with her notebook, the child holding a magnifying glass, a CASE FILE stamp.',
    'Oxley the buffalo polishing his curly horns, pointing in alarm toward the palms.',
    'Zenobia with a tin bucket on her head bonking into a palm tree; dates raining down; label CLUE 1.',
    'Gilly calling with paws round her mouth; Zenobia not turning; an inset fact card of a camel’s furry ear.',
    'A trail of big round footprints climbing the Big Dune; an inset fact card of a wide camel foot like a snowshoe.',
    'Gilly hopping sky-high with a wrong-guess thought bubble of Zenobia as a buffalo; Oxley looking flattered.',
    'Gilly’s huge ears swivelled toward the bucket, music notes drifting out; the child tiptoeing up.',
    'The bucket lifted: Zenobia with two tiny button horns and pea-sized ears; Oxley dropping his cloth.',
    'Zenobia hanging her neck, telling the story; a small flashback picture of her climbing the dune at night.',
    'Sand blowing into Zenobia’s tiny ears; a sun hat sliding off her tiny horns; Gilly writing WRONG WISH.',
    'The child counting on fingers beside fact cards: eyelashes, closing nostrils, hump, snowshoe feet.',
    'Everyone trudging up the Big Dune to Madam Dunesworth, the giant tortoise with her star jar.',
    'The Wishing Star twinkling; pop! Zenobia’s ears back to normal, the button horns gone.',
    'Zenobia carrying the bucket back to the well, fluttering her eyelashes; Gilly stamping CASE CLOSED; Oxley and the child cheering.',
  ],
  text: {
    '2-3': { simple: step1, harder: step2, challenging: step3 },
    '4-5': { simple: step2, harder: step3, challenging: step4 },
    '6-7': { simple: step3, harder: step4, challenging: step5 },
    '8-9': { simple: step4, harder: step5, challenging: step6 },
  },
  choices: [
    {
      afterPage: 4,
      ask: 'Which clue should {name} check first: the footprints, or the palm tree?',
      options: [
        {
          icon: '👣',
          label: 'The footprints',
          line: 'The footprints are easy to follow.',
        },
        {
          icon: '🌴',
          label: 'The palm tree',
          line: 'The palm tree has a bucket-shaped dent, and footprints lead away from it.',
        },
      ],
    },
    {
      afterPage: 10,
      ask: 'How should {name} tell Zenobia something nice: draw it in the sand, or say it loudly?',
      options: [
        {
          icon: '✏️',
          label: 'Draw it in the sand',
          line: 'A big smiley camel appears in the sand.',
        },
        {
          icon: '📣',
          label: 'Say it loudly',
          line: 'Loud and clear, so tiny ears can hear.',
        },
      ],
    },
  ],
} satisfies StarterStory;
