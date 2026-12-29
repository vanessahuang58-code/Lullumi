import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Bloop-bloop! Alarm!',
  'Crew, dive! Squish!',
  'A turtle in a net!',
  'Snip, snip. Breathe!',
  'A lost little fish.',
  'Wiggle, wiggle. Home!',
  'Mission complete!',
  'Ola is too big.',
  'Shells, shells. No.',
  '{name} finds a coconut!',
  'Squeeze! A home!',
  'Mission complete, crew!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Bloop-bloop! The alarm rings in the Puffer. The Puffer is a submarine that looks like a fish. Someone in the sea needs help!',
  'This is the crew. There’s {name}. There’s Doc Marisol the manatee, who helps animals that are hurt. And there’s Shelby the crab. “Crew, let’s start our mission!”',
  'First, a sea turtle is stuck in an old net. He can’t swim!',
  'Turtles need to go up to breathe air, so the crew has to be fast. Doc cuts the net. The turtle swims up and takes a big breath!',
  'Next, they meet a tiny orange clownfish. His name is Tango. He swam too far, and now he’s lost.',
  'Clownfish live in sea anemones. They look like flowers with wiggly arms. But there are so many of them! Which one is Tango’s home?',
  '{name} looks and looks. There! Tango’s family is waving from a purple one! Tango is home!',
  'Next, they help Ola the octopus. She lives in a shell. But she grew, and now she’s too big for it!',
  'Shelby the crab has lots of shells. Ola tries them on. This one is too small. That one is too small too!',
  'Then {name} sees something round on the sand. It’s half of a coconut shell! It’s nice and big!',
  'Ola has no bones, so she can squeeze right in. It’s just right! She uses the other half for a door.',
  '“We did it, crew!” Everyone is safe. And Shelby the crab? He wears a teacup for a shell. He likes it best!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Bloop-bloop! Bloop-bloop! The alarm rings aboard the Puffer, a round orange submarine shaped like a pufferfish. The Rainbow Reef Crew are needed!',
  'Roll call! Crewmate {name}! Doc Marisol, the manatee medic! Shelby the hermit crab, mechanic, wearing a teacup for a shell today. “Crew, dive!”',
  'Mission one. A sea turtle named Leatherby is tangled in an old fishing net, flapping slowly near the bottom.',
  '“Why the hurry?” asks {name}. “Sea turtles breathe air, like us,” says Doc. She snips the net gently, and up Leatherby swims to breathe.',
  'Mission two. A tiny striped clownfish named Tango has swum too far and can’t find home. “Why not hide in any anemone?” asks {name}.',
  '“Anemones sting,” says Doc, “but a clownfish has a special slimy coat, so it can live safely in its own anemone.”',
  'They search the reef, wiggle by wiggle. Then {name} spots tiny orange fins waving from a purple anemone. Tango’s family! Home!',
  'Mission three. Ola the octopus has grown too big for her shell house. Her arms hang out of every side, like spaghetti from a cup.',
  'Shelby has an idea. He swaps shells all the time, so he keeps a whole collection. Snail shell? Too small. Clam shell? Too small!',
  'Then {name} spots something round and brown on the sand: half a coconut shell! Some real octopuses use coconut shells as homes.',
  'Ola has no bones, so she squeezes right in. Cozy! She even carries the other half around, to use as a door.',
  '“Mission complete, crew!” Ola waves eight arms. And Shelby? He decides to keep the teacup. It goes with his eyes.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Bloop-bloop! Bloop-bloop! The alarm rings aboard the Puffer, a round orange submarine shaped like a pufferfish. When it gets nervous, it puffs up and squishes everyone inside. The Rainbow Reef Crew are needed!',
  'Roll call! Crewmate {name}! Doc Marisol, the slow and gentle manatee medic! Shelby the hermit crab, mechanic, who is wearing a teacup for a shell today. “Crew, dive!”',
  'Mission one. Down by the sea grass, a big sea turtle named Leatherby is tangled in an old fishing net. He flaps his flippers slowly, but the net just pulls tighter.',
  '“Why do we need to hurry?” asks {name}. “Sea turtles breathe air, just like us,” says Doc. She snips the net gently while {name} holds it steady, and up Leatherby swims to breathe.',
  'Mission two. A tiny striped clownfish named Tango has swum too far and can’t find home. “Why doesn’t Tango just hide in any anemone?” asks {name}.',
  '“Anemones have stingy tentacles,” says Doc. “But a clownfish has a special slimy coat, so it can live safely inside its own anemone, and nothing else dares to bother it.”',
  'They search the reef, slowly, wiggle by wiggle, and the Puffer puffs up twice. Then {name} spots tiny orange fins waving from a purple anemone. It’s Tango’s family! Home!',
  'Mission three. Ola the octopus has grown too big for her shell house. Her arms hang out of every side, like spaghetti spilling out of a cup.',
  'Shelby has an idea. Hermit crabs swap shells whenever they grow, so he keeps a whole collection. Snail shell? Too small. Clam shell? Too small. Shelby’s spare boot? Too smelly!',
  'Then {name} spots something round and brown, half buried in the sand: half a coconut shell! “Some real octopuses use coconut shells as their homes,” says Doc.',
  'Ola has no bones at all, so she squeezes right in. Cozy! Then she grabs the other half and carries it around, so she can pull it over herself like a door.',
  '“Mission complete, crew!” Ola waves all eight arms. The Puffer finally un-puffs. And Shelby? He decides to keep the teacup. He says it brings out his eyes.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Bloop-bloop! Bloop-bloop! The alarm rings aboard the Puffer, a round orange submarine shaped like a pufferfish. Whenever it gets nervous, it puffs up and squishes everyone inside. The Rainbow Reef Crew are needed!',
  'Roll call! Crewmate {name}! Doc Marisol, the slow and gentle manatee medic! Shelby the hermit crab, mechanic, who is wearing a teacup for a shell today, for reasons. “Crew, dive!”',
  'Mission one. Down by the waving sea grass, a big old sea turtle named Leatherby is tangled in an old fishing net. He flaps his flippers slowly, but the net just pulls tighter.',
  '“Why do we need to hurry?” asks {name}. “Sea turtles breathe air, just like us,” says Doc, “so they have to swim up to the surface.” She snips the net gently while {name} holds it steady, and up Leatherby swims to breathe.',
  'Mission two. A tiny striped clownfish named Tango has swum too far from home and can’t find the way back. “Why doesn’t Tango just hide in any anemone?” asks {name}.',
  '“Anemones have stingy tentacles,” says Doc. “But a clownfish has a special slimy coat, so it can live safely inside its own anemone, and bigger fish don’t dare to follow it in.”',
  'They search the reef, slowly, wiggle by wiggle, past green ones and pink ones, and the Puffer puffs up twice. Then {name} spots tiny orange fins waving from a purple anemone. It’s Tango’s family! Home!',
  'Mission three. Ola the octopus has grown too big for her little shell house. Her arms hang out of every side, like spaghetti spilling out of a cup, and she looks very fed up.',
  'Shelby has an idea. Hermit crabs swap shells whenever they grow, so he keeps a whole collection in the Puffer’s trunk. Snail shell? Too small. Clam shell? Too small. Shelby’s spare boot? Too smelly!',
  'Then {name} spots something round and brown, half buried in the sand: half a coconut shell, fallen from an island far above! “Some real octopuses use coconut shells as their homes,” says Doc.',
  'Ola has no bones at all, so she squeezes right in. Cozy! Then she grabs the other half and carries it around with her, so she can pull it over herself like a door whenever she wants some peace.',
  '“Mission complete, crew!” Ola waves all eight arms. The Puffer finally un-puffs with a long sigh. And Shelby? He decides to keep the teacup. He says it brings out his eyes.',
];

