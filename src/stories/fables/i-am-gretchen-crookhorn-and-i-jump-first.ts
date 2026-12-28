import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'I am Gretchen. Boing!',
  'Jump first! Look later.',
  'Snowdrift. Prickles. Hmph.',
  'Steam. Lovely, lovely…',
  'A stoat! A poem!',
  'SPLOOSH! Five thousand!',
  'Phew. Eggy.',
  'Up my horns? Hey!',
  'Thanks! Bye! Oh.',
  'Slip. Slide. Stars.',
  'Lantern, {name}. Look.',
  'Ledges! Zigzag!',
  'Look. Hop. Look. Hop.',
  'Out! My best jump!',
  'A sorry poem.',
  'Look first. Always.',
  'Look. Hop. Goodnight.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'I’m Gretchen. I’m a goat who lives on a mountain. I’m the best jumper here! Boing!',
  'I jump first, and I look later. That’s my rule! {name} counts all my jumps for me.',
  'Today I jumped into a pile of snow. I jumped into a bush with thorns. Ow! “You should look first,” says {name}. Hmph!',
  'At bedtime, I want a drink. There’s a big hole in the ground, and warm steam comes out of it.',
  'A stoat is down in the hole. He looks like a weasel. “Come in!” he sings. “The water is lovely!”',
  'SPLOOSH! I jump right in. It’s my jump number five thousand! And I didn’t look first.',
  'The water isn’t lovely at all! It only comes up to my knees. And it smells like old eggs. Yuck!',
  '“Stand still!” says the stoat. He climbs up my back. He climbs up my horns. And out he hops!',
  '“Thank you!” he says, and he runs away. Oh! He was stuck in here. He tricked me, so he could get out!',
  'I try to jump out. But the walls are made of ice. Slip, slide, splash! Now I’m the one who’s stuck.',
  '{name} lies down by the hole with a light. {name} shines it all around, and looks very slowly.',
  '“Gretchen, look!” says {name}. “There are ledges in the wall, like little steps! They go all the way up!”',
  'So this time I look first. Then I hop to the next step. Look, hop! Look, hop!',
  'I’m out! That was jump number five thousand and one. I looked first, and it was my best jump ever!',
  'Here comes the stoat again. He has a rope. He came back to help me! “I’m sorry I tricked you,” he says.',
  '“I should look before I jump,” I tell him. “And you should ask for help, not play a trick.” “Yes,” he says.',
  'Now it’s bedtime. I look at my bed. It’s not a hole! So I hop in. Goodnight, {name}.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'I am Gretchen Crookhorn, the best jumping ibex on Mount Frostmuffin. My curly horns are almost as long as my legs.',
  'My rule is simple: jump first, look later. Looking is for slowcoaches. {name} keeps count of my jumps on a slate.',
  'Today I jumped into a snowdrift, a prickly gooseberry bush and somebody’s soup. {name} said, “Maybe look?” I said, “Hmph.”',
  'At bedtime I was cold and thirsty. Warm steam was puffing out of the Echo Hole. “Lovely… lovely… lovely…” it echoed.',
  'At the bottom stood a stoat in a beret. “Come in!” he sang. “It’s warm as a bun from the oven!”',
  'SPLOOSH! Jump number five thousand. I’ll be honest: I did not look first. I never do. That was the problem.',
  'The water came up to my knees. It was warm, yes. But it smelled like boiled eggs. Not lovely.',
  '“Hold still,” said the stoat. Up my back he scrambled, up my horns, and hop! He was out.',
  '“Thanks for the lift!” he called, and off he went. That was when I understood. He only wanted out.',
  'I tried to jump out. The walls were icy. Slip! Slide! Splash! The stars came out. I was still in.',
  '{name} lay down at the edge with a lantern and shone it slowly all around the hole, looking very carefully.',
  '“Gretchen!” called {name}. “Little ledges! They go up the wall in a zigzag, hiding in the shadows!”',
  'So, for the first time ever, I looked before I leaped. Look. Hop. Look. Hop. Ibexes are good climbers, it turns out.',
  'I was out! Jump number five thousand and one. It was the first one I looked at. It was my best.',
  'Then, footsteps. The stoat was back, with a rope and a crumpled poem. “Sorry,” he read. It did not rhyme.',
  '“Look before you leap,” I told him. “And if someone in a hole says, ‘Jump in!’, look twice.” “Fair,” he said.',
  'Now I look at my soft straw bed. It is not a hole. Jump five thousand and two. Goodnight, {name}.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'I am Gretchen Crookhorn, the best jumping ibex on Mount Frostmuffin. My curly horns are almost as long as my legs, and my hooves never stay still. Boing!',
  'My rule is very simple: jump first, look later. Looking is for slowcoaches. {name} keeps count of my jumps on a little slate. We are nearly at five thousand.',
  'Today I jumped into a snowdrift, a prickly gooseberry bush and somebody’s pot of soup. “Maybe look first?” said {name}. “Hmph,” I said, picking a gooseberry off my nose.',
  'At bedtime I was cold and thirsty. Warm steam was puffing out of the Echo Hole, a deep hollow with a hot spring at the bottom. “Lovely… lovely… lovely…” it echoed.',
  'At the bottom stood Ferrant Versewell, a stoat in a red beret, who had leaned in to hear his poems echo. “Come in!” he sang. “It’s warm as a bun from the oven!”',
  'SPLOOSH! Jump number five thousand. I’ll be honest with you: I did not look first. I never look first. That was the whole problem, really.',
  'The water came up to my knees. It was warm, yes. But it smelled of boiled eggs, and it was not lovely at all. “Splendid!” said the stoat. “Now hold still.”',
  'Up my back he scrambled, up my long horns, and hop! He was out. My horns, it turns out, make an excellent ladder. For other people.',
  '“Thanks for the lift, dear goat!” he called, and off he skipped into the dark. I am an ibex, actually. And that was when I understood: he had only wanted out.',
  'I tried to jump out. The walls were icy and smooth. Slip! Slide! Splash! Again and again. The stars came out, one by one. I was still in.',
  '{name} lay down flat at the edge and shone the lantern slowly all around the hole, the way I never do. Not jumping. Just looking. Very carefully.',
  '“Gretchen!” called {name}. “There are little ledges! They go up the wall in a zigzag, hiding in the shadows. You just have to look for them.”',
  'So, for the first time ever, I looked before I leaped. Look. Hop. Look. Hop. It turns out ibexes can climb walls that are almost straight up. If they look.',
  'I was out! “Jump five thousand and one!” said {name}, chalking it on the slate. It was the first jump I had ever looked at. It was my very best.',
  'Then, footsteps. The stoat was back, with a rope and a crumpled poem. “I felt rotten,” he said, and read it: “Sorry, Gretchen.” That was all. It did not rhyme.',
  '“Look before you leap,” I told him. “And when someone stuck in a hole says, ‘Jump in, it’s lovely!’, look twice.” “Fair,” said the stoat.',
  'Now I look at my soft straw bed. I look carefully. It is not a hole. It does not smell of eggs. Jump five thousand and two. Goodnight, {name}.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'I am Gretchen Crookhorn, the best jumping ibex on the whole of Mount Frostmuffin. My curly horns are almost as long as my legs, and my hooves never, ever stay still. Boing! Boing! Boing!',
  'My rule is very simple: jump first, look later. Looking is for slowcoaches. {name} keeps count of my jumps on a little slate with a stub of chalk. Tonight we are nearly at five thousand.',
  'Today I jumped into a snowdrift, a prickly gooseberry bush and somebody’s pot of turnip soup. “Maybe look first?” said {name}. “Hmph,” I said, picking a gooseberry off the end of my nose.',
  'At bedtime I was cold and very thirsty. Warm steam was puffing out of the Echo Hole, a deep, round hollow with a hot spring bubbling at the bottom. “Lovely… lovely… lovely…” it echoed.',
  'At the bottom stood Ferrant Versewell, a white stoat in a red beret, who had leaned in to hear his poems echo. “Come in!” he sang. “It’s warm as a bun from the oven!”',
  'SPLOOSH! Jump number five thousand. I’ll be honest with you: I did not look first. I never look first. I didn’t even ask how deep it was. That was the whole problem, really.',
  'The water came up to my knees. It was warm, yes. But it smelled of boiled eggs, the way hot springs do, and it was not lovely. “Splendid!” said the stoat. “Now hold still.”',
  'Up my back he scrambled, up my long curly horns, and hop! He was out. My horns, it turns out, make an excellent ladder. For other people. I would not have chosen that.',
  '“Thanks for the lift, dear goat!” he called, and off he skipped into the dark. I am an ibex, actually. And that was when I understood: he never wanted company. He had only wanted out.',
  'I tried to jump out. The walls were icy and smooth as a spoon. Slip! Slide! Splash! Again and again and again. The stars came out, one by one, to watch. I was still in.',
  '{name} lay down flat at the edge and shone the lantern slowly all around the hole, the way I never, ever do. Not jumping. Not hurrying. Just looking. Very carefully, inch by inch.',
  '“Gretchen!” called {name}. “There are little ledges! They go up the wall in a zigzag, hiding in the shadows. They were there all along. You just have to look for them.”',
  'So, for the first time in my whole life, I looked before I leaped. Look. Hop. Look. Hop. It turns out ibexes can climb walls that are almost straight up. If they look first.',
  'I was out! “Jump number five thousand and one!” said {name}, chalking it on the slate. It was the first jump I had ever looked at. It was my best one ever.',
  'Then, footsteps in the snow. The stoat was back, with a rope and a crumpled poem. “I felt rotten,” he said, and read it out: “Sorry, Gretchen.” That was all. It did not even rhyme.',
  '“Look before you leap,” I told him. “And when someone stuck in a hole says, ‘Jump in, it’s lovely!’, look twice.” “Fair,” said the stoat, and we dangled our toes in the warm steam.',
  'Now I look at my soft straw bed. I look carefully. It is not a hole. It does not smell of eggs. Jump number five thousand and two, very small, very gentle. Goodnight, {name}.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'I am Gretchen Crookhorn, the best jumping ibex on the whole of Mount Frostmuffin. My curly horns are almost as long as my legs, my beard is short and smart, and my hooves never, ever stay still. Boing! Boing! Boing!',
  'My rule is very simple: jump first, look later. Looking is for slowcoaches and snails. {name} keeps count of my jumps on a little slate with a stub of chalk. Tonight, we are nearly at five thousand.',
  'Today I jumped into a snowdrift, a prickly gooseberry bush and somebody’s pot of cold turnip soup. “Maybe look first?” said {name}, kindly. “Hmph,” I said, picking a gooseberry off the very end of my nose.',
  'At bedtime I was cold and very thirsty. Warm steam was puffing out of the Echo Hole, a deep, round hollow in the rocks with a hot spring bubbling at the bottom. “Lovely… lovely… lovely…” it echoed.',
  'At the bottom stood Ferrant Versewell, a white stoat in a red beret, who had leaned in to hear his poems echo back. “Come in, come in!” he sang. “The water is warm as a bun from the oven!”',
  'SPLOOSH! Jump number five thousand. I’ll be honest with you: I did not look first. I never look first. I didn’t even ask how deep it was, or how anyone gets out. That was the whole problem, really.',
  'The water came up to my knees. It was warm, I’ll give it that. But it smelled of boiled eggs, the way hot springs do, and it was not lovely at all. “Splendid!” said the stoat. “Now hold very, very still.”',
  'Up my back he scrambled, up my long curly horns, and hop! He was out, just like that. My horns, it turns out, make an excellent ladder. For other people. It is not a job I would have chosen.',
  '“Thanks for the lift, dear goat!” he called, and off he skipped into the dark, humming. I am an ibex, actually. And that was the moment I understood: he never wanted company down there. He had only wanted out.',
  'I tried to jump out. The walls were icy and smooth as the back of a spoon. Slip! Slide! Splash! Again and again and again. The stars came out, one by one, to watch. I was still in.',
  '{name} lay down flat at the edge and shone the lantern slowly all around the hole, the way I never, ever do. Not jumping. Not hurrying. Just looking, very carefully, inch by inch, from the top to the bottom.',
  '“Gretchen!” called {name}. “There are little ledges! They go up the wall in a zigzag, tucked away in the shadows. They were there all along. You just have to slow down and look for them.”',
  'So, for the first time in my whole bouncy life, I looked before I leaped. Look. Hop. Look. Hop. It turns out ibexes can climb rock walls that are almost straight up. If we look first.',
  'I was out! “Jump number five thousand and one!” said {name}, chalking it proudly on the slate. It was the very first jump I had ever looked at before I did it. And, honestly, it was my best one ever.',
  'Then, footsteps. The stoat was back, with a coil of rope and a crumpled poem. “I felt rotten,” he mumbled, and read it out: “Sorry, Gretchen.” That was all. It did not even rhyme. It was his best poem.',
  '“Look before you leap,” I told him. “And when someone who is stuck in a hole says, ‘Jump in, it’s lovely!’, look twice.” “Fair,” said the stoat. Then we sat on the rim and dangled our toes in the warm steam.',
  'Now I look at my soft straw bed. I look carefully, from one end to the other. It is not a hole. It does not smell of eggs. Jump number five thousand and two, very small and very gentle. Goodnight, {name}.',
];

