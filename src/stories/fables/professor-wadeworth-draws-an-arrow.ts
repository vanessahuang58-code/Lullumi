import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Splash! One more!',
  'Rule One! Squeak!',
  'Moons! One more!',
  'Wobble! Hold on tight!',
  'Help! Help!',
  'Lesson time! Scribble.',
  'Help first, please!',
  '{name}: “Long legs!”',
  'Wade, wade. Safe!',
  'Squelch! Stuck!',
  '“Should have…” Help first!',
  'Pull! SHLOOP!',
  'Help first! Splash!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  '{name} is at the pond with Minnow. Minnow is a little animal who loves to swim. Splash! “Just one more splash!”',
  'The Professor is a tall bird with long legs. She draws a rule on her board. “Stay where the water isn’t deep!”',
  'But two moons shine on the water, and they’re so pretty. Minnow swims out to them. One more splash! One more!',
  'Now Minnow is too far out, and so tired. Minnow holds on to a spinning log and sings, “Hold on tight, breathe in slow!”',
  '“Help!” calls Minnow. The Professor walks to the side of the pond. She looks out at Minnow.',
  'But she doesn’t help! She draws a picture. “Here’s what you did wrong,” she says. “You went too far!”',
  'The log goes around and around. “Please help me first, Professor!” calls Minnow. “You can tell me what I did wrong later!”',
  '{name} looks at the Professor. “You have long legs, so you can walk in the water! And your board can float!”',
  '“Oh!” says the Professor. She walks out into the water. Minnow rides on the board, like a boat. Minnow is safe!',
  '“Now for my lesson!” says the Professor. She steps back. SQUELCH! Now her feet are stuck in the mud!',
  'A bat hangs in the tree. “You should have looked at the mud first,” he says. “Please help me first!” says the Professor. Oh! That’s what Minnow said!',
  '{name} and Minnow put the board on the mud, so they won’t get stuck too. They pull and pull. SHLOOP! Out she pops!',
  'Now the Professor has a new rule. “One: help. Two: then talk.” And Minnow does one more splash, where it isn’t deep!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Minnow Whiskerdrop, a water vole in a stripy swim cap, splashes in Mooncup Pond while {name} watches. “Just one more splash!”',
  'Professor Wadeworth, a tall heron with a blackboard round her neck, draws a rule: “Stay in the shallow end!” Squeak, squeak.',
  'But two moons are shining in the water like silver coins. Minnow paddles after them. One more stroke… one more…',
  'Now Minnow is in the middle, tired, on a slowly spinning log. A wobbly, scared feeling comes. Minnow sings, “Hold on tight, breathe in slow, call for help: hello, hello!”',
  '“HELP!” calls Minnow. The Professor stalks to the edge of the pond on her long, thin legs and peers out.',
  'But she doesn’t help. She draws instead. “Lesson time! Arrow one: you swam too far. Arrow two: you chased the moons.”',
  'The log spins. Minnow sings the song again, then calls, “Please help me first, Professor! You can tell me off later!”',
  '{name} spots two useful things. “Professor! Your legs are long enough to wade out. And your wooden board can float!”',
  'The Professor blinks, then wades out. The water only reaches her knees! Minnow climbs on the board and rides it to shore.',
  'On the bank, the Professor starts a brand-new lesson, steps backwards… SQUELCH! Her feet sink deep in the squishy mud. Stuck!',
  'Uncle Mothball the bat, upside down in the willow, yawns. “Should have tested the mud first!” “Help first, please!” cries the Professor. Oh!',
  '{name} and Minnow lay the board on the mud and pull. Minnow sings the song. Heave… SHLOOP! Out pops the Professor.',
  'The Professor wipes her board and writes: “1. Help. 2. Then talk.” Minnow does one more splash, in the shallow end. Splosh!',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Minnow Whiskerdrop is a small water vole in a red stripy swim cap with a pompom. {name} watches from the bank as Minnow splashes in Mooncup Pond. “Just one more splash! And one more!”',
  'Along stalks Professor Wadeworth, a tall grey heron with a little blackboard round her neck and chalk tucked in her feathers. Squeak, squeak, she draws a rule: “Stay in the shallow end!”',
  '“Yes, Professor!” But two moons are shining in the water like silver coins. Minnow paddles after them. Just one more stroke… one more… one more… They keep floating away!',
  'Now Minnow is in the middle of the pond, too tired to paddle back, clinging to a slowly spinning log. A wobbly, scared feeling comes. So Minnow sings, “Hold on tight, breathe in slow, call for help: hello, hello!”',
  '“HELP!” calls Minnow. The Professor stalks to the edge of the pond on her long, thin legs. She peers out at the spinning log and taps her chalk. Hmm.',
  'But she doesn’t help. She draws instead. Squeak, squeak! “Lesson time! Arrow one: you swam too far. Arrow two: you chased the moons. Arrow three: you ignored my rule.”',
  'The log spins faster. The scared feeling comes back, so Minnow sings the song again. Then Minnow calls, “Please, Professor, help me first! You can tell me off later!”',
  '{name} spots two useful things on the bank. “Professor! Your legs are long enough to wade right out. And your blackboard is wooden, so it can float!”',
  'The Professor blinks, then wades in. The water only comes up to her knees! She holds out the board, Minnow climbs aboard, and she tows it to shore. The diagram washes away.',
  'On the bank, the Professor clears her throat for a brand-new lesson, takes one step backwards… SQUELCH! Her feet sink deep into the squishy brown mud. She’s stuck!',
  'Upside down in the willow, Uncle Mothball the bat yawns. “Should have tested the mud with a toe first, dear!” “Help first, please!” cries the Professor. Then she hears herself, and goes pink.',
  '{name} and Minnow slide the board over the mud and pull. Minnow sings to the Professor, “Hold on tight, breathe in slow!” Heave… SHLOOP! Out pops the Professor, muddy to the middle.',
  'The Professor wipes her board and writes a new rule: “1. Help. 2. Then talk.” She even sings a new song: “When I want to say ‘I told you so,’ I help first, then talk. Let’s go!”',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Minnow Whiskerdrop is a small, round water vole in a red stripy swim cap with a bobbly pompom. {name} watches from the bank as Minnow splashes in Mooncup Pond. “Just one more splash! And one more! And one more!”',
  'Along stalks Professor Quillabeth Wadeworth, a tall grey heron with a little blackboard on a string round her neck and a stub of chalk tucked in her feathers. Squeak, squeak, she draws a rule: “Stay in the shallow end!”',
  '“Yes, Professor!” But two moons are shining in the water, round and bright as silver coins. Minnow paddles after them. Just one more stroke… one more… one more… The moons keep floating just out of reach!',
  'Now Minnow is in the very middle of the pond, too tired to paddle back, clinging to a slowly spinning log. A wobbly, scared feeling rises up. So Minnow sings, “Hold on tight, breathe in slow, call for help: hello, hello!”',
  '“HELP!” calls Minnow, as loudly as a small vole can. The Professor stalks to the edge of the pond on her long, thin legs. She peers out at the spinning log and taps her chalk thoughtfully. Hmm.',
  'But she doesn’t help. She draws instead. Squeak, squeak! “Lesson time! Arrow one: you swam too far. Arrow two: you chased the moons. Arrow three: you completely ignored my rule. Any questions?”',
  'The log spins faster, and the scared feeling comes back, so Minnow sings the song again, slowly. Then Minnow calls, “Please, Professor, help me first! You can tell me off afterwards, I promise!”',
  '{name} spots two very useful things. “Professor! Your legs are long enough to wade right out there. And your blackboard is made of wood, so it can float like a raft!”',
  'The Professor blinks, then wades in. The water only comes up to her knobbly knees! She holds out the board, Minnow scrambles aboard, and she tows it back to shore. The diagram washes clean away.',
  'On the bank, the Professor clears her throat for a brand-new lesson, called “Why We Listen,” and takes one step backwards… SQUELCH! Her feet sink deep into the squishy brown mud. She’s stuck fast!',
  'Upside down in the willow, Uncle Mothball Duskwing the bat yawns. “Should have tested the mud with a toe first, my dear!” “Help first, please!” cries the Professor. Then she hears herself, and her cheeks go pink.',
  '{name} and Minnow slide the board across the mud and pull together. Minnow sings to the Professor, “Hold on tight, breathe in slow!” Heave… heave… SHLOOP! Out pops the Professor, muddy right up to the middle.',
  'The Professor wipes her board and writes a new rule: “1. Help. 2. Then talk.” She sings a new song too: “When I want to say ‘I told you so,’ I help first, then talk. Let’s go!” Minnow does one more splash. Splosh!',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'Minnow Whiskerdrop is a small, round water vole in a red stripy swim cap with a bobbly pompom, and Minnow can never stop at one. {name} watches from the bank as Minnow splashes in Mooncup Pond. “Just one more splash! And one more! And one more!”',
  'Along stalks Professor Quillabeth Wadeworth, a tall grey heron with a little blackboard on a string round her neck and a stub of chalk tucked in her crest. She turns everything into a lesson. Squeak, squeak, she draws a rule: “Stay in the shallow end!”',
  '“Yes, Professor!” But today, two moons are shining in the water, round and bright as silver coins. Minnow paddles after them. Just one more stroke… one more… one more… The moons keep floating, always just out of reach!',
  'Now Minnow is in the very middle of the pond, too tired to paddle back, clinging to an old log that turns slowly round and round. A wobbly, scared feeling rises up. So Minnow sings, “Hold on tight, breathe in slow, call for help: hello, hello!”',
  '“HELP!” calls Minnow, as loudly as a small vole possibly can. The Professor stalks to the edge of the pond on her long, thin legs. She peers out at the spinning log, narrows her eyes and taps her chalk thoughtfully. Hmm.',
  'But she doesn’t help. She draws instead, very neatly. Squeak, squeak! “Lesson time! Arrow one: you swam too far. Arrow two: you chased reflections, which are not real. Arrow three: you completely ignored my rule. Any questions?”',
  'The log spins faster, and the scared feeling comes back, so Minnow sings the song again, slowly and bravely. Then Minnow calls across the water, “Please, Professor, help me first! You can tell me off afterwards, I promise!”',
  '{name} looks hard at the Professor and spots two very useful things. “Professor! Your legs are long enough to wade right out there. And your blackboard is made of wood, so it can float like a little raft!”',
  'The Professor blinks twice, then wades in. The water only comes up to her knobbly knees! She holds out the board, Minnow scrambles aboard, dripping, and she tows it carefully back to shore. The whole diagram washes clean away.',
  'On the bank, the Professor clears her throat for a brand-new lesson, called “Why Little Voles Should Listen,” and takes one grand step backwards… SQUELCH! Her feet sink deep into the squishy brown mud. She is stuck fast!',
  'Upside down in the willow, Uncle Mothball Duskwing the bat opens one sleepy eye. “Should have tested the mud with a toe first, my dear. No good being careful afterwards!” “Help first, please!” cries the Professor. Then she hears her own words, and her cheeks go pink.',
  '{name} and Minnow slide the board across the mud and pull together. Minnow sings to the Professor, kindly, “Hold on tight, breathe in slow, call for help: hello, hello!” Heave… heave… SHLOOP! Out pops the Professor, muddy right up to the middle.',
  'The Professor wipes her board and writes a new rule: “1. Help. 2. Then talk.” She even sings a new song: “When I want to say ‘I told you so,’ I help first, then talk. Let’s go!” Minnow does one more splash, in the shallow end. Splosh!',
];

