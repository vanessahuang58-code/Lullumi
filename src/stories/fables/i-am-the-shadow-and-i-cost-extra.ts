import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Hello. I am Shadow.',
  'This is Munchetta. Munch!',
  'Scribbleton. Receipt. Munch!',
  'Phew! Hot bear.',
  'Off we go!',
  'Look at me! Giraffe!',
  'Two goats. Stuck!',
  'Splash! Silly goats.',
  'Noon. I am tiny.',
  'Squeeze! Only a nose.',
  '“Shadow costs extra!”',
  '“Does NOT!” “Does TOO!”',
  'Munchetta trots off. Me too!',
  '“Shadow’s leaving!” says {name}.',
  'Just like the goats.',
  'Big palm. Big shade.',
  'Munch! Sorry receipt.',
  'I just follow Munchetta.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Hello! I’m a shadow. I’m the dark shape on the sand. I look like a donkey. I’m very important!',
  'This is Munchetta. She’s the donkey, and I’m her shadow. She eats paper. Munch!',
  'Scribbleton the stork owns Munchetta. When people pay him, he writes it on a paper. Then Munchetta eats it!',
  'This is Barrington. He’s a polar bear. He’s used to snow, but he came to the desert. “Phew! It’s so hot!”',
  'Barrington pays for Munchetta to carry his cold drinks. We’re all going to see some palm trees. {name} comes too!',
  'In the morning, the sun is low. So I’m very long! I can make funny shapes. But nobody looks at me.',
  'We see two goats on a skinny bridge. They meet in the middle. “Go back!” “No, YOU go back!”',
  'Splash! They both fall in the water. “Silly goats!” laugh Scribbleton and Barrington.',
  'Now it’s noon. The sun is right on top of us. That makes me very small!',
  '“I need some shade!” says Barrington. It’s cooler in a shadow. So he tries to get in me. But only his nose fits!',
  '“You paid for the donkey,” says Scribbleton. “You didn’t pay for her shadow! That costs more.”',
  '“No! The shadow is free!” says Barrington. “It is NOT!” “It is TOO!” They shout and shout.',
  'Munchetta is bored. So she walks away. And when she goes, I go too. I’m her shadow!',
  '“Um,” says {name}. “Munchetta is gone. So is her shadow.” Now they have no donkey, no shade and no drinks!',
  '“You two are just like those goats,” says {name}. Scribbleton and Barrington feel silly. “Oh,” they say.',
  'We’re at the palm trees. Munchetta is eating a leaf! These trees have big shadows. There’s room for everyone, and it’s free!',
  'Scribbleton writes “I’m sorry” on a paper. Munch! Munchetta eats it. Barrington shares his cold treats.',
  'I thought I was very important. But I’m just a shadow. I go where Munchetta goes. And I like that!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Hello. I am the Shadow. I am the cool, dark, donkey-shaped bit on the sand. I am very important.',
  'This is Munchetta Dustmuzzle, the other part of me. She is a small grey donkey. She eats paper. Any paper.',
  'This is Scribbleton Stiltworth, Munchetta’s owner. He is a stork. He writes a receipt for everything. Munchetta eats them all.',
  'This is Barrington Frostbuckle, a polar bear on holiday in the hot desert. “Phew! I’m melting!” He is not melting.',
  'Barrington hires Munchetta to carry his cool box to the Plinkety Palms. {name} comes too. Scribbleton writes a receipt. Munch!',
  'In the morning sun, I am long and stretchy. I do a giraffe. I do a teapot. Nobody looks. Rude.',
  'We reach a skinny rope bridge. Two goats meet in the middle. “I was here first!” “My horns are curlier!”',
  'Neither goat backs up. Splash! Both fall into the stream. “Silly goats,” laugh Scribbleton and Barrington. Remember this bit.',
  'Now it is noon. The sun is right on top of us. And I shrink. At noon a shadow is tiny. Rude again.',
  '“Phew! I need shade!” says Barrington. He squeezes into me. Only his nose fits. Then his nose and one paw.',
  '“Excuse me,” says Scribbleton. “You hired the donkey. You did not hire the shadow. Shadow costs extra.” Finally! I am worth something!',
  '“Rubbish!” says Barrington. “A donkey comes with its shadow!” “Does NOT!” “Does TOO!” Flap, stomp, flap, stomp.',
  'Munchetta gets bored. She sniffs the breeze. Palm leaves! She trots off towards the oasis. Where Munchetta goes, I go.',
  '“Um,” says {name}. “Your shadow is leaving.” They stop. No donkey. No shadow. No cool box. Just hot sun.',
  '“That’s just like the goats,” says {name}. Scribbleton looks at Barrington. Barrington looks at Scribbleton. “Oh,” they say.',
  'At the Plinkety Palms, Munchetta is munching a palm leaf. The palm’s shade is huge. Enough for everyone. Free.',
  'Scribbleton writes a receipt: ONE SORRY. Munchetta eats it. Barrington shares ice lollies, even with the soggy goats.',
  'So here is what I learned. I am not the most important part. Munchetta is. I just follow her. It is a good job.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Hello. I am the Shadow. I am the cool, dark, donkey-shaped bit you see on the sand. Most people say I am not very important. Most people are wrong.',
  'This is Munchetta Dustmuzzle, the other part of me. She is a small grey donkey with red tassels on her bridle. She eats paper. Any paper. Maps, tickets, letters.',
  'This is Scribbleton Stiltworth, Munchetta’s owner. He is a tall stork with a pen behind his wing. He writes a receipt for everything. Munchetta eats every single one.',
  'This is Barrington Frostbuckle, a polar bear on holiday in the Dunes of Dorrimore. He fans himself with a tiny squeaky fan. “Phew! I’m melting!” He is not melting.',
  'Barrington hires Munchetta to carry his cool box of ice lollies to the Plinkety Palms. Barrington’s friend {name} comes too. Scribbleton writes a receipt: ONE DONKEY, ONE DAY. Munch!',
  'In the morning sun, I am long and stretchy and gorgeous. I do a giraffe. I do a teapot. I do a very good rabbit. Nobody looks. Not one of them. Rude.',
  'We reach a skinny rope bridge over Gurgle Gulch. Two goats meet in the middle. “I was here first!” says one. “My horns are curlier!” says the other.',
  'Neither goat will back up. Splash! Both fall into the stream below. “Silly goats,” laugh Scribbleton and Barrington. “Fancy arguing over a bridge!” Remember this bit. It matters.',
  'Now it is noon. The sun sits right on top of us. And I shrink. At noon, a shadow is at its very smallest. Just when everybody wants me. Rude again.',
  '“Phew! Stop! I need shade!” says Barrington. He tries to squeeze into me. Only his nose fits. He tries again. Now his nose and one paw fit.',
  '“Excuse me,” says Scribbleton. “You hired the donkey. You did not hire the shadow. Shadow costs extra.” He writes a receipt. Finally! Someone thinks I am worth something!',
  '“Rubbish!” says Barrington. “When you hire a donkey, its shadow comes free!” “Does NOT!” “Does TOO!” Flap, stomp, flap, stomp. Their faces get hotter and hotter.',
  'Munchetta gets bored of the shouting. She sniffs the breeze. Palm leaves, crinkly as paper! She trots off towards the oasis. And where Munchetta goes, I go. That is the rule.',
  '“Um,” says {name}. “Your shadow is leaving. And so is the donkey.” They stop. They look around. No donkey. No shadow. No cool box. Just a very hot sun.',
  '“That’s just like the goats on the bridge,” says {name}. Scribbleton looks at Barrington. Barrington looks at Scribbleton. “Oh,” they say together. They feel quite silly.',
  'They trudge to the Plinkety Palms. There is Munchetta, munching a palm leaf. The palm’s shade is enormous. Enough for everyone. Free. I am mixed into it. Nobody can even see me.',
  'Scribbleton writes a receipt: ONE SORRY. Munchetta eats it. Barrington opens the cool box and shares ice lollies with everyone, even the two soggy goats.',
  'So here is what I learned. I am not the most important part. Munchetta is. I just go where she goes. It turns out that is a very good job. And nobody shouts about me now.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Hello. I am the Shadow. I am the cool, dark, donkey-shaped bit you see on the sand. Most people say I am not very important. Most people are wrong. Very wrong.',
  'This is Munchetta Dustmuzzle, the other part of me. She is a small grey donkey with red tassels on her bridle. She eats paper. Any paper at all. Maps, tickets, letters, and once, a kite.',
  'This is Scribbleton Stiltworth, Munchetta’s owner. He is a tall stork with a pen tucked under his wing. He writes a receipt for everything, even for saying hello. Munchetta eats every single one.',
  'This is Barrington Frostbuckle, a polar bear on holiday in the Dunes of Dorrimore. He fans himself with a tiny squeaky fan. “Phew! I’m melting! I’m a puddle!” He is not melting. He is not a puddle.',
  'Barrington hires Munchetta to carry his cool box of ice lollies to the Plinkety Palms. Barrington’s friend {name} comes too, with a water bottle. Scribbleton writes a receipt: ONE DONKEY, ONE DAY. Munch!',
  'In the morning sun, I am long and stretchy and gorgeous. I do a giraffe. I do a teapot. I do a very convincing rabbit. Nobody looks. Not one of them. They are busy talking about lunch. Rude.',
  'We reach a skinny rope bridge over Gurgle Gulch. Two goats meet in the very middle. “I was here first!” says one goat. “Well, my horns are curlier!” says the other goat. Nobody moves.',
  'Neither goat will back up. Not one step. Splash! Both fall into the stream below. “Silly goats,” laugh Scribbleton and Barrington. “Fancy arguing over a bridge!” Remember this bit. It matters later.',
  'Now it is noon. The sun sits right on top of us like a hat. And I shrink. At noon, a shadow is at its very smallest. Just when everybody wants me most. Rude again, sun.',
  '“Phew! Stop! I need shade!” says Barrington, flopping down. He tries to squeeze into me. Only his nose fits. He wriggles and tries again. Now his nose and one paw fit. That is all.',
  '“Excuse me,” says Scribbleton, tapping his pen. “You hired the donkey. You did not hire the shadow. Shadow costs extra.” He writes a receipt: ONE SHADOW, THREE SHELLS. Finally! Someone thinks I am worth something!',
  '“Rubbish!” says Barrington. “When you hire a donkey, its shadow comes free!” “Does NOT!” “Does TOO!” Flap, stomp, flap, stomp. Their faces get hotter and hotter, and the sun does not help.',
  'Munchetta gets bored of all the shouting. She sniffs the breeze. Palm leaves, crinkly as paper! She trots off towards the oasis with the cool box. And where Munchetta goes, I go. That is the rule.',
  '“Um,” says {name}. “Your shadow is leaving. And so is the donkey.” They stop shouting. They look around. No donkey. No shadow. No cool box. Just two hot faces and a very hot sun.',
  '“That’s just like the goats on the bridge,” says {name}. Scribbleton looks at Barrington. Barrington looks at Scribbleton. “Oh,” they say together. They feel quite silly. They are also quite sweaty.',
  'They trudge to the Plinkety Palms. There is Munchetta, munching a palm leaf. The palm’s shade is enormous. Enough for everyone, and free. I am all mixed into it. Nobody can even see me.',
  'Scribbleton writes one last receipt: ONE SORRY, FROM ME TO YOU. Munchetta eats it. Barrington opens the cool box and shares ice lollies with everyone, even the two soggy goats, who have followed us.',
  'So here is what I learned. I am not the most important part. Munchetta is. I just go wherever she goes. It turns out that is a very good job. And nobody shouts about me anymore. I am a bit relieved.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'Hello. I am the Shadow. I am the cool, dark, donkey-shaped bit you see stretched out on the sand. Most people say I am not very important. Most people are wrong. Very, very wrong, and I am here to explain.',
  'This is Munchetta Dustmuzzle, the other part of me. She is a small grey donkey with red tassels on her bridle and a dreamy look. She eats paper. Any paper at all. Maps, tickets, letters, and once, a whole kite.',
  'This is Scribbleton Stiltworth, Munchetta’s owner. He is a tall, thin stork with a pen tucked under his wing. He writes a receipt for absolutely everything, even for saying hello. Munchetta eats every single one. He has never noticed.',
  'This is Barrington Frostbuckle, a polar bear on holiday in the Dunes of Dorrimore. He fans himself with a tiny squeaky fan. “Phew! I’m melting! I’m practically a puddle!” He is not melting. He is not a puddle. He is dramatic.',
  'Barrington hires Munchetta to carry his cool box of ice lollies across the dunes to the Plinkety Palms. Barrington’s friend {name} comes too, with a water bottle and a map. Scribbleton writes a receipt: ONE DONKEY, ONE DAY. Munch!',
  'In the morning sun, I am long and stretchy and frankly gorgeous. I do a giraffe. I do a teapot. I do a very convincing rabbit with one floppy ear. Nobody looks. Not one of them. They are busy talking about lunch. Rude.',
  'We reach a skinny rope bridge over Gurgle Gulch. Two goats meet in the very middle, nose to nose. “I was here first!” says one goat. “Well, my horns are curlier!” says the other goat. Nobody moves an inch.',
  'Neither goat will back up. Not one single step. Splash! Both fall into the stream below. “Silly goats,” laugh Scribbleton and Barrington. “Fancy arguing over a bridge and losing the whole crossing!” Remember this bit. It matters later.',
  'Now it is noon. The sun sits right on top of us like a hat. And I shrink. At noon, when the sun is highest, a shadow is at its very smallest. Just when everybody wants me most. Rude again, sun.',
  '“Phew! Stop! I need shade this instant!” says Barrington, flopping down on the sand. He tries to squeeze into me. Only his nose fits. He wriggles and tries again. Now his nose and one paw fit. That is all I can manage.',
  '“Excuse me,” says Scribbleton, tapping his pen. “You hired the donkey. You did not hire the shadow. Shadow costs extra.” He writes a receipt: ONE SHADOW, THREE SHELLS. Finally! At last! Someone thinks I am worth something!',
  '“Rubbish!” says Barrington. “When you hire a donkey, its shadow comes free!” “Does NOT!” “Does TOO!” “Does NOT TIMES TEN!” Flap, stomp, flap, stomp. Their faces get hotter and hotter, and the sun does not help one bit.',
  'Munchetta gets bored of all the shouting. She sniffs the breeze. Palm leaves, crinkly as paper! She trots off towards the oasis, with the cool box still on her back. And where Munchetta goes, I go. That is the rule of being a shadow.',
  '“Um,” says {name}. “Your shadow is leaving. And so is the donkey.” They stop shouting. They look around. No donkey. No shadow. No cool box. No ice lollies. Just two hot, cross faces and a very hot sun.',
  '“That’s just like the goats on the bridge,” says {name}. Scribbleton looks at Barrington. Barrington looks at Scribbleton. “Oh,” they say together. They feel quite silly. They are also quite sweaty, which does not help them feel less silly.',
  'They trudge all the way to the Plinkety Palms. There is Munchetta, munching a palm leaf. The palm’s shade is enormous, cool and blue. Enough for everyone, and completely free. I am all mixed into it. Nobody can even see me.',
  'Scribbleton writes one last receipt: ONE SORRY, FROM ME TO YOU. Munchetta eats it before anyone can read it twice. Barrington opens the cool box and shares ice lollies with everyone, even the two soggy goats, who have followed us.',
  'So here is what I learned. I am not the most important part. Munchetta is. I just go wherever she goes. It turns out that is a very good job. And nobody shouts about me anymore. Honestly, I am a bit relieved. Watch me do a rabbit.',
];

