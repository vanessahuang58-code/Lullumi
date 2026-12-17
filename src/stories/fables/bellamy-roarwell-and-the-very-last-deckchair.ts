import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  '{name} at the beach!',
  'Hot lion. “Shade!”',
  'Big bear. “MINE!”',
  '“Grabby paws!” Tug!',
  'SNAP! Squish!',
  'Pinker. Crosser.',
  'Tug, tug, tug!',
  'Flop. Puff.',
  'Fox sits. “Ahh.”',
  '“HEY!”',
  '“Grabby paws, breathe out slow!”',
  'Tower! Shade for all!',
  'SNAP! Oops, fox!',
  'Crab’s turn. Ahh.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  '{name} comes to Twinkle Sands. One chair. One shade.',
  'Bellamy the lion has a pink, sunburnt nose. “Shade!”',
  'Gwendolyn the lifeguard bear wants a tall chair. “MINE!”',
  'Gwendolyn sings, “Grabby paws, breathe out slow…” Tug, tug!',
  'They both sit at once. SNAP! A bear-and-lion sandwich!',
  'In the hot sun, Bellamy gets pinker, and crosser.',
  'Gwendolyn starts the song again. “MINE!” roars Bellamy.',
  'Round and round they tug, until they flop. Puff!',
  'Lowell the old fox strolls up. Click! He sits. “Ahh.”',
  '“HEY!” say Bellamy and Gwendolyn. “You were busy,” says Lowell.',
  '{name} helps them sing the whole song, all the way through.',
  'They build a tall sand tower with a towel roof!',
  'SNAP! The chair folds up on Lowell. “Sorry!” he says.',
  'Everyone shares the shade. Now a crab sits in the chair.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Two suns shine on Twinkle Sands. {name} spots one stripy deckchair under the only sunshade on the whole beach.',
  'Bellamy Roarwell the lion stomps up. His nose is pink with sunburn. “Shade! I need that chair!”',
  'Gwendolyn Hummock the lifeguard bear stomps up too. “I need a tall chair to watch the sea! MINE!”',
  'Gwendolyn has a song for grabby feelings. “Grabby paws? Breathe out slow…” But Bellamy grabs the chair. Tug!',
  'Then both of them sit down at exactly the same time. SNAP! The chair folds into a lion-and-bear sandwich.',
  'They wriggle out, still cross. The longer Bellamy stands in the sun, the pinker his nose gets, and the crosser he gets.',
  'Gwendolyn tries her song again. “Grabby paws? Breathe out—” “MINE!” roars Bellamy. Round and round they tug.',
  'They tug until they have dug a big circle in the sand. Then they both flop down, puffed out. Phew.',
  'An old fox in a knotted hanky strolls along. Lowell Nappsworth unfolds the chair, click, and sits down. “Ahhh.”',
  '“HEY!” shout Bellamy and Gwendolyn. Lowell sips his tea. “You two were very busy. A chair shouldn’t sit empty.”',
  'Bellamy sighs. “If we’d taken turns, we’d both have had a sit.” {name} says, “Let’s sing the whole song.”',
  'They build a tall sand tower with Bellamy’s towel cape for a roof: high for Gwendolyn, shady for Bellamy.',
  'SNAP! The old deckchair folds up on Lowell. Everyone unfolds him. “Sorry I took your chair,” says Lowell.',
  'Everyone shares the shady tower and sings the song together. Then a tiny crab climbs into the empty deckchair.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Two suns shine over Twinkle Sands, so the beach is twice as hot. {name} spots one stripy deckchair under the only sunshade on the whole beach. Just one.',
  'Bellamy Roarwell the lion stomps up in a beach towel cape. His nose is pink with sunburn and striped with white cream. “Shade!” he puffs. “That chair is mine!”',
  'Gwendolyn Hummock, the lifeguard bear, stomps up from the other side with her red float and her binoculars. “I need a tall chair to watch the sea! MINE!”',
  'Gwendolyn feels her paws go hot and grabby, so she starts her song: “Grabby paws, hot and tight, breathe it out…” But Bellamy grabs the chair. Tug!',
  'Then they both sit down at exactly the same moment. SNAP! The deckchair folds up with both of them inside, like a lion-and-bear sandwich.',
  'They wriggle out, crosser than ever. The longer Bellamy stands in the hot sun, the pinker his nose gets. And the pinker it gets, the grumpier he grows.',
  'Gwendolyn tries her song again. “Grabby paws, hot and tight, breathe it—” “MINE!” roars Bellamy. Round and round the sunshade they tug, huffing and puffing.',
  'They tug until they have dug a deep circle in the sand. Then they both flop down flat, back to back, too puffed out to say one more word.',
  'Along strolls Lowell Nappsworth, a skinny old fox in a knotted spotty hanky, with a flask of tea. He unfolds the deckchair, click, first try, and sits. “Ahhh.”',
  'Gwendolyn peeks through her binoculars the wrong way round. “A teeny fox is in our chair!” “HEY!” roars Bellamy. “You two were busy,” says Lowell. “A chair shouldn’t sit empty.”',
  'Bellamy flops back down. “If we’d taken turns, we’d both have had a sit.” “Now neither of us has,” says Gwendolyn. “Sing the whole song,” says {name}. So they do.',
  'They build a tall sand lookout tower with Bellamy’s towel cape for a roof. It is high enough for Gwendolyn to watch the sea, and shady enough for Bellamy’s nose.',
  'SNAP! Down on the sand, the old deckchair folds up on Lowell, tea and all. Everyone runs to unfold him. “Sorry I took your chair,” Lowell mumbles.',
  '“Come up into the shade,” says Gwendolyn. They all sing the song together, and Bellamy’s nose fades back to plain. Then a tiny crab climbs into the empty deckchair. Its turn.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Two suns shine over Twinkle Sands, so the beach is twice as hot as a normal beach. {name} spots one stripy deckchair under the only sunshade on the whole shore. Just one. That’s going to be a problem.',
  'Bellamy Roarwell the lion stomps up in a beach towel cape. His nose is pink with sunburn and striped with white cream, because he burns in about four minutes. “Shade!” he puffs. “That chair is mine!”',
  'Gwendolyn Hummock, the lifeguard bear, stomps up from the other side with her red float and her binoculars. “A lifeguard needs a tall chair to watch the sea,” she says. “MINE!”',
  'Gwendolyn feels her paws go hot and grabby, so she starts her special song: “Grabby paws, hot and tight, breathe it out, don’t tug and fight…” But Bellamy grabs the chair. Tug!',
  'Then they both sit down at exactly the same moment. SNAP! The deckchair folds up with both of them inside, like a lion-and-bear sandwich with sand for jam.',
  'They wriggle out, crosser than ever. And the longer Bellamy stands in the hot sun, the pinker his nose gets. The pinker it gets, the grumpier he grows. It’s a very pink, very grumpy circle.',
  'Gwendolyn tries her song again. “Grabby paws, hot and tight, breathe it—” “MINE!” roars Bellamy, right over the top of it. Round and round the sunshade they tug, huffing and puffing.',
  'They tug until they have dug a deep circle in the sand, like a moat with no castle. Then they both flop down flat, back to back, far too puffed out to say one more word.',
  'Along strolls Lowell Nappsworth, a skinny old fox in a knotted spotty hanky, carrying a flask of tea and a crossword. He unfolds the deckchair, click, first try, and settles in. “Ahhh.”',
  'Gwendolyn peeks through her binoculars the wrong way round. “There’s a teeny fox in our chair!” “HEY!” roars Bellamy. Lowell sips his tea. “You two were busy. A chair shouldn’t sit empty.”',
  'Bellamy flops back down. “If we’d taken turns, we’d both have had a sit by now.” “And now neither of us has,” says Gwendolyn. “Sing the whole song,” says {name}. And this time, nobody roars over it.',
  'They build a tall sand lookout tower and stretch Bellamy’s towel cape over the top for a roof. It is high enough for Gwendolyn to watch every wave, and shady enough for Bellamy’s poor nose. Much better than a chair.',
  'SNAP! Down on the sand, the old deckchair folds up on Lowell, tea, crossword and all. Everyone runs down to unfold him. “Sorry I took your chair,” Lowell mumbles, with a sandy face.',
  '“Come up into the shade,” says Gwendolyn. They all sing the song together, and Bellamy’s nose fades back to plain. Down below, a tiny crab climbs into the empty deckchair and stretches out. Its turn.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'Two suns shine over Twinkle Sands, so the beach is exactly twice as hot as an ordinary beach. {name} spots one stripy deckchair under the only sunshade on the whole shore. Just one. That is definitely going to be a problem.',
  'Bellamy Roarwell the lion stomps up in a beach towel cape. His nose is pink with sunburn and striped with thick white cream, because he burns in about four minutes flat. “Shade!” he puffs. “That chair is mine!”',
  'Gwendolyn Hummock, the lifeguard bear, stomps up from the other side with her red float under one arm and her binoculars bouncing. “A lifeguard needs a tall chair to watch the sea,” she announces. “MINE!”',
  'Gwendolyn feels her paws go hot and grabby, so she starts her special song: “Grabby paws, hot and tight, breathe it out, don’t tug and fight. Take a turn…” But Bellamy has already grabbed the chair. Tug!',
  'Then they both try to sit down at exactly the same moment. SNAP! The deckchair folds up with both of them inside, like a lion-and-bear sandwich with sand instead of jam. Their legs wave in the air.',
  'They wriggle out, crosser than ever. And the longer Bellamy stands in the blazing sun, the pinker his nose gets. The pinker it gets, the grumpier he grows, and the grumpier he grows, the longer he stands there arguing.',
  'Gwendolyn bravely tries her song again. “Grabby paws, hot and tight, breathe it—” “MINE!” roars Bellamy, right over the top of it. Round and round the sunshade they tug the chair, huffing and puffing.',
  'They tug until they have dug a deep circle in the sand, like a moat with no castle in the middle. Then they both flop down flat, back to back, far too puffed out to say even one more grumpy word.',
  'Along strolls Lowell Nappsworth, a skinny old fox in a knotted spotty hanky and rolled-up trousers, carrying a flask of tea and a crossword. He unfolds the deckchair, click, first try, and settles in. “Ahhh. Lovely.”',
  'Gwendolyn peeks through her binoculars the wrong way round. “There’s a teeny-tiny fox in our chair!” “HEY!” roars Bellamy. Lowell sips his tea politely. “You two were terribly busy. And a chair shouldn’t sit empty.”',
  'Bellamy flops back down on the hot sand. “If we’d taken turns, we’d both have had a sit by now.” “And now neither of us has,” sighs Gwendolyn. “Sing the whole song,” says {name}. And this time, nobody roars over the top.',
  'Together they build a tall sand lookout tower and stretch Bellamy’s towel cape over the top for a roof. It is high enough for Gwendolyn to watch every single wave, and shady enough for Bellamy’s poor pink nose. Much better than one chair.',
  'SNAP! Down on the sand, the wobbly old deckchair folds up on Lowell, tea, crossword and all. Everyone runs down to unfold him. “I’m sorry I took your chair while you were squabbling,” Lowell mumbles, with a very sandy face.',
  '“Come up into the shade,” says Gwendolyn. They all sing the song together, and Bellamy’s nose slowly fades back to plain lion colour. Down below, a tiny crab climbs into the empty deckchair and stretches out its legs. Its turn now.',
];