/** Ages 8-9 challenging. */
const step6: PageTexts = [
  'Bloop-bloop! Bloop-bloop! The alarm rings aboard the Puffer, a round orange submarine shaped like a pufferfish. Whenever it gets nervous, it puffs up and squishes everyone inside like socks in a drawer. The Rainbow Reef Crew are needed!',
  'Roll call! Crewmate {name}, the newest member of the crew! Doc Marisol, the slow and gentle manatee medic! Shelby the hermit crab, mechanic, who is wearing a teacup for a shell today, for reasons he will not explain. “Crew, dive!”',
  'Mission one. Down by the waving sea grass, a big old sea turtle named Leatherby is tangled in an old, forgotten fishing net. He flaps his flippers slowly, but every time he moves, the net just pulls tighter.',
  '“Why do we need to hurry?” asks {name}. “Sea turtles breathe air, just like us,” says Doc, “so they have to swim up to the surface.” She snips the net gently while {name} holds it steady, and up Leatherby swims, all the way, to breathe.',
  'Mission two. A tiny striped clownfish named Tango has swum too far from home, chasing a bubble, and can’t find the way back. “Why doesn’t Tango just hide in any anemone?” asks {name}. “There are hundreds of them!”',
  '“Anemones have stingy tentacles,” says Doc. “But a clownfish has a special slimy coat, so it can live safely inside its own anemone, and bigger fish don’t dare to follow it in. Each clownfish family has its own.”',
  'They search the reef, slowly, wiggle by wiggle, past green ones and pink ones and stripy ones, and the Puffer puffs up twice from the worry. Then {name} spots tiny orange fins waving from a purple anemone. It’s Tango’s family! Home!',
  'Mission three. Ola the octopus has grown too big for her little shell house. Her arms hang out of every side, like spaghetti spilling out of a cup, and she looks very, very fed up about it.',
  'Shelby has an idea. Hermit crabs swap shells whenever they grow, so he keeps a whole collection in the Puffer’s trunk. Snail shell? Too small. Clam shell? Too small. Shelby’s spare boot? Much too smelly, apparently!',
  'Then {name} spots something round and brown, half buried in the sand: half a coconut shell, fallen from an island far above and washed out to the reef! “Some real octopuses use coconut shells as their homes,” says Doc.',
  'Ola has no bones at all, so she squeezes right in, folding her arms like ribbons. Cozy! Then she grabs the other half and carries it around with her, so she can pull it over herself like a door whenever she wants some peace and quiet.',
  '“Mission complete, crew!” Ola waves all eight arms. The Puffer finally un-puffs with a long, relieved sigh. And Shelby? He decides to keep the teacup after all. He says it brings out his eyes. Nobody argues.',
];

