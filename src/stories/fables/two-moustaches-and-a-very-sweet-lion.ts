import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  '“Agent {name}!” “Grandad!”',
  'A lion in slippers.',
  'Jobs, jobs, jobs. Yawn.',
  '“Peregrino, darling!”',
  '“Too nice,” says Grandad.',
  'Clue! Clue! Clue!',
  '“Pop your head in…”',
  'No pie. Hmm.',
  '“I’ll eat at home.”',
  '“Just ask!” says {name}.',
  '“Please help?”',
  'Pull! Mow! Rake!',
  'Pie! Waltz! Hooray!',
  'Mission complete, {name}!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  '{name} and Grandad pretend to be spies. Grandad has a moustache. He puts a pretend one on top of it!',
  'They look at the house next door. A lion lives there. His name is Augustus. His grass is so tall!',
  'Augustus has a lot of work to do. So he writes it all down. Then he yawns. He doesn’t want to do it!',
  'A big bull named Peregrino walks by. “Hello, my dear friend!” says Augustus. “Come and have dinner with me!”',
  '“He’s never that nice,” says Grandad. “It’s a trick. Agents, let’s look for clues!”',
  '{name} finds a harness. That’s what you put on a bull so he can pull things. Augustus wants him to WORK!',
  'The bull comes to dinner. Augustus holds up the harness. “Put your head in here!” he says. It’s a trick!',
  'The bull looks around. He sees the harness. He sees the list of jobs. But he doesn’t see any dinner!',
  '“You don’t want to have dinner with me,” he says. “You want me to work!” So he goes home.',
  'Augustus is sad. “I just needed some help,” he says. “Then why don’t you just ask?” says {name}.',
  'So he writes to the bull. “Will you please help me? I’ll work too. And there’ll be real pie!” The bull says yes!',
  'They all work. The bull pulls. Grandad cuts the grass. Even Augustus works!',
  'Then they all eat pie. Augustus plays the piano, and the bull dances!',
  '“If you need help, just ask,” says {name}. “You don’t need a trick.” Good job, spies!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  '{name} and Grandad are playing secret agents. Grandad wears a false moustache on top of his real one.',
  'Their mission: watch next door. There lives Augustus, a lion in a dressing gown. His grass is taller than him!',
  'Augustus writes a list. “JOBS: Pull piano upstairs. Plough garden.” Then he yawns. “He won’t do it,” says {name}.',
  'Peregrino the bull trots by in a daisy crown. “Peregrino, DARLING!” purrs Augustus. “Come for clover pie tonight!”',
  '“Hmm,” says Grandad. “When someone is suddenly extra sweet, look for clues.” “Not even we got invited,” says {name}.',
  'Clue one: a harness by the door, exactly bull-sized. Clue two: a rope on the piano. Clue three: “JOBS FOR PEREGRINO.”',
  'At six, Peregrino comes in his best bow tie. “Pop your head through this decoration,” says Augustus. It’s the harness!',
  'Peregrino stops. He looks around. A harness his size. A plough. His name on a list. No table. No pie.',
  '“I see lots of things for a bull, and nothing for dinner,” says Peregrino. “I’ll eat at home.” Off he trots.',
  'Augustus slumps. “I only wanted help. Who helps a lazy lion?” {name} asks, “Did you try just asking?”',
  'So Augustus writes: “PLEASE HELP? Real pie. I will help too.” Peregrino reads it. “Since you asked properly…”',
  'Everybody works. Peregrino pulls the piano. Grandad mows. {name} rakes. Augustus huffs and puffs in his slippers.',
  'Then there is real clover pie. Augustus plays the piano, and Peregrino waltzes round the garden.',
  '“What did we learn?” asks Grandad. “Look for clues,” says {name}. “And just ask.” “Mission complete!”',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  '“Agent Crumpet, report!” whispers Grandad behind the hedge. He has a false moustache on top of his real one. “That’s two moustaches,” says {name}. “Nobody expects two.”',
  '“Our mission: watch Number 9, Stardrop Crescent.” There lives Augustus Plumpaw, a lion in a silk dressing gown and fluffy slippers. His grass is taller than he is.',
  '{name} sees Augustus write a list. “JOBS: Pull piano upstairs. Plough garden. Carry me to the shops.” Then he yawns. “He won’t do any of it,” says {name}.',
  'Peregrino Pottlebury trots by, a huge shaggy bull in a daisy crown. “Peregrino, DARLING!” purrs Augustus. “What magnificent horns! Come for clover pie tonight!” Peregrino blushes pink.',
  '“Is that a bit too nice?” asks Grandad. “He’s never invited anybody,” says {name}. “Well,” says Grandad, “when someone is suddenly extra sweet, look for clues.”',
  'Clue one: a harness by the door. “That’s exactly bull-sized,” says {name}. Clue two: a rope tied to the piano. Clue three: the list now says “JOBS FOR PEREGRINO.”',
  'At six, Peregrino comes in his best bow tie. “Come in, darling,” purrs Augustus. “Just pop your head through this… decoration.” It is the harness! “We must tell him!” says {name}.',
  'Peregrino stops. He looks around, slowly, the way a bull does. A harness exactly his size. A plough. A list with his name on it. No table. No pie.',
  '“Augustus,” says Peregrino politely, “I see lots of things for a bull, and nothing for dinner. I’ll eat at home.” Off he trots. Augustus flops down. “Oh, BOTHER.”',
  '{name} and Grandad climb over the hedge. Off falls the moustache. “I only wanted help,” sighs Augustus. “Who helps a lazy old lion?” “Did you try just asking?” says {name}.',
  'Augustus writes, in big wobbly letters: “PLEASE HELP? Real pie. I will help too.” {name} takes it to Peregrino. Peregrino reads it twice. “Since you asked properly…”',
  'So everybody works. Peregrino pulls the piano. Grandad mows. {name} rakes. Augustus huffs and puffs in his fluffy slippers. “Is it always this sweaty?” “Yes,” says everybody.',
  'Then there really is clover pie, on a real table. Augustus plays the piano, upstairs at last, and Peregrino waltzes round the garden. He is a very good dancer.',
  '“So, Agent Crumpet, what did we learn?” asks Grandad. “If someone is suddenly extra sweet, look for clues,” says {name}. “And if you need help, just ask.” “Mission complete!”',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  '“Agent Crumpet, report!” whispers Grandad behind the hedge. He has a false moustache on top of his real one. “That’s two moustaches,” says {name}. “Nobody expects two,” says Grandad.',
  '“Our mission: watch Number 9, Stardrop Crescent.” There lives Augustus Plumpaw, a lion in a silk dressing gown and fluffy slippers. His grass is taller than he is.',
  'Through the binoculars, {name} sees Augustus write a list. “JOBS: Pull piano upstairs. Plough garden. Carry me to the shops.” Then he yawns. “He won’t do any of it,” says {name}.',
  'Then Peregrino Pottlebury trots by, a huge shaggy bull in a daisy crown. “Peregrino, DARLING!” purrs Augustus. “What magnificent horns! Come for clover pie tonight!” Peregrino blushes pink.',
  '“Does that sound a bit too nice?” asks Grandad. “He’s never invited anybody,” says {name}. “Not even us.” “Well,” says Grandad, “when someone is suddenly extra sweet, look for clues.”',
  'Clue one: a harness by the lion’s door. “That’s exactly bull-sized,” says {name}. Clue two: a rope tied to the piano. Clue three: the list now says “JOBS FOR PEREGRINO.”',
  'At six, Peregrino comes up the path in his best bow tie. “Come in, darling,” purrs Augustus. “Just pop your head through this… decoration.” It is the harness. “We have to tell him!” says {name}.',
  'Peregrino stops. He looks around, slowly, the way a bull does. A harness exactly his size. A plough. A list with his name on it. No table. No pie.',
  '“Augustus,” says Peregrino politely, “I see lots of things made for a bull, and nothing made for dinner. I’ll eat at home.” Off he trots. Augustus flops onto the step. “Oh, BOTHER.”',
  '{name} and Grandad climb over the hedge. Grandad’s moustache falls off. “I only wanted help,” sighs Augustus. “But who helps a lazy old lion?” “Did you try just asking?” says {name}.',
  'Augustus blinks. Then he writes, in big wobbly letters: “PLEASE HELP? Real pie. I will help too.” {name} takes it to Peregrino. Peregrino reads it twice. “Since you asked properly…”',
  'So everybody works. Peregrino pulls the piano. Grandad mows the jungle. {name} rakes. Augustus huffs and puffs in his fluffy slippers. “Is it always this sweaty?” “Yes,” says everybody.',
  'Then there really is clover pie, on a real table. Augustus plays the piano, upstairs at last, and Peregrino waltzes round the garden in his bow tie. He is a very good dancer.',
  '“So, Agent Crumpet, what did we learn?” asks Grandad. “If someone is extra sweet all of a sudden, look for clues,” says {name}. “And if you need help, just ask.” “Mission complete!”',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  '“Agent Crumpet, report!” whispers Grandad from behind the hedge. He is wearing a false moustache on top of his real moustache. “That’s two moustaches, Grandad,” says {name}. “That’s the disguise. Nobody expects two.”',
  '“Our mission,” says Grandad, “is to watch Number 9, Stardrop Crescent.” There lives Augustus Plumpaw, a lion in a silk dressing gown and fluffy slippers. His grass is taller than he is, and a shooting star is stuck in his hedge.',
  'Through the binoculars, {name} spots Augustus writing a list. “JOBS: Pull piano upstairs. Plough garden. Carry me to the shops.” “Big list for one lion,” says Grandad. “He’s not doing it,” says {name}. “He’s yawning.”',
  'Then Peregrino Pottlebury trots by, a huge shaggy bull in a daisy crown, humming a waltz. “Peregrino, DARLING!” purrs Augustus. “What magnificent horns! Come to dinner tonight. Clover pie, just for you!” Peregrino blushes pink.',
  '“Hmm. Does that sound a bit too nice?” asks Grandad. “He’s never invited anybody before,” says {name}. “Not even us, and we brought him a cake.” “Well, when someone is suddenly extra sweet, it’s worth looking for clues.”',
  'Clue one: a harness hanging by the lion’s door. “That’s exactly bull-sized,” says {name}. Clue two: a heavy rope tied to the piano. Clue three: the jobs list now says, in new pen, “JOBS FOR PEREGRINO.” “Ooh,” says Grandad.',
  'At six o’clock, Peregrino comes up the path with daisies and his best bow tie. “Come in, darling,” purrs Augustus. “Just pop your head through this lovely… decoration.” It is the harness. “Grandad, we have to tell him!” says {name}.',
  'Peregrino stops. He looks around, slowly, the way a bull does. He sees a harness exactly his size. He sees a plough. He sees a list with his own name on it. He does not see a table. He does not see a pie.',
  '“Augustus,” says Peregrino politely, “I see lots of things made for a bull, and not one thing made for dinner. I think I’ll eat at home.” He tips his daisy crown and trots off. Augustus flops onto his step. “Oh, BOTHER.”',
  'The lion looks so droopy that {name} and Grandad climb over the hedge. Grandad’s false moustache falls off. “I only wanted help,” sighs Augustus. “But who helps a lazy old lion?” “Did you try just asking?” says {name}.',
  'Augustus blinks. Then he writes, in big wobbly letters: “PLEASE HELP? Real pie. I will help too.” {name} carries it to Peregrino’s field. Peregrino reads it twice. “Well,” he says. “Since you asked properly.”',
  'So everybody works. Peregrino pulls the piano. Grandad mows the jungle. {name} rakes, and frees a shooting star from the hedge. Augustus huffs and puffs in his fluffy slippers. “Is it always this… sweaty?” “Yes,” says everybody.',
  'Then there really is clover pie, on a real table, with the shooting star over the gate like a lamp. Augustus plays the piano, upstairs at last, and Peregrino waltzes round the garden. He is a very good dancer.',
  'Walking home, Grandad asks, “So, Agent Crumpet. What did we learn?” “If someone is extra sweet all of a sudden, look for clues,” says {name}. “And if you need help, just ask.” “Mission complete,” says Grandad. Both of his moustaches are missing.',
];

