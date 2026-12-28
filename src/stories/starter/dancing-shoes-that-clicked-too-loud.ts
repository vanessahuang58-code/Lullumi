import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Music! Fiddles!',
  'Irish dancing!',
  'Niamh’s turn.',
  'Click! Clack! Loud!',
  'Everyone mixed up!',
  'The music stops.',
  'Oh, Niamh.',
  '{name} sees laces.',
  'Soft shoes! Hop, hop!',
  'Clap, clap!',
  'Click time!',
  'Tap, tap, Lumi!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  '{name} and Lumi are in Ireland. It’s a holiday called Saint Patrick’s Day. There’s music and dancing!',
  'The dancers keep their arms down and still. But their feet kick and hop so fast!',
  'Now it’s the turn of a girl named Niamh. She will do a soft, light dance, like a bird hopping on the grass.',
  'She starts to dance. CLICK, CLACK! Her shoes are so loud!',
  'The music man gets mixed up. He plays a different song! All the dancers bump into each other!',
  'The music stops. Everyone looks at Niamh’s feet.',
  '“I spoiled my dance,” says Niamh. She is sad.',
  '{name} looks at Niamh’s bag. There are soft black laces sticking out. There are more shoes in there!',
  'Niamh has two kinds of shoes, loud ones and soft ones. She put on the loud ones by mistake! Now she puts on the soft ones.',
  'This time, she dances as softly as a bird. Everyone claps!',
  'Later, there’s a loud dance. Now she can wear her loud shoes and click all she wants!',
  'Lumi dances too. Tap, tap, tap, go Lumi’s little claws!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'In Ireland, it’s Saint Patrick’s Day! The village hall is full of music, with fiddles, flutes and a little round drum.',
  'Irish dancers keep their arms straight by their sides while their feet kick, skip and leap, fast as can be.',
  'Niamh is dancing a reel, a light, springy dance. It should be quiet, like a bird hopping on grass.',
  'But when Niamh starts, her shoes go CLICK, CLACK, CLICK! They’re so loud that the windows rattle! Lumi’s ears go flat.',
  'The fiddler thinks it’s a different dance and changes the tune. The other dancers get all mixed up and bump into each other!',
  'The music stops. Everyone looks down at Niamh’s feet.',
  '“My dance is spoiled,” says Niamh, her cheeks pink.',
  'Then {name} notices something small. Peeking out of Niamh’s bag are two soft black laces.',
  'Her soft shoes! She’s wearing her hard, clicky shoes by mistake. She swaps them, and leaps as lightly as a bird.',
  'Everyone claps along. What a lovely, quiet, bouncy dance!',
  'Later, it’s time for the hard-shoe dance. Niamh puts her clicky shoes back on and clicks as loud as she likes!',
  'Lumi joins in, tapping little claws on the wooden floor. Tap, tap, tippy tap! Everyone laughs!',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'In Ireland, it’s Saint Patrick’s Day! The village hall is full of music, with fiddles, a tin whistle and a little round drum called a bodhrán.',
  'Irish dancers keep their arms straight by their sides while their feet kick, skip and leap, fast as can be. It looks like magic!',
  'Niamh is dancing a reel, a light, springy dance in soft shoes. It should be quiet, like a bird hopping on the grass.',
  'But when Niamh starts, her shoes go CLICK, CLACK, CLICK! They’re so loud that the windows rattle and the teacups jump!',
  'The fiddler thinks it must be a different dance and changes the tune. The other dancers get all mixed up and bump into each other like dominoes!',
  'The music stops. The whole hall goes quiet. Everyone looks down at Niamh’s feet.',
  '“My dance is spoiled,” says Niamh, her cheeks turning pink.',
  'Then {name} notices something small. Peeking out of the top of Niamh’s bag are two soft black laces.',
  'Her soft shoes! She put on her hard, clicky shoes by mistake. She swaps them quickly, and this time she leaps as lightly as a bird.',
  'Everyone claps along to the beat. What a lovely, quiet, bouncy dance!',
  'Later, it’s time for the hard-shoe dance. Niamh puts her clicky shoes back on and clicks and clacks as loud as she likes. Now it’s just right!',
  'Lumi joins in too, tapping little claws on the wooden floor. Tap, tap, tippy tap! Everyone laughs and cheers!',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'In Ireland, it’s Saint Patrick’s Day! The village hall is full of music, with fiddles, a tin whistle and a little round drum called a bodhrán, and everyone is wearing a bit of green.',
  'Irish dancers keep their arms straight by their sides while their feet kick, skip and leap, fast as can be. It looks like their feet are doing all the talking!',
  'Niamh is dancing a reel, a light, springy dance in soft leather shoes. It should be quiet and floaty, like a bird hopping across the grass.',
  'But when Niamh starts, her shoes go CLICK, CLACK, CLICK! They’re so loud that the windows rattle and the teacups jump on their saucers!',
  'The fiddler thinks it must be a different dance and changes the tune. The other dancers get all mixed up, hopping when they should skip, and bump into each other like dominoes!',
  'The music stops. The whole hall goes quiet. Everyone looks down at Niamh’s feet.',
  '“My dance is spoiled,” says Niamh, her cheeks turning pink. “I practiced for weeks.”',
  'Then {name} notices something small. Peeking out of the top of Niamh’s bag are two soft black laces, long and wiggly.',
  'Her soft shoes! In her hurry, she put on her hard, clicky shoes by mistake. She swaps them quickly, and this time she leaps as lightly as a bird.',
  'Everyone claps along to the beat, and the fiddler smiles. What a lovely, quiet, bouncy dance!',
  'Later, it’s time for the hard-shoe dance, where the clicking is the music. Niamh puts her clicky shoes back on and clicks and clacks as loud as she likes. Now it’s just right!',
  'Lumi joins in too, tapping little claws on the wooden floor. Tap, tap, tippy tap! Everyone laughs and cheers for the littlest dancer in the hall!',
];

