import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Hello, moon! Hello, {name}!',
  'Cressida! “And then!”',
  'Dollikin. Golden egg!',
  'One egg. Just right.',
  '“And then… ten eggs!”',
  'Wake up, Dollikin! “Tut!”',
  'No egg. Huff!',
  'Milk jug. Off we go!',
  '“And then a goose!”',
  '“And then… a dress!”',
  'Wibble, wobble, SPLOSH!',
  'Oh, Cressida.',
  '“That was a lot.”',
  'Look! A milky path!',
  '“Sorry, Dollikin.” “Tut.”',
  '“And now.” One egg.',
  'Goodnight, {name}.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'There’s a little farm on the soft, round moon. {name} comes here at night to help.',
  'This is Cressida the pig. She always wants something more. “And then!” she says. “And then!”',
  'This is Dollikin. She’s a tiny hen. Every night, she lays one egg. It’s made of gold!',
  'They take the egg to the market. It buys oats and apples for everybody. One egg is just right.',
  'But Cressida wants more. “What if she lays ten eggs? And then a hundred? And then I’ll be rich!”',
  'So she wakes Dollikin up again and again. “Lay more eggs!” she says. Dollikin can’t get any sleep! “Tut,” says Dollikin.',
  'Now Dollikin is too tired to lay an egg. She’s mad, too. She goes and sits on the roof. There’s no egg tonight.',
  '“That’s okay!” says Cressida. “I’ll sell milk from Old Moobury, our cow.” She puts a big jug on her head. Off they go to the market!',
  'Cressida thinks about all the money. “I’ll buy a goose! And then a boat! And then…”',
  '“…and then a dress made of stars! I’ll dance in it, and I’ll shake my head like this!” Oh no! The milk is on her head!',
  'Wibble, wobble, SPLOSH! The jug falls off. All the milk runs down her ears.',
  'Now she has no egg and no milk. Cressida sits down and cries. {name} sits next to her.',
  '“What did you have this morning?” asks {name}. Cressida thinks. “I had a farm and a friend and an egg. I had a lot!”',
  'Then they look up. The milk ran right off the moon and into the sky! Now it looks like a path of stars.',
  'Now they are up on the roof. “I’m sorry, Dollikin,” says Cressida. “I wanted too much. You can sleep now.” “Tut,” says Dollikin softly.',
  'Dollikin has a good, long rest. Then she lays one gold egg. It’s just one, and it’s just right.',
  'Goodnight, Dollikin. Goodnight, Cressida. Goodnight, {name}.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Here is the Buttermilk Moon, soft as a pillow. And here is a little farm, where {name} comes to help at night.',
  'This is Cressida Pottingham, round and freckled. Her ears flap when she is excited. “And then!” she always says.',
  'This is Dollikin, a tiny hen with a question-mark feather. At twelve o’clock she lays one golden egg, warm as toast.',
  'One egg is just right. At the Midnight Market it buys oats and apples. {name} holds the lantern. Everyone has enough.',
  'But one night Cressida’s ears begin to flap. “One egg is lovely. And then, if Dollikin laid ten… a hundred…”',
  'So she wakes Dollikin at nine to fluff her nest, at ten to sing, at eleven with fizzy berries. “Tut!”',
  'At twelve, Dollikin is too tired and too cross to lay. She sulks on top of the roof. No egg tonight.',
  '“Never mind!” says Cressida. “I’ll sell milk!” She balances the blue jug on her head, and off they go.',
  '“I’ll sell this milk, and then buy a goose. And then a velvet sofa, and then a boat with silver sails…”',
  '“…and then a dress of starlight! Everyone will ask me to dance, and I’ll toss my head like this!”',
  'Wibble. Wobble. SPLOSH! The milk pours down her ears and snout. The jug rolls away. Then it is very quiet.',
  'No egg. No milk. No goose, no boat. Oh, Cressida. {name} sits down beside Cressida in the puddle and waits.',
  '“What did you have this morning?” asks {name}. Cressida counts. “A farm. A hen. A friend. An egg. That was a lot.”',
  'And look! The spilled milk runs off the edge of the moon and spreads across the sky, a soft path of stars.',
  'Up on the roof, Cressida says, “Sorry, Dollikin. I wanted too much. Sleep now.” “Tut,” says Dollikin. A softer tut.',
  'Now Cressida says “and now” instead of “and then”. At twelve, Dollikin lays one golden egg. Just one. Just right.',
  'Goodnight, Dollikin. Goodnight, Cressida, ears quite still. Goodnight, golden egg. And goodnight, {name}, under the milky stars.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Here is the Buttermilk Moon, round and soft as a pillow, and Hushabye Lane winding down it like a ribbon. At the very end is a little farm, where {name} helps with the night chores.',
  'This is Cressida Pottingham, round and rosy, with freckles on her snout and a knitted ring on her head for carrying things. Her ears flap when she is excited. “And then!” she says.',
  'This is Dollikin Dimplefeather, a tiny grey hen with one curly feather like a question mark. She likes bedtime exactly on time. At twelve she lays one golden egg, warm as toast.',
  'One egg is just right. Cressida swaps it at the Midnight Market for oats, apples and hay for Old Moobury the cow. {name} holds the lantern. Everyone has enough.',
  'But one night Cressida’s ears begin to flap. “One egg is lovely,” she whispers. “And then, if Dollikin laid ten eggs… and then a hundred…” Her eyes go shiny.',
  'So Cressida tries to hurry. She wakes Dollikin at nine to fluff her nest, at ten to sing a hurry-up song, at eleven with fizzy moonberries. “Tut,” says Dollikin, louder each time.',
  'At twelve, Dollikin is far too tired and far too cross to lay anything at all. She marches up to the top of the roof, sits on the weathervane and turns her back.',
  '“Never mind!” says Cressida. “I shall sell milk instead!” She fills her big blue jug with moonmilk and balances it on her knitted ring. Off they go down Hushabye Lane.',
  'As she walks, Cressida dreams out loud. “I’ll sell this milk, and then I’ll buy a goose. And then a velvet sofa, and then a little boat with silver sails…”',
  '“…and then a dress made of starlight! Everyone at the Moon Ball will ask me to dance, and I’ll toss my head like this and say, ‘Not tonight!’” And she tosses her head.',
  'Wibble. Wobble. SPLOSH! The jug tips, and the moonmilk pours down Cressida’s ears and her freckled snout. The jug rolls away, bump, bump, bump. Then everything is very quiet.',
  'Cressida sits in the puddle of milk. No egg. No milk. No goose, no sofa, no starlight dress. Her ears droop. Oh, Cressida. {name} sits down beside Cressida and waits.',
  'Then {name} asks a small question. “What did you have this morning?” Cressida counts on her trotters. “A warm farm. A kind cow. A hen. A friend. One golden egg. That was a lot.”',
  'And look! The spilled milk runs down Hushabye Lane, over the edge of the moon and into the dark, where it spreads into a soft, shining path of stars. The market goes, “Ooooh.”',
  'On the roof, Cressida says sorry to Dollikin. “I wanted too much, and I forgot how lovely one was. I’ll let you sleep. I promise.” “Tut,” says Dollikin. But it is a softer tut.',
  'Cressida has new words now. Not “and then”, but “and now”. “And now, a warm hen. And now, a good friend.” At twelve, Dollikin lays one golden egg. Just one. Just right.',
  'Goodnight, Dollikin, feather tucked in. Goodnight, Cressida, ears at last quite still. Goodnight, golden egg, glowing like a night-light. And goodnight, {name}, under a milky path of stars.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Here is the Buttermilk Moon, round and soft as a pillow, and Hushabye Lane winding down it like a ribbon. At the very end is a little farm, where {name} has come to help with the night chores.',
  'This is Cressida Pottingham, round and rosy, with freckles on her snout and a knitted ring on her head for carrying things. Her ears flap whenever she is excited, and she is nearly always excited about what comes next. “And then!”',
  'This is Dollikin Dimplefeather, a tiny grey hen with one curly feather that stands up like a question mark. Dollikin likes bedtime exactly on time. And at twelve each night, she lays one golden egg, warm as toast.',
  'One egg is just right. Cressida carries it to the Midnight Market and swaps it for oats, apples and sweet hay for Old Moobury the cow. {name} holds the lantern. Everyone has enough. Can you feel how cosy that is?',
  'But one night, Cressida stands by the hen house and her ears begin to flap. “One egg is lovely,” she whispers. “And then, if Dollikin laid ten eggs… and then, if she laid a hundred…” Her eyes go shiny.',
  'So Cressida tries to hurry. She wakes Dollikin at nine to fluff her nest. She wakes her at ten to sing a hurry-up song. At eleven she brings fizzy moonberries. “Tut,” says Dollikin, each time a little louder.',
  'When the moon clock chimes twelve, Dollikin is far too tired and far too cross to lay anything at all. She marches up the ladder to the top of the roof, sits on the weathervane, and turns her back.',
  '“Never mind!” says Cressida, flapping. “I shall sell milk instead!” She fills her big blue jug with Old Moobury’s moonmilk and balances it on her knitted ring. {name} lifts the lantern, and off they go.',
  'As she walks, Cressida dreams out loud. “I’ll sell this milk, and then I’ll buy a goose. And then the goose will lay golden eggs. And then a velvet sofa, and then a little boat with silver sails…”',
  '“…and then a dress made of starlight! And everyone at the Moon Ball will ask me to dance, and I shall toss my head like this and say, ‘Not tonight, thank you!’” And Cressida tosses her head.',
  'Wibble. Wobble. SPLOSH! The big blue jug tips over, and the moonmilk pours down Cressida’s ears and her freckled snout. The jug rolls away down the lane, bump, bump, bump. Then everything is very quiet.',
  'Cressida sits down in the puddle of milk. No egg. No milk. No goose, no sofa, no starlight dress. Her ears droop. Oh, Cressida. {name} sits down beside Cressida, shoulder to shoulder, and waits.',
  'Then {name} asks a small question. “What did you have this morning?” Cressida thinks, and counts on her trotters. “A warm little farm. A kind cow. A hen. A friend. One golden egg.” She sniffs. “That was a lot.”',
  'And look! The spilled milk is running down Hushabye Lane, over the edge of the moon, and out into the dark, where it spreads into a soft, shining path of stars. The whole Midnight Market looks up. “Ooooh.”',
  'Up on the roof, Cressida says sorry. “I wanted too much, Dollikin, and I forgot how lovely one was. I’ll let you sleep now. I promise.” Dollikin looks at her for a long moment. “Tut.” But it is a softer tut.',
  'Cressida has new words now. Not “and then”, but “and now”. “And now, a warm hen. And now, a good friend. And now, bed.” When the moon clock chimes twelve, Dollikin lays one golden egg. Just one. Just right.',
  'Goodnight, Dollikin, with your question-mark feather tucked in. Goodnight, Cressida, with your ears at last quite still. Goodnight, golden egg, glowing like a night-light. And goodnight, {name}, under a milky path of stars.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'Here is the Buttermilk Moon, round and soft as a pillow. Here is Hushabye Lane, winding down it like a ribbon. And here, at the very end, is a little farm, where {name} has come to help with the night chores.',
  'This is Cressida Pottingham, round and rosy, with freckles across her snout and a knitted ring on her head for carrying things. Her ears flap whenever she is excited, and Cressida is nearly always excited about what comes next. “And then!” she says.',
  'This is Dollikin Dimplefeather, a tiny grey hen with one curly feather that stands up like a question mark. Dollikin likes bedtime exactly on time, thank you. And every night, when the moon clock chimes twelve, she lays one golden egg, warm as toast.',
  'One egg is just right. Cressida carries it to the Midnight Market and swaps it for oats, apples and a bundle of sweet hay for Old Moobury the cow. {name} holds the lantern. Everyone has enough. Can you feel how cosy that is?',
  'But one night, Cressida stands by the hen house and her ears begin to flap. “One egg is lovely,” she whispers. “And then, if Dollikin laid ten eggs… and then, if she laid a hundred…” Her eyes go shiny as spoons.',
  'So Cressida tries to hurry things along. She wakes Dollikin at nine o’clock to fluff her nest. She wakes her at ten to sing her a hurry-up song. At eleven she brings a bowl of fizzy moonberries. “Tut,” says Dollikin, each time a little louder.',
  'When the moon clock chimes twelve, Dollikin is far too tired and far too cross to lay anything at all. She marches up the ladder to the very top of the roof, sits on the weathervane, and turns her back. No egg tonight.',
  '“Never mind!” says Cressida, flapping harder. “I shall sell milk instead!” She fills her big blue jug with Old Moobury’s moonmilk and balances it on her knitted ring. {name} lifts the lantern, and off they go down Hushabye Lane.',
  'As she walks, Cressida dreams out loud. “I’ll sell this milk, and then I’ll buy a goose. And then the goose will lay golden eggs. And then I’ll buy a velvet sofa, and then a little boat with silver sails, and then…”',
  '“…and then a dress made of starlight! And then everyone at the Moon Ball will ask me to dance, and I shall toss my head like this and say, ‘Not tonight, thank you very much!’” And Cressida tosses her head.',
  'Wibble. Wobble. SPLOSH! The big blue jug tips over, and the moonmilk pours down Cressida’s ears and her freckled snout and her front. The jug rolls away down the lane, bump, bump, bump. Then everything is very, very quiet.',
  'Cressida sits down in the puddle of milk. No egg. No milk. No goose, no sofa, no boat, no starlight dress. Her ears droop all the way down. Oh, Cressida. {name} sits down beside Cressida, shoulder to shoulder, and waits quietly.',
  'Then {name} asks a small question. “What did you have this morning?” Cressida thinks, and counts slowly on her trotters. “A warm little farm. A kind cow. A hen. A friend. One golden egg.” She sniffs. “That was a lot, wasn’t it?”',
  'And look! The spilled milk is running down Hushabye Lane, over the edge of the moon, and out into the dark, where it spreads into a soft, shining path of stars. The whole Midnight Market looks up at once and goes, “Ooooh.”',
  'Up on the roof, Cressida says sorry. “I wanted too much, Dollikin, and I forgot how lovely one already was. I’ll let you sleep now. I promise.” Dollikin looks at her for a long, long moment. “Tut,” she says. But it is a much softer tut.',
  'Cressida has some new words now. Not “and then”, but “and now”. “And now, a warm hen. And now, a good friend. And now, bed.” When the moon clock chimes twelve, Dollikin settles down and lays one golden egg. Just one. Just right.',
  'Goodnight, Dollikin, with your question-mark feather tucked in. Goodnight, Cressida, with your ears at last quite still. Goodnight, golden egg, glowing like a little night-light. And goodnight, {name}, under a sky with a milky path in it, and enough of everything.',
];

