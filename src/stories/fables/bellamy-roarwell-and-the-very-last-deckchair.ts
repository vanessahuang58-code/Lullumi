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
  '{name} is at the beach. It’s very hot and sunny. There’s just one chair, with one umbrella over it.',
  'Here comes Bellamy the lion. The sun burned his nose, so it’s all pink. Ouch! “I need that chair! I need to sit in the shade!”',
  'Here comes Barbalou. She’s a bear, and she keeps swimmers safe. “I need that chair! I need to sit up high, so I can see everyone. It’s MINE!”',
  'Barbalou has a rhyme that helps her calm down. “Grabby paws, breathe out slow…” But Bellamy grabs the chair! So she stops and grabs it too. Tug, tug!',
  'Then they both sit down at the same time. SNAP! The chair folds up with both of them in it! It’s a lion and bear sandwich!',
  'They get out. But they’re still mad. The sun is so hot! Bellamy’s nose gets pinker and pinker, and he gets madder and madder.',
  'Barbalou tries her rhyme again. “Grabby paws, breathe out…” “MINE!” roars Bellamy. He won’t listen!',
  'They pull the chair around and around and around. Then they’re too tired to pull. Flop! They both fall down on the sand.',
  'An old fox walks by. His name is Lowell. He sees that nobody is in the chair. Click! He opens it and sits down. “Ahh.”',
  '“HEY! That’s our chair!” they say. “You weren’t using it,” says Lowell. “You were too busy fighting.”',
  'Bellamy feels silly. “We could have taken turns,” he says. So {name} helps them say the whole rhyme. “Grabby paws, breathe out slow.” Now they feel calm.',
  'They make a big tower out of sand! It has a towel for a roof. It’s high, so Barbalou can see. And it’s shady, so Bellamy’s nose feels better!',
  'SNAP! The old chair folds up on Lowell! They all help him get out. “I’m sorry I took your chair,” he says.',
  'Now they all sit in the shade together. Nobody wants the chair now. Look! A tiny crab sits in it!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Two suns shine on Twinkle Sands. {name} spots one stripy deckchair under the only sunshade on the whole beach.',
  'Bellamy Roarwell the lion stomps up. His poor nose is bright pink with sunburn. “Shade! I need to get out of the sun! I need that chair!”',
  'Barbalou Paddlepaw the lifeguard bear stomps up too. Her job is to keep the swimmers safe. “I need a tall chair, so I can watch the sea! MINE!”',
  'Barbalou has a rhyme that calms down grabby feelings. “Grabby paws? Breathe out slow…” But before she can finish it, Bellamy grabs the chair. Tug!',
  'They tug and tug. Then both of them sit down at exactly the same time. SNAP! The chair folds up with them inside, like a lion-and-bear sandwich.',
  'They wriggle out, still cross. The longer Bellamy stands in the sun, the pinker his nose gets, and the crosser he gets.',
  'Barbalou tries her rhyme again. “Grabby paws? Breathe out—” “MINE!” roars Bellamy. So she never gets to the end of it. Round and round they tug.',
  'They tug until they have dug a big circle in the sand. Then they both flop down, puffed out. Phew.',
  'An old fox in a knotted hanky strolls along. He sees an empty chair with nobody in it. Lowell Nappsworth unfolds it, click, and sits down. “Ahhh.”',
  '“HEY!” shout Bellamy and Barbalou. Lowell sips his tea. “You two were very busy. A chair shouldn’t sit empty.”',
  'Bellamy sighs. “If we’d taken turns, we’d both have had a sit.” “Let’s say the whole rhyme this time,” says {name}. So they do, and they all feel calmer.',
  'They build a tall sand tower with Bellamy’s towel cape for a roof. It’s high, so Barbalou can watch the sea. It’s shady, so Bellamy’s nose can cool down.',
  'SNAP! The old deckchair folds up on Lowell. Everyone unfolds him. “Sorry I took your chair,” says Lowell.',
  'Everyone shares the shady tower and says the rhyme together. Nobody wants the old deckchair now. Nobody but a tiny crab, who climbs in and sits down.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Two suns shine over Twinkle Sands, so the beach is twice as hot. {name} spots one stripy deckchair under the only sunshade on the whole beach. Just one.',
  'Bellamy Roarwell the lion stomps up in a beach towel cape. His nose is pink with sunburn and striped with white cream. “Shade!” he puffs. “That chair is mine!”',
  'Barbalou Paddlepaw, the lifeguard bear, stomps up from the other side with her red float and her binoculars. “I need a tall chair to watch the sea! MINE!”',
  'Barbalou feels her paws go hot and grabby, so she starts her rhyme: “Grabby paws, hot and tight, breathe it out…” But Bellamy grabs the chair. Tug!',
  'Then they both sit down at exactly the same moment. SNAP! The deckchair folds up with both of them inside, like a lion-and-bear sandwich.',
  'They wriggle out, crosser than ever. The longer Bellamy stands in the hot sun, the pinker his nose gets. And the pinker it gets, the grumpier he grows.',
  'Barbalou tries her rhyme again. “Grabby paws, hot and tight, breathe it—” “MINE!” roars Bellamy. Round and round the sunshade they tug, huffing and puffing.',
  'They tug until they have dug a deep circle in the sand. Then they both flop down flat, back to back, too puffed out to say one more word.',
  'Along strolls Lowell Nappsworth, a skinny old fox in a knotted spotty hanky, with a flask of tea. He unfolds the deckchair, click, first try, and sits. “Ahhh.”',
  'Barbalou peeks through her binoculars the wrong way round. “A teeny fox is in our chair!” “HEY!” roars Bellamy. “You two were busy,” says Lowell. “A chair shouldn’t sit empty.”',
  'Bellamy flops back down. “If we’d taken turns, we’d both have had a sit.” “Now neither of us has,” says Barbalou. “Say the whole rhyme,” says {name}. So they do.',
  'They build a tall sand lookout tower with Bellamy’s towel cape for a roof. It is high enough for Barbalou to watch the sea, and shady enough for Bellamy’s nose.',
  'SNAP! Down on the sand, the old deckchair folds up on Lowell, tea and all. Everyone runs to unfold him. “Sorry I took your chair,” Lowell mumbles.',
  '“Come up into the shade,” says Barbalou. They all say the rhyme together, and Bellamy’s nose fades back to plain. Then a tiny crab climbs into the empty deckchair. Its turn.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Two suns shine over Twinkle Sands, so the beach is twice as hot as a normal beach. {name} spots one stripy deckchair under the only sunshade on the whole shore. Just one. That’s going to be a problem.',
  'Bellamy Roarwell the lion stomps up in a beach towel cape. His nose is pink with sunburn and striped with white cream, because he burns in about four minutes. “Shade!” he puffs. “That chair is mine!”',
  'Barbalou Paddlepaw, the lifeguard bear, stomps up from the other side with her red float and her binoculars. “A lifeguard needs a tall chair to watch the sea,” she says. “MINE!”',
  'Barbalou feels her paws go hot and grabby, so she starts her special rhyme: “Grabby paws, hot and tight, breathe it out, don’t tug and fight…” But Bellamy grabs the chair. Tug!',
  'Then they both sit down at exactly the same moment. SNAP! The deckchair folds up with both of them inside, like a lion-and-bear sandwich with sand for jam.',
  'They wriggle out, crosser than ever. And the longer Bellamy stands in the hot sun, the pinker his nose gets. The pinker it gets, the grumpier he grows. It’s a very pink, very grumpy circle.',
  'Barbalou tries her rhyme again. “Grabby paws, hot and tight, breathe it—” “MINE!” roars Bellamy, right over the top of it. Round and round the sunshade they tug, huffing and puffing.',
  'They tug until they have dug a deep circle in the sand, like a moat with no castle. Then they both flop down flat, back to back, far too puffed out to say one more word.',
  'Along strolls Lowell Nappsworth, a skinny old fox in a knotted spotty hanky, carrying a flask of tea and a crossword. He unfolds the deckchair, click, first try, and settles in. “Ahhh.”',
  'Barbalou peeks through her binoculars the wrong way round. “There’s a teeny fox in our chair!” “HEY!” roars Bellamy. Lowell sips his tea. “You two were busy. A chair shouldn’t sit empty.”',
  'Bellamy flops back down. “If we’d taken turns, we’d both have had a sit by now.” “And now neither of us has,” says Barbalou. “Say the whole rhyme,” says {name}. And this time, nobody roars over it.',
  'They build a tall sand lookout tower and stretch Bellamy’s towel cape over the top for a roof. It is high enough for Barbalou to watch every wave, and shady enough for Bellamy’s poor nose. Much better than a chair.',
  'SNAP! Down on the sand, the old deckchair folds up on Lowell, tea, crossword and all. Everyone runs down to unfold him. “Sorry I took your chair,” Lowell mumbles, with a sandy face.',
  '“Come up into the shade,” says Barbalou. They all say the rhyme together, and Bellamy’s nose fades back to plain. Down below, a tiny crab climbs into the empty deckchair and stretches out. Its turn.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'Two suns shine over Twinkle Sands, so the beach is exactly twice as hot as an ordinary beach. {name} spots one stripy deckchair under the only sunshade on the whole shore. Just one. That is definitely going to be a problem.',
  'Bellamy Roarwell the lion stomps up in a beach towel cape. His nose is pink with sunburn and striped with thick white cream, because he burns in about four minutes flat. “Shade!” he puffs. “That chair is mine!”',
  'Barbalou Paddlepaw, the lifeguard bear, stomps up from the other side with her red float under one arm and her binoculars bouncing. “A lifeguard needs a tall chair to watch the sea,” she announces. “MINE!”',
  'Barbalou feels her paws go hot and grabby, so she starts her special rhyme: “Grabby paws, hot and tight, breathe it out, don’t tug and fight. Take a turn…” But Bellamy has already grabbed the chair. Tug!',
  'Then they both try to sit down at exactly the same moment. SNAP! The deckchair folds up with both of them inside, like a lion-and-bear sandwich with sand instead of jam. Their legs wave in the air.',
  'They wriggle out, crosser than ever. And the longer Bellamy stands in the blazing sun, the pinker his nose gets. The pinker it gets, the grumpier he grows, and the grumpier he grows, the longer he stands there arguing.',
  'Barbalou bravely tries her rhyme again. “Grabby paws, hot and tight, breathe it—” “MINE!” roars Bellamy, right over the top of it. Round and round the sunshade they tug the chair, huffing and puffing.',
  'They tug until they have dug a deep circle in the sand, like a moat with no castle in the middle. Then they both flop down flat, back to back, far too puffed out to say even one more grumpy word.',
  'Along strolls Lowell Nappsworth, a skinny old fox in a knotted spotty hanky and rolled-up trousers, carrying a flask of tea and a crossword. He unfolds the deckchair, click, first try, and settles in. “Ahhh. Lovely.”',
  'Barbalou peeks through her binoculars the wrong way round. “There’s a teeny-tiny fox in our chair!” “HEY!” roars Bellamy. Lowell sips his tea politely. “You two were terribly busy. And a chair shouldn’t sit empty.”',
  'Bellamy flops back down on the hot sand. “If we’d taken turns, we’d both have had a sit by now.” “And now neither of us has,” sighs Barbalou. “Say the whole rhyme,” says {name}. And this time, nobody roars over the top.',
  'Together they build a tall sand lookout tower and stretch Bellamy’s towel cape over the top for a roof. It is high enough for Barbalou to watch every single wave, and shady enough for Bellamy’s poor pink nose. Much better than one chair.',
  'SNAP! Down on the sand, the wobbly old deckchair folds up on Lowell, tea, crossword and all. Everyone runs down to unfold him. “I’m sorry I took your chair while you were squabbling,” Lowell mumbles, with a very sandy face.',
  '“Come up into the shade,” says Barbalou. They all say the rhyme together, and Bellamy’s nose slowly fades back to plain lion colour. Down below, a tiny crab climbs into the empty deckchair and stretches out its legs. Its turn now.',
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
    'A sunburnt lion and a lifeguard bear both want the last deckchair on a beach with two suns, so they tug, and tug, and SNAP. Guess who strolls up with a flask of tea? {name} helps them finally finish their grabby-paws rhyme.',
  lesson:
    'When two friends squabble over one thing, they can both end up with nothing. Taking turns is better.',
  artStyle:
    'Sun-bleached cut-paper collage with crayon texture on top, big flat shapes and lots of hot white sand, so the one patch of shade always stands out. Palette: lemon and tangerine for the two suns, turquoise sea, candy-stripe red and white for the deckchair and sunshade, sandy beige, with a pop of flamingo pink for Bellamy’s nose. Twinkle Sands is a wide beach on a planet with two suns side by side in the sky and a ringed planet faint on the horizon. Bellamy Roarwell is a big golden lion with a fluffy sand-coloured mane, a blue-and-white striped beach towel tied on like a cape, and a nose that is pink with sunburn with one thick stripe of white sun cream down it; the pink gets brighter the crosser he is, and fades to plain on the last page. Barbalou Paddlepaw is a huge, round brown bear lifeguard in a red swimsuit, with a red float tucked under one arm and black binoculars on a cord round her neck that she lifts to her eyes in almost every picture. Lowell Nappsworth is a skinny, elderly red fox with grey whiskers, a white-and-red spotty hanky knotted on his head, rolled-up green trousers, a tartan flask of tea and a folded crossword. The deckchair is red-and-white striped and very wobbly. A tiny orange crab watches from the corner of many pages and finally takes the chair.',
  scenes: [
    'Twinkle Sands under two suns; the child with bucket and spade looking at one stripy deckchair under the only sunshade; a tiny orange crab peeking from the sand.',
    'Bellamy the lion in his striped towel cape stomping up, nose pink with a white stripe of sun cream, pointing at the chair.',
    'Barbalou the lifeguard bear with red float and binoculars stomping up from the other side; both paws on the chair; “MINE!”',
    'Barbalou singing with her eyes shut and musical notes rising, while Bellamy yanks the chair the other way.',
    'Both of them sitting at once; the deckchair snapped shut around them like a sandwich, four legs waving.',
    'Bellamy, nose glowing brighter pink, glaring; Barbalou checking the sea through her binoculars; the crab shaking its head.',
    'The two of them tugging the chair round and round the sunshade, a ring of footprints in the sand, Bellamy roaring over the song.',
    'Both flopped flat, back to back, in the bottom of a deep circle they have dug, tongues out, puffed.',
    'Lowell the skinny old fox in his knotted spotty hanky unfolding the chair in one neat click and sitting with his flask and crossword.',
    'Barbalou looking through her binoculars the wrong way round, seeing a teeny fox; Bellamy’s mane on end; Lowell sipping calmly.',
    'The child, Bellamy and Barbalou sitting in the sun singing together, notes floating up; Bellamy’s nose a little less pink.',
    'Everyone building a tall sand lookout tower with Bellamy’s towel cape stretched over the top as a roof; Barbalou on top with binoculars.',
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