export default {
  id: 'rainbow-reef-rescue-crew',
  title: 'The Rainbow Reef Rescue Crew',
  mood: 'daytime',
  genre: 'adventure',
  voice: 'rescue-mission',
  touches: ['rescue-team', 'ask-why'],
  blurb:
    '{name} dives with the Rainbow Reef Crew aboard a pufferfish submarine to help a tangled turtle, a lost clownfish and an octopus who needs a bigger home.',
  lesson: 'Asking why helps us help in the right way.',
  artStyle:
    'Glowing underwater picture-book art in luminous watercolor and gouache with crisp white highlights, in turquoise, coral pink, sunny orange and deep violet: a rainbow coral reef with waving sea grass, purple and green anemones, sandy floors with ripples, shafts of sunlight from above. The Puffer is a round orange pufferfish-shaped submarine with porthole eyes that puffs up spiky and round when nervous. Doc Marisol is a big, soft gray manatee in a little white medic cap; Shelby is a small red hermit crab wearing a flowered teacup as a shell; Leatherby is a wise old green sea turtle; Tango is a tiny orange-and-white clownfish; Ola is a rosy octopus with a coconut-shell home. {name} wears a bright diving suit with a crew badge. Calm, bright, curious and kind.',
  scenes: [
    'The Puffer, a pufferfish-shaped submarine, with an alarm light flashing.',
    'Roll call: {name}, Doc Marisol the manatee and Shelby in a teacup shell.',
    'A sea turtle tangled in an old fishing net by the sea grass.',
    'Doc snipping the net while {name} holds it; the turtle swimming up to breathe.',
    'A tiny clownfish alone among big corals.',
    'Doc pointing at an anemone’s tentacles; Tango’s slimy coat shimmering.',
    '{name} spotting Tango’s family waving from a purple anemone.',
    'Ola the octopus squashed in a too-small shell, arms spilling out.',
    'Shelby showing a trunk full of shells, and one smelly boot.',
    '{name} finding half a coconut shell in the sand.',
    'Ola cozy in the coconut shell, holding the other half like a door.',
    'The crew cheering, the Puffer un-puffing, Shelby proudly in his teacup.',
  ],
  text: {
    '2-3': { simple: step1, harder: step2, challenging: step3 },
    '4-5': { simple: step2, harder: step3, challenging: step4 },
    '6-7': { simple: step3, harder: step4, challenging: step5 },
    '8-9': { simple: step4, harder: step5, challenging: step6 },
  },
  choices: [
    {
      afterPage: 2,
      ask: 'What should {name} pack for the mission: gentle net snips, or a bright sea light?',
      options: [
        {
          icon: '✂️',
          label: 'Net snips',
          line: '{name} packs the gentle net snips. Ready!',
        },
        {
          icon: '🔦',
          label: 'A sea light',
          line: '{name} packs a bright sea light. Ready!',
        },
      ],
    },
    {
      afterPage: 8,
      ask: 'Where should {name} look first for a new home for Ola: the rocky caves, or the coral?',
      options: [
        {
          icon: '🪨',
          label: 'Rocky caves',
          line: '{name} checks the rocky caves. All too small!',
        },
        {
          icon: '🪸',
          label: 'The coral',
          line: '{name} checks the coral. All too small!',
        },
      ],
    },
  ],
} satisfies StarterStory;
