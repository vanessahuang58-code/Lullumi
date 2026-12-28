import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  '“Supper?” “Yes, please!”',
  'Juggle… CRASH! Hee-hee-hoo!',
  '“Flat?” “Flat is fun!”',
  'Slurp! Clink. “Not hungry?”',
  'Knit, knit. Grumble.',
  '“Supper?” “Yes, please!”',
  '“Tall?” “Tall is fun!”',
  'Sip! Stuck! POP!',
  '“Not hungry?” Oh.',
  '“Sorry, Hester.”',
  '{name} says, “Swap!”',
  'Slurp! Sip! Yum!',
  '“Ask me.” “I will.”',
  'Long scarf. Snug, {name}.',
  '“Goodnight.” Hee… zzz.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  '{name} is with Ptolemy the fox. “Will you come to supper with us, Hester?” asks Ptolemy. “Yes, please!” says Hester. She’s a bird with a long beak.',
  'Ptolemy throws his bowls up in the air, and he catches them. CRASH! They all break. “Oh well! I still have plates!”',
  'So he puts the soup on flat plates. “It’s flat,” says Hester. “Flat is fun!” he says.',
  'Slurp! Ptolemy licks up his soup. But Hester can’t get any with her long beak. “Aren’t you hungry?” he asks.',
  'Hester goes home. She’s so hungry! She’s mad too. She knits her long scarf very fast.',
  'The next night, she asks, “Will you come and eat with ME, Ptolemy?” “Yes, please!” he says.',
  'She puts the stew in tall, thin jars. “It’s tall,” says Ptolemy. “Tall is fun!” she says.',
  'Sip! Her long beak goes right in. But Ptolemy’s nose gets stuck! He pulls and pulls. POP!',
  '“Aren’t you hungry?” asks Hester. “I can’t get any!” he says. Then he stops. “Oh.”',
  '“You couldn’t get any soup last night,” says Ptolemy. “I’m so sorry, Hester.”',
  'Now they’re both hungry. {name} looks at the plate and the jar. “I know! You can swap!”',
  'The fox gets a flat plate, and the bird gets a tall jar. Slurp! Sip! Now they can both eat!',
  '“Next time, I’ll ask you what you need,” says Ptolemy. “And I’ll tell you,” says Hester.',
  'It’s cold out. But Hester’s scarf is so long! It goes around Hester, Ptolemy and {name}. They’re so warm.',
  '“One more joke,” says Ptolemy. “Hee-hee… hoo.” And he falls asleep. Goodnight, {name}.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Moons rise over Glowworm Marsh. “Supper at mine, Hester?” asks Ptolemy the fox. “Yes, please!” says Hester the crane.',
  'Ptolemy juggles his soup bowls while he waits. Wobble, wobble, CRASH! “Hee-hee-hoo! Never mind. I’ve still got plates!”',
  'He pours moon-pea soup onto two flat plates. “Er… it’s flat,” says Hester. “Flat is fun!” says Ptolemy.',
  'Slurp! Ptolemy licks his plate clean. Clink, clink goes Hester’s long beak. “Not hungry?” he asks, and licks hers too.',
  'Hester walks home hungry, knitting her long scarf very fast. Knit, knit, knit. “Tomorrow,” she says, “it’s supper at mine.”',
  '“Supper at mine, Ptolemy?” asks Hester the next night. “Yes, please!” says Ptolemy, in his napkin.',
  'Hester pours star-fish stew into two tall, thin jars. “Er… it’s tall,” says Ptolemy. “Tall is fun!” says Hester.',
  'Sip! Hester’s beak reaches right down. Ptolemy pushes his nose in. Push, push… stuck! Wiggle, wiggle, POP!',
  '“Not hungry?” asks Hester sweetly. “I can’t reach it!” says Ptolemy. Then he stops. His big ears droop. “Oh.”',
  '“That’s how you felt last night,” says Ptolemy. “You did it on purpose!” “I did.” “I’m sorry,” says Ptolemy.',
  'Now they are both hungry, and both a bit cross. {name} looks at the long beak, then the flat tongue. “Swap!”',
  'Some stew goes onto Ptolemy’s flat plate. The rest stays in Hester’s tall jar. Slurp! Sip! Both tummies get full.',
  '“Next time, I’ll ask what you need,” says Ptolemy. “And I’ll just tell you,” says Hester, “instead of playing a trick.”',
  'Hester’s scarf is so long now that it tucks in Ptolemy, Hester and {name}, all three, snug as bugs.',
  '“One last joke,” whispers Ptolemy. “Hee-hee… hoo…” “Technically,” yawns Hester, “that was funny.” Goodnight, marsh. Zzz.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Moons rise over Glowworm Marsh. Ptolemy Snuffwick, a tiny fox with enormous ears, calls out, “Supper at mine, Hester?” “Yes, please!” says Hester Longstride, the tall crane.',
  'While the soup bubbles, Ptolemy juggles his bowls, because he can never sit still. Wobble, wobble, CRASH! “Hee-hee-hoo!” he laughs. “Never mind. I’ve still got plates!”',
  'He pours moon-pea soup onto two flat plates. Hester blinks. “Er… it’s rather flat.” “Flat is fun!” says Ptolemy, already slurping. He doesn’t look up once.',
  'Slurp, slurp! Ptolemy licks his plate clean. Clink, clink goes Hester’s long beak. “Not hungry?” he asks. “Technically,” says Hester, “I can’t—” But he’s already licking hers too.',
  'Hester walks home hungry, knitting her stripy scarf very fast, as she always does when cross. Knit, knit, knit. “Tomorrow,” she tells the moon, “it’s supper at mine.”',
  'The next night, Hester calls out, “Supper at mine, Ptolemy?” “Yes, please!” says Ptolemy. He hops over with a napkin tied round his neck, telling jokes.',
  'Hester pours star-fish stew into two tall, thin jars. Ptolemy blinks. “Er… it’s rather tall.” “Tall is fun!” says Hester, and her eyes twinkle just a little.',
  'Sip! Hester’s long beak reaches to the bottom. Ptolemy pushes his nose in. Push, push… stuck! His enormous ears are wedged in the neck of the jar. Wiggle, wiggle, POP!',
  '“Not hungry?” asks Hester sweetly. “Technically,” says Ptolemy, “I can’t reach it!” Then he stops. He looks at the jar. He looks at Hester. His big ears droop. “Oh.”',
  '“That’s how you felt last night,” says Ptolemy quietly. “You did this on purpose.” “I did,” says Hester. “I’m sorry,” says Ptolemy. “I never thought about your beak.”',
  'Now they are both hungry, and both a bit cross. {name} looks at Hester’s long, thin beak, then at Ptolemy’s little flat tongue. “I know!” says {name}. “Swap the dishes!”',
  'Some stew goes onto Ptolemy’s flat plate. Lap, lap, slurp! The rest stays in Hester’s tall jar. Sip, sip, sip! Soon both tummies are full and round.',
  '“Next time, I’ll ask what you need,” says Ptolemy. “And next time,” says Hester, “I’ll just tell you, instead of playing a trick back.” They shake paw and wing.',
  'By now Hester’s scarf is so long from all that cross knitting that it tucks in Ptolemy, Hester and {name}, all three, as snug as bugs.',
  '“One last joke,” whispers Ptolemy. “What does a sleepy crane say? Hee-hee… hoo…” “Technically,” yawns Hester, “you didn’t finish it.” The glowworms dim. Goodnight, Glowworm Marsh. Zzz.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Two moons rise over Glowworm Marsh. Ptolemy Snuffwick, a tiny fox with enormous ears and a striped apron, calls out, “Supper at mine, Hester?” “Yes, please!” says Hester Longstride, the tallest, slowest crane.',
  'While the soup bubbles, Ptolemy juggles his soup bowls, because he can never, ever sit still. Wobble, wobble, CRASH! “Hee-hee-hoo!” he laughs. “Never mind. I’ve still got plates!”',
  'He pours moon-pea soup onto two flat plates. Hester blinks. “Er… it’s rather flat.” “Flat is fun!” says Ptolemy, already slurping. He is far too busy telling jokes to look up.',
  'Slurp, slurp! Ptolemy licks his plate clean. Clink, clink goes Hester’s long beak. One pea. “Not hungry?” he asks. “Technically,” says Hester, “I can’t—” But he’s already licking hers too.',
  'Hester walks home hungry, knitting her long stripy scarf very fast, as she always does when she’s cross. Knit, knit, knit. The scarf grows. “Tomorrow,” she tells the moon, “it’s supper at mine.”',
  'The next night, Hester calls across the reeds. “Supper at mine, Ptolemy?” “Yes, please!” says Ptolemy. He hops over with a napkin tied round his neck, telling jokes all the way.',
  'Hester pours star-fish stew into two tall, thin jars with tiny necks. Ptolemy blinks. “Er… it’s rather tall.” “Tall is fun!” says Hester, and her eyes twinkle, just a little.',
  'Sip, sip! Hester’s long beak reaches right to the bottom. Ptolemy pushes his nose in. Push, push… stuck! His enormous ears are wedged in the neck of the jar. Wiggle, wiggle, POP!',
  '“Not hungry?” asks Hester sweetly. “Technically,” says Ptolemy, rubbing his ears, “I can’t reach it!” Then he stops. He looks at the jar. He looks at Hester. His big ears droop. “Oh.”',
  '“That’s how you felt last night,” says Ptolemy quietly. “You did this on purpose.” “I did,” says Hester. “I’m sorry,” says Ptolemy. “I was so busy being funny, I never thought about your beak.”',
  'Now they are both hungry, both a bit cross, and the marsh goes quiet. {name} looks at Hester’s long, thin beak, then at Ptolemy’s little flat tongue. “I know!” says {name}. “Swap the dishes!”',
  'Some stew goes onto Ptolemy’s flat plate. Lap, lap, slurp! The rest stays in Hester’s tall jar. Sip, sip, sip! Soon both tummies are full and round, and nobody is cross at all.',
  '“Next time, I’ll ask what you need before I cook,” says Ptolemy. “And next time,” says Hester, “I’ll just tell you, instead of playing a trick back.” They shake paw and wing.',
  'By now Hester’s scarf is so long from all that cross knitting that it stretches across the whole reed house. It tucks in Ptolemy, Hester and {name}, all three, as snug as bugs.',
  '“One last joke,” whispers Ptolemy. “What does a sleepy crane say? Hee-hee… hoo…” “Technically,” yawns Hester, “you didn’t finish it.” The glowworms dim. The moons tuck in behind a cloud. Goodnight, Glowworm Marsh. Zzz.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'Two moons rise over Glowworm Marsh, and the glowworms switch on. Ptolemy Snuffwick, a tiny fox with enormous ears and a striped apron, calls out, “Supper at mine, Hester?” “Yes, please!” says Hester Longstride, the tallest, slowest crane on the marsh.',
  'While the soup bubbles, Ptolemy juggles his soup bowls, because he can never, ever sit still. One, two, three, four… wobble, wobble, CRASH! “Hee-hee-hoo!” he laughs. “Never mind. I’ve still got plates! Plates are basically bowls, but braver.”',
  'He pours moon-pea soup onto two flat plates. Hester blinks. “Er… it’s rather flat.” “Flat is fun!” says Ptolemy, already slurping. He is far too busy telling jokes about peas to look up and notice Hester’s thin beak.',
  'Slurp, slurp! Ptolemy licks his plate clean. Clink, clink goes Hester’s long beak on the china. She gets exactly one pea. “Not hungry?” he asks. “Technically,” says Hester, “I can’t—” But he’s already licking her plate too.',
  'Hester walks home hungry, knitting her long stripy scarf very fast, as she always does when she’s cross. Knit, knit, knit. The scarf grows longer and longer behind her. “Tomorrow,” she tells the moon, “it’s supper at mine.”',
  'The next night, Hester calls across the reeds. “Supper at mine, Ptolemy?” “Yes, please!” says Ptolemy. He hops over the lily pads with a napkin tied round his neck, telling jokes all the way, laughing at each one.',
  'Hester pours star-fish stew into two tall, thin jars with tiny necks. It smells wonderful. Ptolemy blinks. “Er… it’s rather tall.” “Tall is fun!” says Hester, and behind her polite smile, her eyes twinkle, just a little.',
  'Sip, sip! Hester’s long beak reaches right to the bottom. Ptolemy pushes his nose in. Push, push… stuck! His enormous ears are wedged tight in the neck of the jar. He wiggles left. He wiggles right. POP! Out he tumbles.',
  '“Not hungry?” asks Hester sweetly. “Technically,” says Ptolemy, rubbing his ears, “I can’t reach it!” Then he stops. He looks at the tall jar. He looks at Hester. He remembers the flat plate. His big ears droop. “Oh.”',
  '“That’s exactly how you felt last night,” says Ptolemy quietly. “You did this on purpose.” “I did,” says Hester. “I’m sorry,” says Ptolemy. “I was so busy being funny, I never once thought about your beak.”',
  'Now they are both hungry, both a bit cross, and the whole marsh goes quiet. {name} looks at Hester’s long, thin beak, then at Ptolemy’s little flat tongue, then back again. “I know!” says {name}. “Swap the dishes!”',
  'Some stew goes onto Ptolemy’s flat plate. Lap, lap, slurp! The rest stays in Hester’s tall jar. Sip, sip, sip! Soon both tummies are full and round, and nobody is cross at all. Even the frogs sound pleased.',
  '“Next time, I’ll ask what you need before I cook,” says Ptolemy. “And next time,” says Hester, “I’ll just tell you, instead of playing a trick back. Tricks only make two hungry friends.” They shake paw and wing.',
  'By now Hester’s scarf is so long from all that cross knitting that it stretches across the reed house. It tucks in Ptolemy, Hester and {name}, all three, as snug as bugs, with a bit left over for the frogs.',
  '“One last joke,” whispers Ptolemy. “What does a sleepy crane say? Hee-hee… hoo…” “Technically,” yawns Hester, “you didn’t finish it.” But Ptolemy is already asleep. The glowworms dim. The moons yawn. Goodnight, Glowworm Marsh. Zzz.',
];

