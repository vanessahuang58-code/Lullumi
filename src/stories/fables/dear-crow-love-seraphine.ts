import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  '“Dear Crow, I’m GLOSSY!”',
  '“BLACK IS FINE.”',
  '“P.S. So glossy!”',
  '“COLD IS COMING.”',
  '“Boring! Skip!”',
  '“please go soon.”',
  '“Brr! Soggy!”',
  '“Plain is warm!”',
  '“Sunshine! Miss you.”',
  '“SNOW. I AM WARM.”',
  '“Sorry, Crow.”',
  '“Come back in spring.”',
  '“I’m home!”',
  'Goodnight, {name}.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  '{name} finds a letter from a swallow. “Dear Crow, My feathers are blue and shiny. Yours are just black! Love, Seraphine.”',
  'The crow writes back in big letters. “DEAR SWALLOW, BLACK IS A GOOD COLOUR. FROM GRIMSHAW.”',
  '“Dear Crow, You should see my pretty tail! And I’m so shiny! Did I tell you I’m shiny? Love, Seraphine.”',
  '“DEAR SWALLOW, YOUR FEATHERS ARE FOR SUMMER. MINE ARE FOR WINTER. COLD IS COMING. FLY AWAY SOON!”',
  '“Dear Crow, I didn’t read the part about the weather. It was boring. I’ll stay and play a little more!”',
  'Oh no! She has to go now, or she’ll get cold! {name} helps Grimshaw write a kind, soft letter. “Please go soon.”',
  '“Dear Crow, I waited too long! It’s so cold, and my tail is all wet. Brr! You were right.”',
  '“A plain brown hen let me sleep next to her. Her plain feathers are so warm!”',
  '“Dear Crow, I got to the sunny place! It’s nice here. But I miss your letters.”',
  '“IT’S SNOWING HERE. BUT I’M WARM. My black feathers work very well. I look in {name}’s window every night.”',
  '“Dear Crow, I’m sorry I was mean about your feathers. They keep you warm all winter. They’re great feathers!”',
  '“Dear Seraphine, Your feathers are nice too. Please come back in the spring. I miss you.”',
  '“Dear Crow, I’m home! You wrote to me all winter. You’re my best friend!”',
  'There’s one last letter on the window. “Goodnight, {name}! Love, both of us.”',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'A note on {name}’s windowsill: “Dear Crow, my feathers are blue and SO glossy. Yours are just… black. Sorry! Love, Seraphine.”',
  '“DEAR SWALLOW. BLACK IS A PERFECTLY GOOD COLOUR. IT GOES WITH EVERYTHING. FROM GRIMSHAW.”',
  '“Dear Crow, my tail has two long points! Why do you write so SHOUTY? P.S. Glossy. P.P.S. Very glossy.”',
  '“DEAR SWALLOW. YOUR FEATHERS ARE FINE FOR SUMMER. MINE ARE FOR WINTER. ALSO: COLD IS COMING EARLY. FLY SOUTH SOON.”',
  '“Dear Crow, I skipped the boring, shouty weather bit. One more summer twirl, then I’ll go. Love, Seraphine.”',
  '{name} sees the skipped warning, and helps Grimshaw write in small, kind letters: “dear seraphine. please go soon. the cold is coming.”',
  'A soggy postcard: “Dear Crow, I left too late! Sleet on the Sixpenny Hills. Tail drippy. Not glossy. Brr.”',
  '“Dear Crow, a plain brown hen let me tuck in beside her. Plain feathers are VERY warm. Who knew?”',
  '“Dear Crow, I made it to the sunshine! Glossy again. But I keep thinking about your letters.”',
  '“DEAR SWALLOW. SNOW. I AM WARM. MY FEATHERS ARE DOING THEIR JOB. I sit by {name}’s window every night.”',
  '“Dear Crow, yours are winter feathers. Mine are summer feathers. Yours are braver. P.S. Sorry. P.P.S. Very sorry.”',
  '“dear seraphine. your feathers are very nice. in spring. come back in spring. from grimshaw (small letters, mostly).”',
  '“Dear Crow, I’m home! You stayed through all the cold. That’s the best kind of friend. P.S. Your black shines!”',
  'One last note on the windowsill: “Goodnight, {name}. Two birds, one branch, very sleepy. Love, Seraphine and Grimshaw.”',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'A note on {name}’s windowsill, between the barn and the old oak: “Dear Crow, my feathers are blue and SO glossy. Yours are just… black. Sorry! Love, Seraphine Swishtail.”',
  '“DEAR SWALLOW. BLACK IS A PERFECTLY GOOD COLOUR. IT GOES WITH EVERYTHING. IT DOES NOT SHOW THE MUD. FROM GRIMSHAW CROAKHAM.”',
  '“Dear Crow, today I twirled over the duck pond. My tail has two long points! Why do you write so SHOUTY? P.S. Glossy. P.P.S. Very glossy. P.P.P.S. I forget.”',
  '“DEAR SWALLOW. YOUR FEATHERS ARE FINE FOR SUMMER. MINE ARE FOR WINTER. ALSO: COLD IS COMING EARLY THIS YEAR. FLY SOUTH SOON. GRIMSHAW.”',
  '“Dear Crow, I skipped the boring, shouty weather bit. I only read the part about my feathers. One more summer twirl, then I’ll go. Love, Seraphine.”',
  '{name} sees the skipped warning, and helps Grimshaw write it again in small, kind letters: “dear seraphine. please go soon. the cold is coming. i would be sad if you got chilly.”',
  'A soggy postcard by Night Moth Post: “Dear Crow, I left too late! Sleet on the Sixpenny Hills. My tail is drippy. Not glossy at all. Brr, brr, brr.”',
  '“Dear Crow, a plain brown hen let me tuck in beside her in a barn. Her plain, thick feathers are VERY warm. Who knew? Love, a damp Seraphine.”',
  '“Dear Crow, I made it to the sunshine! Glossy again. But I keep thinking about your letters, even the shouty ones. P.S. Is it cold there?”',
  '“DEAR SWALLOW. SNOW. I AM WARM. MY FEATHERS ARE DOING THEIR JOB. I sit by {name}’s window every night so nobody is lonely.”',
  '“Dear Crow, yours are winter feathers. Mine are summer feathers. Yours are braver. P.S. Sorry I was rude. P.P.S. Very sorry. P.P.P.S. I remember this one.”',
  '“dear seraphine. your feathers are very nice. in spring. please come back in spring. from grimshaw (small letters, mostly. still a bit shouty inside).”',
  '“Dear Crow, I’m home! You stayed through all the cold, every single day. That’s the best kind of friend. P.S. Your black shines blue in the sun!”',
  'One last note, tucked under the window: “Goodnight, {name}. Two birds, one branch, both very sleepy. Love, Seraphine (glossily) and grimshaw (quietly).”',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'A note on {name}’s windowsill, halfway between the barn and the old oak: “Dear Crow, my feathers are blue and copper and SO glossy. Yours are just… black. Sorry! Love, Seraphine Swishtail.”',
  '“DEAR SWALLOW. BLACK IS A PERFECTLY GOOD COLOUR. IT GOES WITH EVERYTHING. IT DOES NOT SHOW THE MUD. GOODNIGHT. FROM GRIMSHAW CROAKHAM.”',
  '“Dear Crow, today I twirled over the duck pond nine times. My tail has two long points! Why do you write so SHOUTY? P.S. Glossy. P.P.S. Very glossy. P.P.P.S. I forget.”',
  '“DEAR SWALLOW. YOUR FEATHERS ARE FINE FOR SUMMER. MINE ARE FOR WINTER. ALSO: THE COLD IS COMING EARLY THIS YEAR. FLY SOUTH SOON. VERY SOON. GRIMSHAW.”',
  '“Dear Crow, I skipped the boring, shouty weather bit. I only ever read the part about my feathers. One more summer twirl, then I’ll go. Love, Seraphine.”',
  '{name} spots the skipped warning, and helps Grimshaw write it again in small, kind letters: “dear seraphine. please go soon. the cold is coming. i would be sad if you got chilly.”',
  'A soggy postcard arrives by Night Moth Post: “Dear Crow, I left too late! Sleet on the Sixpenny Hills. My lovely tail is drippy. Not glossy at all. Brr, brr, brr.”',
  '“Dear Crow, a plain brown hen let me tuck in beside her in a barn. Her plain, thick, fluffy feathers are VERY warm. Who knew? Love, a slightly damp Seraphine.”',
  '“Dear Crow, I made it to the sunshine! Glossy again. But I keep thinking about your letters, even the shouty ones. Especially the shouty ones. P.S. Is it cold there?”',
  '“DEAR SWALLOW. SNOW. I AM WARM. MY FEATHERS ARE DOING THEIR JOB. I sit by {name}’s window every night so nobody is lonely. It is very quiet without your P.S.s.”',
  '“Dear Crow, yours are winter feathers. Mine are summer feathers. Yours are braver. P.S. Sorry I was rude. P.P.S. Very sorry. P.P.P.S. I remember this one: I miss you.”',
  '“dear seraphine. your feathers are very nice. in spring. please come back in spring. i will keep your branch warm. from grimshaw (small letters, mostly. still a bit shouty inside).”',
  '“Dear Crow, I’m home! You stayed through all the cold, every single grey day. That’s the very best kind of friend. P.S. Your black shines blue in the sun, actually!”',
  'One last note, tucked under the window as the stars come out: “Goodnight, {name}. Two birds, one branch, both very sleepy. Love, Seraphine (glossily) and grimshaw (quietly).”',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'A note on {name}’s windowsill, halfway between the barn and the old oak: “Dear Crow, my feathers are blue and copper and SO glossy. Yours are just… black. Sorry! I thought somebody should tell you. Love, Seraphine Swishtail.”',
  '“DEAR SWALLOW. BLACK IS A PERFECTLY GOOD COLOUR. IT GOES WITH EVERYTHING. IT DOES NOT SHOW THE MUD. IT IS ALSO THE COLOUR OF NIGHT, WHICH IS WHEN I WOULD LIKE TO SLEEP. FROM GRIMSHAW CROAKHAM.”',
  '“Dear Crow, today I twirled over the duck pond nine times. My tail has two long, elegant points! Why do you always write so SHOUTY? P.S. Glossy. P.P.S. Extremely glossy. P.P.P.S. I forget.”',
  '“DEAR SWALLOW. YOUR FEATHERS ARE FINE FOR SUMMER. MINE ARE FOR WINTER. THAT IS THE DIFFERENCE. ALSO: THE COLD IS COMING EARLY THIS YEAR. FLY SOUTH SOON. VERY SOON. GRIMSHAW.”',
  '“Dear Crow, I skipped the boring, shouty weather bit. I only ever read the part about my feathers, because it is the best part. One more summer twirl, then I’ll go. Love, Seraphine.”',
  '{name} spots the skipped warning, and helps Grimshaw write it again in small, kind letters, which takes ages: “dear seraphine. please go soon. the cold is coming. i would be sad if you got chilly.”',
  'A soggy postcard arrives by Night Moth Post: “Dear Crow, I left too late! Sleet on the Sixpenny Hills. My lovely forked tail is drippy and droopy. Not glossy at all. Brr, brr, brr.”',
  '“Dear Crow, a plain brown hen let me tuck in beside her in a draughty barn. Her plain, thick, fluffy feathers are VERY warm. Who knew? Love, a slightly damp and much humbler Seraphine.”',
  '“Dear Crow, I made it to the sunshine at last! Glossy again. But I keep thinking about your letters, even the shouty ones. Especially the shouty ones. P.S. Is it terribly cold there?”',
  '“DEAR SWALLOW. SNOW. LOTS. I AM WARM. MY FEATHERS ARE DOING THEIR JOB. I sit by {name}’s window every night so nobody is lonely. It is very quiet here without your P.S.s.”',
  '“Dear Crow, yours are winter feathers. Mine are summer feathers. Yours are braver, and kinder, and they stay. P.S. Sorry I was rude. P.P.S. Very sorry. P.P.P.S. I remember this one: I miss you.”',
  '“dear seraphine. your feathers are very nice. in spring. please come back in spring. i will keep your branch warm for you. from grimshaw (small letters, mostly. still a bit shouty inside).”',
  '“Dear Crow, I’m home! You stayed through all the cold, every single grey and snowy day. That’s the very best kind of friend there is. P.S. Your black shines blue in the sun, actually!”',
  'One last note, tucked under the window as the stars come out: “Goodnight, {name}. Two birds, one branch, both very sleepy. No more letters till morning. Love, Seraphine (glossily) and grimshaw (quietly).”',
];

