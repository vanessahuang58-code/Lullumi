import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Nap time! Blankie?',
  'Blankie go round-round!',
  'Bakery? Sniff sniff.',
  '“Round-round!”',
  'A duck! Not Blankie.',
  '“NO! Warm! Round-round!”',
  'The laundry!',
  'Round-round! THERE!',
  'Ding! Blankie!',
  'Hug, {name}! Warm and fluffy.',
  'Dad listens.',
  'Everything round-round!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Dad and {name} come home with a bag of clean clothes. It’s nap time! But where is Blankie?',
  '“Blankie go round-round!” says {name}. Dad doesn’t know what that means. “Round and round? Let’s go look in all the places we went today.”',
  'First they go to the bakery. “Blankie isn’t here,” says Mrs. Okafor. “You took it with you!”',
  '“Round-round!” says {name}. “Oh!” says Dad. “The merry-go-round at the park goes round and round!”',
  'There’s something yellow on the merry-go-round! Is it Blankie? No! It’s a duck!',
  '“No, Dad! Round-round! And WARM!” says {name}. “Warm and round?” says Dad. “Is it a pizza?”',
  'Then Dad stops. “Wait! We washed two bags of clothes. One is still at the laundry shop, in the dryer!”',
  'They run to the laundry shop. They look in a dryer. Something yellow goes round and round. “ROUND-ROUND!” shouts {name}.',
  'Ding! The dryer stops. Dad opens the door, and out falls Blankie! It’s warm and soft.',
  '{name} hugs Blankie tight. “It smells like sunshine!”',
  '“You knew all the time,” says Dad. “You told me, and I said pizza! I need to listen better.”',
  'Now {name} wants everything to go round-round. A bunny! A sock! And even Dad’s hat!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'It is Saturday, and Dad and {name} are home with one bag of clean laundry. Nap time! But where is Blankie?',
  '“Blankie go round-round!” says {name}. Dad scratches his head. “Round and round? Okay, detective. Let’s retrace our steps.”',
  'At Crumb Street Bakery, Mrs. Okafor laughs. “Blankie left with you. And you tucked my cinnamon rolls in napkins, so they wouldn’t get cold.”',
  '“Round-round!” says {name}, spinning. Dad snaps his fingers. “The merry-go-round at the park! Of course!”',
  'At Larkspur Park, something yellow is riding the merry-go-round. Dad runs over. It is a real duck, looking very dizzy.',
  '“NO, Dad! Round-round! WARM!” Dad tries his best. “Warm and round… a pizza? The sun? A bowl of soup?”',
  'Then Dad stops. “Wait. We had TWO loads of laundry. The second one is still drying at Suds and Bubbles!”',
  'There, in dryer number seven, something yellow tumbles past the round window. “ROUND-ROUND!” shouts {name}.',
  'Ding! Dad opens the door, and out flops Blankie, warm and soft and fluffy, with the little duck on the corner.',
  '{name} hugs Blankie tight and sniffs. “Blankie smells like sunshine!” Dad sniffs too. “That’s the dryer. But sunshine is better.”',
  '“You tucked Blankie in with the laundry, didn’t you?” says Dad. “You told me, and I guessed pizza.” “Round-round,” agrees {name}.',
  'Now {name} wants everything to go round-round. Bunny. One sock. Dad’s hat. “Not my hat,” says Dad. “Okay, maybe my hat.”',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'It is Saturday, and Dad and {name} get home with one big bag of clean laundry. The other load is still drying at Suds and Bubbles. Nap time! But wait. Where is Blankie?',
  '“Blankie go round-round!” says {name}, waving both arms. Dad scratches his head. “Round and round? Hmm. Okay, detective. Let’s retrace our steps, starting with the bakery.”',
  'At Crumb Street Bakery, Mrs. Okafor leans over the counter. “That yellow blankie? It left with you, sugar on its nose. You tucked every cinnamon roll into a napkin, so they wouldn’t get cold.”',
  '“Round-round!” says {name}, spinning in a circle. Dad snaps his fingers. “The merry-go-round at Larkspur Park! You rode it three times! Of course!”',
  'At the park, something yellow is riding the merry-go-round. Dad runs over and scoops it up. It is a real duck. It looks very dizzy and a little bit cross.',
  'Dad checks his phone. There’s a photo of {name} on the swings, hugging Blankie. “So Blankie left the park too.” “Round-round! WARM!” Dad is a little hungry. “Warm and round… a pizza? A pie?”',
  'Then Dad stops in the middle of the path. “Wait. Warm. Round. Two loads of laundry.” He looks at {name}. “I think we need to go back to Suds and Bubbles.”',
  'At the laundromat, dryer number seven is humming away. Through its round window, something yellow tumbles past. “ROUND-ROUND!” shouts {name}, pointing with a whole arm.',
  'Ding! Dad opens the door, and out flops Blankie, warm and soft and fluffier than ever, with the little duck on the corner looking very clean.',
  '{name} hugs Blankie tight and takes a big sniff. “Blankie smells like sunshine!” Dad takes a sniff too. “That’s the dryer, actually. But sunshine is better.”',
  'Dad sits down. “You tucked Blankie in with the wet laundry, didn’t you? To keep it cozy.” {name} nods. “You kept telling me, and I kept guessing pizza. I’ll listen better.”',
  'Now {name} wants everything to go round-round. Bunny. One sock. The bath mat. Dad’s hat. “Not my hat,” says Dad. Then he thinks about it. “Okay. Maybe my hat.”',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'It is Saturday, and Dad and {name} get home with one big bag of clean laundry. The other load is still drying at Suds and Bubbles, down the street. Nap time! But wait. Where is Blankie?',
  '“Blankie go round-round!” says {name}, waving both arms. Dad scratches his head. “Round and round? Hmm.” He puts on his sunglasses. “Okay, detective. Let’s retrace our steps, starting with the bakery.”',
  'At Crumb Street Bakery, Mrs. Okafor leans over the counter in her floury apron. “That yellow blankie with the duck? It left with you, love, sugar on its nose. And you tucked every cinnamon roll into a napkin, so they wouldn’t get cold.”',
  '“Round-round!” says {name}, spinning in a circle until the cinnamon rolls blur. Dad snaps his fingers. “The merry-go-round at Larkspur Park! You rode it three times! Of course!”',
  'At the park, something yellow is riding the merry-go-round, going round and round. Dad runs over and scoops it up. It is a real duck. It looks very dizzy and a little bit cross.',
  'Dad checks his phone. There’s a photo of {name} on the swings, hugging Blankie. “So Blankie left the park too.” “Round-round! WARM!” Dad is always a little hungry. “Warm and round… a pizza? A pie?”',
  'Then Dad stops in the middle of the path. “Wait. Warm. Round. Two loads of laundry.” He slowly looks at {name}. “I think we need to go back to Suds and Bubbles. Right now.”',
  'At the laundromat, dryer number seven is humming away. Through its round glass window, something yellow tumbles past, then again, and again. “ROUND-ROUND!” shouts {name}, pointing with a whole arm.',
  'Ding! The dryer stops. Dad opens the door, and out flops Blankie, warm and soft and fluffier than ever, with the little duck on the corner looking cleaner than it has looked in years.',
  '{name} hugs Blankie tight and takes a big, deep sniff. “Blankie smells like sunshine!” Dad takes a sniff too. “That’s the dryer, actually,” he says. “But sunshine is a better word.”',
  'Then {name} remembers: Blankie got tucked in with the wet clothes, to keep them warm and cozy. Of course. Dad sits on the bench. “You knew all along. You kept telling me, and I kept guessing pizza. I’ll listen better.”',
  'Now {name} wants everything to go round-round. Bunny. One sock. The bath mat. Dad’s hat. “Not my hat,” says Dad. Then he thinks about it, and he smiles. “Okay. Maybe my hat.”',
];

