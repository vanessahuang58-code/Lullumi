import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Fish day, {name}!',
  'A net!',
  'Jingle! Net!',
  'Worms! Jingle! Net!',
  'Toot! Worms! Net!',
  'Quack! Toot! Worms!',
  'Wobble! Quack! Toot!',
  'Ladder! Glub, glub!',
  'Umbrella! Wibble-wobble!',
  'No fish. Hmph!',
  'SPLOOSH!',
  'Sigh. Sandwich?',
  'THWUMP! Tuna!',
  'Tag! Ha ha!',
  'Ribbon! Bye-bye!',
  'You never know!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Gwennie is a pelican with a little boat called the Dinky Daffodil. She has never caught a fish! {name} is going to help her.',
  'What does she need? She puts a net in the boat. “You never know!” she says.',
  '“You never know!” She puts in a fishing rod with a bell. Now there’s a rod and a net.',
  '“You never know!” In go some worms. Now there are worms, a rod and a net.',
  'Fish like music! So in goes a bagpipe. Toot! Now there’s a bagpipe, worms, a rod and a net.',
  'In goes a duck made of wood. Now there’s a duck, a bagpipe, worms, a rod and a net!',
  'In goes a big green jelly, for a party. There’s so much in the boat! It goes down a bit in the water. Glub!',
  'In goes a ladder. Glub, glub! It’s all so heavy! The boat sinks lower. The sea is almost in it.',
  'And in goes a tiny umbrella, for the worms. Now it’s a very big pile. Wibble-wobble!',
  'The fish see the big, wobbly pile, and they swim away. So Gwennie doesn’t catch a thing all day.',
  'A bird lands on top of the pile. It tips over! SPLOOSH! Everything falls in the sea!',
  'Now the boat is empty. “I give up,” says Gwennie. She shares her sandwich with {name}.',
  'THWUMP! A big fish jumps in the boat! She’s a tuna. THWUMP! A dolphin jumps in after her!',
  '“Why did you chase her?” asks {name}. “We’re playing tag!” says the dolphin. “You’re it!” Everyone laughs.',
  'Gwennie wins a prize for the biggest fish! Then the tuna and the dolphin go home. Splash!',
  'Now Gwennie doesn’t pack so many things. She just packs one sandwich. “You never know!”',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Tomorrow is the Big Weigh-In at Pebblesnout Harbour. Captain Gwennie, a grumpy old pelican, has never caught a fish. {name} is helping.',
  '“You never know!” says Gwennie, and she packs her little boat, the Dinky Daffodil. In goes a net.',
  '“You never know!” In goes a rod with a jingly bell. A rod with a bell, and a net.',
  '“You never know!” In goes a bucket of bored worms. Bored worms, a rod with a bell, and a net.',
  'In goes a squeaky bagpipe, because fish love music. A bagpipe, bored worms, a rod with a bell, and a net.',
  'In goes Admiral, a wooden duck, to fool the fish. Admiral, a bagpipe, bored worms, a rod with a bell, and a net.',
  'In goes a wobbly green jelly, for a fishy party. The Dinky Daffodil sinks a little lower. Glub!',
  'In goes a wobbly ladder, for reaching deep fish. Glub, glub! Now the sea is nearly over the edge.',
  'And in goes one teeny umbrella, for the worms. The whole pile goes wibble, wobble, wibble.',
  'All day, the fish see the huge wobbly shadow and swim away. “It’s the worms’ fault,” grumbles Gwennie.',
  'Then a seagull lands on the umbrella. The pile tips. SPLOOSH! Everything tumbles into the sea!',
  'The Dinky Daffodil bobs up, empty. Gwennie flops down and shares a banana sandwich with {name}. “I give up.”',
  'THWUMP! A big tuna leaps out of the waves and lands in the empty boat! THWUMP! A dolphin lands right behind her.',
  '“Hmph! At least YOU’RE stuck too!” says Tunabelle the tuna. {name} asks the dolphin, “Why the chase?” “Tag! You’re it!”',
  'At the Weigh-In, Gwennie wins the Biggest Catch ribbon! Then Tunabelle and Ripley splash home, still playing tag.',
  'The worms sail home on Admiral. And now Gwennie packs just one thing: a banana sandwich. “You never know!”',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Tomorrow is the Big Weigh-In at Pebblesnout Harbour. Captain Gwennie Spratley, a grumpy old pelican with a rattly beak pouch, has never caught a single fish. {name} is helping today.',
  '“You never know what you’ll need!” says Gwennie, and she starts packing her little boat, the Dinky Daffodil. First, in goes a net. Just a net. So far.',
  '“You never know!” In goes a rod with a jingly bell. Jingle, jingle! A rod with a bell, and a net. The Dinky Daffodil sits a little lower.',
  '“You never know!” In goes a bucket of very bored worms. They sigh. Bored worms, a rod with a bell, and a net. The Dinky Daffodil sinks a little lower.',
  '“Fish love music!” In goes a squeaky bagpipe. Toot! A bagpipe, bored worms, a rod with a bell, and a net. The Dinky Daffodil sinks lower still.',
  '“To fool the fish!” In goes Admiral, a wooden duck with a stern face. Admiral, a bagpipe, bored worms, a rod with a bell, and a net. Glub!',
  '“For a fishy party!” In goes a giant green jelly. Wobble! A jelly, Admiral, a bagpipe, bored worms, a rod with a bell, and a net. Glub, glub!',
  '“For reaching the deep fish!” In goes a wobbly ladder. A ladder, a jelly, Admiral, a bagpipe, bored worms, a rod with a bell, and a net. The sea is nearly over the edge!',
  'And in goes one teeny umbrella, “so the worms don’t get sunburnt.” Umbrella, ladder, jelly, Admiral, bagpipe, worms, rod, bell and net. Wibble, wobble, wibble.',
  'All day long, the fish see the huge, wobbling shadow and zoom away. Not one bite. “It’s the worms’ fault,” grumbles Gwennie. The worms look extremely offended.',
  'Then a seagull lands on top of the teeny umbrella. The pile tips this way. It tips that way. SPLOOSH! Everything tumbles into the sea, bobbing and floating away!',
  'The Dinky Daffodil bobs up high, completely empty. Gwennie flops down and shares a banana sandwich with {name}. “Forty years,” she sighs. “No fish. I give up.”',
  'THWUMP! A big silver tuna leaps out of the waves and lands right in the empty boat! THWUMP! A spotty dolphin leaps in after her. There is just enough room.',
  'The tuna, Tunabelle Glintfin, swoons. “Well! At least YOU’RE stuck too!” {name} asks the dolphin, “Why the big chase?” “Tag!” says Ripley the dolphin. “You’re it!” Everyone laughs.',
  'At the Big Weigh-In, Gwennie wins the Biggest Catch ribbon for the first time ever. Then Tunabelle and Ripley splash home together, still playing tag, waving their fins.',
  'The next day, the worms come sailing home on Admiral under the teeny umbrella. And Gwennie packs just one thing: a banana sandwich. “Well,” she says, “you never know!”',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Tomorrow is the Big Weigh-In at Pebblesnout Harbour, under the two pink moons. Captain Gwennie Spratley, a grumpy old pelican with a rattly beak pouch, has never caught a single fish. {name} is the helper today.',
  '“You never know what you’ll need!” says Gwennie, and she starts packing her little blue boat, the Dinky Daffodil. First, in goes a net. Just one net. So far. {name} has a funny feeling about this.',
  '“You never know!” In goes a rod with a jingly bell. Jingle, jingle! A rod with a bell, and a net. The Dinky Daffodil sits a little lower in the water.',
  '“You never know!” In goes a bucket of very bored worms. They sigh all together. Bored worms, a rod with a bell, and a net. The Dinky Daffodil sinks a little lower.',
  '“Fish love music!” In goes a squeaky bagpipe. Toot-eeee! A bagpipe, bored worms, a rod with a bell, and a net. The Dinky Daffodil sinks lower still, and the worms cover their ears.',
  '“To fool the fish!” In goes Admiral, a wooden duck with a very stern face. Admiral, a bagpipe, bored worms, a rod with a bell, and a net. Glub! The water creeps up the sides.',
  '“For a fishy party!” In goes a giant green jelly. Wobble, wobble! A jelly, Admiral, a bagpipe, bored worms, a rod with a bell, and a net. Glub, glub! The Dinky Daffodil groans.',
  '“For reaching the deep fish!” In goes a wobbly ladder. A ladder, a jelly, Admiral, a bagpipe, bored worms, a rod with a bell, and a net. Glub, glub, glub! The sea is nearly over the edge!',
  'And in goes one teeny umbrella, “so the worms don’t get sunburnt.” Umbrella, ladder, jelly, Admiral, bagpipe, worms, rod, bell and net, piled as high as a lighthouse. Wibble, wobble, wibble.',
  'All day long, the fish look up, see the huge, wobbling shadow, and zoom away. Not one nibble. “It’s the worms’ fault,” grumbles Gwennie. The worms look extremely, enormously offended.',
  'Then a seagull lands on top of the teeny umbrella, just for a rest. The pile tips this way. It tips that way. SPLOOSH! Everything tumbles into the sea and goes bobbing off on the waves!',
  'The Dinky Daffodil bobs up high, light as a leaf and completely empty. Gwennie flops down and shares a banana sandwich with {name}. “Forty years,” she sighs. “Not one fish. I give up.”',
  'THWUMP! A big silver tuna leaps out of the waves and lands right in the empty boat! THWUMP! A spotty dolphin leaps in after her. Now that the boat is empty, there is just enough room.',
  'The tuna, Tunabelle Glintfin, swoons dramatically. “Well! At least YOU’RE stuck too!” {name} asks the dolphin, “Why the big chase?” “Tag!” says Ripley Spinnaker. “You’re it!” And everyone laughs, even Gwennie.',
  'At the Big Weigh-In, the mayor pins the Biggest Catch ribbon on Gwennie, for the first time ever. Then Tunabelle and Ripley splash back into the sea, still playing tag, waving their fins goodbye.',
  'The next day, the bored worms come sailing home on Admiral, under the teeny umbrella. And Gwennie packs just one thing in her boat: a banana sandwich. “Well,” she says with a wink, “you never know!”',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'Tomorrow is the Big Weigh-In at Pebblesnout Harbour, under two pink moons. Captain Gwennie Spratley, a grumpy old pelican with a rattly beak pouch, has fished for forty years and never caught one fish. {name} is the helper today.',
  '“You never know what you’ll need!” says Gwennie, and she starts packing her little blue boat, the Dinky Daffodil. First, in goes a net. Just one sensible net. So far. {name} has a funny feeling about this.',
  '“You never know!” In goes a rod with a jingly bell on the end. Jingle, jingle! A rod with a bell, and a net. The Dinky Daffodil sits a little lower in the water, and Gwennie looks very pleased.',
  '“You never know!” In goes a bucket of very bored worms. They sigh all together, like a tiny choir. Bored worms, a rod with a bell, and a net. The Dinky Daffodil sinks a little lower.',
  '“Fish love music!” In goes a squeaky bagpipe. Toot-eeee! A bagpipe, bored worms, a rod with a bell, and a net. The Dinky Daffodil sinks lower still, and the worms bury their heads in the dirt.',
  '“To fool the fish!” In goes Admiral, a wooden duck with a very stern face. Admiral, a bagpipe, bored worms, a rod with a bell, and a net. Glub! The water creeps up the sides of the boat.',
  '“For a fishy party!” In goes a giant green jelly, the size of a pumpkin. Wobble, wobble! A jelly, Admiral, a bagpipe, bored worms, a rod with a bell, and a net. Glub, glub! The Dinky Daffodil groans.',
  '“For reaching the extra-deep fish!” In goes a wobbly ladder. A ladder, a jelly, Admiral, a bagpipe, bored worms, a rod with a bell, and a net. Glub, glub, glub! The sea is lapping at the very edge!',
  'And in goes one teeny umbrella, “so the worms don’t get sunburnt.” Umbrella, ladder, jelly, Admiral, bagpipe, worms, rod, bell and net, piled as high as the harbour lighthouse. Wibble, wobble, wibble. Everyone holds their breath.',
  'All day long, the fish look up, see the huge, wobbling shadow above them, and zoom away. Not one nibble. Not one jingle. “It’s the worms’ fault,” grumbles Gwennie. The worms look extremely, enormously, tremendously offended.',
  'Then a seagull lands on top of the teeny umbrella, just for a little rest. The pile tips this way. It tips that way. SPLOOSH! Everything tumbles into the sea and goes bobbing off on the waves, bagpipe still tooting!',
  'The Dinky Daffodil bobs up high, light as a leaf and completely empty. Gwennie flops down on the bare boards and shares a banana sandwich with {name}. “Forty years,” she sighs. “Not one fish. That’s it. I give up.”',
  'THWUMP! A big silver tuna leaps out of the waves and lands right in the middle of the empty boat! THWUMP! A spotty dolphin leaps in after her. With nothing else on board, there is exactly enough room for both.',
  'The tuna, Tunabelle Glintfin, swoons dramatically. “Well! If I’m stuck, at least YOU’RE stuck too!” {name} asks the dolphin, “Why the big chase?” “Tag!” grins Ripley Spinnaker. “You’re it!” And everyone laughs, even grumpy Gwennie.',
  'At the Big Weigh-In, Mayor Gullsworth the seagull pins the Biggest Catch ribbon on Gwennie, for the first time in forty years. Then Tunabelle and Ripley splash back into the sea, still playing tag, waving their fins goodbye.',
  'The next day, the bored worms come sailing home on Admiral, under the teeny umbrella. And Gwennie packs just one thing in her empty boat: a banana sandwich, for sharing. “Well,” she says with a wink, “you never know!”',
];

