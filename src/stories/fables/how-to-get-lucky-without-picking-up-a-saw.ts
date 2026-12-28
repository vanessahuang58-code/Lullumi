import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Measure, {name}! Measure!',
  'A lucky statue!',
  'Polish. Drip!',
  '“Please, luck!” Quack!',
  'Measure the duck.',
  'Presents! One button.',
  'Sing loudly! Drip.',
  '{name} sees letters.',
  'Stomp, stomp! CRASH!',
  'Coins! A note!',
  '“I made it!”',
  '“That’s ME!”',
  'Measure ONCE. Saw!',
  'A boat! Quack!',
  'Make something, {name}!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'This is Ludmila. She’s a beaver who makes things out of wood. {name} helps her. She measures everything two times!',
  'She wants to be lucky, so people will buy things from her. Step 1: find a lucky statue. Here it is!',
  'Step 2: make it shiny. Drip! Water comes in through a hole in the roof. She still hasn’t fixed it.',
  'Step 3: ask the statue for work. “Please?” Quack! In comes a duck. “Can you make me a boat?” she asks.',
  'Ludmila measures the duck. Then she does it again. And again! She doesn’t make a boat. The duck just waits.',
  'Step 4: give the statue some presents. Did it work? She looks in her money tin. There’s just one button in it.',
  'Step 5: sing to the statue. La-la-LAAA! It doesn’t help. And more water drips from the roof.',
  'Step 6: ask {name} to try. {name} looks at the statue. There are two little letters on it. L.C.',
  'Step 7: get mad. Stomp! Ludmila trips on her measuring tape. She bumps into the shelf. CRASH!',
  'The statue falls down and breaks open. There are gold coins inside! There’s a note too!',
  '{name} reads it. “I made this statue all by myself. I didn’t measure at all! Stop asking for luck. Start making things!”',
  'It says, “Love, Ludmila, age seven.” “L.C.! That’s ME!” says Ludmila. “I made it when I was little!”',
  'Step 8: measure ONE time. Then get to work! Saw, saw! She fixes the hole in the roof.',
  'She makes the boat for the duck. She makes more and more things. Now her money tin is full!',
  'So how do you get lucky? {name} knows now. Don’t wait for luck. Pick up your tools!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'How to Get Lucky, a guide by Ludmila Chiptooth, beaver carpenter. Helper: {name}. Ludmila measures everything twice. Then again.',
  'Step 1: Find a lucky statue. Ludmila has the Star Courier, a wooden runner with winged boots. She measures it twice.',
  'Step 2: Polish it. Drip! The roof leaks on Ludmila’s nose. She hasn’t fixed it. She’s still measuring the hole.',
  'Step 3: Ask it nicely. “Please, Star Courier, send me work!” In waddles Mrs Paddlesworth the duck. “I need a boat!”',
  'Ludmila measures the duck. Then her feet. Then her shadow. Then all of it again. Mrs Paddlesworth sits down to wait.',
  'Step 4: Give it presents: a cushion and a willow twig. The money tin still holds one button.',
  'Step 5: Sing to it. Ludmila sings very loudly. The neighbours shut their windows. The bucket under the leak fills up.',
  'Step 6: Ask a helper to ask too. {name} leans in and spots tiny letters on the dusty base: L.C.',
  'Step 7: When nothing works, stomp. “Useless lump of luck!” Ludmila stomps. Her measuring tape tangles her feet. Wobble. CRASH!',
  'The Star Courier tumbles off the shelf and splits in two. Out spill seven gold coins and a curled-up note.',
  'Step 8, NOT in the plan: read the note. {name} reads, “Dear grown-up me, I carved this myself. I didn’t measure once!”',
  '“Here’s my pocket money. Stop asking and start making! Love, Ludmila, age seven.” Ludmila’s whiskers wobble. “L.C. That’s ME!”',
  'Step 9: Pick up your saw. Measure ONCE. “Once!” calls {name}. Rasp, rasp! The roof is fixed by lunchtime.',
  'By teatime, Mrs Paddlesworth has a boat. Soon the money tin is full, and not from luck. From work!',
  'The coins go back inside the glued statue with a new note: “Keep making!” How to get lucky? Pick up your tools, {name}!',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'How to Get Lucky (Without Picking Up a Saw), a guide by Ludmila Chiptooth, beaver carpenter of Rattlebridge Wharf. Helper: {name}. Warning: Ludmila measures everything twice, then once more.',
  'Step 1: Find a lucky statue. Ludmila has the Star Courier, a little wooden runner with winged boots, found in her attic. Everyone says it brings luck. She measures it. Twice.',
  'Step 2: Polish it until it shines. Drip! The workshop roof leaks right onto Ludmila’s nose. She hasn’t fixed it yet. She is still measuring the hole.',
  'Step 3: Ask it nicely. “Please, Star Courier, send me lots of work!” The door creaks. In waddles Mrs Paddlesworth the duck. “I need a boat, please. A small one.”',
  'Ludmila measures the duck. Then her feet. Then her shadow. Then all of it again, just to be sure. Mrs Paddlesworth sits down on a stool to wait. And wait.',
  'Step 4: Give it presents. Ludmila gives the statue a cushion, a fresh willow twig and a pat on the head. She checks the money tin. One button.',
  'Step 5: Sing to it. Ludmila sings a lucky song, very loudly. The neighbours shut their windows. The bucket under the leak fills right up to the top.',
  'Step 6: Ask a helper to ask as well. {name} leans in close to the statue and spots something on its dusty base: two tiny scratched letters, L.C.',
  'Step 7: When nothing works, stomp. “You useless lump of luck!” Ludmila stomps around the workshop. Her measuring tape tangles round her feet. Wobble, wobble… CRASH!',
  'The shelf shakes. The Star Courier tumbles down and splits in two. Out spill seven shiny gold coins and a curled-up note. Ludmila stares. That was NOT a step.',
  'Step 8, which is NOT in the plan: read the note. {name} reads it out loud. “Dear grown-up me, I carved this all by myself, and I didn’t measure once!”',
  '“Here is my pocket money for a rainy day. Now stop asking and start making! Love, Ludmila, age seven.” Ludmila’s whiskers wobble. “L.C.… That’s ME!”',
  'Step 9: Pick up your saw. Measure ONCE. “Once!” calls {name}. Rasp, rasp, tap, tap! The roof is fixed by lunchtime. The drip stops.',
  'By teatime, Mrs Paddlesworth paddles away in a neat little boat. The word spreads. Soon the money tin is full, and not from luck. From work!',
  'Ludmila glues the Star Courier back together with the coins inside and a new note: “Dear old me, keep making!” How to get lucky? {name} knows. Pick up your tools.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'How to Get Lucky (Without Picking Up a Saw), a guide by Ludmila Chiptooth, beaver carpenter of Rattlebridge Wharf. Helper: {name}. Warning: Ludmila measures everything twice, then once more, then once more for luck.',
  'Step 1: Find a lucky statue. Ludmila has the Star Courier, a little wooden runner with winged boots, found long ago in her attic. Everyone on the wharf says it brings luck. She measures it. Twice.',
  'Step 2: Polish it until it shines. Drip! The workshop roof leaks right onto Ludmila’s nose. She hasn’t fixed it yet, because she is still measuring the hole. It is very well measured.',
  'Step 3: Ask it nicely. “Please, Star Courier, send me lots of work!” The door creaks. In waddles Mrs Paddlesworth the duck, in a spotty raincoat. “I need a boat, please. A small one.”',
  'Ludmila measures the duck. Then her feet. Then her shadow. Then all of it again, just to be quite sure. Mrs Paddlesworth sits down on a stool to wait. And wait. And wait.',
  'Step 4: Give it presents. Ludmila gives the statue a cushion, a fresh willow twig and a polite pat on the head. Then she checks the money tin. One button. Not even a nice one.',
  'Step 5: Sing to it. Ludmila sings a lucky song, very loudly and very wobbly. The neighbours shut their windows. The bucket under the leak fills right up to the top.',
  'Step 6: Ask a helper to ask as well. {name} leans in close to the statue and spots something on its dusty base: two tiny letters, scratched in wobbly writing. L.C.',
  'Step 7: When nothing works, stomp. “You useless lump of luck!” Ludmila stomps around the workshop in a grump. Her measuring tape tangles round her feet. Wobble, wobble… CRASH!',
  'The shelf shakes. The Star Courier tumbles down and splits neatly in two. Out spill seven shiny gold coins and a curled-up note. Ludmila stares. That was definitely NOT one of the steps.',
  'Step 8, which is NOT in the plan: read the note. {name} unrolls it and reads it out loud. “Dear grown-up me, I carved this all by myself, and I didn’t measure even once!”',
  '“Here is my pocket money for a rainy day. Now stop asking and start making! Love, Ludmila, age seven.” Ludmila’s whiskers wobble. “L.C.… Ludmila Chiptooth. That’s ME!”',
  'Step 9: Pick up your saw. Measure ONCE. “Once!” calls {name}, very firmly. Rasp, rasp, tap, tap! The roof is fixed by lunchtime, and the drip stops for good.',
  'By teatime, Mrs Paddlesworth paddles proudly away in a neat little boat. The word spreads along the wharf. Soon the money tin is full, and not from luck. From work!',
  'Ludmila glues the Star Courier back together, with the coins inside and a new note: “Dear old me, keep making!” So, how do you get lucky? {name} knows. Pick up your tools.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'How to Get Lucky (Without Picking Up a Saw), a guide by Ludmila Chiptooth, beaver carpenter of Rattlebridge Wharf. Helper: {name}. Warning: Ludmila measures everything twice, then once more, then once more for luck. She has not cut anything in weeks.',
  'Step 1: Find a lucky statue. Ludmila has the Star Courier, a little wooden runner with winged boots and a star-shaped letter, found long ago in her attic. Everyone on the wharf says it brings luck. She measures it. Twice.',
  'Step 2: Polish it until it shines. Drip! The workshop roof leaks right onto Ludmila’s nose. She hasn’t fixed it yet, because she is still measuring the hole. It is a very, very well measured hole.',
  'Step 3: Ask it nicely. “Please, Star Courier, send me lots and lots of work!” The door creaks. In waddles Mrs Paddlesworth the duck, in a spotty raincoat. “I need a boat, please. Only a small one.”',
  'Ludmila measures the duck. Then her feet. Then her shadow. Then all of it again, just to be absolutely sure. Mrs Paddlesworth sits down on a stool to wait. And wait. And wait. She begins to knit.',
  'Step 4: Give it presents. Ludmila gives the statue a cushion, a fresh willow twig and a polite pat on the head. Then she peeks into the money tin. One button. Not even a nice button.',
  'Step 5: Sing to it. Ludmila sings a lucky song, very loudly and extremely wobbly. All along the wharf, the neighbours shut their windows. The bucket under the leak fills right up to the brim.',
  'Step 6: Ask a helper to ask as well. {name} leans in close to the statue, ready to ask, and spots something on its dusty base: two tiny letters, scratched in wobbly writing. L.C.',
  'Step 7: When nothing works, stomp. “You useless lump of luck!” Ludmila stomps around the workshop in a terrific grump. Her long measuring tape tangles round and round her feet. Wobble, wobble… CRASH!',
  'The shelf shakes. The Star Courier tumbles down and splits neatly in two. Out spill seven shiny gold coins and a curled-up note. Ludmila stares at them. That was definitely NOT one of the steps.',
  'Step 8, which is NOT in the plan: read the note. {name} carefully unrolls it and reads it out loud. “Dear grown-up me, I carved this all by myself, with my own teeth, and I didn’t measure even once!”',
  '“Here is my pocket money for a rainy day. Now stop asking and start making! Love, Ludmila, age seven.” Ludmila’s whiskers wobble. “L.C.… Ludmila Chiptooth. I made the lucky statue. That’s ME!”',
  'Step 9: Pick up your saw. Measure ONCE. “Once!” calls {name}, very firmly. Rasp, rasp, tap, tap! The roof is fixed by lunchtime, and the drip stops for good. The bucket finally gets a rest.',
  'By teatime, Mrs Paddlesworth paddles proudly away in a neat little boat, still knitting. The word spreads along the wharf. Soon the money tin is full to the lid, and not from luck. From work!',
  'Ludmila glues the Star Courier back together, with the coins inside and a brand-new note: “Dear old me, keep making!” So, how do you get lucky? {name} knows the only step. Pick up your tools.',
];