export default {
  id: 'i-am-gretchen-crookhorn-and-i-jump-first',
  title: 'I Am Gretchen Crookhorn, and I Jump First',
  mood: 'bedtime',
  genre: 'fablesCareful',
  voice: 'wry-first-person',
  touches: ['counting-along', 'slow-down'],
  source: { tale: 'The Fox and the Goat', origin: "Aesop's Fables (Townsend no. 31)" },
  blurb:
    'Gretchen the ibex has made 4,999 jumps today and looked before none of them. Then a poetry-loving stoat at the bottom of a steamy hole says the water is “warm as a bun”. SPLOOSH. A wry, snowy bedtime story in which {name} keeps count, holds the lantern, and does the one thing Gretchen never does: look.',
  lesson: 'Look before you leap, and think twice when someone stuck in a hole says, “Jump in!”',
  artStyle:
    'Soft chalk pastel on deep blue-grey paper, smudgy and cosy, like a snowy night seen through a frosted window: lilac moonlight, snow-white peaks, warm amber lantern glow and pale peach steam curling out of the Echo Hole, a round rocky hollow with a bubbling hot spring at the bottom and a faint zigzag of tiny ledges in the shadows of one wall. Gretchen Crookhorn is a sturdy, caramel-brown ibex with a cream belly, a short neat beard and two enormous, ridged, backward-curling horns almost as long as her legs; she is always drawn mid-air, hooves tucked, until the climb, when she moves slowly and carefully. Ferrant Versewell is a slim, snow-white stoat with a black tip on his tail and a squashy red beret, clutching a crumpled scrap of paper with poems on it. The child wears a knitted bobble hat, carries a little brass lantern and a slate with a stub of chalk, and the slate’s tally marks grow from page to page.',
  scenes: [
    'Gretchen the ibex mid-leap against the moonlit peaks of Mount Frostmuffin, huge curly horns, hooves tucked up.',
    'The child holding a slate covered in tally marks while Gretchen leaps off a rock without looking.',
    'A three-part picture: Gretchen head-first in a snowdrift, tangled in a gooseberry bush, and standing in a soup pot; a gooseberry on her nose.',
    'Dusk: warm peach steam rising from the round Echo Hole; the word “lovely” drawn three times, smaller and smaller.',
    'Looking down into the hole: Ferrant the white stoat in a red beret, ankle-deep in the hot spring, arms wide, reciting.',
    'SPLOOSH: Gretchen landing in the spring, a big splash; the child at the rim with the lantern, one hand up.',
    'Gretchen knee-deep, nose wrinkled at the eggy smell (little wavy smell lines); the stoat grinning and rubbing his paws.',
    'The stoat scrambling up Gretchen’s back and climbing her horns like a ladder; Gretchen’s eyes rolled upward.',
    'The stoat waving from the top and skipping away into the dark; Gretchen alone below, ears down.',
    'Gretchen slipping on the icy wall, splashing back down; stars appearing one by one above the hole.',
    'The child lying flat at the rim, shining the lantern slowly around the walls.',
    'Close-up of the lantern light finding a zigzag of small ledges in the shadows; the child pointing.',
    'Gretchen climbing slowly, looking at each ledge before each careful hop.',
    'Gretchen standing on the rim, steaming; the child chalking one more tally mark and grinning.',
    'The stoat coming back through the snow, a coil of rope over one shoulder, reading from a crumpled scrap of paper.',
    'The three of them sitting on the warm rim, toes dangling in the steam, the stoat holding his beret.',
    'Gretchen in her straw bed in a snug rock shelter, looking at it first, then curling up; the slate leaning by the lantern.',
  ],
  text: {
    '2-3': { simple: step1, harder: step2, challenging: step3 },
    '4-5': { simple: step2, harder: step3, challenging: step4 },
    '6-7': { simple: step3, harder: step4, challenging: step5 },
    '8-9': { simple: step4, harder: step5, challenging: step6 },
  },
  choices: [
    {
      afterPage: 5,
      ask: 'What should {name} shout to Gretchen: “Look first!” or “Ask how deep it is!”?',
      options: [
        {
          icon: '👀',
          label: 'Look first!',
          line: '“Look first, Gretchen!” Too late, {name}. My hooves are already in the air.',
        },
        {
          icon: '📏',
          label: 'Ask how deep!',
          line: '“Ask how deep it is!” Too late, {name}. My hooves are already in the air.',
        },
      ],
    },
    {
      afterPage: 12,
      ask: 'Which ledge should Gretchen try first, {name}: the flat one or the round one?',
      options: [
        {
          icon: '➖',
          label: 'The flat one',
          line: '“Try the flat one!” Thank you, {name}. Now, looking. Really, truly looking.',
        },
        {
          icon: '⚪',
          label: 'The round one',
          line: '“Try the round one!” Thank you, {name}. Now, looking. Really, truly looking.',
        },
      ],
    },
  ],
} satisfies StarterStory;