export default {
  id: 'you-never-know-said-captain-gwennie-spratley',
  title: 'You Never Know, Said Captain Gwennie Spratley',
  mood: 'daytime',
  genre: 'fablesEffort',
  voice: 'cumulative',
  touches: ['pile-up', 'grumpy-heart', 'oops-to-wow'],
  source: {
    tale: 'The Fisherman and the Tuna',
    origin: 'Aesopic tradition',
  },
  blurb:
    'Captain Gwennie Spratley has never caught a fish, so she packs a net, a jingly rod, some very bored worms, a bagpipe, a wooden duck, a jelly, a ladder and one teeny umbrella. You never know! Then the pile goes SPLOOSH, and {name} finds out what an empty boat is good for.',
  lesson:
    'Sometimes all your trying doesn’t work, and then luck leaps in when you least expect it, so never give up hope.',
  artStyle:
    'Breezy watercolor and colored-pencil seaside art with salty white-paper highlights and wiggly ink outlines: Pebblesnout Harbour has a striped red-and-white lighthouse, stacked crooked fishing huts and two pale pink moons in a bright afternoon sky over a turquoise sea. Palette of sea-glass green, coral, lemon yellow and navy. Captain Gwennie Spratley is a big, scruffy grey-and-white pelican with a long orange beak whose pouch is patched with a blue square and bulges with junk, a navy striped jumper with one red darned elbow, and a permanent grumpy frown. Her boat, the Dinky Daffodil, is a small sky-blue rowing boat with her name in wobbly white letters; draw the waterline creeping higher up its sides each page as the pile grows. The pile always stacks in the same order: net, rod with a brass jingle bell, a tin bucket of pink worms with bored half-closed eyes, a squeaky tartan bagpipe, Admiral the stern wooden duck, a giant wobbly green jelly, a wooden ladder, and a teeny yellow umbrella on top. Tunabelle Glintfin is a plump silver tuna with gold-flecked fins and long dramatic eyelashes. Ripley Spinnaker is a grinning grey dolphin with white spots. Mayor Gullsworth is a seagull with a gold chain of office (the same seagull who lands on the umbrella). Busy, bright and funny.',
  scenes: [
    'Pebblesnout Harbour under two pink moons; a poster for the Big Weigh-In; grumpy Gwennie the pelican beside her little blue boat, the child waving.',
    'Gwennie dropping a single net into the Dinky Daffodil; the child watching with one eyebrow raised.',
    'A rod with a brass jingle bell added; the boat sitting a little lower.',
    'A bucket of pink worms sighing together, added to the pile.',
    'A tartan bagpipe tooting, the worms covering their ears, the boat lower still.',
    'Admiral the stern wooden duck perched on the pile; water creeping up the sides.',
    'A giant green jelly wobbling on top; the Dinky Daffodil groaning.',
    'A wooden ladder sticking up out of the pile; the sea lapping at the very edge.',
    'A teeny yellow umbrella shading the worms at the top of a pile as tall as the lighthouse, everything leaning.',
    'Underwater view: fish zooming away from the huge wobbly shadow; above, Gwennie blaming the offended worms.',
    'A seagull with a gold chain landing on the umbrella; the whole pile tipping and splashing into the sea.',
    'The empty boat bobbing high; Gwennie slumped on the bare boards, sharing a banana sandwich with the child.',
    'A silver tuna leaping into the empty boat, a spotty dolphin flying in right behind her; Gwennie’s beak wide open.',
    'Tunabelle the tuna swooning with eyelashes fluttering; Ripley the dolphin grinning “Tag!”; everyone laughing.',
    'The Big Weigh-In: Mayor Gullsworth pinning a ribbon on Gwennie; Tunabelle and Ripley splashing off, waving fins.',
    'The worms sailing home on Admiral under the teeny umbrella; Gwennie in her empty boat with just one banana sandwich, winking.',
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
      ask: 'The Dinky Daffodil is sinking lower and lower! What should {name} do: say “That’s too much!” or hold the ladder steady?',
      options: [
        {
          icon: '✋',
          label: 'Say “Too much!”',
          line: '“That’s too much stuff!” says {name}. But Gwennie isn’t finished.',
        },
        {
          icon: '🪜',
          label: 'Hold the ladder',
          line: '{name} holds the wobbly ladder steady. But Gwennie isn’t finished.',
        },
      ],
    },
    {
      afterPage: 11,
      ask: 'Everything is gone! What should {name} do now: sit down for lunch, or sing a little sea song?',
      options: [
        {
          icon: '🥪',
          label: 'Sit down for lunch',
          line: '{name} sits down and opens the lunch tin.',
        },
        {
          icon: '🎵',
          label: 'Sing a sea song',
          line: '{name} sings a little sea song, slow and soft.',
        },
      ],
    },
  ],
} satisfies StarterStory;
