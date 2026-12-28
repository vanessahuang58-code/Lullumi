import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Rumble. Snore. WHOOSH!',
  'Detectives {name} and Otto. Snacks!',
  'A sleeping giant?',
  'Clue one: steam!',
  'Clue two: warm!',
  'Hot, hot, way down!',
  'Eww! Not the sandwich!',
  'Stay on the path!',
  'Clue four: a hole.',
  'Like a kettle! Bubble, bubble!',
  'Gurgle, gurgle… Stand back!',
  'WHOOSH!',
  'Rain down. Heat. Up!',
  'Case closed!',
  'More geysers! Far away!',
  'When will it blow?',
  'Picnic! Munch! WHOOSH!',
  'Full Otto. Snore!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Listen! It sounds like the mountain is snoring! Rumble, snore… WHOOSH! But mountains don’t sleep. So what’s making that sound?',
  '{name} and Otto are detectives. They will find out. Otto is a furry little marmot. He brings eleven egg sandwiches!',
  '“I think it’s a sleeping giant,” whispers Otto. “Walk very quietly, so he won’t wake up.” Then they look for clues.',
  'Here’s the first clue. White steam comes out of cracks in the ground. It looks like the steam from hot soup.',
  'Here’s another clue. The ground is warm! That’s because there’s very hot rock deep down under it.',
  'Why is it hot down there? The Earth is a bit like an egg. We live on the hard shell. The shell is rock. Way down under it, it’s so hot that some of the rock melts!',
  'Here’s another clue. Hot water bubbles in little pools. Yuck! It smells like old eggs! Is it Otto’s sandwich? No. It’s the water!',
  'Look, there’s a sign! It says STAY ON THE PATH. The ground here is thin, and the water under it is very, very hot. So good detectives stay on the wooden path.',
  'Here’s the last clue. There’s a round hole in the ground. It’s filling up with water. Gurgle, gurgle.',
  '“I know a sound like that!” says {name}. It’s like the kettle at home. When water gets very hot, it bubbles and rumbles. Then steam comes out. Whoosh!',
  '{name} thinks about all the clues. Hot rock. Water. A hole. “It’s not a giant!” says {name}. “Get back!”',
  'WHOOSH! Hot water shoots up out of the hole, high into the sky! It’s called a geyser!',
  'How does it work? Rain goes down into the ground. The hot rock heats it up. The water wants to come out, but the hole is very thin. So it pushes and pushes. WHOOSH!',
  'They did it! There’s no giant. The hot rock makes the water so hot that it shoots up. That’s the sound they heard!',
  'There aren’t many geysers in the world. You need hot rock, water and a thin hole, all in one place. There are lots of them in a park called Yellowstone. Bears live there too!',
  '“When will it do it again?” asks {name}. They write down the time. Then they wait. WHOOSH! They write down the time again. Now they can guess when the next one will come!',
  'Now it’s time for a picnic. Otto eats one sandwich. Then he eats another. And another! WHOOSH! goes the geyser.',
  'Then they hear it again. Rumble, snore… Is it the mountain? No! It’s Otto! He ate too much, and he fell asleep!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Grumbleback Mountain is snoring. Rumble, rumble, snore… WHOOSH! The whole valley can hear it.',
  'Detective {name} and Inspector Otto the marmot take the case. “Wheep!” Otto packs the kit: a notebook, a pencil and eleven egg sandwiches.',
  '“I know what it is,” whispers Otto. “A sleeping giant! Everybody tiptoe.” Detectives write down every guess, and then they look for clues.',
  'Clue number one: white steam puffs out of cracks in the ground, like breath on a cold morning. Something down there must be hot.',
  'Clue number two: the ground is warm under their feet. That’s funny. There’s no sun today. The heat must be coming from down below.',
  '“How can rock be hot?” asks {name}. Think of an egg, like the ones in Otto’s sandwiches. We live on the thin, hard shell. Far below, it’s so hot that some of the rock melts!',
  'Clue number three: orange and blue pools, bubbling and smelling like old eggs. Eww! Otto sniffs his sandwiches. Not guilty.',
  'Otto wants a closer look, but {name} points to a sign: STAY ON THE PATH. The ground here is thin, with hot water right under it. A good detective stays safe.',
  'Clue number four: a round hole in the rock, full of water. Gurgle. It’s filling up. Gurgle, gurgle. The water is starting to boil!',
  'Gurgle, rumble, rumble… {name} has heard that sound before. It’s like the kettle at home! When water gets hot enough, it bubbles, it rumbles, and then the steam comes rushing out.',
  '{name} looks at every clue together. Water. Hot rock. A hole. “That’s no giant,” says {name}. “Stand back!”',
  'WHOOSH! A tower of hot water and steam shoots up, higher than the trees. It’s a geyser!',
  'Here’s how it works. Rain trickles down through cracks. The hot rock heats it. But there’s only one thin pipe to the top, so the hot water is trapped. It pushes harder and harder, until… WHOOSH!',
  'Case closed! There’s no giant. Hot rock heats the water until it shoots out. Otto crosses out SLEEPING GIANT and writes GEYSER in big letters.',
  'Geysers are rare. You need hot rock, lots of water and a thin pipe, all in the same place. More than half of the world’s geysers are in one park in America, called Yellowstone. Iceland has some, too.',
  '“When will it blow again?” asks {name}. So they write down the time, and wait. WHOOSH! They write down the time again. That’s how scientists work out when a geyser will blow next.',
  'At last, a picnic on the wooden path! Otto eats sandwich after sandwich, waiting for the geyser and counting between bites. Rumble… WHOOSH!',
  'On the way home: rumble, snore. Is it a new case? No. It’s only Otto, full of eleven sandwiches, fast asleep in the basket.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Grumbleback Mountain is snoring. Rumble, rumble, snore… WHOOSH! The whole valley can hear it, and the goats won’t go near it.',
  'Detective {name} and Inspector Otto the marmot take the case. “Wheep!” Marmots really do whistle to each other. Otto packs the case kit: one notebook, one pencil, eleven egg sandwiches.',
  '“I know what it is,” whispers Otto. “A sleeping giant! A hungry one, probably. Tiptoe.” He hugs the sandwich basket. A good detective writes down every guess, even the wobbly ones.',
  'Clue number one: white steam puffs out of cracks in the ground, like breath on a cold morning. The mountain is breathing?',
  'Clue number two: the ground is warm under their feet. Why? Deep, deep down, the rock is so hot it could cook an egg.',
  '“Why is it so hot down there?” asks {name}. Otto holds up a sandwich. “Think of the Earth as an egg,” he says. “We live on the thin, hard shell. The deeper you go, the hotter it gets.” In places like this, the hot rock is much closer to the top.',
  'Clue number three: pools of orange, yellow and blue, bubbling and blooping. Tiny living things make those colors. And the smell? Eww! Old eggs! Otto sniffs his sandwiches. Not guilty.',
  'Otto leans over for a closer look. “Stop!” says {name}, and points to a sign: STAY ON THE PATH. In a place like this, the ground can be as thin as pie crust, with very hot water underneath. Otto puts his foot back, slowly. A good detective is curious and careful.',
  'Clue number four: a round hole in the rock, full of water. Gurgle. It’s filling up. Gurgle, gurgle. It’s getting louder.',
  'Gurgle, rumble, rumble… Where has {name} heard that before? In the kitchen! A kettle does that. First it’s quiet. Then it rumbles. When water boils, it turns into steam, and steam needs much more room than water. So it pushes its way out. “Do giants have kettles?” whispers Otto.',
  '{name} looks at every clue together. Water. Hot rock. A hole that’s filling up. “That’s no giant,” says {name}. “Everybody, stand back!”',
  'WHOOSH! A tower of hot water and steam shoots up, higher than the trees, and rains down warm. It’s a geyser!',
  'Here’s how it works. Rain and snow trickle down through the cracks. Hot rock heats the water, but the only way out is one long, thin pipe, and cooler water is sitting on top like a lid. It pushes, and pushes, and at last it bursts out, like fizz from a shaken bottle.',
  'Case closed! Otto crosses out SLEEPING GIANT and writes GEYSER in big letters. “Wheep, wheep!” That’s a happy marmot whistle.',
  'Geysers are rare, because you need three things in one place: hot rock, plenty of water and a thin pipe. More than half of all the geysers in the world are in one park in America, called Yellowstone. The word “geyser” comes from Iceland, too. It means something that gushes.',
  '“When will it go off again?” asks {name}. Only one way to find out! They write down the time of every WHOOSH and how long they had to wait. That’s a pattern! Scientists do just the same thing. In Yellowstone, a famous geyser called Old Faithful goes off about every ninety minutes.',
  'At last, a picnic on the wooden path, the safe way to watch. Otto eats sandwich after sandwich and counts between bites. Some geysers go off almost like a clock. WHOOSH!',
  'On the way home, they hear it again: rumble, rumble, snore. A new case? No. It’s Otto, full of eleven sandwiches, fast asleep in the empty picnic basket.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Grumbleback Mountain is snoring. Rumble, rumble, snore… WHOOSH! The whole valley can hear it. The goats won’t go near it, and the eagles fly the long way round.',
  'Detective {name} and Inspector Otto the marmot take the case. “Wheep!” Marmots really do whistle to each other across the rocks. Otto packs the case kit: one notebook, one pencil, eleven egg sandwiches.',
  '“I know what it is,” whispers Otto, pulling his hat down. “A sleeping giant! A hungry one, probably. Everybody tiptoe.” He hugs the sandwich basket tight. A good detective writes down every guess, even the wobbly ones.',
  'Clue number one: white steam puffs out of cracks in the ground, curling up like breath on a cold morning. Is the mountain breathing?',
  'Clue number two: the ground is warm under their feet. Why? Deep, deep under the mountain, the rock is hot enough to cook an egg. Hot enough to boil water, too.',
  '“Why is it so hot down there?” asks {name}. Otto holds up a sandwich. “Think of the Earth as an egg,” he says. “We live on the thin, hard shell. The deeper you go, the hotter it gets.” In some places, the rock is so hot that it melts. Melted rock is called magma. In places like this, the hot rock is much closer to the top.',
  'Clue number three: pools of orange, yellow and blue, bubbling and blooping. Tiny living things, too small to see, paint those colors. And the smell? Eww! Old eggs! Otto sniffs his sandwiches, worried. Not guilty.',
  'Otto leans over for a closer look. “Stop!” says {name}, and points to a sign: STAY ON THE PATH. In a place like this, the ground can be as thin as pie crust, with very hot water underneath. That’s why somebody built a wooden path to walk on. Otto puts his foot back, slowly. A good detective is curious and careful.',
  'Clue number four: a round hole in the rock, full of clear water. Gurgle. It’s filling up from underneath. Gurgle, gurgle. It’s getting louder and louder.',
  'Gurgle, rumble, rumble… Where has {name} heard that before? In the kitchen! A kettle does that. First it’s quiet. Then it rumbles. Then the lid starts to rattle. When water boils, it turns into steam, and steam needs much more room than water. So it pushes its way out. “Do giants have kettles?” whispers Otto.',
  '{name} lines up every clue, one, two, three, four. Water. Hot rock. Steam. A hole that’s filling up. “That’s no giant,” says {name}. “Everybody, stand back!”',
  'WHOOSH! A tower of hot water and steam shoots up, higher than the trees, and rains down warm. It’s a geyser! Water underground gets so hot it bursts up and out.',
  'Here’s how it works. Rain and snow trickle down through the cracks. Hot rock heats the water, but the only way out is one long, thin pipe, and cooler water is sitting on top like a lid. So the water at the bottom gets hotter than boiling. It pushes, and pushes, and at last it bursts out, like fizz from a shaken bottle.',
  'Case closed! Otto crosses out SLEEPING GIANT and writes GEYSER in big, proud letters. “Wheep, wheep!” That’s the happiest marmot whistle there is.',
  'Geysers are rare, because you need three things in one place: hot rock, plenty of water and a thin pipe. More than half of all the geysers in the world are in one park in America, called Yellowstone. Others are in Iceland, New Zealand, Chile and Russia. The word “geyser” comes from Iceland, too. It means something that gushes.',
  '“When will it go off again?” asks {name}. Only one way to find out! They write down the time of every WHOOSH and how long they had to wait. Soon there’s a neat row of numbers, and the numbers look a lot alike. That’s a pattern! Scientists do just the same thing. In Yellowstone, a famous geyser called Old Faithful goes off about every ninety minutes.',
  'At last, a picnic on the wooden path, the safe way to watch. Otto eats sandwich after sandwich and counts between bites. Some geysers go off almost like a clock. Ninety-eight, munch, ninety-nine… WHOOSH!',
  'On the way home, they hear it again: rumble, rumble, snore. A new case? No. It’s Otto, full of eleven sandwiches, fast asleep in the empty picnic basket. Marmots are champion sleepers.',
];

