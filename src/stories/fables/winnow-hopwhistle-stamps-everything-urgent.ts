import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Dear Foxes: URGENT!',
  'Knock! Post, {name}!',
  '“We know you.”',
  '“WHAT?” Stamp, stamp!',
  'Small hares. Big eagles.',
  '“Dear Eagles: MOVE!”',
  '“NO.”',
  'Count it. Oh.',
  '{name} flips it. Oh!',
  '“Share?” No stamp!',
  'Mornings. Afternoons!',
  'LOVELY. THANK YOU.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  '“Dear Foxes, the eagles took our big rock! Please help us get it back. URGENT!” (That means hurry!) “From Winnow the hare.”',
  '{name} takes the letter to the two foxes. Winnow put her URGENT stamp on it eleven times!',
  '“Dear Winnow, we’d help you, but we know you, and we know the eagles too. From the foxes.”',
  '“What does that MEAN?” asks Winnow. She’s so mad that she stamps everything. She even stamps a carrot! URGENT! URGENT!',
  '“It means that hares are small, and eagles are big. If you fight with them, what will you lose? Think about it first!”',
  'But Winnow doesn’t think. She writes, “Dear Eagles, give back our rock! URGENT!” She asks {name} to take it up to them.',
  '{name} takes it all the way up to the eagles’ nest. They write back just one big word: “NO.”',
  'Now Winnow thinks about it. “If we fight, we can’t have picnics. We’ll all be mad all summer. Oh. That’s a lot to lose.”',
  '{name} turns the eagles’ letter over. There’s more on the back! “WE JUST SIT ON THE ROCK IN THE MORNING.”',
  '“Dear Eagles, we just have picnics after lunch. So we can share the rock!” And this time, she doesn’t use her stamp.',
  'They put a sign on the rock. The eagles can have it in the morning. The hares can have it after lunch!',
  'Now Winnow has a new stamp. It says LOVELY! And the eagles write her a new letter: “THANK YOU.”',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  '“Dear Foxes, the eagles have taken the Big Flat Rock! Please join our side and chase them off! URGENT!” Love, Winnow, Chief Hare.',
  '{name}, the hill’s postie, scoots the letter to the Fox Sisters. Winnow has stamped it URGENT eleven times. Even the envelope looks worried.',
  '“Dear Winnow, we would gladly help you, if we did not know who you are, and who you are quarrelling with.” Love, Mumbella and Flo.',
  '“WHAT does that MEAN?” Winnow stamps the letter, a carrot, a teacup and {name}’s post bag. URGENT! URGENT! URGENT!',
  '“It means: you are hares, small and quick. They are eagles, huge and loud. Count what a quarrel would cost first.”',
  '“Dear Eagles, give us back the Big Flat Rock at once! URGENT!” Winnow does not count anything first. Not one thing.',
  '{name} carries it up to the eagles’ nest. The reply is one giant page, with one giant word on it: “NO.”',
  'Now Winnow counts. Picnics: none. Ears: ruffled. Summer: cross. “Oh,” she says. “A quarrel costs rather a lot.”',
  'But {name} notices ink showing through the eagle’s letter. On the back, in giant letters: “WE ONLY SIT HERE IN THE MORNINGS.”',
  '“Dear Great-Aunt Brunhilde, we only picnic in the afternoons. Shall we share?” For once, Winnow does not stamp it.',
  'A new sign goes up on the rock: Mornings, eagles. Afternoons, hares. Evenings, the little moon. Nobody chases anybody.',
  'The foxes write: “Well counted!” Winnow gets a brand-new stamp. It says LOVELY. And the eagles reply: “THANK YOU.”',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  '“Dear Fox Sisters, the eagles have taken the Big Flat Rock on top of Moonbutton Hill! Please join our side and help us chase them off! URGENT!” Love, Winnow Hopwhistle, Chief Hare.',
  '{name}, the hill’s postie, scoots the letter round to Foxglove Steps. Winnow has stamped it URGENT eleven times. The sign on the door says: “Knock gently (Mumbella). Knock ONCE (Flo).”',
  '“Dear Winnow, we would gladly help you (happily! says Mumbella), if we did not know who you are, and who you are quarrelling with (think! says Flo). Love, the Fernsnout Sisters.”',
  '“WHAT does that MEAN?” writes Winnow. In a fluster, Winnow stamps the letter, a carrot, a teacup and {name}’s post bag. Then her own ear! URGENT! URGENT!',
  '“Dear Winnow, it means: you are hares, small and speedy. They are eagles, huge and loud, with a sky full of cousins. Count what a quarrel would cost before you start one.”',
  'Winnow does not count. She writes: “Dear Eagles, give us back the Big Flat Rock at once! URGENT!” Then she stamps it so hard that the table wobbles.',
  '{name} carries the letter all the way up to the eagles’ nest. Great-Aunt Brunhilde writes back with a quill as long as a broom. One giant page. One giant word: “NO.”',
  'Now Winnow does count. Picnics this summer: none. Ears: ruffled. Hares and eagles: cross, cross, cross. “Oh,” she says quietly. “A quarrel costs rather a lot.”',
  'Then {name} notices something. Ink is showing through the eagle’s letter. {name} turns it over. On the back, in giant letters: “WE ONLY SIT HERE IN THE MORNINGS. WHEN DO YOU PICNIC?”',
  '“Dear Great-Aunt Brunhilde, we only picnic in the afternoons! Shall we share the rock?” For the very first time, Winnow sends a letter without stamping it.',
  'A new sign goes up on the Big Flat Rock. Mornings: eagles, sunbathing. Afternoons: hares, picnicking. Evenings: the little moon, rolling by. Nobody needs to chase anybody.',
  'The foxes write: “Well counted!” (no brackets, for once). Winnow has a brand-new stamp, and it says LOVELY. And the eagles’ reply fills a whole page: “THANK YOU.”',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  '“Dear Fox Sisters, the eagles have taken the Big Flat Rock on top of Moonbutton Hill, the warmest picnic spot in the world! Please join our side and help us chase them off! URGENT!” Love, Winnow Hopwhistle, Chief Hare.',
  '{name}, the hill’s postie, scoots the letter round to Foxglove Steps. Winnow has stamped it URGENT eleven times, so the envelope looks very worried. The sign on the door says: “Knock gently (Mumbella). Knock ONCE (Flo).”',
  '“Dear Winnow, we would gladly help you (happily! says Mumbella), if we did not know exactly who you are, and exactly who you are quarrelling with (think about it! says Flo). Love, the Fernsnout Sisters.”',
  '“WHAT does that MEAN?” writes Winnow, in a terrible fluster. Stamp goes the letter. Stamp goes a carrot, a teacup and {name}’s post bag. Stamp goes her own left ear! URGENT! URGENT! URGENT! The whole warren is blue with ink.',
  '“Dear Winnow, it means: you are hares, small and speedy and good at hiding. They are eagles, huge and loud, with a sky full of cousins. Count what a quarrel would cost before you start one. (Properly! says Flo.)”',
  'Winnow does not count anything. She writes: “Dear Eagles, give us back the Big Flat Rock at once! URGENT!” Then she stamps it so hard that the table wobbles and a teacup hops onto the floor.',
  '{name} carries the letter all the way up to the eagles’ nest on Cragtop. Great-Aunt Brunhilde writes back with a quill as long as a broom. One giant page, with one giant word on it: “NO.”',
  'Now, at last, Winnow does count. Picnics this summer: none. Ears: ruffled. Hares and eagles: cross, cross, cross, until the leaves fall. “Oh,” she says, very quietly. “A quarrel costs rather a lot.”',
  'Then {name} notices something. Ink is showing through the eagle’s letter, like shadows. {name} turns the page over. On the back, in giant letters: “WE ONLY SIT HERE IN THE MORNINGS. WHEN DO YOU PICNIC?”',
  '“Dear Great-Aunt Brunhilde, we only picnic in the afternoons! Shall we share the rock?” For the very first time in her whole life, Winnow sends a letter without stamping it. Her paw twitches, but she is brave.',
  'A new sign goes up on the Big Flat Rock. Mornings: eagles, sunbathing with their wings out. Afternoons: hares, picnicking on carrot cake. Evenings: the little moon, rolling slowly by. Nobody needs to chase anybody at all.',
  'The foxes write: “Well counted, Winnow!” with no brackets, for once. Winnow has a brand-new stamp, and it says LOVELY. And Great-Aunt Brunhilde’s reply fills a whole page, front and back: “THANK YOU.”',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  '“Dear Fox Sisters, the eagles have taken the Big Flat Rock on top of Moonbutton Hill, the warmest picnic spot in the whole wide world! Please join our side and help us chase them off by teatime! URGENT!” Love, Winnow Hopwhistle, Chief Hare of Cloverdip Warren.',
  '{name}, the hill’s postie, scoots the letter round to Number Two, Foxglove Steps. Winnow has stamped it URGENT eleven times, so the envelope looks terribly worried. The sign on the door says: “Knock gently (Mumbella). Knock ONCE, and wipe your feet (Flo).”',
  '“Dear Winnow, we would gladly help you (happily! says Mumbella), if we did not know exactly who you are, and exactly who you are quarrelling with (do think about it! says Flo). With love and a little worry, the Fernsnout Sisters.”',
  '“WHAT does that MEAN?” writes Winnow, in a terrible fluster. Stamp goes the letter. Stamp goes a carrot, a teacup and {name}’s post bag. Stamp goes her own left ear! URGENT! URGENT! URGENT! By lunchtime, the whole warren is speckled blue with ink.',
  '“Dear Winnow, it means: you are hares, small and speedy and wonderful at hiding. They are eagles, enormous and loud, with a sky full of cousins. Please count what a quarrel would cost before you start one. (Properly, on paper! says Flo.)”',
  'Winnow does not count a single thing. She writes: “Dear Eagles, give us back the Big Flat Rock at once! URGENT!” Then she stamps it so hard that the table wobbles, the ink pot burps and a teacup hops onto the floor.',
  '{name} carries the letter all the way up to the eagles’ nest on Cragtop. Great-Aunt Brunhilde writes back with a quill as long as a broom, because she is very big and very loud. One giant page, with one giant word: “NO.”',
  'Now, at last, Winnow does count, properly, on paper. Picnics this summer: none. Ears: ruffled. Hares and eagles: cross, cross, cross, until the very last leaf falls. “Oh,” she says, in a small voice. “A quarrel costs rather a lot.”',
  'Then {name} notices something peculiar. Ink is showing through the eagle’s letter, like shadows. {name} turns the page over. There, in giant letters: “WE ONLY SIT HERE IN THE MORNINGS. WHEN DO YOU PICNIC?” Brunhilde had simply run out of room.',
  '“Dear Great-Aunt Brunhilde, we only picnic in the afternoons! Shall we share the rock?” For the very first time in her whole life, Winnow sends a letter without stamping it. Her paw twitches towards the stamp, so she sits on it, bravely.',
  'A new sign goes up on the Big Flat Rock. Mornings: eagles, sunbathing with their wings spread out like washing. Afternoons: hares, picnicking on carrot cake. Evenings: the little moon, rolling slowly by. Nobody needs to chase anybody, ever.',
  'The foxes write: “Well counted, Winnow!” with no brackets at all, for once. Winnow orders a brand-new stamp, and it says LOVELY. And Great-Aunt Brunhilde’s reply fills a whole page, front and back, in enormous, friendly letters: “THANK YOU.”',
];

