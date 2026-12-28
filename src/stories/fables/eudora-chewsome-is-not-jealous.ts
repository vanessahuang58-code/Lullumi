import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'This is Barnabas.',
  'Eudora. Not jealous.',
  'Munch. Still not.',
  'An idea.',
  'Hmmmmm. OK.',
  'Splosh.',
  'Ow. {name} runs!',
  'The doctor. Poke.',
  'A note.',
  'Munch. Munch.',
  'A rock. Hmm.',
  'Heavy cart. Puff.',
  '“Sorry, Barnabas.”',
  'The bucket: thistles!',
  'Ptoo!',
  'Not jealous. True.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'This is Barnabas. He’s a donkey, and he works hard all day. At night, he gets a special dinner in a blue bucket.',
  'This is Eudora. She’s a goat. She doesn’t get a blue bucket. But she’s not jealous. No, not at all.',
  'Eudora eats the farmer’s shopping list. Then she eats his newspaper. She’s still not jealous.',
  '“Barnabas, you work too hard,” says Eudora. “Act like you fell in a ditch! Then you can rest.” She wants his bucket!',
  'A ditch is a long hole by the road. Barnabas thinks. Hmmm. He thinks some more. “Okay,” he says.',
  'Barnabas acts like he’s falling. But he really falls in! Splosh!',
  'Ow! Now Barnabas has a sore leg. That wasn’t the plan! {name} runs to get help.',
  'Here’s Dr. Quillstep. She’s a stork. She pokes his leg. Poke, poke. “Hmm,” she says.',
  'She writes a note. “Barnabas needs rest. He can have the goat’s bed. He can have the goat’s food. And the goat will do his work.”',
  'Oh no! Eudora doesn’t want to do his work! So she eats the note. The doctor writes a new one. Eudora eats that too!',
  'So the doctor writes it on a rock. Eudora looks at the rock. She can’t eat a rock!',
  'Now Eudora has to pull the heavy cart. Up the hill she goes. Puff, puff!',
  '“Why did you tell him to fall in the ditch?” asks {name}. “I wanted his special dinner,” says Eudora. “I’m sorry, Barnabas.”',
  '“You want my dinner?” says Barnabas. “You can have some!” He opens the bucket. It’s full of pointy thistles!',
  'Eudora takes a bite. “Ptoo! Yuck!” It’s so prickly! “Mmm,” says Barnabas. “It’s my favourite.”',
  'Now Barnabas is all better. They pull the cart together. Eudora is not jealous. And this time, it’s true.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'This is Barnabas. Barnabas is a donkey. He works hard all day. At night, he gets a special supper in a blue bucket.',
  'This is Eudora. Eudora is a goat. Eudora eats paper. Eudora is not jealous of the blue bucket. Not at all.',
  'Eudora gets plain oats. Eudora eats the farmer’s shopping list. And the farmer’s newspaper. She is still not jealous.',
  'Eudora has an idea. “Barnabas, you work too hard. Pretend to fall in the ditch. Then you can rest.”',
  'Barnabas thinks. Hmmmmm. Barnabas thinks some more. Hmmmmmmmm. “OK,” says Barnabas. “I will rest.”',
  'Barnabas pretends to fall in the ditch. It is a very good pretend. It is also a very real ditch. Splosh.',
  'Barnabas’s leg hurts a little. That was not the plan. {name} sees and runs to get Farmer Adaeze.',
  'Farmer Adaeze calls Dr. Quillstep, the stork. Dr. Quillstep pokes the leg. Poke. Poke. “Hmm,” she says.',
  'She writes a note. “One week of rest. The goat’s soft bed. The goat’s oats. The goat pulls the cart.”',
  'Eudora eats the note. Dr. Quillstep writes it again. Eudora eats it again. Dr. Quillstep sighs.',
  'Dr. Quillstep writes it on a rock. Eudora looks at the rock. Eudora does not eat the rock.',
  'So Eudora pulls the cart. The cart is heavy. The hill is long. Eudora is not having a nice day.',
  '“Why did you say fall in the ditch?” asks {name}. Eudora is quiet. “I wanted the blue bucket. Sorry, Barnabas.”',
  '“My supper?” says Barnabas. “You can try it.” He lifts the lid. The bucket is full of thistles.',
  'Eudora tries one. It is very prickly. “Ptoo!” “Mmm,” says Barnabas. “My favourite.” Eudora’s trick only tripped Eudora.',
  'A week later, Barnabas is better. They pull the cart together. Eudora is not jealous. This time, it is true.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'This is Barnabas Pennybray. Barnabas is a donkey. He pulls the cart on Doublemoon Farm all day long. Every night, he gets a special supper in a blue bucket with a lid.',
  'This is Eudora Chewsome. Eudora is a goat. Eudora eats paper. Eudora is not jealous of the blue bucket. Eudora has not even looked at the blue bucket. Much.',
  'Eudora gets plain oats in a plain bowl. Eudora eats Farmer Adaeze’s shopping list. Then she eats the newspaper. Then she eats a birthday card. She is still not jealous.',
  'Eudora has an idea. “Barnabas,” she says, “you work much too hard. Pretend to fall in the ditch. Then you can rest for a week. I will mind your bucket.”',
  'Barnabas thinks. Hmmmmm. Barnabas thinks some more. Hmmmmmmmm. Barnabas thinks so slowly that a butterfly lands on his nose and leaves again. “OK,” says Barnabas.',
  'Barnabas pretends to fall in the ditch. It is a very good pretend. It is also a very real ditch, full of very real mud. Splosh. Eudora smiles a small smile.',
  'Barnabas’s leg hurts a little. That was not the plan. Eudora stops smiling. {name} sees the muddy donkey and runs to fetch Farmer Adaeze, fast.',
  'Farmer Adaeze calls Dr. Quillstep, the stork. Dr. Quillstep looks at the leg. She pokes it. Poke. She pokes it again. Poke. “Hmm,” she says. “I see.”',
  'She writes a note. “Cure: one week of rest. A soft bed (the goat’s). Warm oats (the goat’s). Someone else pulls the cart (the goat).” Eudora reads it.',
  'Eudora eats the note. Dr. Quillstep writes it again. Eudora eats it again. Dr. Quillstep writes it a third time. Munch. Dr. Quillstep looks at Eudora for a long time.',
  'Dr. Quillstep writes the note on a big flat rock, in chalk. Eudora looks at the rock. Eudora sniffs the rock. Eudora does not eat the rock.',
  'So Eudora pulls the cart. The cart is full of turnips. The hill is very long. At night, Barnabas sleeps on her soft straw. Eudora is not having a nice week.',
  '“Eudora,” asks {name}, “why did you tell Barnabas to fall in the ditch?” Eudora is quiet for a long time. “I wanted the blue bucket,” she says. “Sorry, Barnabas.”',
  '“My supper?” says Barnabas. “Hmmmmm. You could just have asked.” He nudges the lid off the blue bucket. It is full to the top of purple, prickly thistles.',
  'Eudora tries one. It is very, very prickly. “Ptoo!” “Mmm,” says Barnabas, munching. “My favourite.” Eudora sighs. “My trick tripped me instead,” she says.',
  'A week later, Barnabas’s leg is better. Now they pull the cart together, up the long hill. Eudora is not jealous of the blue bucket. This time, it is true.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'This is Barnabas Pennybray. Barnabas is a donkey. He pulls the turnip cart on Doublemoon Farm all day long, humming a low hum. Every night, he gets a special supper in a blue bucket with a lid.',
  'This is Eudora Chewsome. Eudora is a goat. Eudora eats paper. Eudora is not jealous of the blue bucket. Eudora has not even looked at the blue bucket. Much. Hardly at all, really.',
  'Eudora gets plain oats in a plain bowl. Eudora eats Farmer Adaeze’s shopping list. Then she eats the newspaper. Then she eats a birthday card, the envelope too. She is still not jealous.',
  'Eudora has an idea. It is not a good idea. “Barnabas,” she says, “you work much too hard. Pretend to fall in the ditch. Then you can rest for a week. I will mind your bucket.”',
  'Barnabas thinks. Hmmmmm. Barnabas thinks some more. Hmmmmmmmm. Barnabas thinks so slowly that a butterfly lands on his nose, has a little rest and flies away again. “OK,” says Barnabas.',
  'Barnabas pretends to fall in the ditch. It is a very good pretend. It is also a very real ditch, full of very real mud. Splosh. Eudora smiles a small smile behind a piece of newspaper.',
  'Barnabas’s leg hurts a little. That was not the plan. Eudora stops smiling. The newspaper falls out of her mouth. {name} sees the muddy donkey and runs to fetch Farmer Adaeze, fast as anything.',
  'Farmer Adaeze calls Dr. Quillstep, the stork. Dr. Quillstep looks at the leg over her spectacles. She pokes it. Poke. She pokes it again. Poke. “Hmm,” she says. “I see. I see quite a lot.”',
  'She writes a note. “Cure: one week of rest. A soft bed to sleep on (the goat’s). Warm oats every morning (the goat’s). Someone else pulls the cart (the goat).” Eudora reads it twice.',
  'Eudora eats the note. Dr. Quillstep writes it again. Eudora eats it again. Dr. Quillstep writes it a third time. Munch. Dr. Quillstep looks at Eudora for a long, long time.',
  'Dr. Quillstep writes the note on a big flat rock, in chalk, in very large letters. Eudora looks at the rock. Eudora sniffs the rock. Eudora licks the rock. Eudora does not eat the rock.',
  'So Eudora pulls the cart. The cart is full of turnips. The hill is very long. At night, Barnabas sleeps on her soft straw, and Eudora sleeps on the floor. Eudora is not having a nice week.',
  '“Eudora,” asks {name}, “why did you tell Barnabas to fall in the ditch?” Eudora is quiet for a long time. She chews nothing at all. “I wanted the blue bucket,” she says at last. “Sorry, Barnabas.”',
  '“My supper?” says Barnabas. “Hmmmmm. You could just have asked.” He nudges the lid off the blue bucket with his soft nose. It is full to the very top of purple, prickly thistles.',
  'Eudora tries one. It is very, very, very prickly. “Ptoo!” “Mmm,” says Barnabas, munching happily. “My favourite.” Eudora sighs a long goat sigh. “I set a trick for you,” she says, “and it tripped me instead.”',
  'A week later, Barnabas’s leg is all better. Now they pull the cart together, side by side, up the long hill. Eudora is not jealous of the blue bucket. This time, it is completely true.',
];