export default {
  id: 'i-am-the-shadow-and-i-cost-extra',
  title: 'I Am the Shadow, and Apparently I Cost Extra',
  mood: 'daytime',
  genre: 'fablesCareful',
  voice: 'wry-first-person',
  touches: ['objects-with-feelings', 'talks-to-reader'],
  source: { tale: 'The Ass and His Shadow', origin: "Aesop's Fables (Townsend no. 125)" },
  blurb:
    'A donkey’s shadow tells all: a polar bear on holiday wants to sit in it, a receipt-writing stork says it costs extra, and the donkey, who eats paper, has had quite enough. {name} spots what everybody else misses.',
  lesson: 'Don’t squabble over the little thing, or you might lose the big thing.',
  artStyle:
    'Sunny, witty desert picture-book art in risograph-style print with grainy texture and slightly offset colors: rolling apricot dunes, a turquoise sky, a skinny rope bridge over a little green stream called Gurgle Gulch, and an oasis of tall Plinkety Palms with a deep blue pool of shade. Palette of apricot, coral, turquoise, sand and one deep violet-blue used only for the Shadow. The Shadow is a flat violet-blue donkey shape with two simple white eyes and expressive eyebrows, long in the morning, squashed tiny at noon, making shadow-puppet shapes (giraffe, teapot, rabbit) that nobody watches. Munchetta Dustmuzzle is a small, round grey donkey with soft dreamy eyes, red tassels on her bridle and always a scrap of paper in her mouth; she carries a striped blue cool box. Scribbleton Stiltworth is a tall white stork with black wingtips, a pen tucked under one wing and a long curling roll of receipts. Barrington Frostbuckle is a big fluffy polar bear on holiday in a flowery shirt and flip-flops, waving a tiny squeaky handheld fan, with drawn sweat drops. The two goats are scruffy and brown, one with very curly horns. The child carries a water bottle and a map.',
  scenes: [
    'The Shadow, a violet-blue donkey shape with white eyes, lying on the sand and gesturing proudly at itself; Munchetta’s hooves just visible above.',
    'Munchetta the grey donkey with red tassels, munching a paper map; the Shadow munching too.',
    'Scribbleton the stork writing a long receipt; Munchetta eating the other end of it.',
    'Barrington the polar bear in a flowery shirt fanning himself with a tiny fan, drawn sweat drops flying.',
    'The group setting off across the dunes: Munchetta with the cool box, Scribbleton, Barrington and the child; a receipt disappearing into Munchetta’s mouth.',
    'Long morning shadows; the Shadow making a giraffe, a teapot and a rabbit while everyone above chats and ignores it.',
    'Two goats nose to nose in the middle of a skinny rope bridge over a stream, horns locked.',
    'Both goats splashing into the stream; Scribbleton and Barrington laughing on the bank; the child helping a goat out.',
    'Noon: the sun straight overhead, the Shadow squashed into a tiny puddle under Munchetta, looking outraged.',
    'Barrington trying to squeeze into the tiny shadow, only his nose fitting in.',
    'Scribbleton holding up a receipt reading ONE SHADOW, THREE SHELLS; the Shadow glowing with pride.',
    'Scribbleton and Barrington arguing, flapping and stomping, steam rising from their heads; the child covering both ears.',
    'Munchetta calmly trotting away towards distant palms with the cool box; the Shadow following and waving goodbye.',
    'Scribbleton and Barrington alone in blazing sun, no donkey, no shadow; the child pointing at the hoofprints.',
    'Scribbleton and Barrington looking at each other, embarrassed; a small picture of the goats on the bridge in a thought bubble.',
    'The Plinkety Palms oasis: Munchetta munching a palm leaf in a huge pool of cool blue shade; the Shadow blended into it.',
    'Everyone in the shade with ice lollies, including two soggy goats; Munchetta eating a receipt reading ONE SORRY.',
    'Late afternoon: the Shadow long again beside Munchetta, doing a rabbit shape, and this time the child is watching and clapping.',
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
      ask: 'What should {name} carry across the desert: the water bottle or the map?',
      options: [
        {
          icon: '💧',
          label: 'The water bottle',
          line: '{name} carries the water bottle, and off we plod across the dunes.',
        },
        {
          icon: '🗺️',
          label: 'The map',
          line: '{name} carries the map, out of Munchetta’s reach, and off we plod across the dunes.',
        },
      ],
    },
    {
      afterPage: 12,
      ask: 'The arguing is SO loud. Should {name} cover both ears, or shout “STOP”?',
      options: [
        {
          icon: '🙉',
          label: 'Cover both ears',
          line: '{name} covers both ears. Nobody notices. Nobody notices Munchetta either.',
        },
        {
          icon: '📣',
          label: 'Shout STOP',
          line: '“STOP!” shouts {name}. Nobody stops. Nobody notices Munchetta either.',
        },
      ],
    },
  ],
} satisfies StarterStory;