export default {
  id: 'two-moustaches-and-a-very-sweet-lion',
  title: 'Two Moustaches and a Very, Very Sweet Lion',
  mood: 'daytime',
  genre: 'fablesClever',
  voice: 'family-talk',
  touches: ['pretend-turns-real', 'big-little-moments', 'animal-detectives'],
  source: { tale: 'The Lion and the Bull', origin: 'Aesop’s Fables (Townsend no. 220)' },
  blurb:
    '{name} and Grandad (in two moustaches) are playing secret agents when the laziest lion on Stardrop Crescent invites a bull to a VERY special dinner. The agents find three clues and no pie, and the lion finds out what happens when you just ask.',
  lesson:
    'When someone is suddenly extra sweet, look for clues before you say yes. And if you need help, just ask.',
  artStyle:
    'Warm, lively colored-pencil and watercolor illustrations with loose sketchy lines and a sunny suburban palette: lawn greens, brick red, butter yellow, sky blue, and violet evening light for dinner time. Stardrop Crescent is a row of cosy houses where a small shooting star is caught in the hedge of Number 9, glowing like a lantern; next door is the child’s garden with a hedge full of peep-holes. Grandad is a tall, cheerful grandfather in a cardigan and flat cap, with a bushy grey moustache and a black false moustache stuck on top of it, a pair of toy binoculars and a notebook; the child wears a cardboard secret-agent badge reading “Agent Crumpet”. Augustus Plumpaw is a plump, sleepy golden lion with a fluffy, slightly flattened mane, a long purple silk dressing gown, pink fluffy slippers and a pencil behind his ear; his garden grass is taller than he is. Peregrino Pottlebury is an enormous shaggy russet bull with long curving horns, a daisy crown, and at dinner a red spotted bow tie; he blushes pink when flattered and dances light on his hooves. The harness is a big leather harness hanging by the lion’s green front door; the jobs list is pinned beside it. Visual gags: Grandad’s disguise getting more lopsided page by page until both moustaches are gone (the last one ends up on the cat on the wall), and Augustus always lounging while writing lists of jobs.',
  scenes: [
    'The child and Grandad crouched behind a hedge with binoculars; Grandad wearing a false moustache over his real one; an “Agent Crumpet” badge.',
    'Over the hedge: Number 9 Stardrop Crescent, grass taller than Augustus the lion in his purple dressing gown and pink slippers; a shooting star stuck in his hedge.',
    'Augustus lounging on his doorstep writing a long jobs list, mid-yawn; the child’s binoculars poking through the hedge.',
    'Peregrino the shaggy bull in a daisy crown trotting by; Augustus leaping up with open arms; Peregrino blushing pink.',
    'Grandad and the child whispering behind the hedge, Grandad’s false moustache slipping sideways.',
    'Three clues circled in pencil: a bull-sized harness by the green door, a rope tied to the piano, and the list now headed “JOBS FOR PEREGRINO”.',
    'Evening: Peregrino in a red spotted bow tie with daisies at the door; Augustus holding up the harness like a garland; the child leaping up behind the hedge.',
    'Peregrino looking slowly around: the harness, a plough, the list with his name, an empty patch where a table should be.',
    'Peregrino tipping his daisy crown and trotting away; Augustus slumped on his step.',
    'The child and Grandad climbing over the hedge; Grandad’s false moustache falling; Augustus droopy, grass up to his nose.',
    'Augustus writing a big wobbly “PLEASE HELP?” sign; the child carrying it to Peregrino in his field.',
    'Everybody working: Peregrino pulling the piano, Grandad mowing, the child freeing the shooting star from the hedge, Augustus sweating in slippers.',
    'Dinner at a real table with clover pie, the shooting star glowing over the gate, Augustus at the piano upstairs, Peregrino waltzing.',
    'The child and Grandad walking home at dusk, holding hands; Grandad with no moustaches at all; the false one on a cat on the wall.',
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
      ask: 'How should the agents look for clues? Should {name} peek through the binoculars, or creep along the hedge?',
      options: [
        {
          icon: '🔭',
          label: 'Peek with binoculars',
          line: '{name} peeks through the binoculars. Grandad takes notes.',
        },
        {
          icon: '🐾',
          label: 'Creep along the hedge',
          line: '{name} creeps along the hedge. Grandad creeps too, very creakily.',
        },
      ],
    },
    {
      afterPage: 7,
      ask: 'How should {name} warn Peregrino: with Grandad’s secret owl hoot, or a sign that says LOOK AROUND?',
      options: [
        {
          icon: '🦉',
          label: 'Secret owl hoot',
          line: '“Hoo-HOO!” hoots {name}, just the way Grandad taught.',
        },
        {
          icon: '🪧',
          label: 'A LOOK AROUND sign',
          line: '{name} holds up a sign over the hedge: LOOK AROUND!',
        },
      ],
    },
  ],
} satisfies StarterStory;
