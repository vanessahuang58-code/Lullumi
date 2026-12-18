import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Roll, roll, {name}!',
  'Barley’s kite! Up!',
  'Swoop! Kite gone!',
  'Hrrm-hm-hmm. Roll it out!',
  'Big bull. “No smalls!”',
  'Tickle… ACHOO!',
  'Bonk! “Still here!”',
  'Ha! Go on up.',
  'Hrrm-hm-hmm.',
  'Roll it out! SPLAT!',
  'Up to the cloud!',
  'SPLAT! Oops, eggs!',
  'Roll, {name}! Plop!',
  'Oh! A beetle!',
  'Sorry, small friend.',
  'Peep, peep, peep!',
  'Small and glad! Hooray!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  '{name} helps Teasel the beetle roll a big mud ball.',
  'Barley the hare flies a shiny kite. It’s her birthday!',
  'Swoop! A big eagle grabs the kite. “Hrrm-hm-hmm!”',
  '“Please!” says Teasel. He just hums. “Small and mad? Roll it out!”',
  'A big bull guards the hill. “No smalls!” he says.',
  'Teasel tickles his nose. “ACHOO!” He stomps after her!',
  'Teasel hides in the wall. Bonk! The wall stays. “Still here!”',
  'The bull laughs. “Big doesn’t always win. Go on up.”',
  'The eagle has three eggs and the kite. He won’t listen.',
  '“Roll it out!” SPLAT! Mud on his medals! The ball grows.',
  'The eagle takes his eggs up to Grandmother Nimbus’s cloud.',
  'SPLAT! Mud on her knitting! She jumps. The eggs roll off!',
  '“The ball is soft!” shouts {name}. Plop, plop, plop. Safe!',
  'The eagle lifts his hat. “Oh! A beetle saved them!”',
  '“I’m sorry,” he says. “Even small ones should be heard.”',
  'Crack! Three tiny chicks peep. He bends down low to listen.',
  'The kite flies high. “Small and glad? Roll it out!”',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'On Thimble Meadow, {name} helps Teasel Tumbleclod, a small green beetle in a stripy scarf, push a ball of mud and moss.',
  'Barley Hopsworth, a young hare in very long socks, flies a silver kite. “It’s my birthday, did you know?”',
  'Swoop! Admiral Gustwhistle, a huge eagle in a too-big hat, grabs the kite. “An intruder in MY sky!”',
  '“Please, it’s a kite!” calls Teasel. He hums, “Hrrm-hm-hmm.” Teasel sings, “Small and mad? Don’t stomp or shout. Roll it out!”',
  'At Gustwhistle Crag stands Sir Daisyhorn, a giant bull with daisies on his horns. “No smalls past this gate!”',
  '“NO,” snorts Daisyhorn. So Teasel climbs up and tickles his nose with a wobbly antenna. “ACHOO!” He stomps after her!',
  'Teasel zips into a crack in the old wall. Daisyhorn pushes and huffs. Bonk! The wall stays put. “Still here!”',
  'Daisyhorn sits down, puffed out, and laughs. “Biggest doesn’t always win, eh? All right, tickly speck. Go on up.”',
  'In the nest sit three speckled eggs and the kite, tied up with a sign: INTRUDER. The Admiral hums and won’t listen.',
  '“Small and mad? Roll it out!” Teasel rolls the ball into the nest. SPLAT! The Admiral moves his eggs higher. SPLAT again!',
  '“Then my eggs go where no small thing can reach!” He flies them up to Grandmother Nimbus, who knits the rain.',
  'Teasel rolls the big ball into Grandmother Nimbus’s lap. SPLAT! “My knitting!” She jumps up, and the three eggs roll off the cloud!',
  '{name} sees the soft, mossy ball. “Roll it under them!” Daisyhorn pushes too. Plop, plop, plop. All three eggs are safe!',
  'The Admiral pushes up his hat and sees Teasel for the very first time. “You caught them? But you’re so small!”',
  '“I didn’t listen because you were little,” says the Admiral. “I was wrong.” He gives back the kite. “Happy birthday.”',
  'Crack! Three tiny chicks peep in tiny voices. The Admiral takes off the big hat and bends right down to listen.',
  'Barley’s kite flies, and everyone rolls the ball across the meadow. “Small and glad? Then sing and shout! Roll it out!”',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'On Thimble Meadow, under a lilac sky, {name} helps Teasel Tumbleclod push a ball of mud, moss and dandelion fluff. Teasel is a small green beetle with a stripy scarf and one wobbly antenna.',
  'Barley Hopsworth, a young hare in very long socks, is flying a silver kite with a ribbon tail. “It’s my birthday, did you know?” Barley tells everyone. Twice.',
  'Swoop! Down comes Admiral Gustwhistle, a huge eagle with bottle-top medals and a hat three sizes too big. “A cheeky silver bird in MY sky?” He grabs the kite and flaps away.',
  '“Please, it’s only a kite!” calls Teasel. The Admiral’s hat slips over his eyes, and he hums, “Hrrm-hm-hmm.” Teasel sings, “Small and mad? Don’t stomp or shout. Take a breath and roll it out!”',
  'At the bottom of Gustwhistle Crag stands Sir Daisyhorn Hornbuckle, a giant bull with a daisy chain on his horns and a very ticklish nose. “No smalls past this gate,” he booms.',
  '“NO,” snorts Daisyhorn anyway. Teasel sings the song, then climbs right up and tickles his nose with that wobbly antenna. “Ah… ah… ACHOO!” Daisyhorn stomps after her, very cross.',
  'Teasel zips into a tiny crack in the old stone wall. Daisyhorn pushes the wall. Daisyhorn huffs at the wall. Bonk! It doesn’t budge. Teasel pops out. “Still here!” Tickle. “ACHOO!”',
  'Daisyhorn flops down, all puffed out, and starts to laugh. “The biggest doesn’t always win, does it? All right, you tickly speck. Go on up.” Then he follows, to see.',
  'At the top is a nest with three speckled eggs and the kite, tied up with a sign: INTRUDER. Teasel asks again. “Hrrm-hm-hmm,” hums the Admiral. “I only listen to things bigger than my hat.”',
  '“Small and mad? Roll it out!” Teasel rolls the ball into the nest. SPLAT! Mud on the medals! The Admiral moves his eggs up the tallest pine. Teasel rolls up there too. SPLAT!',
  '“Then my eggs go where NO small thing can reach!” The Admiral flies them up to Grandmother Nimbus, the kind cloud lady who knits the rain, and sets them in her lap.',
  'Teasel rolls the ball, now enormous, right into Grandmother Nimbus’s lap. SPLAT! “Oh! My woolly rain!” She jumps up, the cloud wobbles, and the three eggs roll off the edge!',
  '{name} looks at the big soft ball of moss and fluff. “Teasel! Roll it under them!” Teasel pushes, Daisyhorn pushes, Barley pushes. Plop, plop, plop. Three eggs land in the moss, safe.',
  'The Admiral dives down and pushes up the too-big hat. For the first time ever, he sees Teasel. “You caught them? But you’re so small!” “Small, yes,” says Teasel. “Not nothing.”',
  '“I didn’t listen because you were little,” says the Admiral slowly. “That was wrong. Nobody is too small to be heard.” He unties the kite. “Happy birthday, Barley.”',
  'Crack, crack, crack! Three tiny chicks peep in three tiny voices. The Admiral takes off the big hat, bends right down, and listens carefully. The hat makes a lovely bed.',
  'Barley’s kite flies high, and everyone rolls the ball together, chicks riding on top. “Small and glad? Then sing and shout! Take your glad and roll it out!”',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'On Thimble Meadow, under a lilac sky with two pale moons, {name} helps Teasel Tumbleclod push a ball of mud, moss and dandelion fluff. Teasel is a small green beetle with a stripy scarf and one wobbly antenna that droops when she’s upset.',
  'Barley Hopsworth, a young hare in very long stripy socks, is flying a silver birthday kite with a ribbon tail. “It’s my birthday, did you know?” Barley tells everyone. Then tells them again, in case they forgot.',
  'Swoop! Down comes Admiral Gustwhistle, a huge eagle with a chest full of bottle-top medals and a hat three sizes too big. “A cheeky silver bird in MY sky? Intruder!” He snatches the kite and flaps off to his crag.',
  '“Please, Admiral, it’s only a kite!” calls Teasel. But the hat slips over his eyes, and he hums right over her: “Hrrm-hm-hmm.” Teasel’s antenna droops. “Small and mad? Don’t stomp or shout. Take a breath and roll it out!”',
  'At the bottom of Gustwhistle Crag stands Sir Daisyhorn Hornbuckle, a gigantic bull with a daisy chain on his horns and the most ticklish nose in the county. “No smalls past this gate,” he booms. “Admiral’s orders.”',
  '“NO,” snorts Daisyhorn, without even looking down. Teasel takes a breath and sings the song. Then she climbs right up and tickles his nose with that wobbly antenna. “Ah… ah… ACHOO!” Daisyhorn stomps after her, very cross indeed.',
  'Teasel zips into a tiny crack in the old stone wall. Daisyhorn pushes the wall. He huffs at the wall. He glares at the wall. Bonk! The wall doesn’t budge one bit. Teasel pops out. “Still here!” Tickle. “ACHOO!”',
  'At last Daisyhorn flops down, all puffed out, and to his own surprise he starts to laugh. “The biggest doesn’t always win, does it? All right, you tickly speck. Go on up.” Then he plods along behind, because he wants to see.',
  'At the top is a scruffy nest with three speckled eggs and the silver kite, tied up with a sign: INTRUDER. Teasel asks again, very politely. “Hrrm-hm-hmm,” hums the Admiral, polishing a medal. “I only listen to things bigger than my hat.”',
  '“Small and mad? Roll it out!” Teasel rolls the big ball into the nest. SPLAT! Mud on the medals! Grumbling, the Admiral moves his eggs to the top of the tallest pine. Teasel rolls up there too, and the ball grows. SPLAT!',
  '“Then my eggs shall go where NO small thing can ever reach!” The Admiral flies them up to Grandmother Nimbus, the kind old cloud lady who knits the rain, and tucks them in her lap beside the wool.',
  'Teasel rolls the ball, now enormous, all the way into Grandmother Nimbus’s lap. SPLAT! “Oh! My good woolly rain!” She jumps up in surprise, the whole cloud wobbles, and the three speckled eggs roll right off the edge!',
  '{name} looks at the big soft ball of moss and fluff and has an idea. “Teasel! Roll it under them!” Teasel pushes, Daisyhorn pushes, Barley pushes. Plop, plop, plop. Three eggs land in the squishy moss, safe and sound.',
  'The Admiral dives down and shoves up the too-big hat. For the very first time, he actually sees Teasel. “You caught them? But you’re so small!” Teasel straightens the stripy scarf. “Small, yes. But not nothing.”',
  '“I didn’t listen because you were little,” says the Admiral slowly. “That was wrong. Nobody is too small to be heard.” Daisyhorn nods. “And the biggest doesn’t always win.” The Admiral unties the kite. “Happy birthday, Barley.”',
  'Crack, crack, crack! Three fluffy chicks peep in three tiny voices. The Admiral takes off the big hat, bends right down to the grass, and listens very carefully to every single peep. The hat makes a perfect bed.',
  'Barley’s kite flies high over Thimble Meadow, and everyone rolls the ball together, three chicks riding on top. Teasel sings a brand-new verse: “Small and glad? Then sing and shout! Take your glad and roll it out!”',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'On Thimble Meadow, under a lilac sky with two pale moons, {name} helps Teasel Tumbleclod push a ball of mud, moss and dandelion fluff. Teasel is a small green beetle with a stripy knitted scarf and one wobbly antenna that droops whenever she feels upset. Today it is standing up straight.',
  'Barley Hopsworth, a young hare in very long stripy socks that keep falling down, is flying a silver birthday kite with a ribbon tail. “It’s my birthday, did you know?” Barley tells everyone. Then tells them all again, in case they forgot in the last minute.',
  'Swoop! Down comes Admiral Gustwhistle, an enormous eagle with a chest full of bottle-top medals and an admiral’s hat three sizes too big. “A cheeky silver bird in MY sky? An intruder!” He snatches the kite in his claws and flaps off toward his crag.',
  '“Please, Admiral, it’s only a kite!” calls Teasel. But the hat slips down over his eyes, and he hums right over her words: “Hrrm-hm-hmm.” Teasel’s antenna droops. She takes a breath and sings, “Small and mad? Don’t stomp or shout. Take a breath and roll it out!”',
  'At the bottom of Gustwhistle Crag stands Sir Daisyhorn Hornbuckle, a gigantic bull with a daisy chain on his horns and the most ticklish nose in the whole county. “No smalls past this gate,” he booms, staring at the sky. “Admiral’s orders. Very strict.”',
  '“NO,” snorts Daisyhorn, without even bothering to look down. Teasel takes a slow breath and sings the song. Then she marches right up his leg, along his nose, and tickles it with that wobbly antenna. “Ah… ah… ACHOO!” Daisyhorn stomps after her, extremely cross.',
  'Teasel zips into a tiny crack in the old stone wall. Daisyhorn pushes the wall. He huffs at the wall. He gives the wall his sternest glare. Bonk! The wall doesn’t budge one bit. Out pops Teasel. “Still here!” Tickle, tickle. “ACHOO!”',
  'At last Daisyhorn flops onto the grass, all puffed out, and to his own great surprise he starts to laugh. “The biggest doesn’t always win, does it? All right, you tickly speck. Go on up.” Then he plods along behind them, because he simply has to see what happens.',
  'At the top is a scruffy nest with three speckled eggs and the silver kite, tied up with a sign that says INTRUDER. Teasel asks again, very politely indeed. “Hrrm-hm-hmm,” hums the Admiral, polishing a medal. “I only listen to things that are bigger than my hat.”',
  '“Small and mad? Roll it out!” Teasel rolls the big ball straight into the nest. SPLAT! Mud on the medals! Grumbling, the Admiral moves his eggs to the very top of the tallest pine. Teasel rolls up there too, and the ball keeps growing. SPLAT!',
  '“Then my eggs shall go where NO small thing can ever reach!” The Admiral flies them up, up, up to Grandmother Nimbus, the kind old cloud lady who knits the rain out of grey wool, and tucks them carefully in her lap beside the knitting.',
  'Teasel rolls the ball, now absolutely enormous, all the way into Grandmother Nimbus’s lap. SPLAT! “Oh! My good woolly rain!” She jumps up in surprise, the whole fluffy cloud wobbles like a jelly, and the three speckled eggs roll right off the edge!',
  '{name} looks at the big soft ball of moss and dandelion fluff and has an idea. “Teasel! It’s squishy! Roll it under them!” Teasel pushes, Daisyhorn pushes with his nose, Barley pushes with both feet. Plop, plop, plop. Three eggs land in the moss, safe and sound.',
  'The Admiral dives down, wings wide, and shoves up the too-big hat. For the very first time, he actually sees Teasel. “You caught them? But you’re so… small!” Teasel straightens the stripy scarf and lifts that wobbly antenna. “Small, yes. But not nothing.”',
  '“I didn’t listen to you because you were little,” says the Admiral slowly. “That was wrong of me. Nobody is too small to be heard.” Daisyhorn nods. “And the biggest doesn’t always win. My nose could have told you that.” The Admiral unties the kite. “Happy birthday, Barley.”',
  'Crack, crack, crack! Three fluffy chicks peep in three teeny-tiny voices. The Admiral takes off the enormous hat, bends right down to the grass, and listens very carefully to every single peep. It turns out the hat makes a perfect bed for three.',
  'Barley’s kite flies high over Thimble Meadow, and everyone rolls the ball together, with three chicks riding on top and the Admiral humming along, for once at the right time. Teasel sings a brand-new verse: “Small and glad? Then sing and shout! Take your glad and roll it out!”',
];

