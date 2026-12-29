import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Here is the lane.',
  'Here is Barnstable. Mmf.',
  'Here is Peekabella. Peek.',
  'Ting-ting! Hi, {name}.',
  'One wish each.',
  'Barnstable waits.',
  'Peekabella waits.',
  'Wait… wait…',
  'Tick… tock…',
  'Peekabella wishes.',
  'Pillows float up.',
  'Brrr. Cold.',
  'What’s that, {name}?',
  'A blanket!',
  'Share. Cosy.',
  'Ting. Goodnight, moon.',
  'Goodnight, {name}.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'This is a little street on a small, round moon. There are two houses here, with one fence between them.',
  'This is Barnstable the hamster. He keeps things in his cheeks, so he can use them later. His cheeks are so full that he can only say, “Mmf.”',
  'This is Peekabella the meerkat. She lives next door. She always looks over the fence. She doesn’t like it when Barnstable has more than she does.',
  'Ting-ting! Here comes Pollux the mole on his bicycle. He brings the mail. {name} rides with him and holds the light.',
  'Pollux has a magic letter! It says, “You can each make one wish. But when one of you makes a wish, the other one gets two of it!”',
  'Barnstable thinks about it. “If Peekabella goes first, I’ll get two!” So he doesn’t make a wish. He waits.',
  'Peekabella thinks about it too. “If I go first, Barnstable will get two. That’s not fair!” So she waits too.',
  'They wait and wait. Their cocoa gets cold. A snail goes all the way across the street. Nobody makes a wish!',
  '“The magic stops at midnight,” says Pollux. Tick… tock… Hurry!',
  'Now Peekabella is mad. She makes a mean wish. “I wish one of my pillows would float away! Then Barnstable will lose two!”',
  'It works! One of her pillows floats up into the sky. Two of his pillows float up too. Now they’re gone!',
  'Ting! It’s midnight, and the magic is over. Nobody got anything good. Now they’re both cold and sad.',
  '{name} looks at Barnstable. His cheeks are wiggling! “What’s in there?” asks {name}.',
  'Barnstable takes out a seed. He takes out a sock. Then he pulls out a long, long blanket! He was saving it for later.',
  '“It’s later now,” says Barnstable. He gives half of the blanket to Peekabella. She has one pillow left, and she shares it with him. Now they’re warm!',
  'Up in the sky, the big moon sleeps on their three pillows. Pollux rides home on his bicycle. Ting.',
  'Goodnight, Barnstable. Goodnight, Peekabella. Goodnight, {name}.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Here is Tumbledown Lane, on a small, round moon. Here are two little houses, with one low fence.',
  'Here is Barnstable the hamster. He keeps everything in his cheeks “for later.” His cheeks are so full that when he talks, it sounds like “Mmf.”',
  'Here is Peekabella the meerkat, on tiptoe, peeking over the fence with her ruler. She hates it when he has more. “His light is bigger than mine.”',
  'Here comes Postie Pollux, the star-nosed mole, bringing the post on his moonbeam bicycle. Ting-ting. {name} rides along and holds the lantern.',
  'Here is a silver letter, full of magic. It says, “You get one wish each. But whatever one of you wishes for, the other gets two.”',
  'Here is Barnstable, thinking. “If Peekabella wishes first, I get two of everything!” So he doesn’t wish. He just waits for her.',
  'Here is Peekabella, thinking. “If I wish first, Barnstable gets two. Not fair!” So she waits too.',
  'Here is all the waiting. The cocoa goes cold. A snail crosses the whole lane. Two stubborn neighbours watch each other, and nobody wishes.',
  '“Wishes fade at midnight,” says Pollux softly. Tick… tock… Peekabella’s whiskers twitch crossly.',
  'Here is Peekabella, whispering a mean little wish. “I wish one of my pillows would float away. Then HE loses two.”',
  'The magic works. Here are three pillows, rising slowly over the lane: her stripy one, and both of his spotty ones.',
  'Ting. Midnight. The magic fades, and nobody has anything nice at all. Two cold neighbours sit on two sides of a fence, and shiver.',
  '{name} looks very carefully. Barnstable’s cheeks are wiggling. “Barnstable, what have you got in there?”',
  'Out comes everything he kept “for later”: a seed, a button, a sock. And then he pulls out a long, long, warm patchwork blanket!',
  '“It’s later now,” says Barnstable, and passes half the blanket over the fence. Peekabella shares her last pillow. Now they’re both warm.',
  'Here is the moon, snug on three new pillows. Here is Pollux, pedalling home. Ting.',
  'Goodnight, Barnstable. Goodnight, Peekabella. Goodnight, one blanket, one pillow. Goodnight, {name}. Shhh.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Here is Tumbledown Lane, on a small, round moon, where the grass is silver and the crickets hum low. Here are two little houses, side by side, with one low fence.',
  'Here is Barnstable Pouchley, a hamster with round, round cheeks. He keeps everything in them “for later”: seeds, a button, one sock. When he talks, it comes out “Mmf.”',
  'Here is Peekabella Tiptwitch, a meerkat, always on tiptoe, peeking over the fence with her yellow ruler. “His porch light is bigger than mine,” she whispers. (It is exactly the same.)',
  'And here, very softly, comes Postie Pollux, the star-nosed mole, on his moonbeam bicycle. Ting-ting. {name} rides along, holding the little lantern.',
  'Here is a silver letter, sealed with a star. Pollux reads it in his hush-hush voice: “One wish each, tonight. But whatever one of you wishes for, the other gets two.”',
  'Here is Barnstable, thinking, cheeks twitching. “If Peekabella wishes first, I get two of everything!” So he sits on his step, folds his paws, and waits.',
  'Here is Peekabella, thinking, ruler tapping. “If I wish first, Barnstable gets two. Not fair!” So she sits on her step, folds her paws, and waits too.',
  'Here is all the waiting. The cocoa goes cold. The cat curls up. A snail crosses the whole lane. The moon climbs higher. Nobody wishes.',
  'Here is Pollux’s pocket clock, ticking softly. “Wishes fade at midnight,” he says gently. Tick… tock… Barnstable waits. Peekabella’s whiskers twitch crossly.',
  'Here is Peekabella, so cross she can’t bear it, whispering her wish. “I wish one of my pillows would float away.” She peeks at Barnstable. “Then HE loses two.”',
  'Here are three pillows, rising slowly over Tumbledown Lane: her stripy one, and both of his spotty ones. Up past the chimney, up past the crickets, up to the stars.',
  'Barnstable won’t wish now. Whatever he wishes, she’ll get two! Ting goes the clock. Midnight. The wish fades. Here are two cold neighbours, shivering on their steps.',
  '{name} looks very carefully at Barnstable. The round cheeks are wiggling. Something soft is poking out. “Barnstable,” {name} whispers, “what have you got in there?”',
  'Here comes everything kept “for later”: a seed, a button, one sock… and a long, long patchwork blanket, coming out and out and out, like a magician’s ribbon.',
  'Barnstable looks at the blanket. He looks at the fence. “It’s later now,” he says, and passes half the blanket over. Peekabella passes back her last pillow.',
  'Here is the moon, snuggled on three new pillows, smiling sleepily. Here is Pollux, ringing one soft ting, pedalling home along a moonbeam.',
  'Goodnight, Barnstable. Goodnight, Peekabella. Goodnight, one blanket, one pillow, one low fence. Goodnight, Tumbledown Lane. Goodnight, {name}. Shhh.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Here is Tumbledown Lane, on a small, round moon, where the grass is silver and the crickets hum low. Here are two little houses, side by side, with one low fence between them, and a gate that squeaks.',
  'Here is Barnstable Pouchley, a hamster with round, round cheeks. He keeps everything in them “for later”: seeds, a button, half a biscuit, one sock. When he talks, it comes out “Mmf.”',
  'Here is Peekabella Tiptwitch, a meerkat, always on tiptoe, always peeking over the fence with her yellow ruler. “His porch light is bigger than mine,” she whispers, and writes it down. (It is exactly the same.)',
  'And here, very softly, comes Postie Pollux, the star-nosed mole, whose nose glows like a little pink star. Ting-ting goes his moonbeam bicycle. {name} rides along, holding the lantern.',
  'Here is a silver letter, sealed with a star. Pollux reads it in his hush-hush voice: “One wish each, tonight. But whatever one of you wishes for, the other gets two.”',
  'Here is Barnstable, thinking, cheeks twitching. “If Peekabella wishes first, I get double. Two of everything!” So Barnstable sits on his step, and folds his paws, and waits.',
  'Here is Peekabella, thinking, ruler tapping. “If I wish first, Barnstable gets double. That is not fair!” So Peekabella sits on her step, and folds her paws, and waits too.',
  'Here is all the waiting. The cocoa goes cold. The cat curls up. A snail sets off across the lane and gets all the way to the other side. The moon climbs higher. Nobody wishes.',
  'Here is Pollux’s pocket clock, ticking softly. “Wishes fade at midnight,” he says gently. Tick… tock… Barnstable waits. Peekabella peeks. Tick… tock… Her whiskers twitch crossly.',
  'Here is Peekabella, so cross she can’t bear it, whispering her wish. “I wish one of my pillows would float away.” She peeks over the fence at Barnstable. “Then HE loses two.”',
  'Here are three pillows, rising slowly over Tumbledown Lane: her stripy one, and both of his spotty ones. Up past the chimney. Up past the crickets. Up, up, up, to the stars.',
  'Barnstable will not wish now. Whatever he wishes, she gets two! Ting goes the clock. Midnight. The wish fades away. Here are two cold neighbours, shivering on their steps.',
  '{name} looks very carefully at Barnstable. The round cheeks are wiggling. Something soft and stripy is poking out. “Barnstable,” {name} whispers, “what have you got in there?”',
  'Here comes everything kept “for later”: a seed, a button, half a biscuit, one sock… and a long, long patchwork blanket, coming out and out and out, like a magician’s ribbon.',
  'Barnstable looks at the blanket. He looks at the fence. “It’s later now,” he says, and passes half the blanket over. Peekabella passes back her last pillow. She puts her ruler away.',
  'Here is the moon, snuggled on three new pillows, smiling sleepily. Here is Pollux, ringing one soft ting, pedalling home along a moonbeam. Here is the snail, starting slowly back.',
  'Goodnight, Barnstable. Goodnight, Peekabella. Goodnight, one blanket and one pillow, shared. Goodnight, low fence. Goodnight, Tumbledown Lane. Goodnight, {name}. Shhh.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'Here is Tumbledown Lane, on a small, round moon, where the grass grows silver and the crickets hum low. Here are two little houses, side by side, with one low fence between them, and a gate that squeaks when the wind sighs.',
  'Here is Barnstable Pouchley, a hamster with round, round cheeks. He keeps everything in them “for later”: seeds, a button, half a biscuit, one odd sock. He never takes anything out. When he talks, it comes out “Mmf.”',
  'Here is Peekabella Tiptwitch, a meerkat, always on tiptoe, always peeking over the fence with her yellow ruler. “His porch light is bigger than mine,” she whispers, and writes it in her notebook. (It is exactly the same.)',
  'And here, very softly, comes Postie Pollux, the star-nosed mole, whose nose glows like a little pink star. Ting-ting goes the bell on his moonbeam bicycle. {name} rides along, holding the lantern steady.',
  'Here is a silver letter, sealed with a star. Pollux reads it in his hush-hush voice: “One wish each, tonight, for the neighbours of Tumbledown Lane. But whatever one of you wishes for, the other gets two.”',
  'Here is Barnstable, thinking, cheeks twitching. “If Peekabella wishes first, I get double. Two of everything!” So Barnstable sits on his front step, folds his paws over his tummy, and waits.',
  'Here is Peekabella, thinking, ruler tapping. “If I wish first, Barnstable gets double. That is not fair at all!” So Peekabella sits on her front step, folds her paws on her knees, and waits too.',
  'Here is all the waiting. The cocoa goes cold. The cat curls up. A snail sets off across the lane and gets all the way to the other side, which takes quite a while. The moon climbs higher. Nobody wishes.',
  'Here is Pollux’s pocket clock, ticking softly in the dark. “Wishes fade at midnight,” he says gently. Tick… tock… Barnstable waits. Peekabella peeks. Tick… tock… Her whiskers twitch more and more crossly.',
  'Here is Peekabella, so cross she can hardly bear it, whispering her wish into the night. “I wish one of my pillows would float away.” She peeks over the fence at Barnstable. “Then HE loses two.”',
  'Here are three pillows, rising slowly over Tumbledown Lane: her stripy one, and both of his spotty ones. Up past the chimney pots. Up past the humming crickets. Up, up, up, to the quiet stars.',
  'Barnstable will not wish now. Whatever he wishes, she will get two! Ting goes the clock. Midnight. The wish fades away like a yawn. Here are two cold neighbours, shivering on their steps, with nothing at all.',
  '{name} looks very carefully at Barnstable. The round cheeks are wiggling. Something soft and stripy is poking out of one corner. “Barnstable,” {name} whispers, “what have you got in there?”',
  'Here comes everything he has kept “for later”: a seed, a button, half a biscuit, one odd sock… and a long, long patchwork blanket, coming out and out and out, like a ribbon from a magician’s sleeve.',
  'Barnstable looks at the blanket. He looks at the fence. “It’s later now,” he says, and passes half the blanket over. Peekabella passes back her last pillow. She puts her ruler away. “It’s the same blanket,” she says softly.',
  'Here is the moon, snuggled on three new pillows, smiling sleepily. Here is Pollux, ringing one soft ting, pedalling home along a moonbeam. Here is the snail, starting slowly back across the lane.',
  'Goodnight, Barnstable. Goodnight, Peekabella. Goodnight, one blanket and one pillow, shared across one low fence. Goodnight, cold cocoa. Goodnight, Tumbledown Lane. Goodnight, {name}. Shhh.',
];