export default {
  id: 'cressida-pottingham-says-and-then',
  title: 'Cressida Pottingham Says “And Then…” (SPLOSH)',
  mood: 'bedtime',
  genre: 'fablesEnough',
  voice: 'tender-lyrical',
  touches: ['slow-down', 'oops-to-wow'],
  source: {
    tale: 'The Hen and the Golden Eggs + The Milk-Woman and Her Pail',
    origin: 'Aesop’s Fables (two fables woven together)',
  },
  blurb:
    'Cressida the pig has a hen who lays one golden egg a night, and a head full of “and then”. One sleepy hen and one very wobbly milk jug later, {name} asks the small question that turns “and then” into “and now”. A soft, funny goodnight under a brand-new milky path of stars.',
  lesson: 'Be glad of the good things you have now. Grabbing for more can lose them all.',
  artStyle:
    'Soft, glowing watercolour and coloured pencil on warm cream paper, with gentle blooms of colour, lots of night-blue sky and small pools of lantern light, like a lullaby you can look at. Palette: buttermilk yellow, night indigo, rose pink, moon silver and egg-yolk gold. The Buttermilk Moon is a pale, creamy little world with a curved horizon, rounded hills and Hushabye Lane winding down it like a ribbon to a tiny white-washed farm with a red door, a slanted roof with a weathervane shaped like a crescent moon, and a round moon clock on the barn wall. The Midnight Market is a row of striped stalls hung with paper lanterns at the bottom of the lane. Cressida Pottingham is a round, rosy-pink pig with freckles scattered across her snout, big floppy ears that flap straight up when she is excited and droop flat when she is sad, a blue gingham apron and a knitted red-and-white striped ring on top of her head for carrying things; in daydream pages a dotted thought-trail of tiny pictures (a goose, a velvet sofa, a silver-sailed boat, a starlight dress) floats up from her ears. Dollikin Dimplefeather is a tiny, round, silver-grey hen with one curly feather on her head shaped exactly like a question mark, sharp little orange legs and half-closed, unimpressed eyes; her nest is a teacup-shaped basket. Her golden eggs glow softly like night-lights. Old Moobury is a big, sleepy brown-and-white cow with a daisy behind one ear. The big blue jug has white spots. The child carries a small tin lantern. The spilled milk becomes a pale, glittering milky path across the dark sky. Tender, warm and quiet, with small funny details in every corner.',
  scenes: [
    'The creamy Buttermilk Moon at night, Hushabye Lane winding like a ribbon to a little farm; the child walking up the lane with a tin lantern.',
    'Cressida the freckled pig with her knitted ring on her head, ears flapping straight up, saying “And then!”; a half-fed Old Moobury looking patient behind her.',
    'Dollikin, the tiny grey hen with a question-mark feather, in her teacup nest under the moon clock at twelve; one glowing golden egg beneath her.',
    'The Midnight Market: lanterns, striped stalls, Cressida swapping one golden egg for oats, apples and hay; the child holding the lantern high; Old Moobury munching happily.',
    'Cressida by the hen house, ears flapping, a thought-trail of ten, then a hundred, golden eggs floating up from her head; Dollikin opening one suspicious eye.',
    'Three little moments by the moon clock at nine, ten and eleven: Cressida fluffing the nest, singing with a wooden spoon for a microphone, offering fizzy moonberries; Dollikin’s feather getting curlier and crosser.',
    'Dollikin sitting on the crescent-moon weathervane on top of the roof, back turned, feathers puffed; the empty teacup nest below; Cressida’s ears drooping a little.',
    'Cressida setting off down Hushabye Lane with the spotty blue milk jug on her knitted ring, ears up again; the child walking ahead with the lantern.',
    'Cressida walking and dreaming, a long thought-trail growing behind her: a goose, golden eggs, a velvet sofa, a boat with silver sails; a moon-moth staring at the jug wobbling.',
    'The daydream at its biggest: Cressida imagining herself in a starlight dress at the Moon Ball, tossing her head; in real life her head tosses and the jug tilts.',
    'SPLOSH: milk pouring down Cressida’s ears and snout, the blue jug rolling away bump, bump, bump; the thought-trail popping like bubbles.',
    'Cressida sitting in a moonlit puddle of milk, ears drooped flat; the child sitting beside her, shoulder to shoulder, lantern set down on the lane.',
    'Cressida counting on her trotters, little pictures of the farm, Old Moobury, Dollikin, the child and one egg glowing above each trotter; the child listening.',
    'The spilled milk running over the edge of the moon and spreading across the dark sky into a soft, shining path of stars; market folk at the lantern stalls looking up, mouths round.',
    'On the roof by the weathervane, Cressida, milky and sorry, talking gently to Dollikin; Dollikin looking back over her shoulder, question-mark feather a little less cross.',
    'Back in the hen house at twelve: Dollikin settled in her teacup nest laying one golden egg; Cressida whispering “and now”, ears relaxed; the child smiling.',
    'Everyone asleep: Dollikin in her nest, the golden egg glowing like a night-light, Cressida snoring softly in the straw with still ears, the child tucked in by the window, and the new milky path of stars across the sky.',
  ],
  text: {
    '2-3': { simple: step1, harder: step2, challenging: step3 },
    '4-5': { simple: step2, harder: step3, challenging: step4 },
    '6-7': { simple: step3, harder: step4, challenging: step5 },
    '8-9': { simple: step4, harder: step5, challenging: step6 },
  },
  choices: [
    {
      afterPage: 8,
      ask: 'How should {name} light the way down the lane: swing the tin lantern, or wake up the glow-moths?',
      options: [
        {
          icon: '🏮',
          label: 'Swing the lantern',
          line: '{name} swings the lantern, and the light bobs down the lane.',
        },
        {
          icon: '🦋',
          label: 'Wake the glow-moths',
          line: '{name} wakes the glow-moths, and they light the lane.',
        },
      ],
    },
    {
      afterPage: 14,
      ask: 'Dollikin is still up on the roof. How should {name} and Cressida reach her: climb the ladder, or ride up on Old Moobury’s back?',
      options: [
        {
          icon: '🪜',
          label: 'Climb the ladder',
          line: '{name} holds the ladder steady while Cressida climbs.',
        },
        {
          icon: '🐄',
          label: 'Ride Old Moobury',
          line: 'Old Moobury stands very tall, and up they go.',
        },
      ],
    },
  ],
} satisfies StarterStory;
