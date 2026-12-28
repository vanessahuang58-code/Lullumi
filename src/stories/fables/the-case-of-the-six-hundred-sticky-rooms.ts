import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'DO NOT LICK.',
  '“Ours!” —Drones',
  '“No. Ours!” —Bees',
  '“Mine… zzz.”',
  'Dear Judge: Help!',
  '“Bother.” —Judge',
  'Who made it?',
  'Six sides! —{name}',
  '“Build one. Both!”',
  '“Yes!” Buzz, buzz.',
  '“Um… nap first.”',
  'A waffle. Hm.',
  '“Bees win.” —Judge',
  '“Sorry.” —Drones',
  '“Come and bake!”',
  'Honey waffles! Yum, {name}!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'A SIGN: Look at our new honeycomb! Bees make these little rooms out of wax, and fill them with honey. Do not lick! From the Bees.',
  'Dear Bees, That honeycomb is OURS! We made it. We’re lying down now. From the Drones. (Drones are bees who don’t work.)',
  'Dear Drones, No, you didn’t! WE made it, one little room at a time. From the Bees. We’re busy!',
  'Dear Bees, I sat on the cart when you brought the honey home. So it’s all mine… zzz. From Lord Dozewell, a drone.',
  'Dear Judge, Please help us! The drones say our honeycomb is theirs. {name} is bringing you this letter. From the Bees.',
  'To all of you: Come and see me at noon. I’ll say who is right. And no buzzing! From the Judge. I’m grumpy.',
  '{name} writes it all down. The bees say, “It’s ours.” The drones say, “It’s ours.” The Judge says, “Oh, bother.”',
  'Dear Judge, I looked at the honeycomb. Each little room has six sides! That’s hard to make. Who can do it? From {name}.',
  'To all of you: Bees, make a new honeycomb. Drones, you make one too! Then we’ll see who can do it. From the Judge.',
  'Dear Judge, Yes! We’ll start right now. We’ll be done by Thursday! From the Bees.',
  'Dear Judge, We can’t do it today. It’s too sunny. And it’s time for our nap. From the Drones.',
  'A LABEL: Here’s our honeycomb! From the Drones. A NOTE from {name}: I looked at it. It’s just a waffle with jam!',
  'To all of you: The honeycomb belongs to the bees! They can make one, and the drones can’t. From the Judge.',
  'Dear Bees, We’re sorry. We didn’t make your honeycomb. We don’t know how! But I can make waffles. From Lord Dozewell.',
  'Dear Drones, That’s okay! You can make waffles, and we’ll bring the honey. {name} can taste them! From the Bees.',
  'A NEW SIGN: Waffles with honey! {name} says they’re so good. A NOTE from the Judge: Please send me six!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'SIGN ON THE CROOKEDY OAK: New honeycomb finished! 1. Do not lick. 2. See rule 1. From Hexalina Thrumble and all the bees.',
  'Dear Bees, What a fine honeycomb. It is ours. We drones made it. I was lying beside it all day. Yours reclining, Lord Dozewell.',
  'Dear Lord Dozewell, 1. No. 2. We made it, room by room. 3. See number 1. Yours busily, Hexalina Thrumble.',
  'Dear Bees, I also sat on the honey cart all the way home. See how fast it went! So the honey is mi… zzz.',
  'Dear Judge Stingleby, Please help. The drones say our honeycomb is theirs. {name} is bringing you this letter. Yours busily, Hexalina.',
  'To Bees AND Drones: I am busy with my crossword. Very well. Court at noon. No buzzing. Irritably, Judge Stingleby.',
  'COURT NOTES by {name}: The bees say, “Ours.” The drones say, “Ours.” Lord Dozewell fell asleep. The Judge said, “Bother.”',
  'Dear Judge, I looked closely. Every little room in the honeycomb has six sides. Who can build that? From {name}.',
  'COURT ORDER: Six sides! Ha! Bees and drones will each build a new honeycomb by Friday. Then we will see. The Judge.',
  'Dear Judge, Yes! Our plan: 1. Wax. 2. Six sides. 3. Honey. 4. Tidy up. Done by Thursday. Yours busily, Hexalina.',
  'Dear Judge, Alas, we cannot build today. Our wax is at the cleaner’s. Also it is nap time. Yours reclining, Lord Dozewell.',
  'LABEL: One honeycomb, by the Drones. Do not look closely. NOTE from {name}: I looked closely. It is a waffle with jam.',
  'VERDICT: The honeycomb belongs to the bees. They said they could build it, and they did. A waffle is not a honeycomb. The Judge.',
  'Dear Bees, We are sorry. We did not make your honeycomb. We cannot build. But I can make waffles. Yours, sitting up, Dozewell.',
  'Dear Dozewell, Sorry accepted. You bake waffles. We bring honey. Start Monday. {name} will taste. Yours busily, Hexalina.',
  'NEW SIGN: Honey Waffles! Tasted by {name}. Closed for naps. POSTCARD from the Judge: Do not send me any. P.S. Send six.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'SIGN ON THE CROOKEDY OAK: New honeycomb finished today! Six hundred rooms. 1. Do not lick. 2. Do not lean. 3. See rule 1. By order of Hexalina Thrumble, Forebee, and 412 others.',
  'Dear Bees, What a splendid honeycomb. It is ours. We drones made it. I remember clearly, for I was lying beside it the whole time. Yours reclining, Lord Dozewell Buzzington.',
  'Dear Lord Dozewell, 1. No. 2. We made it, room by room. I have the lists to show it. 3. Please see number 1. Yours busily, Hexalina Thrumble, Forebee.',
  'Dear Bees, I also sat on the honey cart all the way home from the clover field. How fast it rolled! That was my doing. So the honey is mine as we… zzz.',
  'Dear Judge Stingleby, Please help. 1. The drones say our honeycomb is theirs. 2. It is not. We are sending this by {name}, who is fast and does not nap. Yours busily, Hexalina.',
  'To the Bees AND the Drones: I am doing a crossword and I do not like fuss. Very well. Court at noon. No buzzing. Irritably, Judge Stingleby. P.S. A shape with six sides, seven letters?',
  'COURT NOTES by {name}, Court Helper: The bees say, “Ours.” The drones say, “Ours.” Both are stripy and very sure. Lord Dozewell fell asleep twice. The Judge said, “Bother.”',
  'Dear Judge, I looked at the honeycomb up close. Every tiny room has six sides, all the same. Who can build that? From {name}. P.S. Your crossword answer is HEXAGON.',
  'COURT ORDER: HEXAGON. Ha! Each side will build one new honeycomb, here in court, by Friday. Whoever can make six-sided rooms made the first one. Less irritably, the Judge. P.S. Thank you, {name}.',
  'Dear Judge, Yes! Plan: 1. Make wax. 2. Build rooms, six sides each. 3. Fill with honey. 4. Tidy up. We can be done by Thursday. Yours very busily, Hexalina and 412 others.',
  'Dear Judge, Alas! We would love to build, but our wax is at the cleaner’s. Also it is too sunny. Also Friday is my nap. Yours reclining, Lord Dozewell.',
  'PARCEL LABEL: One honeycomb, made by the Drones. Please do not look closely. NOTE from {name}: Judge, I looked closely. It is a waffle with jam in the holes. The holes are square.',
  'THE VERDICT: The honeycomb belongs to the bees. They said they could build it, and then they did. A waffle is not a honeycomb. Doing a thing shows the truth. Judge Stingleby. P.S. I ate the waffle.',
  'Dear Bees, We are sorry. We said we made your honeycomb. We only lay near it. The truth is, we cannot build. I can make waffles, though. Yours, sitting up, Dozewell.',
  'Dear Dozewell, Sorry accepted. Now, a job. 1. You bake waffles. 2. We bring honey. 3. Start Monday. 4. Nap break at two. {name} will be Chief Taster. Yours busily, Hexalina.',
  'NEW SIGN ON THE CROOKEDY OAK: Honey Waffles! Baked by drones, filled by bees, tasted by {name}. Closed for naps. POSTCARD from the Judge: Do NOT send me any. P.S. Send six.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'SIGN ON THE CROOKEDY OAK: New honeycomb finished today! Six hundred rooms, all full. 1. Do not lick. 2. Do not lean. 3. See rule 1. By order of Hexalina Thrumble, Forebee, and 412 others. Thank you, {name}, for holding the ladder.',
  'Dear Bees, What a splendid honeycomb. It is ours. We drones made it. I remember it clearly, for I was lying right beside it the whole time. Kindly leave it by my hammock. Yours reclining, Lord Dozewell Buzzington.',
  'Dear Lord Dozewell, 1. No. 2. We made it, room by room, and I have the plans and the lists to show it. 3. Please see number 1. Yours busily, Hexalina Thrumble, Forebee. P.S. Lying beside a thing is not building it.',
  'Dear Bees, I must also point out that I sat on the honey cart all the way home from the clover field. How fast it rolled! That was my doing. So the honey is mine as well. I would write more, but… zzz.',
  'Dear Judge Stingleby, Please help. 1. The drones say our honeycomb is theirs. 2. It is not. 3. They are lying on it. We are sending this by {name}, who is fast and does not nap. Yours busily, Hexalina Thrumble.',
  'To the Bees AND the Drones: I am in the middle of a crossword and I do not like fuss. Very well. Court at noon, in the hollow log. No buzzing. Irritably, Judge Prunella Stingleby. P.S. A shape with six sides, seven letters?',
  'COURT NOTES by {name}, Court Helper: The bees say, “Ours.” The drones say, “Ours.” Both sides are stripy and fuzzy and very sure. Lord Dozewell fell asleep twice. The Judge’s wig slid over one eye. She said, “Bother.”',
  'Dear Judge, I looked at the honeycomb up close, with your magnifying glass. Every tiny room has six sides, all exactly the same. Whoever built it must be very good at that. From {name}. P.S. Your crossword answer is HEXAGON.',
  'COURT ORDER: HEXAGON. Of course. Ha! Each side will build one new honeycomb, here in my court, by Friday. Whoever can make six-sided rooms like these made the first one. Slightly less irritably, Judge Stingleby. P.S. Thank you, {name}.',
  'Dear Judge, Yes! Plan attached. 1. Make wax. 2. Build rooms, six sides each. 3. Fill with honey. 4. Tidy up. We can be done by Thursday, or Tuesday if we skip lunch. We never skip lunch. Yours very busily, Hexalina.',
  'Dear Judge, Alas! We drones would adore to build a honeycomb, but our wax is at the cleaner’s. Also it is too sunny. Also Friday is my nap. Could the test be lying down instead? Yours reclining, Lord Dozewell.',
  'PARCEL LABEL: One (1) honeycomb, made by the Drones. Please do not look closely. NOTE ON TOP, from {name}: Judge, I looked closely. It is a waffle with jam in the holes. The holes are square. It smells very nice.',
  'THE VERDICT: The honeycomb belongs to the bees. They said they could build it, and then they did. A waffle is not a honeycomb. Saying is easy; doing shows the truth. Judge Stingleby. P.S. I ate the waffle. It was excellent.',
  'Dear Bees, We are sorry. We said we made your honeycomb. We only lay near it. And I did not push the honey cart; I sat on it. The truth is, we cannot build. I can make waffles, though. Yours, sitting up, Dozewell.',
  'Dear Dozewell, Sorry accepted. Now, a job. 1. You bake waffles. 2. We bring honey. 3. Start Monday, eight o’clock. 4. Fine, nine. 5. Nap break at two. {name} will be Chief Taster. Yours busily, Hexalina Thrumble.',
  'NEW SIGN ON THE CROOKEDY OAK: Honey Waffles! Baked by drones, filled by bees, tasted by {name}. Closed for naps. POSTCARD: Dear all, Do NOT send me any more honey waffles. Irritably, the Judge. P.S. Send six.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'SIGN ON THE CROOKEDY OAK: New honeycomb finished today! Six hundred rooms, all full, all sticky. 1. Do not lick. 2. Do not lean. 3. See rule 1. By order of Hexalina Thrumble, Forebee, and 412 others. Thank you to {name} for holding the ladder so nicely.',
  'Dear Bees, What a splendid honeycomb. It is ours. We drones made it. I remember it clearly, for I was lying right beside it the whole time, which is very tiring. Kindly leave it by my hammock. Yours reclining, Lord Dozewell Buzzington of the Lower Branch.',
  'Dear Lord Dozewell, 1. No. 2. We made it, room by room, and I have the plans, the lists and the lists of lists to show it. 3. Please see number 1. Yours busily, Hexalina Thrumble, Forebee. P.S. Lying beside a thing is not the same as building it.',
  'Dear Bees, I must also point out that I sat on the honey cart all the way home from the clover field. How fast it rolled! That was my doing. So the honey is mine as well. I would write more, but it is very nearly my na… zzz. Yours recl—',
  'Dear Judge Stingleby, Please help. 1. The drones say our honeycomb is theirs. 2. It is not. 3. They are lying on it. 4. In both ways. We are sending this by {name}, who is fast and does not nap. Yours busily, Hexalina Thrumble, Forebee.',
  'To the Bees AND the Drones: I am in the middle of a crossword and I do not like fuss. Very well. Court will be at noon, in the hollow log. Bring the honeycomb. No buzzing. Irritably, Judge Prunella Stingleby. P.S. A shape with six sides, seven letters. Anyone?',
  'COURT NOTES, written by {name}, Court Helper: The bees say, “Ours.” The drones say, “Ours.” Both sides are stripy and fuzzy and very sure. Lord Dozewell fell asleep twice. The Judge’s wig slid over one eye. She said, “Bother,” and went back to the crossword.',
  'Dear Judge, I looked at the honeycomb up close, with your magnifying glass (sorry, I borrowed it). Every tiny room has six sides, all exactly the same. Whoever built it must be very good at that. From {name}. P.S. Your crossword answer is HEXAGON.',
  'COURT ORDER: HEXAGON. Of course. Ha! Listen, all of you. Each side will build one new honeycomb, here in my court, by Friday. Whoever can make six-sided rooms like these made the first one. Slightly less irritably, Judge P. Stingleby. P.S. Thank you, {name}.',
  'Dear Judge, Yes! Plan attached. 1. Make wax. 2. Build rooms, six sides each. 3. Fill with honey. 4. Tidy up. 5. Check list. We can be done by Thursday, or Tuesday if we skip lunch. We never skip lunch. Yours very busily, Hexalina Thrumble and 412 others.',
  'Dear Judge, Alas! We drones would adore to build a honeycomb, but our wax is at the cleaner’s. Also it is too sunny. Also Friday is my nap. Also Thursday. Could the test be lying down instead? We are superb at it. Yours reclining, Lord Dozewell.',
  'PARCEL LABEL: One (1) honeycomb, made by the Drones, all by ourselves. Please do not look closely. NOTE STUCK ON TOP, from {name}: Judge, I looked closely. It is a waffle with jam in the holes. The holes are square. It does smell very nice.',
  'THE VERDICT: The honeycomb belongs to the bees. They said they could build it, and then they did. A waffle is not a honeycomb. Saying you did a thing is easy; doing it shows the truth. Judge P. Stingleby. P.S. I ate the waffle. It was excellent. That is not the point.',
  'Dear Bees, We are sorry. We said we made your honeycomb. We only lay near it. I also did not push the honey cart; I sat on it, and it was heavier because of me. The truth is, we cannot build. I can make waffles, though. Yours, sitting up, Dozewell.',
  'Dear Dozewell, Sorry accepted. Now, a job. 1. You bake waffles. 2. We bring honey. 3. Start Monday, eight o’clock. 4. Fine, nine. 5. Nap break at two. {name} has agreed to be Chief Taster. Yours busily (and a bit hungrily), Hexalina Thrumble.',
  'NEW SIGN ON THE CROOKEDY OAK: Honey Waffles! Baked by drones, filled by bees, tasted by {name}. Closed for naps. POSTCARD: Dear all, Do NOT send me any more honey waffles. I mean it. Irritably, the Judge. P.S. Send six. P.P.S. Seven.',
];