export default {
  id: 'bellamy-roarwell-and-the-very-last-deckchair',
  title: 'Bellamy Roarwell and the Very Last Deckchair',
  mood: 'daytime',
  genre: 'fablesTogether',
  voice: 'feelings-song',
  touches: ['feelings-strategy', 'grumpy-heart'],
  source: { tale: 'The Lion, the Bear, and the Fox', origin: 'Aesop’s Fables (Townsend no. 153)' },
  blurb:
    'A sunburnt lion and a lifeguard bear both want the last deckchair on a beach with two suns, so they tug, and tug, and SNAP. Guess who strolls up with a flask of tea? {name} helps them finally finish their grabby-paws song.',
  lesson:
    'When two friends squabble over one thing, they can both end up with nothing. Taking turns is better.',
  artStyle:
    'Sun-bleached cut-paper collage with crayon texture on top, big flat shapes and lots of hot white sand, so the one patch of shade always stands out. Palette: lemon and tangerine for the two suns, turquoise sea, candy-stripe red and white for the deckchair and sunshade, sandy beige, with a pop of flamingo pink for Bellamy’s nose. Twinkle Sands is a wide beach on a planet with two suns side by side in the sky and a ringed planet faint on the horizon. Bellamy Roarwell is a big golden lion with a fluffy sand-coloured mane, a blue-and-white striped beach towel tied on like a cape, and a nose that is pink with sunburn with one thick stripe of white sun cream down it; the pink gets brighter the crosser he is, and fades to plain on the last page. Gwendolyn Hummock is a huge, round brown bear lifeguard in a red swimsuit, with a red float tucked under one arm and black binoculars on a cord round her neck that she lifts to her eyes in almost every picture. Lowell Nappsworth is a skinny, elderly red fox with grey whiskers, a white-and-red spotty hanky knotted on his head, rolled-up green trousers, a tartan flask of tea and a folded crossword. The deckchair is red-and-white striped and very wobbly. A tiny orange crab watches from the corner of many pages and finally takes the chair.',
  scenes: [
    'Twinkle Sands under two suns; the child with bucket and spade looking at one stripy deckchair under the only sunshade; a tiny orange crab peeking from the sand.',
    'Bellamy the lion in his striped towel cape stomping up, nose pink with a white stripe of sun cream, pointing at the chair.',
    'Gwendolyn the lifeguard bear with red float and binoculars stomping up from the other side; both paws on the chair; “MINE!”',
    'Gwendolyn singing with her eyes shut and musical notes rising, while Bellamy yanks the chair the other way.',
    'Both of them sitting at once; the deckchair snapped shut around them like a sandwich, four legs waving.',
    'Bellamy, nose glowing brighter pink, glaring; Gwendolyn checking the sea through her binoculars; the crab shaking its head.',
    'The two of them tugging the chair round and round the sunshade, a ring of footprints in the sand, Bellamy roaring over the song.',
    'Both flopped flat, back to back, in the bottom of a deep circle they have dug, tongues out, puffed.',
    'Lowell the skinny old fox in his knotted spotty hanky unfolding the chair in one neat click and sitting with his flask and crossword.',
    'Gwendolyn looking through her binoculars the wrong way round, seeing a teeny fox; Bellamy’s mane on end; Lowell sipping calmly.',
    'The child, Bellamy and Gwendolyn sitting in the sun singing together, notes floating up; Bellamy’s nose a little less pink.',
    'Everyone building a tall sand lookout tower with Bellamy’s towel cape stretched over the top as a roof; Gwendolyn on top with binoculars.',
    'The deckchair snapped shut on Lowell, tea splashing, crossword flying; everyone running to unfold him; his sandy, sorry face.',
    'All four in the shade of the tower singing; Bellamy’s nose plain again; below, the tiny crab stretched out in the deckchair like a king.',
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
      ask: 'What should {name} shout to the tugging lion and bear?',
      options: [
        {
          icon: '🔁',
          label: 'Take turns!',
          line: '“Take turns!” shouts {name}. But nobody is listening yet.',
        },
        {
          icon: '🤝',
          label: 'Share it!',
          line: '“Share it!” shouts {name}. But nobody is listening yet.',
        },
      ],
    },
    {
      afterPage: 11,
      ask: 'How should {name} start making shade for everyone?',
      options: [
        {
          icon: '🏰',
          label: 'Dig a sand tower',
          line: '“Let’s build something better,” says {name}, scooping up sand.',
        },
        {
          icon: '🏖️',
          label: 'Grab the towel cape',
          line: '“Let’s build something better,” says {name}, holding up the towel.',
        },
      ],
    },
  ],
} satisfies StarterStory;