/** Ages 8-9 challenging. */
const step6: PageTexts = [
  'In Ireland, it’s Saint Patrick’s Day! The village hall is full of music, with fiddles, a tin whistle and a little round drum called a bodhrán, and everyone is wearing a bit of green, even the dog.',
  'Irish dancers keep their arms straight by their sides while their feet kick, skip and leap, fast as can be. It looks as if their feet are doing all the talking!',
  'Niamh is dancing a reel, a light, springy dance in soft leather shoes called ghillies. It should be quiet and floaty, like a bird hopping across the grass.',
  'But when Niamh starts, her shoes go CLICK, CLACK, CLICK! They’re so loud that the windows rattle and the teacups jump on their saucers!',
  'The fiddler thinks it must be a different dance and changes the tune. The other dancers get all mixed up, hopping when they should skip and skipping when they should hop, and bump into each other like dominoes!',
  'The music stops. The whole hall goes quiet. Everyone looks down at Niamh’s feet, and Niamh looks down too.',
  '“My dance is spoiled,” says Niamh, her cheeks turning pink. “I practiced every day for weeks.”',
  'Then {name} notices something small. Peeking out of the top of Niamh’s bag are two soft black laces, long and wiggly, the kind that wrap round and round your ankles.',
  'Her soft shoes! In her hurry, she put on her hard, clicky shoes by mistake. She swaps them quickly, laces them up, and this time she leaps as lightly as a bird.',
  'Everyone claps along to the beat, and the fiddler smiles and nods. What a lovely, quiet, bouncy dance!',
  'Later, it’s time for the hard-shoe dance, where the clicking is the music. Niamh puts her clicky shoes back on and clicks and clacks as loud as she likes. Now it’s just right, and the windows rattle happily!',
  'Lumi joins in too, tapping little claws on the wooden floor. Tap, tap, tippy tap! Everyone laughs and cheers for the littlest dancer in the hall!',
];

export default {
  id: 'dancing-shoes-that-clicked-too-loud',
  title: 'The Dancing Shoes That Clicked Too Loud',
  mood: 'daytime',
  genre: 'cultures',
  blurb:
    'On Saint Patrick’s Day in Ireland, Niamh dances a light, quiet reel at the village hall. But her shoes go CLICK, CLACK so loudly that everyone gets mixed up!',
  lesson: 'Mistakes happen, and it’s fine to fix them and try again.',
  artStyle:
    'Lively, warm Irish picture-book art with soft gouache and green countryside light: a cozy village hall with wooden floors, bunting and windows looking out on green hills, musicians with fiddles, a tin whistle and a round frame drum, Irish dancers with straight arms and kicking feet, a girl in a dance dress with hard shoes and a bag with soft black laced shoes peeking out, teacups on a table, everyone wearing a bit of green. Joyful, bouncy and gentle, nothing scary. Lumi is a small orange fox with a white-tipped tail.',
  scenes: [
    'A village hall full of music on Saint Patrick’s Day.',
    'Irish dancers with straight arms and quick feet.',
    'Niamh ready to dance a light reel.',
    'Niamh’s shoes clicking loudly; teacups jumping.',
    'Dancers bumping into each other like dominoes.',
    'The music stops; everyone looking at Niamh’s feet.',
    'Niamh with pink cheeks.',
    'Soft black laces peeking out of her bag.',
    'Niamh leaping lightly in her soft shoes.',
    'Everyone clapping along.',
    'Niamh clicking in her hard shoes for the hard-shoe dance.',
    'Lumi tapping little claws on the floor.',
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
      ask: 'How should {name} join in: clap along to the beat, or try a little hop and kick?',
      options: [
        {
          icon: '👏',
          label: 'Clap along',
          line: '{name} claps along to the beat, nice and steady.',
        },
        {
          icon: '🦵',
          label: 'Hop and kick',
          line: '{name} tries a little hop and kick, arms straight. Not bad at all!',
        },
      ],
    },
    {
      afterPage: 7,
      ask: 'How should {name} help Niamh: dance on tiptoes, or put socks over her shoes?',
      options: [
        {
          icon: '🩰',
          label: 'Tiptoes',
          line: '{name} shows her how to tiptoe. Click, click. Still too loud!',
        },
        {
          icon: '🧦',
          label: 'Socks',
          line: '{name} offers some socks. Slip, slide! Much too slippery!',
        },
      ],
    },
  ],
} satisfies StarterStory;