/** Ages 8-9 challenging. */
const step6: PageTexts = [
  'Grumbleback Mountain is snoring. Rumble, rumble, snore… WHOOSH! The whole valley can hear it. The goats won’t go near it, the eagles fly the long way round, and nobody can get a nap.',
  'Detective {name} and Inspector Otto the marmot take the case. Otto whistles, “Wheep!” Marmots really do whistle to each other across the rocks. Then he packs the case kit: one notebook, one pencil and eleven egg sandwiches. Detective work is hungry work.',
  '“I know exactly what it is,” whispers Otto, pulling his hat down over his ears. “A sleeping giant! A hungry one, probably. Everybody tiptoe.” He hugs the sandwich basket very tight. A good detective writes down every guess, even the wobbly ones.',
  'Clue number one: white steam puffs out of cracks in the ground, curling up like breath on a cold morning. Otto gulps. Is the mountain breathing? Is the giant waking up?',
  'Clue number two: the ground is warm under their feet. Why? Deep, deep under the mountain, the rock is hot enough to cook an egg. Rain trickles down through the cracks and meets that heat.',
  '“Why is it so hot down there?” asks {name}. Otto holds up a sandwich. “Think of the Earth as an egg,” he says. “We live on the thin, hard shell. The deeper you go, the hotter it gets.” In some places, the rock is so hot that it melts. Melted rock is called magma. In places like this, the hot rock is much closer to the top. Then he eats the Earth, in three bites.',
  'Clue number three: pools of orange, yellow and blue, bubbling and blooping like soup. Tiny living things, much too small to see, paint those colors. And the smell? Eww! Old eggs! Otto sniffs his sandwiches, very worried. Not guilty. It’s a gas from deep underground.',
  'Otto leans over for a closer look. “Stop!” says {name}, and points to a sign: STAY ON THE PATH. In a place like this, the ground can be as thin as pie crust, with very hot water underneath. That’s why somebody built a wooden path to walk on. Otto puts his foot back, slowly. A good detective is curious and careful. He puts the sandwiches back, too.',
  'Clue number four: a round hole in the rock, full of clear water. Gurgle. It’s filling up from underneath. Gurgle, gurgle. The water trembles. It’s getting louder and louder and louder.',
  'Gurgle, rumble, rumble… Where has {name} heard that before? In the kitchen! A kettle does that. First it’s quiet. Then it rumbles. Then the lid starts to rattle. When water boils, it turns into steam, and steam needs much more room than water. So it pushes its way out, as fast as it can. “Do giants have kettles?” whispers Otto.',
  '{name} lines up every clue, one, two, three, four. Water seeping down. Rock as hot as an oven. Steam. A narrow hole that keeps filling. “That’s no giant,” says {name}. “Everybody, stand back!”',
  'WHOOSH! A tower of hot water and steam shoots up, higher than the trees, and rains down warm. It’s a geyser! Water deep underground gets so hot that it bursts up through the hole and out.',
  'Here’s how it works. Rain and snow trickle down through the cracks. Hot rock heats the water, but the only way out is one long, thin pipe, and cooler water is sitting on top like a lid. So the water at the bottom gets hotter than boiling. It pushes, and pushes, and at last it bursts out, like fizz from a shaken bottle. Then the pipe is empty, the rain trickles in, and it all starts over again.',
  'Case closed! Otto crosses out SLEEPING GIANT and writes GEYSER in big, proud letters, then underlines it twice. “Wheep, wheep!” That’s the happiest marmot whistle there is. The mountain wasn’t snoring. It was boiling.',
  'Geysers are rare, because you need three things in one place: hot rock, plenty of water and a thin pipe. More than half of all the geysers in the world are in one park in America, called Yellowstone. Others are in Iceland, New Zealand, Chile and Russia. The word “geyser” comes from Iceland, too. It means something that gushes. Otto marks them all on his map. “We’ll need more sandwiches,” he says.',
  '“When will it go off again?” asks {name}. Only one way to find out! They write down the time of every WHOOSH and how long they had to wait. Soon there’s a neat row of numbers, and the numbers look a lot alike. That’s a pattern! Scientists do just the same thing. In Yellowstone, a famous geyser called Old Faithful goes off about every ninety minutes, so people know when to come and watch.',
  'At last, a picnic on the wooden path, the safe way to watch, because geyser water is hot. Otto eats sandwich after sandwich and counts between bites. Some geysers go off almost like a clock. Ninety-eight, munch, ninety-nine, munch… WHOOSH!',
  'On the way home, they hear it again: rumble, rumble, snore. A brand-new case? No. It’s Otto, full of eleven egg sandwiches, fast asleep in the empty picnic basket. Marmots are champion sleepers. Some nap right through the winter.',
];