export default {
  id: 'dear-crow-love-seraphine',
  title: 'Dear Crow, Love Seraphine (P.S. Glossy)',
  mood: 'bedtime',
  genre: 'fablesYourself',
  voice: 'letters',
  touches: ['grumpy-heart', 'opposite-pals'],
  source: { tale: 'The Swallow and the Crow', origin: 'Aesop’s Fables (Townsend no. 8)' },
  blurb:
    'Seraphine the swallow writes to say her feathers are glossier. Grimshaw the crow writes back IN CAPITAL LETTERS. {name} delivers the post, spots the warning nobody read, and watches a whole winter change two birds’ minds.',
  lesson:
    'Fancy feathers are lovely on sunny days, but plain, warm, steady things (and friends who stay through the cold) are worth the most.',
  artStyle:
    'Delicate watercolour and fine ink, laid out like a scrapbook: every page shows the actual letter or postcard (torn notepaper, stamps, smudges, a soggy wrinkled postcard, a tiny moth postmark) over a small painted scene. Seasons turn across the book: hazy summer gold, rusty autumn, blue-white winter with soft snow, then pale spring green, ending in deep starry navy. Seraphine Swishtail is a slim barn swallow with glossy blue-black back feathers, a copper-red face and a very long forked tail; her letters are on pink paper in loopy handwriting covered in P.S.s and little drawn hearts. Grimshaw Croakham is a big, ruffled, perfectly black crow with a grey-ish beak, scruffy eyebrows and a grumpy but kind face; his letters are on brown paper bags in huge blocky CAPITALS, until the child helps him write in small wobbly lowercase. The child’s windowsill (with a small cactus and a toy rocket) is the post office between Seraphine’s barn and Grimshaw’s old oak. The Night Moth Post is a soft grey moth carrying a tiny lantern.',
  scenes: [
    'Summer evening: a pink letter on the child’s windowsill; Seraphine posing on the barn roof, Grimshaw scowling in the oak.',
    'Grimshaw on his oak branch writing huge capital letters on a paper bag with a stub of charcoal.',
    'Seraphine twirling over the duck pond, tail streamers flying; her letter crowded with P.S.s.',
    'Grimshaw pointing a wing at grey clouds on the horizon; his letter with WINTER and COLD underlined twice.',
    'Seraphine reading only the top of the letter, the weather part folded away behind her; one more twirl.',
    'At the windowsill: the child guiding Grimshaw’s claw as he writes in small, wobbly lowercase letters.',
    'A soggy, wrinkled postcard; Seraphine on a wire in grey sleet over hills, tail drooping and dripping.',
    'Inside a draughty barn: Seraphine tucked against a plump, plain brown hen, both cosy in the straw.',
    'Seraphine in hot sunshine on a white wall by a blue sea, glossy again, holding a letter and looking thoughtful.',
    'Winter night: Grimshaw fluffed up in the snow outside the child’s lit window, perfectly warm; the child waving from bed.',
    'Seraphine writing under a palm tree, a soft black crow feather tucked into the letter, looking very sorry.',
    'Grimshaw on the snowy oak, carefully writing small letters, keeping a space on the branch clear of snow.',
    'Spring: green buds on the oak, Seraphine swooping home, Grimshaw pretending not to smile; his black feathers shining blue in the sun.',
    'Starry night: both birds asleep side by side on one oak branch; a last note under the child’s window; the child asleep.',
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
      ask: 'Grimshaw’s warning is very important. How should {name} help Seraphine notice it: draw a snowflake on it, or tie it with a red ribbon?',
      options: [
        {
          icon: '❄️',
          label: 'Draw a snowflake',
          line: '{name} draws a big snowflake on the letter. Back comes Seraphine’s reply…',
        },
        {
          icon: '🎀',
          label: 'Tie a red ribbon',
          line: '{name} ties the letter with a red ribbon. Back comes Seraphine’s reply…',
        },
      ],
    },
    {
      afterPage: 10,
      ask: 'What should {name} tuck into Grimshaw’s winter letter: a soft crow feather or a drawing of the snowy oak?',
      options: [
        {
          icon: '🪶',
          label: 'A crow feather',
          line: 'Far away, Seraphine finds a soft black feather tucked inside. It is very warm.',
        },
        {
          icon: '🖍️',
          label: 'A snowy oak drawing',
          line: 'Far away, Seraphine finds a drawing of the snowy oak tucked inside. She holds it close.',
        },
      ],
    },
  ],
} satisfies StarterStory;