export default {
  id: 'how-to-get-lucky-without-picking-up-a-saw',
  title: 'How to Get Lucky Without Picking Up a Saw',
  mood: 'daytime',
  genre: 'fablesEffort',
  voice: 'how-to',
  touches: ['grumpy-heart', 'oops-to-wow', 'talks-to-reader'],
  source: {
    tale: 'The Image of Mercury and the Carpenter',
    origin: 'Aesop’s Fables (Townsend no. 158)',
  },
  blurb:
    'Ludmila Chiptooth has a foolproof plan to get lucky: polish the lucky statue, ask it nicely, sing to it… anything but pick up a saw. Then {name} spots two tiny letters on its base, and the statue has a surprise inside.',
  lesson: 'Wishing won’t build it. Your own hands (and paws) will.',
  artStyle:
    'Warm cut-paper collage with wood-grain papers, pencil-ruler lines and little hand-lettered step labels on torn notebook strips, like a carpenter’s scrapbook. Palette: honey pine, sawdust cream, rain-cloud blue-grey, a pop of tomato red for the measuring tape and duck’s spots. Rattlebridge Wharf is a row of crooked wooden workshops on stilts over a slow river, with a crescent moon visible even by day. Ludmila Chiptooth is a plump chestnut-brown beaver with big orange front teeth, a flat paddle tail with a ruler pattern drawn on it in chalk, and a long red measuring tape always looped around her neck and trailing behind her (it tangles in every scene it can). The Star Courier is a foot-tall wooden statue of a cheerful running figure with little winged boots and a star-shaped letter in one hand, honey-coloured and a bit dusty, with tiny scratched letters L.C. on its base. Mrs Paddlesworth is a white duck in a yellow raincoat with red spots, who brings knitting from page 5 on. A tin bucket under the roof leak fills a little more on every page until page 13.',
  scenes: [
    'Ludmila’s cluttered workshop on Rattlebridge Wharf: Ludmila measuring a single plank for the third time, the child holding the other end of the tape; a hand-lettered title strip.',
    'Ludmila lifting the dusty Star Courier statue off a high shelf, measuring it with her red tape; label STEP 1.',
    'Ludmila polishing the statue with a cloth while a drip from the roof lands on her nose; she is measuring the hole above with her other paw; a bucket on the floor.',
    'Ludmila with paws together asking the statue; the door creaking open and Mrs Paddlesworth the duck waddling in.',
    'Ludmila measuring the duck’s feet and then her shadow on the floor, tape everywhere; Mrs Paddlesworth sitting on a stool looking at a clock.',
    'The statue on a cushion with a willow twig; Ludmila tipping the money tin to show a single button; the bucket half full.',
    'Ludmila singing with her mouth wide open; neighbours’ windows slamming along the wharf; the bucket nearly full; the duck knitting.',
    'Close-up: the child peering at the statue’s base, finding two tiny scratched letters, L.C.',
    'Ludmila stomping in a grump, tangled in her red tape, wobbling; the shelf shaking.',
    'The Star Courier split in two on the floor, seven gold coins rolling out and a curled note; Ludmila staring, mouth open.',
    'The child unrolling the note and reading aloud; a childish crayon-style drawing of a little beaver on the note.',
    'Ludmila holding the note, whiskers wobbling, pointing at herself; a small framed photo of young Ludmila on the wall behind her.',
    'Ludmila sawing on the roof in the sunshine, the child calling ONCE; the drip has stopped; label STEP 9.',
    'Mrs Paddlesworth paddling away in a neat little red boat, still knitting; a queue of animals at the workshop door; the money tin full.',
    'The glued statue back on the shelf with a new note tucked inside; Ludmila and the child each holding a tool; a final hand-lettered strip with the only step.',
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
      ask: 'What present should {name} help give the lucky statue: a soft cushion, or a shiny willow twig?',
      options: [
        {
          icon: '🛋️',
          label: 'A soft cushion',
          line: 'The cushion goes under the statue, very comfy.',
        },
        {
          icon: '🌿',
          label: 'A willow twig',
          line: 'The willow twig goes next to the statue, very green.',
        },
      ],
    },
    {
      afterPage: 12,
      ask: 'What should {name} hold for Ludmila’s first real job: the measuring tape, or the box of nails?',
      options: [
        {
          icon: '📏',
          label: 'The measuring tape',
          line: 'The measuring tape is ready.',
        },
        {
          icon: '🔩',
          label: 'The box of nails',
          line: 'The box of nails is ready.',
        },
      ],
    },
  ],
} satisfies StarterStory;