export default {
  id: 'professor-wadeworth-draws-an-arrow',
  title: 'Professor Wadeworth Draws an Arrow (Help First, Please!)',
  mood: 'daytime',
  genre: 'fablesKindness',
  voice: 'feelings-song',
  touches: ['feelings-strategy', 'kind-heroes', 'oops-to-wow'],
  source: { tale: 'The Boy Bathing', origin: 'Aesop’s Fables (Townsend no. 209)' },
  blurb:
    'Minnow the water vole can never stop at one more splash, and Professor Wadeworth the heron can never stop at one more lesson. When Minnow drifts out on a spinning log, the Professor reaches for her chalk instead of a helping wing, until {name} spots a better use for that blackboard.',
  lesson: 'When someone is in trouble, help first. The talking can wait.',
  artStyle:
    'Soft watercolor with crisp ink lines and white chalky textures, like a nature sketchbook come to life: Mooncup Pond on a summer morning, with reeds, lily pads, a weeping willow and two pale daytime moons reflected in the water like silver coins. Palette of pond green, duck-egg blue, reed gold and a pop of tomato red. Minnow Whiskerdrop is a small, round, brown water vole in a red-and-white striped swim cap with a bobbly pompom. Professor Quillabeth Wadeworth is a very tall, thin grey heron with knobbly knees, a small black slate blackboard hanging on a string round her neck and a stub of white chalk tucked in her crest; chalk dust on the tip of her beak; her chalk diagrams (arrows, little moons, a tiny vole) are drawn on the board in white. Uncle Mothball Duskwing is a plump, sleepy brown fruit bat hanging upside down in the willow, wrapped in his wings like a parcel, one eye open. The water is always gentle and the log only turns slowly, never scary; the mud is a cartoon brown squelch with bubbles.',
  scenes: [
    'Mooncup Pond: Minnow the water vole in a striped swim cap splashing in the shallows; the child on the bank watching.',
    'Professor Wadeworth the tall heron drawing “Stay in the shallow end” on the little blackboard round her neck.',
    'Two moon reflections shining in the water like coins; Minnow paddling after them, further out.',
    'Minnow in the middle of the pond clinging to a slowly turning log, eyes squeezed, singing; little music notes.',
    'Minnow calling help; the heron stalking to the water’s edge on long thin legs, tapping her chalk.',
    'The heron drawing a busy diagram with arrows, little moons and a tiny vole instead of helping.',
    'The log turning; Minnow singing bravely and calling across the water.',
    'The child pointing at the heron’s very long legs and the wooden blackboard.',
    'The heron wading out, the water only up to her knobbly knees; Minnow riding the blackboard like a raft; chalk washing off.',
    'On the bank the heron starting a new lesson and stepping back into squishy brown mud, sinking to her knees.',
    'A plump brown bat hanging upside down in the willow, one eye open, speaking; the heron going pink.',
    'The child and Minnow laying the blackboard across the mud and pulling; SHLOOP; the heron popping out muddy.',
    'The heron with a clean board reading “1. Help. 2. Then talk.”; Minnow splashing in the shallow end and splashing the Professor, who laughs; the bat asleep again.',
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
      ask: 'Minnow is scared on the spinning log! What should {name} shout: “Hold on tight!” or “Sing your song!”?',
      options: [
        {
          icon: '🤲',
          label: 'Hold on tight!',
          line: '“Hold on tight, Minnow!” calls {name} from the bank.',
        },
        {
          icon: '🎵',
          label: 'Sing your song!',
          line: '“Sing your song, Minnow!” calls {name} from the bank.',
        },
      ],
    },
    {
      afterPage: 11,
      ask: 'The Professor is stuck in the mud! What should {name} do first: grab the blackboard, or call Minnow to help pull?',
      options: [
        {
          icon: '🪵',
          label: 'Grab the board',
          line: '{name} grabs the blackboard and lays it over the mud.',
        },
        {
          icon: '🤝',
          label: 'Call Minnow',
          line: '“Minnow, help me pull!” calls {name}.',
        },
      ],
    },
  ],
} satisfies StarterStory;
