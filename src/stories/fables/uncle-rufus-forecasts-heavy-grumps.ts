import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Hello, Uncle Rufus!',
  'Burnt toast! Splash! Grump.',
  '“Why, Uncle Rufus?”',
  'Push, push! Up they go.',
  'One at a time.',
  '“Goodie Spotters!”',
  'Goodies: zero.',
  'A rainbow! One!',
  'Snail. Sun. Three!',
  'Splat! Jam bottom.',
  'Look, {name}! Wave, wave.',
  'My wellie! A crab!',
  'Inside out! Ha!',
  'One, two, three…',
  'A star! Eight!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  '{name} is staying with Uncle Rufus, in a lighthouse. He says what the day will be like. “Today will be sunny!”',
  'But the toast burns, and it rains. Then {name}’s boot floats away in the sea! “Today will be grumpy,” says Uncle Rufus.',
  '“Why do bad things happen all at once?” asks {name}. “It’s the Grumblies,” he says. “I’ll tell you a story.”',
  '“Grumblies are bad things, and Goodies are good things. The Grumblies pushed all the Goodies up to the moon!”',
  '“Now the Goodies come back. But they come one at a time, and they’re very quiet.”',
  '“So you have to look for them!” “Then let’s look!” says {name}. “We’ll be the Goodie Spotters!”',
  'Uncle Rufus writes it down. Four Grumblies, and no Goodies. A seal waves at them outside. But nobody sees it!',
  '{name} looks out. “A rainbow! That’s a Goodie!” But Uncle Rufus doesn’t look. His chin is so itchy!',
  'Then there’s a snail on the window. Then the sun comes out. That’s three Goodies!',
  'Then the kite gets tangled, and Uncle Rufus sits on a jam sandwich. Splat! “More Grumblies!” he says.',
  'But {name} keeps looking. “Uncle Rufus! There’s a seal out there! It’s been waving at us all day!”',
  'The seal has {name}’s boot! That’s what it wanted to tell them. And now a little crab lives in the boot!',
  '“Your sweater is inside out!” says {name}. The tag was tickling Uncle Rufus’s chin all day! He fixes it. That’s much better.',
  '“I only looked at the Grumblies,” says Uncle Rufus. “So I missed the Goodies!” Now they count them all.',
  'It’s night. Look, a shooting star! That’s Goodie number eight! Goodnight, Grumblies. Goodnight, {name}.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  '{name} is staying at Uncle Rufus’s lighthouse. “Today’s forecast,” says Uncle Rufus, “sunny, with toast and jam.”',
  'Then the toast burns. Rain pours. {name}’s wellie floats off the step into the sea. “Forecast update: heavy grumps,” says Rufus.',
  '“Why do bad things all come at once?” asks {name}. Uncle Rufus scratches his itchy chin. “Ah. That’s the Grumblies.”',
  '“Long ago, Goodies and Grumblies lived together. But the pushy Grumblies shoved the Goodies right off the world.”',
  '“The Goodies floated to the moon. The Moon Keeper said, ‘Go back one at a time, quietly.’”',
  '“So Grumblies barge in together, and Goodies tiptoe in one by one. You have to look.” “Let’s be Goodie Spotters!”',
  'Rufus writes on the fridge: Grumblies, four. Goodies, zero. “Forecast: no Goodies today.” Outside, a seal waves. Nobody sees.',
  '“A rainbow!” shouts {name}. “Goodie number one!” Uncle Rufus is too busy scratching his chin. “Probably a smudge,” he says.',
  'Then a snail slides up the window. Then the sun comes out and dries the socks. Three Goodies!',
  'Then the kite tangles and Rufus sits on a jam sandwich. Splat. “See?” he says. “A gang of Grumblies.”',
  'But {name} keeps looking, quietly. “Uncle Rufus, there’s a seal on the rocks. It’s been waving all day!”',
  'Flubberton the seal flops up the steps with the lost wellie. A small crab peeps out of it and waves too.',
  '“Uncle Rufus,” says {name}, “your jumper is inside out.” So that’s what has been tickling all day! Rufus turns it round. Ahh.',
  '“I was so busy forecasting grumps, I missed the Goodies,” says Rufus. “Grumblies barge in together. Goodies come one at a time.”',
  '“Tonight’s forecast: mostly Goodies, with a shower of hugs.” A shooting star tiptoes over the sea. {name} writes it down: eight!',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  '{name} is staying at Uncle Rufus’s lighthouse on Gullwhistle Point. Uncle Rufus is a big, shaggy yak who does the weather for everything. “Today’s forecast: sunny, with toast and jam.”',
  'Then the toast burns. Rain pours down. {name}’s wellie floats off the step and out to sea. Uncle Rufus sighs. “Forecast update: heavy grumps, all morning.”',
  '“Why do bad things all come at once?” asks {name}. Uncle Rufus scratches his chin, where something has been tickling all day. “Ah. That’s the Grumblies. Want the story?”',
  '“Long ago, the Goodies and the Grumblies lived together. But the Grumblies were so pushy and noisy that they shoved the Goodies right off the edge of the world.”',
  '“The Goodies floated up to the moon. They asked the Moon Keeper how to get home. She said, ‘Go back one at a time, quietly, so nobody can push you.’”',
  '“So the Grumblies live next door and barge in together. The Goodies come from far away, one by one, on tiptoe. You have to look for them.” “Let’s be Goodie Spotters!”',
  'Uncle Rufus writes on the fridge: Grumblies, four. Goodies, zero. “Forecast: no Goodies today. None at all.” Outside the window, a seal on the rocks waves. Nobody notices.',
  '“A rainbow!” shouts {name}. “Goodie number one!” Uncle Rufus is too busy scratching his tickly chin. “Probably a smudge on the glass,” he says, and doesn’t even look.',
  'Then a snail slides up the window, with a raindrop on its shell like a jewel. Then the sun comes out and dries the socks. “Three Goodies!” Uncle Rufus peeks. Just a bit.',
  'Then the kite string tangles, a gull steals a crust, and Uncle Rufus sits on a jam sandwich. Splat. “See?” he grumbles. “Grumblies. Always in a gang.” Grumblies, seven.',
  'But {name} keeps looking, quietly, the way you look for Goodies. “Uncle Rufus, there’s a seal on the rocks. It’s been waving at us all day!” “Nonsense. No seals here.”',
  'Flubberton the seal flops up the lighthouse steps, holding the lost wellie in his mouth. A tiny crab peeps out of it, waves one claw, and moves back in.',
  '“Uncle Rufus,” says {name}, “your jumper is inside out.” The label! So that’s what has been tickling all day! Rufus turns it round. “Ahhhh. Much less grumpy.”',
  '“I was so busy forecasting grumps, I missed all the Goodies,” says Uncle Rufus. “The Grumblies barge in together. The Goodies come one at a time. So you keep looking.”',
  'The lighthouse lamp comes on. “Tonight’s forecast: mostly Goodies, with a light shower of hugs.” A shooting star tiptoes over the sea. {name} writes it on the fridge: Goodies, eight!',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  '{name} is staying at Uncle Rufus’s lighthouse on Gullwhistle Point. Uncle Rufus is a big, shaggy yak who does the weather for everything. “Today’s forecast: sunny, with a strong chance of toast and jam.”',
  'Then the toast burns. The rain pours down. {name}’s wellie floats off the step and bobs away out to sea. Uncle Rufus sighs a big yak sigh. “Forecast update: heavy grumps, all morning long.”',
  '“Why do bad things all come at once?” asks {name}. Uncle Rufus scratches his chin, where something has been tickling him all day. “Ah,” he says. “That’s the Grumblies. Want the story?”',
  '“Long, long ago, the Goodies and the Grumblies lived together. But the Grumblies were so pushy and noisy and elbowy that they shoved the Goodies right off the edge of the world.”',
  '“The Goodies floated all the way up to the moon. They asked the Moon Keeper how to get home. She said, ‘Go back one at a time, very quietly, so nobody can push you off again.’”',
  '“So the Grumblies live right next door and barge in all together. The Goodies come from far away, one by one, on tiptoe. You have to look for them.” “Let’s be Goodie Spotters!”',
  'Uncle Rufus writes on the fridge: Grumblies, four. Goodies, zero. “Forecast: no Goodies today. None at all. Not one.” Outside the window, a seal on the rocks waves a flipper. Nobody notices.',
  '“A rainbow!” shouts {name}. “Goodie number one!” But Uncle Rufus is too busy scratching his tickly chin. “Probably a smudge on the glass,” he says, and he doesn’t even look.',
  'Then a snail slides up the window, with a raindrop on its shell like a jewel. Then the sun comes out and dries all the socks on the line. “Three Goodies!” Uncle Rufus peeks. Just a little bit.',
  'Then the kite string tangles, a gull steals a crust, and Uncle Rufus sits right on a jam sandwich. Splat. “See?” he grumbles, peeling it off. “Grumblies. Always in a gang.” Grumblies, seven.',
  'But {name} keeps looking, quietly and carefully, the way you look for Goodies. “Uncle Rufus, there’s a seal on the rocks. It’s been waving at us all day!” “Nonsense. There are no seals here.”',
  'Then Flubberton the seal flops all the way up the lighthouse steps, holding the lost wellie in his mouth. A tiny crab peeps out of it, waves one claw politely, and moves back in.',
  '“Uncle Rufus,” says {name}, “your jumper is inside out.” The label! So that’s what has been tickling all day! Rufus turns his jumper the right way round. “Ahhhh. I feel much less grumpy.”',
  '“I was so busy forecasting grumps, I missed all the Goodies,” says Uncle Rufus. “The Grumblies barge in all together. The Goodies come one at a time. So you have to keep looking.”',
  'The lighthouse lamp comes on. “Tonight’s forecast: mostly Goodies, with a light shower of hugs.” A shooting star tiptoes over the sea. {name} writes it on the fridge: Goodies, eight! Grumblies, who cares?',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  '{name} is staying at Uncle Rufus’s lighthouse on Gullwhistle Point. Uncle Rufus is a big, shaggy yak who does the weather for everything, in a deep radio voice. “Good morning! Today’s forecast: sunny, with a strong chance of toast and jam.”',
  'Then the toast burns. The rain pours down. {name}’s red wellie floats off the step and bobs away out to sea like a little boat. Uncle Rufus sighs a big yak sigh. “Forecast update: heavy grumps, all morning long.”',
  '“Why do bad things always come all at once?” asks {name}. Uncle Rufus scratches his chin, where something has been tickling him all morning. “Ah,” he says, settling into his armchair. “That’s the Grumblies. Want the story?”',
  '“Long, long ago, the Goodies and the Grumblies lived together on the world. But the Grumblies were so pushy and noisy and elbowy that one day they shoved the Goodies right off the edge. Plop, plop, plop.”',
  '“The Goodies floated all the way up to the moon. They asked the Moon Keeper how to get home. She said, ‘Go back one at a time, very quietly, and nobody will notice you to push you off again.’”',
  '“So the Grumblies live right next door and barge in all together, stamping their feet. The Goodies come from far away, one by one, on tiptoe. You have to look hard for them.” “Let’s be Goodie Spotters!”',
  'Uncle Rufus writes on the fridge in wobbly chalk: Grumblies, four. Goodies, zero. “Forecast: no Goodies today. None at all. Not a single one.” Outside the window, a seal on the rocks waves a flipper. Nobody notices.',
  '“A rainbow!” shouts {name}. “Over the bay! Goodie number one!” But Uncle Rufus is far too busy scratching his tickly chin. “Probably a smudge on the glass,” he says, and he doesn’t even turn round.',
  'Then a snail slides slowly up the window, with a raindrop on its shell like a jewel. Then the sun comes out and dries all the socks on the line. “Three Goodies!” Uncle Rufus peeks. Just a little bit.',
  'Then the kite string tangles, a cheeky gull steals a crust, and Uncle Rufus sits right on a jam sandwich. Splat. “See?” he grumbles, peeling it off his bottom. “Grumblies. Always in a gang.” Grumblies, seven.',
  'But {name} keeps looking, quietly and carefully, the way you have to look for Goodies. “Uncle Rufus, there’s a seal on the rocks. It’s been waving at us all day long!” “Nonsense. There are never seals at Gullwhistle Point.”',
  'Then Flubberton the seal flops all the way up the hundred lighthouse steps, holding the lost red wellie in his mouth. A tiny crab peeps out of it, waves one claw politely, and moves straight back in. It has put up curtains.',
  '“Uncle Rufus,” says {name}, “your jumper is inside out.” The label! So that’s what has been tickling all day long! Uncle Rufus turns his jumper the right way round. “Ahhhh,” he says. “I feel much, much less grumpy.”',
  '“I was so busy forecasting grumps, I missed all the Goodies,” says Uncle Rufus. “You see, the Grumblies barge in all together. The Goodies come one at a time, on tiptoe. So you have to keep on looking.”',
  'The lighthouse lamp blinks on. “Tonight’s forecast: mostly Goodies, with a light shower of hugs.” A shooting star tiptoes across the sea. {name} writes it on the fridge: Goodies, eight! Grumblies? Nobody is counting those anymore.',
];