/** Ages 8-9 challenging. */
const step6: PageTexts = [
  'It is Saturday, and Dad and {name} get home with one big bag of clean, folded laundry. The other load is still drying at Suds and Bubbles, down at the end of the street. Nap time! But wait. Where is Blankie?',
  '“Blankie go round-round!” says {name}, waving both arms like a windmill. Dad scratches his head. “Round and round? Hmm.” He puts on his sunglasses, very seriously. “Okay, detective. Let’s retrace our steps, starting with the bakery.”',
  'At Crumb Street Bakery, Mrs. Okafor leans over the counter in her floury apron. “That yellow blankie with the little duck on the corner? It left with you, love, sugar on its nose. And you tucked every single cinnamon roll into a napkin, so they wouldn’t get cold.”',
  '“Round-round!” says {name}, spinning in a circle until the cinnamon rolls blur. Dad snaps his fingers. “The merry-go-round at Larkspur Park! You rode it three times and wanted a fourth! Of course!”',
  'At the park, something yellow is riding the merry-go-round, going round and round and round. Dad runs over and scoops it up with both hands. It is a real duck. It looks very dizzy and a little bit cross.',
  'Dad checks his phone. There’s a photo of {name} on the swings, hugging Blankie. “So Blankie left the park too. Interesting.” “Round-round! WARM!” Dad, who is always a little bit hungry, tries his best. “Warm and round… a pizza? A pie? A bowl of soup?”',
  'Then Dad stops right in the middle of the path. “Wait. Warm. Round. Two loads of laundry.” He slowly turns and looks at {name}. “I think we need to go back to Suds and Bubbles. Right now. Quick march.”',
  'At the laundromat, dryer number seven is humming away. Through its round glass window, something yellow tumbles past, then again, and again, waving one corner like a hello. “ROUND-ROUND!” shouts {name}, pointing with a whole arm.',
  'Ding! The dryer stops. Dad opens the round door, and out flops Blankie, warm and soft and fluffier than ever, with the little duck on the corner looking cleaner than it has looked in years and years.',
  '{name} hugs Blankie tight and takes a big, deep sniff. “Blankie smells like sunshine!” Dad leans in and takes a sniff too. “That’s the dryer, actually,” he says. “But you know what? Sunshine is a much better word.”',
  'Then {name} remembers: Blankie got tucked in with the wet clothes, to keep them warm and cozy. Of course it did. Dad sits down on the bench and laughs. “You knew all along. You kept telling me, and I kept guessing pizza. Next time, I’ll listen better.”',
  'Now {name} wants everything to go round-round. Bunny. One sock. The bath mat. The spoon. Dad’s hat. “Not my hat,” says Dad firmly. Then he thinks about it for a moment, and he smiles. “Okay. Maybe my hat.”',
];