export default {
  id: 'case-of-the-snoring-mountain',
  title: 'The Case of the Snoring Mountain',
  mood: 'daytime',
  genre: 'mysteries',
  voice: 'case-file',
  touches: ['animal-detectives', 'ask-why'],
  blurb:
    'Grumbleback Mountain is snoring, and Inspector Otto the marmot is sure it’s a sleeping giant. Detective {name} follows the clues (steam, warm ground, smelly pools) to a real-life WHOOSH.',
  lesson: 'Look at all the clues together before you decide what something is.',
  artStyle:
    'Crisp, cheerful field-guide picture-book art in gouache and colored pencil, with little hand-lettered clue cards and numbered labels pinned to the pages like a detective’s notebook: a rocky green-and-ochre mountain valley under a big blue sky, curls of white steam from cracks, wooden boardwalk paths, hot pools ringed in rings of orange, yellow and turquoise, a round stone hole that gurgles, and a tall white geyser plume. Inspector Otto is a plump golden-brown marmot in a tiny checked deerstalker hat with a notebook, a stubby pencil behind one ear and an overstuffed basket of egg sandwiches. Mountain goats peek from ledges. Bright, curious, funny and safe, nothing scary; the giant only ever appears as a silly cloud-shaped guess in Otto’s imagination.',
  scenes: [
    'A rocky mountain valley with steam rising; goats peeking nervously.',
    'Inspector Otto the marmot in a deerstalker hat whistling beside the child.',
    'Otto tiptoeing, imagining a cloud-shaped sleeping giant.',
    'Steam puffing from cracks in the ground, labeled CLUE 1.',
    'The child kneeling with a hand flat on warm ground, CLUE 2.',
    'A cutaway of the Earth like a cracked boiled egg: thin rocky shell on top, glowing hot rock below; Otto holding an egg sandwich beside it.',
    'Orange, yellow and blue bubbling pools; Otto holding his nose, CLUE 3.',
    'A wooden path over steaming white ground with a sign showing a hand up; Otto freezing on one foot.',
    'A round stone hole full of gurgling water, CLUE 4.',
    '{name} thinking of a rattling, steaming kettle at home; the bubbling hole beside them.',
    'The child holding out an arm: stand back! Clue cards in a row.',
    'A huge white geyser plume shooting over the trees.',
    'A cutaway under the geyser: rain trickling down, hot rock heating a pocket of water, a narrow pipe up to the hole.',
    'Otto crossing out SLEEPING GIANT and writing GEYSER in his notebook.',
    'A map with little geysers in Yellowstone, Iceland and New Zealand; Otto tracing a route with his paw.',
    'Otto’s notebook with a neat column of times; {name} checking a watch.',
    'A picnic on the wooden path, everyone counting, the geyser in the distance.',
    'Otto curled up asleep in the picnic basket, snoring.',
  ],
  text: {
    '2-3': { simple: step1, harder: step2, challenging: step3 },
    '4-5': { simple: step2, harder: step3, challenging: step4 },
    '6-7': { simple: step3, harder: step4, challenging: step5 },
    '8-9': { simple: step4, harder: step5, challenging: step6 },
  },
  choices: [
    {
      afterPage: 3,
      ask: 'What should Detective {name} pack: a magnifying glass, or a clue notebook?',
      options: [
        {
          icon: '🔍',
          label: 'Magnifying glass',
          line: '{name} packs a magnifying glass, for spotting tiny clues.',
        },
        {
          icon: '📓',
          label: 'Clue notebook',
          line: '{name} packs a notebook, for writing every clue down.',
        },
      ],
    },
    {
      afterPage: 11,
      ask: 'Where should {name} and Otto watch from: standing on the wooden path, or sitting on the bench beside the railing?',
      options: [
        {
          icon: '🪵',
          label: 'Wooden path',
          line: '{name} and Otto step back onto the wooden path and wait.',
        },
        {
          icon: '🪑',
          label: 'The bench',
          line: '{name} and Otto sit down on the bench on the path and wait.',
        },
      ],
    },
  ],
} satisfies StarterStory;