/** Ages 8-9 challenging. */
const step6: PageTexts = [
  'This is Barnabas Pennybray. Barnabas is a donkey. He pulls the turnip cart on Doublemoon Farm all day long, humming a low hum. Every night, when both moons are up, he gets a special supper in a blue bucket with a lid.',
  'This is Eudora Chewsome. Eudora is a goat. Eudora eats paper. Eudora is not jealous of the blue bucket. Eudora has not even looked at the blue bucket. Much. Hardly at all, really. Only all day.',
  'Eudora gets plain oats in a plain bowl. Eudora eats Farmer Adaeze’s shopping list. Then she eats the newspaper. Then she eats a birthday card, envelope and all, and a stamp for pudding. She is still not jealous.',
  'Eudora has an idea. It is not a good idea. “Barnabas,” she says sweetly, “you work much too hard. Pretend to fall in the ditch. Then you can rest for a whole week. Don’t worry. I will mind your bucket.”',
  'Barnabas thinks. Hmmmmm. Barnabas thinks some more. Hmmmmmmmm. Barnabas thinks so slowly that a butterfly lands on his nose, has a little rest, tidies its wings and flies away again. “OK,” says Barnabas.',
  'Barnabas pretends to fall in the ditch. It is a very good pretend. It is also a very real ditch, full of very real, very cold mud. Splosh. Behind a piece of newspaper, Eudora smiles a small, pleased smile.',
  'Barnabas’s leg hurts a little. That was not the plan. Eudora stops smiling. The newspaper falls out of her mouth. {name} sees the muddy donkey in the ditch and runs to fetch Farmer Adaeze, fast as anything.',
  'Farmer Adaeze calls Dr. Quillstep, the stork. Dr. Quillstep looks at the leg over her spectacles. She pokes it. Poke. She pokes it again. Poke. She looks at the ditch. She looks at the goat. “Hmm,” she says. “I see quite a lot.”',
  'She writes a note. “Cure: one week of rest. A soft bed to sleep on (the goat’s). Warm oats every morning (the goat’s). Somebody else pulls the turnip cart (the goat).” Eudora reads it twice, very carefully.',
  'Eudora eats the note. Dr. Quillstep writes it again. Eudora eats it again. Dr. Quillstep writes it a third time, more slowly. Munch. Dr. Quillstep puts down her pen and looks at Eudora for a long, long time.',
  'Dr. Quillstep writes the note on a big flat rock, in chalk, in very large letters, and underlines it twice. Eudora looks at the rock. Eudora sniffs the rock. Eudora licks the rock. Eudora does not eat the rock.',
  'So Eudora pulls the cart. The cart is full of turnips. The hill is very, very long. At night, Barnabas sleeps on her soft straw, and Eudora sleeps on the hard floor. Eudora is not having a nice week. Eudora is learning things.',
  '“Eudora,” asks {name}, “why did you tell Barnabas to fall in the ditch?” Eudora is quiet for a long time. She chews nothing at all, which is very unusual. “I wanted the blue bucket,” she says at last. “Sorry, Barnabas.”',
  '“My supper?” says Barnabas. “Hmmmmm. You could just have asked.” He nudges the lid off the blue bucket with his soft grey nose. Everyone leans in. It is full to the very top of purple, prickly thistles.',
  'Eudora tries one. It is very, very, very prickly. “Ptoo!” “Mmm,” says Barnabas, munching happily. “My favourite.” Eudora sighs a long goat sigh. “I set a trick to trip you,” she says, “and it tripped me instead.”',
  'A week later, Barnabas’s leg is all better. Now they pull the turnip cart together, side by side, up the long hill, and Barnabas hums. Eudora is not jealous of the blue bucket. This time, it is completely true.',
];