export default {
  id: 'admiral-gustwhistle-cannot-hear-small-things',
  title: 'Admiral Gustwhistle Cannot Hear Small Things',
  mood: 'daytime',
  genre: 'fablesKindness',
  voice: 'feelings-song',
  touches: ['feelings-strategy', 'small-outsmarts-big', 'grumpy-heart'],
  source: {
    tale: 'The Eagle and the Beetle + The Mouse and the Bull',
    origin: "Aesop's Fables (two fables woven together)",
  },
  blurb:
    'A grand eagle in a hat three sizes too big hums over anyone smaller than his hat, so a beetle with a wobbly antenna has a song for that. {name} helps her roll it out, past a very ticklish bull and all the way up to a cloud.',
  lesson: 'Nobody is too small to be heard, and the biggest one doesn’t always win.',
  artStyle:
    'Soft, chunky gouache with dry-brush texture and little pencil scribbles, big round shapes and lots of sky, so tiny Teasel always looks small against huge things. Palette: lilac sky, moss green, buttercup yellow, slate grey and a pop of tomato red. Thimble Meadow is a rolling meadow under a lilac sky with two pale moons; Gustwhistle Crag is a tall, crooked grey rock with an old dry-stone wall at the bottom and a pine tree on top. Teasel Tumbleclod is a small, round, shiny green beetle with a red-and-cream stripy knitted scarf and one wobbly antenna that droops when she is upset and stands up when she is brave; her ball of brown mud, green moss and white dandelion fluff grows bigger in every picture until it is bigger than a bull. Barley Hopsworth is a young sandy hare with very long red-and-white stripy socks that keep slipping down, flying a silver diamond kite with a rainbow ribbon tail. Admiral Gustwhistle is an enormous brown eagle with a white head, a puffed-out chest covered in round bottle-top medals and a navy admiral’s hat three sizes too big that keeps sliding over his eyes; little musical notes float from his beak when he hums. Sir Daisyhorn Hornbuckle is a gigantic black-and-white bull with a daisy chain looped on his horns and a big pink nose. Grandmother Nimbus is a kind, round old lady made of white cloud, with rosy cheeks, round spectacles and grey knitting needles knitting a long scarf of rain. The pictures often show what the Admiral cannot: Teasel right under his beak.',
  scenes: [
    'Thimble Meadow under a lilac sky with two pale moons; the child and Teasel the green beetle in a stripy scarf pushing a small ball of mud, moss and dandelion fluff.',
    'Barley the hare in slipping stripy socks flying a silver kite with a rainbow tail; the child holding the end of the string; Barley holding up two fingers: “It’s my birthday.”',
    'Admiral Gustwhistle swooping down, medals clinking, hat flopping over his eyes, grabbing the kite in his claws; Barley’s ears flying straight up.',
    'The Admiral flapping away humming, musical notes trailing from his beak; Teasel below with antenna drooping, singing and rolling the ball, which is a little bigger.',
    'The bottom of Gustwhistle Crag: Sir Daisyhorn the giant bull with a daisy chain on his horns, nose in the air, blocking a gate; the child, Teasel and Barley looking up at him.',
    'Teasel standing on Daisyhorn’s big pink nose, tickling it with her antenna; Daisyhorn’s eyes crossed and his face scrunched mid-sneeze; daisies flying.',
    'Daisyhorn pushing his forehead against an old stone wall that will not budge; Teasel peeking out of a tiny crack, waving; the child watching safely from a rock.',
    'Daisyhorn flopped on the grass laughing, legs in the air; Teasel giving a small bow; the path up the crag behind them.',
    'A scruffy nest on top of the crag with three speckled eggs and the silver kite tied up with a sign that says INTRUDER; the Admiral polishing a medal, hat over his eyes, humming; Teasel waving her arms right under his beak.',
    'The muddy ball splatting into the nest, mud on the medals; then the Admiral perched at the top of a tall pine, the ball splatting again, now as big as a pumpkin.',
    'The Admiral flying three eggs up to Grandmother Nimbus, a kind cloud lady knitting a long grey scarf of rain, and setting them in her lap.',
    'The enormous ball landing in Grandmother Nimbus’s lap with a SPLAT; her knitting flying, the cloud wobbling, three eggs rolling off the edge.',
    'Three eggs falling; the child pointing; Teasel, Daisyhorn and Barley pushing the huge soft mossy ball underneath; the eggs plopping safely into the moss.',
    'The Admiral landing beside the ball, hat pushed up, looking down at tiny Teasel for the very first time, beak wide open in surprise.',
    'The Admiral bowing his head and handing the silver kite back to Barley; Daisyhorn nodding with daisies; Teasel’s antenna standing tall.',
    'Three fluffy eaglet chicks peeping in the upside-down admiral’s hat like a bed; the Admiral bending right down with a wing cupped to his ear.',
    'Birthday party on Thimble Meadow: the silver kite high, everyone rolling the giant ball together, three chicks riding on top, Grandmother Nimbus knitting a gentle drizzle of bunting above.',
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
      ask: 'How should {name} ask Sir Daisyhorn to let them past: with a polite bow, or a big friendly wave?',
      options: [
        {
          icon: '🙇',
          label: 'A polite bow',
          line: '{name} gives Sir Daisyhorn the politest bow in the whole meadow.',
        },
        {
          icon: '👋',
          label: 'A big friendly wave',
          line: '{name} gives Sir Daisyhorn the biggest, friendliest wave in the whole meadow.',
        },
      ],
    },
    {
      afterPage: 11,
      ask: 'How should {name} and Teasel get the ball up to the cloud: ride on Sir Daisyhorn’s horns, or climb the tall pine?',
      options: [
        {
          icon: '🐂',
          label: 'Ride on Daisyhorn',
          line: 'Sir Daisyhorn lifts {name}, Teasel and the ball high on his horns, right up to the cloud.',
        },
        {
          icon: '🌲',
          label: 'Climb the tall pine',
          line: '{name} and Teasel climb the tall pine with the ball, right up to the cloud.',
        },
      ],
    },
  ],
} satisfies StarterStory;