export default {
  id: 'barnstable-pouchley-is-saving-it-for-later',
  title: 'Barnstable Pouchley Is Saving It for Later',
  mood: 'bedtime',
  genre: 'fablesEnough',
  voice: 'hushed-list',
  touches: ['grumpy-heart', 'slow-down'],
  source: { tale: 'The Greedy and the Envious', origin: 'Avianus' },
  blurb:
    'A hamster who keeps everything in his cheeks “for later”. A meerkat who measures his porch light with a ruler. One wish each, and whatever one wishes, the other gets two. So they wait… and wait… A hushed goodnight book where {name} spots what Barnstable has been saving all along.',
  lesson:
    'Wanting more than your neighbour, or wanting your neighbour to have less, leaves everyone cold. Sharing keeps everyone cosy.',
  artStyle:
    'Soft chalk pastel on deep navy paper, hushed and velvety, with gentle smudged edges and pools of warm lantern light. Tumbledown Lane sits on a small round moon with silver grass, two little cottages with glowing porch lights of exactly the same size, a low white picket fence and a squeaky gate; the sky is full of tiny stars and, later, three pillows drifting up. Barnstable Pouchley: a plump golden hamster with enormous round cheeks that bulge with lumpy shapes (a seed, a button, a sock toe), a grumpy little frown and a blue knitted cardigan. Peekabella Tiptwitch: a slim sandy meerkat always on her tiptoes, a yellow wooden ruler tucked under one arm and a tiny notebook. Postie Pollux: a small dark-velvet star-nosed mole whose star-shaped nose glows soft pink, wearing a postman’s satchel, riding a bicycle made of a curved moonbeam. A cat and a slow snail appear quietly in the corners of many pages. The pillows: Peekabella’s is mint-striped, Barnstable’s two are cream with red spots; the blanket is a long, long patchwork of every color. The child rides with Pollux, holding a little lantern.',
  scenes: [
    'Tumbledown Lane on a small round moon: two cottages, one low fence, silver grass, crickets.',
    'Barnstable the hamster on his step, cheeks bulging with lumpy “for later” shapes, saying “Mmf.”',
    'Peekabella the meerkat on tiptoe at the fence, holding her yellow ruler up to Barnstable’s porch light.',
    'Postie Pollux arriving on his moonbeam bicycle, star nose glowing; the child riding along with the lantern.',
    'Pollux reading a silver star-sealed letter between the two houses; both neighbours leaning in.',
    'Barnstable sitting on his step with folded paws, a sly little smile, imagining two of everything.',
    'Peekabella on her step, arms folded, ruler tapping, glaring over the fence.',
    'Waiting: cold cocoa, a curled-up cat, a snail at the far side of the lane, the moon higher.',
    'Pollux’s pocket clock nearing midnight; Peekabella’s whiskers twitching.',
    'Peekabella whispering her wish, peeking slyly over the fence.',
    'Three pillows, one mint-striped and two red-spotted, floating up past the chimneys toward the stars.',
    'Two shivering neighbours on their steps; the clock striking midnight; the wish fading.',
    'The child looking closely at Barnstable’s wiggling cheeks, a stripy corner of fabric poking out.',
    'A long patchwork blanket unspooling from Barnstable’s cheeks like a magician’s ribbon, with a seed, a button and a sock.',
    'Barnstable passing half the blanket over the fence; Peekabella passing her pillow back, ruler set aside.',
    'The moon cuddled on three pillows; Pollux pedalling home along a moonbeam; the snail heading back.',
    'Both neighbours asleep under one blanket across the low fence; the child yawning by the lantern.',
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
      ask: 'Where should {name} ride on Pollux’s moonbeam bicycle: in the basket, or on the little back seat?',
      options: [
        {
          icon: '🧺',
          label: 'In the basket',
          line: '{name} snuggles into the bicycle basket.',
        },
        {
          icon: '🚲',
          label: 'On the back seat',
          line: '{name} sits on the little back seat.',
        },
      ],
    },
    {
      afterPage: 12,
      ask: 'What should {name} do for the two cold neighbours: hum a sleepy tune, or tiptoe closer?',
      options: [
        {
          icon: '🎵',
          label: 'Hum a sleepy tune',
          line: '{name} hums a soft, sleepy tune.',
        },
        {
          icon: '🐾',
          label: 'Tiptoe closer',
          line: '{name} tiptoes closer to the fence.',
        },
      ],
    },
  ],
} satisfies StarterStory;
