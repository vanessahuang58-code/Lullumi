import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Hi! I’m Jelly.',
  'Uh-oh. I go green.',
  'Hello, {name}!',
  'Flip! Wow! Green.',
  'Stripes! Wow! Greener.',
  'Babies! WOW! Wobble.',
  '“Why green, Jelly?”',
  'Speck is lost!',
  '“Jelly, glow!”',
  'Down, down. Glow.',
  'Wow, Jelly! Pink!',
  'Pink is better.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Hi! I’m Jelly. I’m a jellyfish. I live on a reef in the sea. That’s a place where lots of sea animals live. And I can glow!',
  'But I have a secret. When people say “wow” to my friends, I wish they would say it to me. I feel jealous. And I turn green!',
  'One day, {name} comes down to visit us. All my friends want to show {name} what they can do.',
  'Zuzu the dolphin does three flips. “Wow!” says {name}. I turn a little bit green.',
  'Inkling the octopus turns stripy, and then purple! “Wow!” says {name}. I turn more green.',
  'Mr. Pennywhistle is a seahorse. He has babies in his pouch! “WOW!” says {name}. Now I’m all green! I swim away.',
  '{name} swims after me. “Why are you so green, Jelly?”',
  'Oh no! One of the seahorse babies is gone! Little Speck went down into the deep, dark water!',
  'It’s so dark that nobody can see. “Jelly!” says {name}. “You can glow! You can light the way!”',
  'So I glow like a lamp. I go down, down, down. There’s Speck! I bring him home.',
  '“WOW, JELLY!” everyone says. I feel so happy! So I say wow to my friends too. And I turn pink!',
  'I still turn green some days. That’s okay. Then I say something nice to a friend, and I turn pink again.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Hello. I’m Jelly, and I live on a reef in the sea. I’m a jellyfish, so I have no bones and no brain. True fact. But I can glow.',
  'Here’s my secret. When a friend gets a “wow,” I go green. Jealous green. Wobbly green. Not my best color.',
  'One day, {name} comes down to visit our reef. Everyone starts showing off at once. Ugh.',
  'Zuzu the dolphin does three flips in a row. “Wow!” says {name}. And I turn a little bit green.',
  'Inkling the octopus turns spotty, then stripy, then purple. “Wow!” I go greener. I wobble. I sulk.',
  'Mr. Pennywhistle shows the babies in his pouch. Seahorse dads carry the babies! “WOW!” I wobble off in a huff.',
  'I sulk at the edge of the reef, where the deep dark starts. {name} swims after me. “Why so green, Jelly?”',
  'Then we hear it. “Speck! Where’s Speck?” The tiniest seahorse baby has drifted down into the deep dark!',
  'Nobody can see down there. Then {name} looks at me. “Jelly! You can glow! You can light up the deep!”',
  'Me? I glow like a little lantern and sink down, down, down. There is Speck, holding a seaweed with his tail!',
  'I bring Speck home. Everyone shouts, “WOW, JELLY!” And then I say, “Zuzu, your flips are great.” I glow… pink!',
  'I still have no brain. I still go a little green sometimes. But now I say wow too. Pink suits me, {name}.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Hello. I’m Jelly. I’m a jellyfish, which means I am mostly water, with no bones and no brain. True fact. I can glow in the dark, but mostly I don’t bother.',
  'I should tell you something. I get jealous. When a friend gets a “wow,” I go green. Jealous green. Wobbly green. I keep a list of Things That Are Not Fair. It is long.',
  'One day, {name} comes down to visit our reef. And everyone starts showing off at once. Of course they do. I float at the back and try to look like I don’t care.',
  'Zuzu the dolphin does three flips in a row, splash, splash, splash. “Wow!” says {name}. And I turn a little bit green. Zuzu goes on my list.',
  'Inkling the octopus turns spotty, then stripy, then a deep royal purple, all in one second. “Wow!” says {name}. I go greener. My edges start to wobble.',
  'Then Mr. Pennywhistle shows the babies in his pouch, because seahorse dads carry the babies. True fact. “WOW!” says {name}. I go so green I wobble right off in a huff.',
  'I sulk at the very edge of the reef, where the deep dark starts. {name} swims after me. “Why so green, Jelly?” I don’t want to say. I say it anyway. “Nobody says wow to me.”',
  'Then we hear it. “Speck! Where’s Speck?” The tiniest seahorse baby has drifted out of the pouch and down, down into the deep dark. Everybody stops showing off.',
  'Nobody can see down there. Not Zuzu. Not Inkling. Then {name} looks right at me. “Jelly! You can glow! You can light up the deep!” Me? Nobody ever said that before.',
  'So I glow like a little lantern and sink down, down, down into the dark. And there is Speck, holding on to a seaweed with his curly tail, very brave and very small.',
  'I bring Speck home. Everyone shouts, “WOW, JELLY!” And then the strangest thing happens. I want to say it back. “Zuzu,” I say, “your flips are great.” And I glow… pink!',
  'I still have no brain. I still go a little green sometimes, mostly on Tuesdays. But now, when a friend gets a wow, I say wow too. And honestly, {name}? Pink suits me better.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Hello. I’m Jelly. I’m a jellyfish, which means I am mostly water, with no bones, no heart and no brain. True fact. I can glow in the dark, like a nightlight, but mostly I don’t bother.',
  'I should tell you something before we start. I get jealous. When a friend gets a “wow,” I go green. Jealous green. Wobbly green. I keep a list of Things That Are Not Fair. It is very long.',
  'One day, {name} comes down to visit our reef. And everyone starts showing off at once. Of course they do. I float at the back and try very hard to look like I don’t care. I care a lot.',
  'Zuzu the dolphin does three flips in a row, splash, splash, splash, and lands with a grin. “Wow!” says {name}, clapping. And I turn a little bit green. Zuzu goes on my list.',
  'Inkling the octopus turns spotty, then stripy, then a deep royal purple, all in one second. “Wow!” says {name}. I go greener. My edges start to wobble. Inkling goes on my list, twice.',
  'Then Mr. Pennywhistle shows the babies in his pouch, because seahorse dads carry the babies. True fact. “WOW!” says {name}. I go so green I wobble right off in a huff, bumping a clam.',
  'I sulk at the very edge of the reef, where the deep dark starts. {name} swims after me. “Why so green, Jelly?” I don’t want to say. I say it anyway. “Because nobody ever says wow to me.”',
  'Then we hear it, from the reef. “Speck! Where’s Speck?” The tiniest seahorse baby has drifted out of the pouch and down, down into the deep dark water. Everybody stops showing off at once.',
  'Nobody can see down there. Not Zuzu. Not Inkling. Not even Mr. Pennywhistle. Then {name} looks right at me. “Jelly! You can glow! You can light up the deep!” Me? Nobody ever said that before.',
  'So I glow like a little lantern, the brightest I have ever glowed, and sink down, down, down into the dark. And there is Speck, holding on to a seaweed with his curly tail, very brave and very small.',
  'I bring Speck home to his dad. Everyone shouts, “WOW, JELLY!” And then the strangest thing happens. I want to say it back. “Zuzu,” I say, “your flips are really great.” And I glow… pink!',
  'I still have no brain. I still go a little green sometimes, mostly on Tuesdays. But I threw my list away. Now, when a friend gets a wow, I say wow too. And honestly, {name}? Pink suits me much better.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'Hello. I’m Jelly. I’m a jellyfish, which means I am mostly water, with no bones, no heart and no brain. True fact. Look it up. I can glow in the dark, like a nightlight with tentacles, but mostly I don’t bother.',
  'I should tell you something before we start, so you’re not surprised. I get jealous. When a friend gets a “wow,” I go green. Jealous green. Wobbly green. I keep a list of Things That Are Not Fair. It is very, very long.',
  'One day, {name} comes down to visit our reef. And everyone starts showing off at once. Of course they do. I float at the back, behind the sea fan, and try very hard to look like I don’t care. I care a lot.',
  'Zuzu the dolphin does three flips in a row, splash, splash, splash, and lands with a big toothy grin. “Wow!” says {name}, clapping. And I turn a little bit green, round the edges. Zuzu goes on my list.',
  'Inkling the octopus turns spotty, then stripy, then a deep royal purple, all in one second, because octopuses can change color. “Wow!” says {name}. I go greener. My edges start to wobble. Inkling goes on my list, twice.',
  'Then Mr. Pennywhistle proudly shows the babies in his pouch, because seahorse dads carry the babies. True fact. “WOW!” says {name}. I go so green I wobble right off in a huff, bumping into a very surprised clam.',
  'I sulk at the very edge of the reef, where the deep dark starts. {name} swims after me. “Why so green, Jelly?” I don’t want to say. I say it anyway, in a small, wobbly voice. “Because nobody ever says wow to me.”',
  'Then we hear it, from back on the reef. “Speck! Where’s Speck?” The tiniest seahorse baby has drifted out of the pouch and down, down, down into the deep dark water. Everybody stops showing off at once.',
  'Nobody can see down there. Not Zuzu. Not Inkling. Not even Mr. Pennywhistle, who is very worried. Then {name} looks right at me. “Jelly! You can glow! You can light up the deep!” Me? Nobody has ever said that before.',
  'So I glow like a little lantern, the brightest I have ever glowed in my whole life, and sink down, down, down into the dark. And there is Speck, holding on tight to a seaweed with his curly tail, very brave and very small.',
  'I bring Speck home to his dad. Everyone shouts, “WOW, JELLY!” And then the strangest thing happens. I want to say it back. “Zuzu,” I say, “your flips are really great. Inkling, purple is your color.” And I glow… pink!',
  'I still have no brain. I still go a little green sometimes, mostly on Tuesdays. But I threw my list away. Now, when a friend gets a wow, I say wow too, and I mean it. And honestly, {name}? Pink suits me much better.',
];