export default {
  id: 'where-did-blankie-go',
  title: 'Where Did Blankie Go?',
  mood: 'daytime',
  genre: 'mysteries',
  voice: 'family-talk',
  touches: ['lost-lovey', 'big-little-moments'],
  blurb:
    'Blankie is missing, and {name} knows exactly where it is. The trouble is, “round-round” is very hard for Dad to understand.',
  lesson: 'Little people know big things, if we slow down and listen.',
  artStyle:
    'Warm city-sidewalk picture-book art in soft watercolor over loose ink lines, with a few real-life textures collaged in: a striped bakery awning, a paper bag, a patterned laundromat floor. A friendly neighborhood with Crumb Street Bakery, Larkspur Park and its painted merry-go-round, and the bright Suds and Bubbles laundromat with a row of round-windowed dryers. Dad is tall and rumpled in a cardigan and sunglasses, always a little hungry; Mrs. Okafor wears a floury apron and a bright head wrap; Blankie is buttery yellow and fuzzy with a little stitched duck on one corner. Palette of butter yellow, sky blue, brick red and laundromat mint. Everyday, funny and full of love.',
  scenes: [
    'Dad and {name} at the front door with a laundry bag; an empty nap bed.',
    '{name} waving both arms; Dad in sunglasses, puzzled.',
    'Mrs. Okafor at the counter, a row of cinnamon rolls each tucked into a napkin.',
    '{name} spinning; Dad snapping his fingers with an idea.',
    'Dad holding a very dizzy duck by the merry-go-round.',
    'Dad looking at a phone photo; {name} shouting “Warm!”',
    'Dad stopped on the park path, an idea dawning.',
    'A row of dryers; something yellow tumbling behind round glass.',
    'Blankie flopping out of dryer number seven, fluffy and warm.',
    '{name} hugging Blankie and sniffing; Dad sniffing too.',
    'Dad and {name} on the laundromat bench, laughing.',
    '{name} trying to put Dad’s hat in the washing machine.',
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
      ask: 'How should {name} and Dad go to the bakery: hop like bunnies, or tiptoe like detectives?',
      options: [
        {
          icon: '🐇',
          label: 'Hop like bunnies',
          line: '{name} and Dad hop like bunnies all the way down the street.',
        },
        {
          icon: '🕵️',
          label: 'Tiptoe like detectives',
          line: '{name} and Dad tiptoe like detectives all the way down the street.',
        },
      ],
    },
    {
      afterPage: 6,
      ask: 'How can {name} help Dad understand: spin around, or point and shout?',
      options: [
        {
          icon: '🌀',
          label: 'Spin around',
          line: '{name} spins round and round and round, as fast as can be.',
        },
        {
          icon: '👉',
          label: 'Point and shout',
          line: '{name} points back down the street and shouts, “THERE!”',
        },
      ],
    },
  ],
} satisfies StarterStory;
