import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Rangers, {name}! Over.',
  'A real wood!',
  'Kindest bear! BOOM!',
  'Lid badges? Hmm.',
  'Kind book. Peep!',
  'Fox says… STOP.',
  'Bump! Acorns!',
  'Write, write. STOP.',
  'Talking, not helping.',
  'Help, please! Shh!',
  'Help them NOW.',
  'Plink! Badges gone.',
  'Pull… POP!',
  'Kite! Tower! Tail!',
  'Actually Kind.',
  'More drying, Grandad!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  '{name} and Grandad are playing Forest Rangers. They talk to each other on a wooden spoon, like a phone. “Come in, Ranger! Over!”',
  'They crawl through some bushes. Now they’re in a real wood, with real trees and flowers!',
  'A big bear comes up to them. He has badges all over him. “I’m Philbert,” he says. “I’m the KINDEST bear!”',
  'The badges say that he’s kind. But they’re just lids from jam jars! He made them all himself.',
  'He has a big book about how kind he is. He reads it out loud. Behind him, a little duck’s kite is stuck in a tree. Peep, peep!',
  'Gussie the fox helps some bugs cross the road. She holds up her STOP sign. She doesn’t brag about it.',
  'Philbert sees a flower. “I won’t step on you,” he says. “I’m so kind!” Bump! He sits on a squirrel’s acorns. They roll everywhere.',
  'He doesn’t even see that. He just writes in his book, “I was very kind to a flower.” Gussie holds up her STOP sign!',
  '“What do you see, Ranger?” asks Grandad. “Philbert says he’s kind,” says {name}. “But the kite is still stuck. He’s not helping.”',
  '“Help!” says a tiny voice. A hedgehog is stuck in a boot! “Shh!” says Philbert. “I’m reading about how kind I am.”',
  '“It’s nice to be kind to a flower,” says Gussie. “But somebody needs you right now!”',
  '“But I have BADGES!” says Philbert. Then they all fall off, and they roll into the water. Plink, plink!',
  'So he helps {name} pull on the boot. POP! Out comes the hedgehog! It hugs his toe. “This is better than a badge!” he says.',
  'Now Philbert helps everyone. He gets the kite down for the duck. He picks up all the acorns for the squirrel.',
  'Gussie gives him one new badge. It says “Really Kind.” He doesn’t brag this time. He just says, “Thank you.”',
  'Now they’re back home. “I’m the BEST at washing dishes!” says Grandad. “Then wash them!” laughs {name}. “Over!”',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  '{name} and Grandad play Forest Rangers in the garden. Their walkie-talkie is a wooden spoon. “Come in, Ranger. Over!”',
  'They crawl through a gap in the hedge, and the pretend wood turns into a real one, full of bluebells.',
  'A big round bear marches up in a badge-covered sash. “I am Philbert Puddingpaw, the KINDEST bear in the wood!”',
  'The badges say Best at Not Stepping on Daisies. They are jam-jar lids. “Did Philbert make them?” whispers {name}. Yes, he made them all himself!',
  'Philbert reads his Big Book of Being Kind out loud. Behind him, a duckling’s kite is stuck. Peep, peep! Philbert is too busy reading to help.',
  'A tall fox in stripy socks helps beetles cross the path. Gussie Brushwick says nothing. She just lifts her STOP sign.',
  'Philbert bows to a daisy. “I shall NOT squash you!” His big bottom knocks over a squirrel’s acorn tower.',
  'Philbert doesn’t notice. He writes, “Was VERY kind to a daisy.” Up goes the STOP sign, even higher.',
  '“What do you notice, Ranger {name}? Over.” “Philbert talks about kind, but the kite is still stuck. Over.”',
  '“I would never hurt a fly!” says Philbert. A tiny hedgehog squeaks from a welly, “Help!” “Shh!” says Philbert. He’s too busy talking about being kind.',
  'Gussie speaks at last. “Kind to daisies is nice. But be kind to the ones who need you, right now.”',
  '“But I have BADGES!” says Philbert. His sash snags on a bramble, and the badges plink into the stream.',
  'Philbert pulls, {name} holds, Grandad counts. POP! Out comes the hedgehog. It hugs his toe. “Better than a badge!”',
  'Philbert gets the kite down and builds a new acorn tower. His Big Book becomes the kite’s tail. Now he’s too busy helping to talk about it!',
  'Gussie writes Actually Kind on one lid and pins it on him. Philbert almost makes a speech. He just says, “Thank you.”',
  'At home, Grandad booms, “I’m the BEST washer-upper!” {name} hands over a tea towel. “Less telling, more drying. Over!”',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  '{name} and Grandad are playing Forest Rangers in the garden. The walkie-talkie is a wooden spoon. “Ranger {name}, come in,” says Grandad, knees going click-click. “Over.”',
  '“There’s a gap in the hedge, Grandad. Over.” They crawl through, and the pretend wood turns into a real one, full of bluebells. “Well, I never. Over.”',
  'BOOM, BOOM, BOOM. A big round bear marches up in a red sash covered in badges. “I am Philbert Puddingpaw,” he booms, “the KINDEST bear in the wood!”',
  'One badge says Best at Not Stepping on Daisies. They are all jam-jar lids with wobbly crayon writing. “Did Philbert make those?” whispers {name}. “Hmm. Over.”',
  'Philbert reads his golden Big Book of Being Kind. “Monday, waved at a cloud. Tuesday, did not sit on a snail.” Behind him, a duckling’s kite is stuck. Peep, PEEP!',
  'Down the path comes a thin fox in stripy socks, holding a round STOP sign. Gussie Brushwick is helping six beetles across the path. She says nothing. She just looks.',
  '“Watch this!” says Philbert, bowing to a daisy. “I shall NOT squash you.” His big furry bottom bumps a squirrel’s acorn tower. Clatter, plonk! Up goes the STOP sign.',
  'Philbert doesn’t even notice. He licks his pencil and writes, “Was VERY kind to a daisy.” The squirrel stares at her empty paws. The STOP sign goes up higher.',
  '“Ranger {name}, what do you notice? Over.” “Philbert talks about kind all day. But the kite and the acorns are still stuck. Over.” “Good noticing, Ranger. Over.”',
  '“I would never hurt a fly!” says Philbert from a stump. A fly lands on his nose. From a lost welly boot, a hedgehog squeaks, “Help, please!” “Shh! I’m being kind!”',
  'Gussie lowers her sign and speaks at last. “Philbert, being kind to daisies is very nice. But I’d much rather you were kind to the ones who need you. Right now.”',
  '“But… I have BADGES,” says Philbert. He spins round, and his sash snags on a bramble. Ping, plink! The badges roll into the stream. Philbert sits in a sad, round heap.',
  'Philbert pulls, {name} holds and Grandad counts, “One, two, THREE!” POP! Out comes the hedgehog, who hugs Philbert’s toe. “Oh,” says Philbert, going pink. “Better than a badge.”',
  'Now Philbert can’t stop. He lifts the duckling to reach the kite. He builds a taller acorn tower. His Big Book becomes a flappy kite tail. He writes nothing down.',
  'The duckling brings back one jam-jar lid. Gussie writes Actually Kind on it and pins it to Philbert’s sash. He opens his mouth for a speech… then just says, “Thank you.”',
  'At home, Grandad booms at the sink, “I’m the BEST washer-upper in the house!” {name} hands Grandad a tea towel. “Less telling, more drying. Over.” “Over and out!”',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'It’s Saturday, and {name} and Grandad are playing Forest Rangers in the garden. The walkie-talkie is a wooden spoon. “Ranger {name}, come in,” says Grandad, knees going click-click. “Over.”',
  '“Ranger Grandad, there’s a gap in the hedge. Over.” They crawl through, and the pretend wood turns into a real one, full of bluebells: Thimblethorn Wood. “Well, I never,” whispers Grandad. “Over.”',
  'BOOM, BOOM, BOOM. A big round bear marches down the path in a red sash covered in badges. “I am Philbert Puddingpaw,” he booms, “the KINDEST bear in the whole wood. Ask me!”',
  'One badge says Best at Not Stepping on Daisies. Another says Gold Star for Gentle Sneezing. They are all jam-jar lids with wobbly crayon writing. “Did Philbert make those?” whispers {name}. “Hmm. Over.”',
  'Philbert reads his golden Big Book of Being Kind. “Monday: waved at a cloud. Tuesday: did not sit on a snail.” Behind him, a duckling’s kite is stuck in a tree. Peep, peep, PEEP!',
  'Down the path comes a tall, thin fox in stripy socks, holding a round STOP sign. Gussie Brushwick is helping six beetles across the path, one at a time. She says nothing. She just looks.',
  '“Watch this!” says Philbert, bowing to a daisy. “Little daisy, I shall NOT squash you.” As he bows, his big furry bottom bumps a squirrel’s acorn tower. Clatter, plonk! Up goes Gussie’s STOP sign.',
  'Philbert doesn’t even notice. He licks his pencil and writes, “Thursday: was VERY kind to a daisy.” The squirrel stares at her empty paws. The STOP sign goes up higher, and Gussie’s socks quiver.',
  '“Ranger {name},” whispers Grandad, “what do you notice? Over.” “Philbert talks about kind all day long. But the kite and the acorns are still stuck. Over.” “Good noticing, Ranger. Over.”',
  'Philbert climbs a stump. “I would never hurt a fly!” A fly lands on his nose. He does not hurt it. From a lost welly boot, a tiny hedgehog squeaks, “Help, please!” “Shh! I’m being kind!”',
  'Gussie lowers her STOP sign and speaks at last. “Philbert, being kind to daisies and flies is very nice. But I would much rather you were kind to the ones who need you. Right now.”',
  'Philbert’s nose droops. “But… I have BADGES.” He spins round, and his sash snags on a bramble. Ping, ping, plink! The badges roll into the stream. Philbert sits down in a sad, round heap.',
  'Philbert pulls, {name} holds and Grandad counts, “One, two, THREE!” POP! Out comes the hedgehog, who hugs Philbert’s big toe. “Oh,” says Philbert, going pink. “That felt better than a badge.”',
  'Now Philbert can’t stop. He lifts the duckling up to reach the kite. He builds the squirrel a taller acorn tower. He tears pages from his Big Book to make a flappy kite tail. He writes nothing down.',
  'The duckling paddles back with one jam-jar lid in her beak. Gussie writes Actually Kind on it and pins it to Philbert’s sash. He opens his mouth for a speech… then just says, “Thank you.”',
  'Back home, Grandad stands at the sink. “I am the BEST washer-upper in the house,” he booms, like a bear. {name} hands Grandad a tea towel. “Less telling, more drying. Over.” “Over and out!”',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'It’s Saturday, and {name} and Grandad are playing Forest Rangers in the garden. The ranger hut is a box. The walkie-talkie is a wooden spoon. “Ranger {name}, come in,” says Grandad, knees going click-click. “Over.”',
  '“Ranger Grandad, there’s a gap in the hedge. Over.” They crawl through, and the pretend wood turns into a real one, with bluebells and a signpost: Thimblethorn Wood. “Well, I never,” whispers Grandad. “Over.”',
  'BOOM, BOOM, BOOM. A big round bear marches down the path in a red sash covered in shiny badges. “I am Philbert Puddingpaw,” he booms, “the KINDEST bear in the whole wood. Ask anybody. Actually, ask me.”',
  'The badges say Best at Not Stepping on Daisies and Gold Star for Gentle Sneezing. They are all jam-jar lids in the same wobbly crayon. “Grandad,” whispers {name}. “Did Philbert make those?” “Hmm. Over.”',
  'Philbert opens his golden Big Book of Being Kind. “Monday: waved at a cloud. Tuesday: did not sit on a snail. Wednesday: smiled at a puddle.” Behind him, a duckling’s kite is stuck in a tree. Peep, PEEP!',
  'Down the path comes a tall, thin fox in stripy knee socks, carrying a round STOP sign. Gussie Brushwick is walking six beetles across the path, one at a time. She says nothing. She just looks at Philbert.',
  '“Watch this!” says Philbert, bowing low to a daisy. “Good morning, little daisy. I shall NOT squash you.” As he bows, his big furry bottom bumps a squirrel’s acorn tower. Clatter, plonk! Up goes Gussie’s STOP sign.',
  'Philbert doesn’t even notice. He licks his pencil and writes, “Thursday: was VERY kind to a daisy.” The squirrel stares at her empty paws. Gussie’s STOP sign goes up a little higher, and her socks quiver.',
  '“Ranger {name},” whispers Grandad into the spoon, “what do you notice? Over.” “Philbert talks about kind all day long. But the kite and the acorns are still stuck. Over.” “Good noticing, Ranger. Over.”',
  'Philbert climbs a stump. “I would never hurt a fly!” A fly lands on his nose. He does not hurt it. But from a lost welly boot, a tiny hedgehog squeaks, “Help, please!” “Shh,” says Philbert. “I’m being kind.”',
  'Gussie lowers her STOP sign and speaks at last. “Philbert, being kind to daisies and flies is very nice. But I would much rather you were kind to the ones who actually need you. Right now. Today.”',
  'Philbert’s nose droops. “But… I have BADGES.” He spins round so fast that his sash snags on a bramble. Ping, ping, plink! The badges roll into the stream. Philbert sits down in a sad, round heap.',
  'Philbert pulls, {name} holds and Grandad counts, “One, two, THREE!” POP! Out comes the hedgehog, and Philbert lands on his bottom. The hedgehog hugs his toe. “Oh,” says Philbert, going pink. “That felt better than a badge.”',
  'Now Philbert can’t stop. He lifts the duckling up to reach the kite. He builds the squirrel a taller acorn tower. He tears pages from his Big Book to make the kite a flappy tail. He writes nothing down.',
  'The duckling paddles back with one jam-jar lid in her beak. Gussie writes Actually Kind on it and pins it to Philbert’s sash. He opens his mouth to make a speech… then shuts it, and simply says, “Thank you.”',
  'Back home, Grandad stands at the sink. “I am the BEST washer-upper in the whole house,” he booms, like a bear. {name} hands Grandad a tea towel. “Less telling, more drying, Grandad. Over.” “Over and out!”',
];