export default {
  id: 'uncle-rufus-forecasts-heavy-grumps',
  title: 'Uncle Rufus Forecasts Heavy Grumps',
  mood: 'daytime',
  genre: 'fablesEnough',
  voice: 'family-talk',
  touches: ['grumpy-heart', 'counting-along', 'pretend-turns-real'],
  source: { tale: 'The Goods and the Ills', origin: 'Aesop’s Fables (Townsend no. 251)' },
  blurb:
    'Burnt toast, pouring rain and a wellie floating out to sea: Uncle Rufus the lighthouse yak forecasts heavy grumps. So he tells {name} why the Grumblies barge in all together, and the two become Goodie Spotters. There is a seal waving in every window. Uncle Rufus has not noticed.',
  lesson:
    'Bad things often barge in all at once, but good things tiptoe in one at a time, so keep looking for them.',
  artStyle:
    'Breezy seaside watercolor with crisp ink lines and chalky textures, set in a striped red-and-white lighthouse on Gullwhistle Point: a round kitchen with a porthole window, a big fridge covered in a chalk tally, a washing line of socks, and grey-green sea and rocks outside. Uncle Rufus is a huge, shaggy, cream-and-brown yak with curly horns and a fringe of beard, wearing a chunky mustard jumper inside out (the white label sticks up under his chin on every page until he fixes it near the end); he talks like a radio weather presenter. The child wears a yellow raincoat and one red wellie (the other floats away). In the pretend-story pages the Grumblies are small grey scribbly puffballs with thick frowny eyebrows who shove and elbow in a crowd, and the Goodies are small golden glowing dots with tiny feet who tiptoe down a moonbeam one at a time; draw these in a softer chalk style, like the child’s imagining. Flubberton is a round, speckled grey seal who appears waving somewhere outside a window on almost every page, never noticed by Rufus. A tiny orange crab later lives in the red wellie, with curtains. Sea blues, mustard and soft golds; warm, cosy and funny.',
  scenes: [
    'A lighthouse kitchen: Uncle Rufus the shaggy yak in an inside-out jumper, label sticking up, announcing the forecast; the child at the table.',
    'Burnt toast smoking, rain pouring, a red wellie floating off the step out to sea; Rufus with a grumpy face.',
    'The child asking a question; Rufus scratching his chin under the label, settling into his armchair.',
    'Chalk-style pretend picture: grey frowny Grumblies shoving golden Goodies off the edge of a round world.',
    'Pretend picture: golden Goodies on the moon with a kind Moon Keeper pointing them down a moonbeam, one at a time.',
    'The child and Rufus making a Goodie Spotter game, cardboard tubes and a notebook; Grumblies barging in a crowd, Goodies tiptoeing.',
    'The fridge tally: Grumblies four, Goodies zero; outside the window a seal on the rocks waving a flipper, unnoticed.',
    'The child pointing at a rainbow over the bay; Rufus scratching his chin and not looking; the seal waving again.',
    'A snail with a raindrop on its shell on the window; sunshine drying socks on the line; Rufus peeking.',
    'A tangled kite, a gull stealing a crust, Rufus sitting on a jam sandwich, splat; the seal in the background, still waving.',
    'The child at the window pointing at the seal on the rocks; Rufus waving a hoof dismissively.',
    'Flubberton the seal flopping up the lighthouse steps holding the red wellie; a tiny crab peeping out of it.',
    'The child pointing at the jumper label; Rufus turning the jumper right way round with a huge, relieved smile.',
    'Rufus and the child counting the Goodies on the fridge; the crab’s wellie now with tiny curtains.',
    'Evening: the lighthouse lamp beaming, a shooting star over the sea, the child chalking “8” on the fridge.',
  ],
  text: {
    '2-3': { simple: step1, harder: step2, challenging: step3 },
    '4-5': { simple: step2, harder: step3, challenging: step4 },
    '6-7': { simple: step3, harder: step4, challenging: step5 },
    '8-9': { simple: step4, harder: step5, challenging: step6 },
  },
  choices: [
    {
      afterPage: 6,
      ask: 'What should {name} and Uncle Rufus use to spot Goodies: a cardboard telescope, or a big notebook?',
      options: [
        {
          icon: '🔭',
          label: 'Cardboard telescope',
          line: '{name} rolls up a cardboard telescope. Goodie Spotters, ready!',
        },
        {
          icon: '📒',
          label: 'A big notebook',
          line: '{name} grabs a big notebook and a pencil. Goodie Spotters, ready!',
        },
      ],
    },
    {
      afterPage: 11,
      ask: 'What should {name} do about the waving seal: wave back, or run down to the rocks?',
      options: [
        {
          icon: '👋',
          label: 'Wave back',
          line: '{name} waves back. The seal waves harder, and starts to flop closer.',
        },
        {
          icon: '🏃',
          label: 'Run to the rocks',
          line: '{name} runs down to the door. The seal is already on the way up.',
        },
      ],
    },
  ],
} satisfies StarterStory;