export default {
  id: 'the-case-of-the-six-hundred-sticky-rooms',
  title: 'The Case of the Six Hundred Sticky Rooms',
  mood: 'daytime',
  genre: 'fablesTruth',
  voice: 'letters',
  touches: ['grumpy-heart', 'silly-food'],
  source: { tale: 'The Bees, the Drones and the Wasp Judge', origin: 'Phaedrus' },
  blurb:
    'The bees built the honeycomb. The drones say THEY did (they were lying right next to it). It takes a stack of very cross letters, a grumpy wasp judge with a crossword, a suspicious waffle and {name} with a magnifying glass to sort it out.',
  lesson: 'Saying you did something is easy. What you can really do shows the truth.',
  artStyle:
    'Playful mixed-media collage that looks like a scrapbook of real post: every spread is a letter, sign, label or postcard on its own paper (lined yellow list paper for the bees, creased lavender notepaper with a tea ring for the drones, stiff cream court paper with a red wax seal for the judge, torn brown parcel paper, a child’s crayon notes), with ink-and-watercolor characters peeking round the edges. Palette of honey gold, lavender, leaf green and ink blue. Hexalina Thrumble is a small tidy bee in a tiny yellow hard hat with a clipboard and a pencil behind one feeler. Lord Dozewell Buzzington is a large fluffy drone in a purple velvet dressing gown and slippers on all six feet, nearly always in a hammock with his eyes half shut. Judge Prunella Stingleby is a thin, sharp-waisted wasp with spectacles on a chain and a huge curly white wig that keeps sliding over one eye, always holding a crossword and a stubby pencil. The honeycomb glows amber with neat six-sided rooms. Each letter has a small round stamp reading DELIVERED and a doodle of the child running with a satchel. Bright, witty and warm.',
  scenes: [
    'A hand-lettered sign nailed to a crooked oak beside a glowing honeycomb; a tidy bee in a yellow hard hat ticking a clipboard; the child steadying a tiny ladder.',
    'A lavender letter with a tea ring; behind it a fluffy drone in a velvet dressing gown lounging in a hammock right next to the honeycomb.',
    'A numbered list on yellow lined paper; the bee in the hard hat pointing firmly at number 1 with her pencil.',
    'A lavender letter whose writing slides off the page into a long squiggle; the drone asleep on top of a little honey cart that four bees are pushing.',
    'A neat yellow letter being tucked into a satchel; the child setting off at a run with a line of bees waving.',
    'Stiff cream court paper with a red wax seal; a wasp judge in a sliding white wig frowning over a crossword with one row of seven empty boxes.',
    'The child’s crayon court notes with doodles: bees on one side, drones on the other, one drone snoring, the judge’s wig over one eye.',
    'A crayon note with a drawing of six-sided rooms; the child peering at the honeycomb through a big magnifying glass.',
    'A court order stamped twice; the crossword now filled in with HEXAGON; the judge almost smiling, wig straight for once.',
    'A long yellow plan with ticks and arrows; bees already busy building perfect six-sided rooms in the hollow log court.',
    'A lavender letter full of excuses, with a small drawing of wax at a dry cleaner’s; drones sunbathing in a row with tiny sunglasses.',
    'A brown paper parcel torn open to show a round waffle with jam in its square holes; the child’s sticky note stuck on top; a drone whistling and looking away.',
    'The verdict on cream paper with a big seal; the bees cheering; the judge with waffle crumbs on her chin and an empty plate.',
    'A neat lavender letter with no tea ring; the drone sitting up straight at a little desk, dressing gown buttoned, looking sorry.',
    'A yellow job offer with a numbered list; the bee and the drone shaking feelers; the child wearing a paper badge reading CHIEF TASTER.',
    'A new sign on the oak reading HONEY WAFFLES; drones in aprons flipping waffles, bees pouring honey, the child tasting; a postcard from the judge pinned up beside an order for six.',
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
      ask: 'How should {name} get the bees’ letter to the Judge: run all the way, or float there on a dandelion puff?',
      options: [
        {
          icon: '👟',
          label: 'Run all the way',
          line: '{name} runs the letter all the way to the hollow log. An answer comes back the same day.',
        },
        {
          icon: '🌬️',
          label: 'Float on a puff',
          line: '{name} floats the letter to the hollow log on a dandelion puff. An answer comes back the same day.',
        },
      ],
    },
    {
      afterPage: 15,
      ask: 'The first honey waffle is ready! How should {name} taste it: with berries on top, or with extra honey?',
      options: [
        {
          icon: '🫐',
          label: 'Berries on top',
          line: '{name} tastes one with berries on top. Ten out of ten. Up goes a new sign.',
        },
        {
          icon: '🍯',
          label: 'Extra honey',
          line: '{name} tastes one with extra honey. Ten out of ten. Up goes a new sign.',
        },
      ],
    },
  ],
} satisfies StarterStory;