export default {
  id: 'eudora-chewsome-is-not-jealous',
  title: 'Eudora Chewsome Is Not Jealous (She Is)',
  mood: 'daytime',
  genre: 'fablesCareful',
  voice: 'deadpan',
  touches: ['grumpy-heart', 'silly-food'],
  source: {
    tale: 'The Goat and the Ass + The Ass Eating Thistles',
    origin: "Aesop's Fables (Townsend no. 219)",
  },
  blurb:
    'Eudora the paper-eating goat is definitely not jealous of the donkey’s secret supper, so she tricks him into a muddy ditch. The doctor’s cure is a surprise. So is the supper.',
  lesson: 'If you set a trick to trip someone else, it can trip you instead.',
  artStyle:
    'Flat, quiet gouache in a deadpan picture-book style: big empty spaces, a low horizon, a muted palette of dusty green, oatmeal, slate blue and one bright cobalt blue for the supper bucket, with two pale moons always hanging in the sky over Doublemoon Farm. Characters are drawn simply, with small dot eyes and side-glances that do the joking: the pictures always show what Eudora won’t say (her eyes are on the blue bucket in almost every scene). Barnabas Pennybray is a large, soft grey donkey with a pale nose, long eyelashes and a knitted red saddle blanket with three pom-poms; a small hum line floats by his mouth. Eudora Chewsome is a small white goat with a long wispy beard, a brass bell on a green ribbon and a scrap of paper always sticking out of her mouth. Farmer Adaeze is a tall woman in yellow dungarees with a pencil-stub and a clipboard that is slowly eaten. Dr. Quillstep is a tall white stork with round spectacles on her beak and a black doctor’s bag. The blue bucket has a lid and is always the brightest thing on the page; inside are purple thistles.',
  scenes: [
    'Barnabas pulling a turnip cart under two pale moons; the cobalt-blue bucket waiting by his stall.',
    'Eudora standing still, staring hard at the blue bucket, a scrap of paper in her mouth.',
    'Eudora with a plain bowl of oats, chewing a shopping list, newspaper pages and a birthday card scattered around; her eyes still on the bucket.',
    'Eudora whispering into Barnabas’s long ear, one hoof pointing at a muddy ditch.',
    'Barnabas thinking with his eyes closed, a butterfly resting on his nose.',
    'Barnabas half-sunk in a ditch of brown mud, mud splashed in a big ring; Eudora peeking out from behind a newspaper.',
    'Barnabas holding up one muddy leg; Eudora’s newspaper dropping; {name} running towards the farmhouse.',
    'Dr. Quillstep bending low over the leg, spectacles on her beak; her eyes sliding sideways towards Eudora.',
    'Close-up of the handwritten note listing the cure, with Eudora’s nose creeping into the corner.',
    'Three panels: Eudora eating the note, the stork writing again, Eudora eating again; the stork’s flat stare.',
    'A large flat rock with the cure written in chalk; Eudora sniffing it, defeated.',
    'Eudora straining up a long hill with a cart of turnips; at night, Barnabas asleep on her straw while she lies on the floor.',
    '{name} sitting beside a small, sorry-looking Eudora in the barn; Barnabas listening.',
    'Barnabas nudging the lid off the blue bucket: it is stuffed with purple, prickly thistles; Eudora’s eyes go wide.',
    'Eudora spitting out a thistle with her tongue out; Barnabas munching happily.',
    'Barnabas and Eudora pulling the turnip cart side by side up the hill, both in harness, under two moons; Eudora not looking at the bucket at all.',
  ],
  text: {
    '2-3': { simple: step1, harder: step2, challenging: step3 },
    '4-5': { simple: step2, harder: step3, challenging: step4 },
    '6-7': { simple: step3, harder: step4, challenging: step5 },
    '8-9': { simple: step4, harder: step5, challenging: step6 },
  },
  choices: [
    {
      afterPage: 1,
      ask: 'What should {name} give Barnabas after a long day: a scratch on the nose or a pat on the neck?',
      options: [
        {
          icon: '👃',
          label: 'Nose scratch',
          line: '{name} gives Barnabas a scratch on the nose. Barnabas hums.',
        },
        {
          icon: '✋',
          label: 'Neck pat',
          line: '{name} gives Barnabas a pat on the neck. Barnabas hums.',
        },
      ],
    },
    {
      afterPage: 11,
      ask: 'How should {name} cheer up the cart-pulling goat: sing a walking song or carry a turnip?',
      options: [
        {
          icon: '🎵',
          label: 'A walking song',
          line: '{name} sings a walking song. It does not help much.',
        },
        {
          icon: '🧺',
          label: 'Carry a turnip',
          line: '{name} carries one turnip. There are many more turnips.',
        },
      ],
    },
  ],
} satisfies StarterStory;