export default {
  id: 'winnow-hopwhistle-stamps-everything-urgent',
  title: 'Winnow Hopwhistle Stamps Everything URGENT',
  mood: 'daytime',
  genre: 'fablesCareful',
  voice: 'letters',
  touches: ['grumpy-heart', 'oops-to-wow'],
  source: { tale: 'The Hares and the Foxes', origin: "Aesop's Fables (Townsend no. 183)" },
  blurb:
    'Winnow the hare stamps everything URGENT, even her own ear, so a squabble over a sunny rock turns into a Very Big Quarrel. Luckily {name} is the hill’s postie, and {name} thinks to turn the eagle’s letter over.',
  lesson: 'Before you start a quarrel, count what it will cost, and look for a kinder way.',
  artStyle:
    'Two-colour-plus risograph print look with grainy ink, slightly misaligned layers and real rubber-stamp textures: cobalt blue, tomato red and sunflower yellow on warm cream paper, with letters, envelopes and signs drawn as actual paper on every spread (torn edges, postmarks, inky thumbprints). Moonbutton Hill is a round green hill with a warm, flat grey rock on top, the warren of Cloverdip at its foot, the Fernsnout cottage on a crooked stair of steps covered in foxgloves, and the eagles’ nest on a tall crag called Cragtop; a little pale moon rolls low over the hill in the evenings. Winnow Hopwhistle is a lanky, long-eared brown hare in a red waistcoat, a round rubber stamp hanging on a string round her neck, both front paws permanently smudged cobalt blue; blue URGENT marks appear on more and more things on each spread (her carrot, her teacup, her own left ear). Mumbella and Flo Fernsnout are elderly twin fox sisters with silver whiskers: Mumbella round and smiley in a yellow cardigan, Flo thin and upright in a blue cardigan with her paws folded; they always appear side by side, writing one letter with two pens. Great-Aunt Brunhilde Cragsworth is a huge, fluffy golden eagle with a loud open beak and a quill as long as a broom; her letters are giant pages with two or three enormous words. The child is the hill’s postie with a red post bag and a little blue scooter. Dry, funny and warm: nobody is ever in danger.',
  scenes: [
    'Winnow at her burrow desk, stamping URGENT on a letter over and over; blue stamp marks on the desk, her lunch and a confused beetle.',
    'The child scooting up crooked Foxglove Steps with the red post bag; the door sign in two handwritings; the envelope with eleven URGENT stamps and a worried little face drawn on it.',
    'The foxes’ reply as a paper letter in two inks, Mumbella’s round writing and Flo’s spiky brackets; the twins peeping over it in their cardigans.',
    'Winnow flapping her ears in a fluster, stamping her carrot, teacup, ear and the child’s post bag; blue URGENT marks flying everywhere.',
    'A letter with a little diagram from the foxes: a small hare drawing next to a giant eagle drawing, and a list headed “What a quarrel costs”.',
    'Winnow stamping her cross letter so hard that the table bounces and a teacup hops off the edge.',
    'The child at the top of Cragtop holding up an enormous page that says only “NO.”, Brunhilde behind with her broom-sized quill.',
    'Winnow sitting quietly on a tree stump with a pencil and a long list: Picnics 0, Ears ruffled, Summer cross; her stamp lying still for once.',
    'The child holding the giant letter up to the sun so the ink shows through; then flipping it to reveal the back, covered in more giant words.',
    'Winnow writing a neat, unstamped letter, sitting on her own rubber stamp to stop herself using it, paw twitching.',
    'The Big Flat Rock with a painted wooden sign: eagles sunbathing with wings spread in the morning, hares on a carrot-cake picnic in the afternoon, the little moon rolling by at dusk.',
    'Three letters pinned up together: the foxes’ letter with no brackets, Winnow’s first LOVELY stamp, and Brunhilde’s giant two-sided THANK YOU; the child and Winnow grinning.',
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
      ask: 'How should {name} carry Winnow’s cross letter up to the eagles: climb the zigzag steps, or ride the creaky basket lift?',
      options: [
        {
          icon: '🪜',
          label: 'Zigzag steps',
          line: '{name} takes the zigzag steps, puffing all the way up.',
        },
        {
          icon: '🧺',
          label: 'Creaky basket lift',
          line: '{name} rides the creaky basket lift, swaying all the way up.',
        },
      ],
    },
    {
      afterPage: 9,
      ask: 'What should {name} tell Winnow to send the eagles: a neat timetable, or a picnic invitation?',
      options: [
        {
          icon: '🗓️',
          label: 'A neat timetable',
          line: '“Send a timetable!” says {name}. So Winnow writes one, very neatly.',
        },
        {
          icon: '🥕',
          label: 'A picnic invitation',
          line: '“Send an invitation!” says {name}. So Winnow writes one, with a carrot on top.',
        },
      ],
    },
  ],
} satisfies StarterStory;