export default {
  id: 'philbert-puddingpaw-has-a-badge-for-everything',
  title: 'Philbert Puddingpaw Has a Badge for Everything',
  mood: 'daytime',
  genre: 'fablesTruth',
  voice: 'family-talk',
  touches: ['pretend-turns-real', 'kind-heroes', 'big-little-moments'],
  source: {
    tale: 'The Bear and the Fox',
    origin: 'Aesop’s Fables (Townsend no. 29)',
  },
  blurb:
    'A game of Forest Rangers with Grandad leads {name} through the hedge to Philbert Puddingpaw, a bear with homemade badges for being kind to daisies, who keeps stepping right past everyone who actually needs a hand. Over!',
  lesson: 'Saying you’re kind isn’t the same as being kind: help the ones who need you, right now.',
  artStyle:
    'Warm cut-paper collage with crayon and pencil texture on top, like a scrapbook come alive: torn-paper bluebells, layered green paper trees, a cardboard-box ranger hut drawn with real box texture, and a crooked signpost reading Thimblethorn Wood. Palette of bluebell violet, moss green, honey brown, poppy red and cream, with a faint pale crescent moon in the daytime sky. Grandad is a cheerful round-faced grandfather with a white beard, a khaki ranger waistcoat over a knitted jumper, rolled-up trousers and a wooden spoon walkie-talkie; little click-click lines appear by his knees whenever he bends. Philbert Puddingpaw is a big, round, honey-brown bear with a cream tummy, a pink nose and a bright red sash covered edge to edge in jam-jar-lid badges with wobbly crayon writing; he carries a huge golden notebook titled My Big Book of Being Kind and a stubby pencil. Gussie Brushwick is a tall, very thin rust-red fox with a white chin, red-and-white stripy knee socks and a round red-and-white lollipop sign that says STOP, which rises higher every time Philbert boasts. The duckling is small and yellow with a blue kite, the squirrel is grey with an acorn tower, and the hedgehog is tiny and brown. Funny, cosy and kind.',
  scenes: [
    'A back garden: the child and Grandad in a cardboard-box ranger hut, Grandad talking into a wooden spoon, click-click lines by his knees.',
    'The two crawling through a gap in the hedge into a real bluebell wood with a crooked signpost: Thimblethorn Wood.',
    'Philbert the big round bear marching down the path, red sash crowded with jam-jar-lid badges, chest puffed out.',
    'Close-up of the wobbly crayon badges; the child whispering to Grandad behind a hand.',
    'Philbert reading his golden Big Book of Being Kind; behind him a yellow duckling peeping at a blue kite stuck in a tree.',
    'Gussie the thin fox in stripy socks walking six beetles across the path behind her STOP sign, staring at Philbert.',
    'Philbert bowing to a daisy while his furry bottom knocks over a squirrel’s acorn tower; acorns flying; STOP sign rising.',
    'Philbert writing in his book, tongue out; the squirrel with empty paws; the STOP sign higher still.',
    'Grandad whispering into the spoon; the child pointing at the stuck kite and scattered acorns.',
    'Philbert on a stump with a fly on his nose, everyone clapping; a tiny hedgehog stuck in a welly boot, squeaking.',
    'Gussie lowering her STOP sign and speaking; the whole wood hushed, even the beetles still.',
    'Philbert’s sash snagged on a bramble; jam-jar-lid badges rolling into the stream; Philbert sitting in a sad heap.',
    'Philbert, the child and Grandad pulling the welly; the hedgehog popping out and hugging Philbert’s toe; Philbert blushing pink.',
    'Philbert lifting the duckling to the kite, a tall new acorn tower, the kite flying with a tail of torn notebook pages.',
    'The duckling holding a dripping lid; Gussie pinning on a badge that says Actually Kind; Philbert saying a quiet thank you.',
    'Grandad at the kitchen sink, booming with soapy hands; the child holding out a tea towel with a grin.',
  ],
  text: {
    '2-3': { simple: step1, harder: step2, challenging: step3 },
    '4-5': { simple: step2, harder: step3, challenging: step4 },
    '6-7': { simple: step3, harder: step4, challenging: step5 },
    '8-9': { simple: step4, harder: step5, challenging: step6 },
  },
  choices: [
    {
      afterPage: 7,
      ask: 'Acorns everywhere! What should {name} do: help the squirrel pick them up, or call Philbert to look?',
      options: [
        {
          icon: '🌰',
          label: 'Pick up acorns',
          line: '{name} starts picking up acorns, one by one.',
        },
        {
          icon: '📣',
          label: 'Call Philbert',
          line: '“Philbert, look at the acorns!” calls {name}.',
        },
      ],
    },
    {
      afterPage: 12,
      ask: 'Philbert is a sad, round heap. What should {name} say: “Come and help with me,” or “Want to be kind for real?”',
      options: [
        {
          icon: '🤝',
          label: 'Come and help me',
          line: '“Come and help with me,” says {name}, pointing at the lost welly boot.',
        },
        {
          icon: '💛',
          label: 'Be kind for real',
          line: '“Want to be kind for real?” asks {name}, pointing at the lost welly boot.',
        },
      ],
    },
  ],
} satisfies StarterStory;