export default {
  id: 'jelly-the-jealous-jellyfish',
  title: 'Jelly the Jealous Jellyfish',
  mood: 'daytime',
  genre: 'feelings',
  voice: 'wry-first-person',
  touches: ['feelings-as-colors'],
  blurb:
    'Jelly the jellyfish has no bones, no brain and a very long list of Things That Are Not Fair. Every time a friend gets a “wow,” she glows jealous green, until {name} reminds her what only she can do.',
  lesson:
    'Cheering for your friends feels better than being jealous of them, and everyone has their own special glow.',
  artStyle:
    'Glowing risograph-style prints in layered sea-green, coral pink and deep ink blue, with grainy textures and slightly offset colors, like a cool comic-shop picture book. A bright, busy coral reef with sea fans, clams and seaweed gives way at one edge to the inky deep dark. Jelly is a small, round jellyfish with expressive droopy eyes and long ribbony tentacles, her body changing color with her mood: soft clear blue, then jealous green that wobbles at the edges, then a warm, happy pink. Zuzu is a grinning grey dolphin, Inkling a purple octopus mid-color-change, Mr. Pennywhistle a tall orange seahorse dad with a round pouch, and Speck a tiny seahorse baby with a curly tail. The child visits in a small yellow submarine or a bubble helmet. Funny, honest and glowing.',
  scenes: [
    'Jelly the jellyfish introducing herself to the reader, eyebrows raised, faintly glowing.',
    'Jelly turning wobbly green, holding a long list of Things That Are Not Fair on a shell.',
    'The child arriving at the reef; everyone rushing to show off; Jelly at the back behind a sea fan.',
    'Zuzu the dolphin doing three flips; the child clapping; Jelly’s edges going green.',
    'Inkling the octopus flashing spots, stripes and purple; Jelly greener and wobbling.',
    'Mr. Pennywhistle showing babies in his pouch; Jelly wobbling off, bumping a surprised clam.',
    'Jelly sulking at the reef’s edge beside the deep dark; the child swimming over, kind.',
    'Panic on the reef: tiny Speck drifting down into the inky deep.',
    'The child pointing at Jelly with a big encouraging face; Jelly blinking in surprise.',
    'Jelly glowing like a lantern deep in the dark, finding Speck holding seaweed with his tail.',
    'Everyone cheering Jelly; Jelly complimenting Zuzu and glowing pink.',
    'Jelly, pink and content, tossing away her list, waving to the reader.',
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
      ask: 'How should {name} visit Jelly’s reef: in a little yellow submarine, or in a bubble helmet?',
      options: [
        {
          icon: '🚢',
          label: 'Yellow submarine',
          line: '{name} comes down in a little yellow submarine. Ding!',
        },
        {
          icon: '🫧',
          label: 'Bubble helmet',
          line: '{name} swims down in a big bubble helmet. Blub!',
        },
      ],
    },
    {
      afterPage: 9,
      ask: 'How should {name} cheer Jelly on: clap and shout, or make a big heart with both hands?',
      options: [
        {
          icon: '👏',
          label: 'Clap and shout',
          line: '{name} claps and shouts, “Go, Jelly, go!”',
        },
        {
          icon: '🫶',
          label: 'Make a heart',
          line: '{name} makes a big heart with both hands.',
        },
      ],
    },
  ],
} satisfies StarterStory;