export default {
  id: 'ptolemy-snuffwick-serves-soup-on-a-plate',
  title: 'Ptolemy Snuffwick Serves Soup on a Plate',
  mood: 'bedtime',
  genre: 'fablesKindness',
  voice: 'pals-dialogue',
  touches: ['opposite-pals', 'silly-food'],
  source: { tale: 'The Fox and the Crane', origin: "Aesop's Fables (Townsend no. 245)" },
  blurb:
    'Ptolemy the fennec fox serves soup on a flat plate (he juggled all his bowls). Hester the crane serves stew in a tall jar (on purpose). Two hungry friends, one very stuck pair of ears, and {name} with the idea that saves supper.',
  lesson: 'Treat others the way you would like to be treated, and think about what they need.',
  artStyle:
    'Loose ink line and soft watercolor washes on warm paper, calm and cosy, getting darker and dreamier toward the end. Glowworm Marsh at dusk: tall reeds, lily pads, little green glowworm lights, two moons (one big and cream, one small and blue) and a sky that deepens from lilac to navy. Ptolemy Snuffwick is a tiny sand-colored fennec fox with enormous ears (bigger than his head), a striped red-and-white apron and a napkin tied at his neck on page 6; he lives in a round burrow kitchen with a crooked chimney. Hester Longstride is a very tall, slim grey crane with a red cap of feathers, long thin beak and legs, and a stripy knitted scarf (teal and mustard) with two knitting needles always stuck in it; the scarf gets visibly longer on every page after page 5, trailing behind her, until it becomes the blanket at the end. Her reed house is tall and thin with a pointy roof. The flat plates are white with blue rims; the tall jars are blue glass with tiny necks. Small green frogs watch from the lily pads in every scene. Palette: dusk lilac, reed gold, marsh green, glowworm lime, scarf teal and mustard.',
  scenes: [
    'Dusk over Glowworm Marsh: tiny Ptolemy calling from his burrow, tall Hester bending to listen, the child holding a lantern beside them.',
    'Ptolemy juggling a tower of soup bowls in his burrow kitchen; bowls flying; a crash; frogs peeking in at the window.',
    'Two flat blue-rimmed plates of green moon-pea soup; Hester blinking at hers; Ptolemy already slurping.',
    'Ptolemy licking his plate; Hester’s long beak clinking on the plate with one pea on the tip; Ptolemy reaching for her plate too.',
    'Hester walking home along the reeds, knitting furiously, the scarf trailing longer behind her; the two moons above.',
    'Ptolemy hopping over the lily pads in his napkin, mid-joke, laughing; Hester waiting at her tall reed house.',
    'Two tall blue jars of star-fish stew; Ptolemy blinking up at his; Hester’s polite smile and twinkling eye.',
    'Ptolemy with his head stuck in a jar up to his enormous ears, wiggling; then popping out with a bounce; Hester sipping calmly.',
    'Ptolemy rubbing his ears, looking from the jar to Hester; his ears drooping as he understands.',
    'Ptolemy saying sorry with his ears down; Hester nodding, scarf needles still for once.',
    'Both friends sitting glumly; the child looking from the long beak to the little tongue, one finger up with the idea.',
    'Ptolemy lapping stew from his flat plate and Hester sipping from her jar, both tummies round; frogs clapping.',
    'Fox paw and crane wing shaking over the empty dishes; the child smiling between them.',
    'The enormous stripy scarf spread across the reed house as a blanket over Ptolemy, Hester and the child, with frogs tucked in at the end.',
    'Everyone asleep under the scarf; Ptolemy mid-yawn; glowworms dimming; the two moons half behind a cloud.',
  ],
  text: {
    '2-3': { simple: step1, harder: step2, challenging: step3 },
    '4-5': { simple: step2, harder: step3, challenging: step4 },
    '6-7': { simple: step3, harder: step4, challenging: step5 },
    '8-9': { simple: step4, harder: step5, challenging: step6 },
  },
  choices: [
    {
      afterPage: 1,
      ask: 'What should {name} bring to supper: a jar of honey, or a bunch of marsh flowers?',
      options: [
        {
          icon: '🍯',
          label: 'A jar of honey',
          line: 'A jar of honey for the table! But Ptolemy is too busy to notice.',
        },
        {
          icon: '💐',
          label: 'Marsh flowers',
          line: 'A bunch of marsh flowers for the table! But Ptolemy is too busy to notice.',
        },
      ],
    },
    {
      afterPage: 11,
      ask: 'The flat plate is at Ptolemy’s burrow, across the pond. How should {name} fetch it: row the little moon boat, or hop the lily pads?',
      options: [
        {
          icon: '🛶',
          label: 'Row the moon boat',
          line: 'Row, row, row, there and back, with the flat plate.',
        },
        {
          icon: '🐸',
          label: 'Hop the lily pads',
          line: 'Hop, hop, hop, there and back, with the flat plate.',
        },
      ],
    },
  ],
} satisfies StarterStory;
