import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  '“Bedtime, Tibble!”',
  '“NOT sleepy!”',
  '“WOLF GETS CRUMBLE!”',
  '“Yes please! Wolf.”',
  'Under the mat…',
  'Wolf waits. Spoon!',
  'Star one, star two…',
  'Moon up! Still awake.',
  '“NOT ONE CRUMB!”',
  '“Oh.” Sad wolf.',
  '{name} finds a note!',
  '“Oh dear. Sorry.”',
  'Run, {name}, run!',
  'Wolf comes back!',
  '“Crumble at sunrise!”',
  '“Dear Tibble, shhh…”',
  'Goodnight, {name}.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  '{name} brings the notes at night. This one is for a little rabbit: “Time for bed, Tibble. Love, Mum.”',
  'Tibble writes back. “Dear Mum, I’m NOT sleepy! Can I have one more story? Love, Tibble.”',
  'Now Mum is mad. She writes, “IF YOU DON’T GO TO SLEEP, THE WOLF WILL GET YOUR PIE!”',
  'But a wolf reads it! He writes, “You’re giving me a pie? How kind! Yes, please. From Ossian Wolf.”',
  'He puts his note under the mat, by the door. But nobody sees it there!',
  'So he waits by the window. He has his spoon. He wants that pie when the moon comes up.',
  'He counts the stars. One, two, three… And Tibble is still jumping on the bed. Boing!',
  'Now the moon is up. Tibble isn’t asleep. So the wolf gets his spoon ready!',
  'But Mum hugs Tibble. She writes a new note: “It’s okay! You can have your pie. The wolf gets NOTHING!”',
  'Ossian reads it. “First you said yes, and now you say no,” he writes. He’s so sad. He walks away.',
  '{name} finds both of the wolf’s notes. One is under the mat! {name} takes them to Mum.',
  'Mum reads them. “Oh dear,” she says. “I was mad, so I said it. I didn’t mean it. But he believed me!”',
  'She writes, “Dear Ossian, I’m so sorry.” {name} runs after the wolf to give it to him.',
  'So Ossian comes back. Tibble looks out of the door. “A real wolf! And he’s so nice!”',
  '“We’ll all have pie in the morning,” Mum writes. “This time, I really mean it.”',
  'Ossian writes one more note: “Dear Tibble, close your eyes. Then it will soon be time for pie!” Tibble yawns.',
  'Now there’s a note on the door: “SLEEPING. Come and have pie in the morning!” Goodnight, {name}.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'In Crumbleford Hollow, {name} is the evening postie, with a glowing jar. The first note says: “Bedtime, Tibble. Love, Mum.”',
  'Back comes a wobbly note: “Dear Mum, I am NOT sleepy. One more story? From Tibble (NOT sleepy).”',
  'Mrs Brambleton is tired. She grabs a leaf and writes big: “IF YOU DON’T SLEEP BY MOONRISE, THE WOLF GETS YOUR CRUMBLE!”',
  'A wolf with a napkin reads it. He writes: “Dear Madam, how kind! I accept. Yours hopefully, Ossian Wolf.”',
  'He tucks his note under the doormat, very politely. But nobody sees it there. Not Mum. Not Tibble. Not yet.',
  'Ossian sits under the window with his spoon on a string and his napkin tucked in, waiting for moonrise.',
  'He counts stars to pass the time. Star one, star two… Inside, Tibble bounces on the bed. Boing!',
  'The moon comes up, round and yellow. Tibble is still wide awake. Ossian polishes his spoon.',
  'Mrs Brambleton gives Tibble a big hug. Then a new note: “Never mind! Crumble’s safe. The wolf gets NOT ONE CRUMB!”',
  'Ossian reads it. He writes: “Dear Madam, you said one thing, then another. My spoon is very sad.” He walks away.',
  'Collecting the post, {name} finds both of the wolf’s notes, one under the mat and one on the step.',
  'Mrs Brambleton reads them. “Oh dear. I said it because I was cross. I didn’t mean it, and he believed me.”',
  'She writes fast: “Dear Ossian, I’m sorry. I should only say what I mean.” {name} runs after the wolf.',
  'Ossian comes back, napkin tucked in again. Tibble peeks round the door. “A real wolf! And he’s so polite!”',
  '“Crumble for everyone at sunrise,” writes Mum. “I promise, and this time I mean it.” Ossian bows low.',
  'Then Ossian writes one more note: “Dear Tibble, close your eyes. The crumble will be warm at sunrise.” Tibble yawns.',
  'The last note on the door: “SLEEPING. Crumble at sunrise. Everyone welcome. (We mean it.)” Goodnight, {name}.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'In Crumbleford Hollow, {name} is the evening postie, with a jar of glowing moss for a lamp. The first note on the badgers’ door says: “Bedtime, Tibble. Love, Mum.”',
  'Back comes a wobbly note in crayon: “Dear Mum, I am NOT sleepy. One more story? One more drink? One more anything? From Tibble (NOT sleepy).”',
  'Mrs Brambleton is very tired. She grabs the nearest leaf and writes in big, cross capitals: “IF YOU DON’T SLEEP BY MOONRISE, THE WOLF GETS YOUR CRUMBLE!”',
  'A tall wolf with a napkin round his neck is passing by. He reads the leaf and writes: “Dear Madam, how very kind! I accept. Yours hopefully, Ossian Wolf.”',
  'He tucks his note neatly under the doormat, very politely, so as not to knock. But nobody sees it there. Not Mrs Brambleton. Not Tibble. Not yet.',
  'Ossian sits down under the round window, with his spoon on a string and his napkin tucked in, and waits for moonrise. He is a very patient wolf.',
  'He counts stars to pass the time. Star one, star two, star forty-seven… Inside, Tibble bounces on the bed. Boing! Boing! Nobody in the burrow is sleeping.',
  'The moon comes up, round and yellow as custard. Tibble is still wide awake, singing. Under the window, Ossian polishes his spoon until it shines.',
  'Inside, Mrs Brambleton gives Tibble a big, warm hug. Then she pins up a new note: “Never mind! The crumble is safe. If the wolf comes, he gets NOT ONE CRUMB!”',
  'Ossian reads it. He writes on his napkin: “Dear Madam, first you said one thing, then another. My spoon is very disappointed.” And he walks slowly away.',
  'Collecting the evening post, {name} finds the wolf’s notes, one under the mat and one on the step. A wolf was waiting all along! The notes go straight inside.',
  'Mrs Brambleton reads them, and her ears droop. “Oh dear. I said it because I was cross. I didn’t really mean it, and poor Ossian believed every word.”',
  'She writes quickly: “Dear Ossian, I’m so sorry. I should only say what I mean. Please come back.” {name} grabs the note and runs after the wolf.',
  'Ossian comes back up the path, napkin tucked in again. Tibble peeks round the door, eyes wide. “A real wolf! And he’s so polite! He wiped his paws!”',
  '“Crumble for everyone at sunrise,” writes Mrs Brambleton, “a fresh one, still warm. I promise, and this time I mean it.” Ossian bows so low his spoon touches the ground.',
  'Then Ossian writes one more note and slips it under Tibble’s door: “Dear Tibble, close your eyes. The crumble will be warm at sunrise. I will save you the crunchy corner.” Tibble yawns.',
  'The last note on the door says: “SLEEPING. Crumble at sunrise. Everyone welcome. (We mean it.)” The glowing jar dims. Goodnight, Crumbleford Hollow. Goodnight, {name}.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'In Crumbleford Hollow, {name} is the evening postie, with a jar of glowing moss for a lamp. The first note on the badgers’ round green door says: “Bedtime, Tibble. Love, Mum.”',
  'Back comes a wobbly note in purple crayon: “Dear Mum, I am NOT sleepy. One more story? One more drink? One more anything? From Tibble (NOT sleepy, NOT AT ALL).”',
  'Mrs Brambleton is very tired, and there is charcoal on her nose. She grabs the nearest leaf and writes in big, cross capitals: “IF YOU DON’T SLEEP BY MOONRISE, THE WOLF GETS YOUR CRUMBLE!”',
  'A tall wolf with a checked napkin round his neck is passing by. He reads the leaf twice. Then he writes: “Dear Madam, how very kind! I accept. Yours hopefully, Ossian Wolf.”',
  'He tucks his note neatly under the doormat, very politely, so as not to disturb anyone by knocking. But nobody sees it there. Not Mrs Brambleton. Not Tibble. Not yet.',
  'Ossian sits down under the round window, with his spoon on a string and his napkin tucked in, and waits for moonrise. He is a very patient wolf, and very fond of crumble.',
  'He counts stars to pass the time. Star one, star two, star forty-seven… Inside, Tibble bounces on the bed. Boing! Boing! Boing! Nobody in the whole burrow is sleeping.',
  'The moon comes up, round and yellow as custard. Tibble is still wide awake, singing a song about worms. Under the window, Ossian polishes his spoon until it shines like a star.',
  'Inside, Mrs Brambleton gives Tibble a big, warm hug. Then she pins up a brand-new note: “Never mind! The crumble is safe. If the wolf comes, he gets NOT ONE CRUMB!”',
  'Ossian reads it. He writes on his napkin: “Dear Madam, first you said one thing, then another. Grown-ups often do. My spoon is very disappointed.” And he walks slowly away.',
  'Collecting the evening post, {name} finds the wolf’s notes, one under the mat and one on the step. So a wolf was waiting out there all along! The notes go straight inside.',
  'Mrs Brambleton reads them, and her stripy ears droop. “Oh dear. I said it because I was cross and tired. I didn’t really mean it, and poor Ossian believed every word.”',
  'She writes quickly, in small, kind letters: “Dear Ossian, I’m so sorry. I should only say what I mean. Please come back.” {name} grabs the note and runs after the wolf.',
  'Ossian comes back up the path, napkin tucked in again, tail wagging. Tibble peeks round the door, eyes wide. “A real wolf! And he’s so polite! He even wiped his paws!”',
  '“Crumble for everyone at sunrise,” writes Mrs Brambleton, “a fresh one, still warm. I promise, and this time I mean it.” Ossian bows so low his spoon touches the ground.',
  'Then Ossian writes one more note and slips it under Tibble’s door: “Dear Tibble, close your eyes. The crumble will be warm at sunrise, and I will save you the crunchy corner.” Tibble yawns a huge yawn.',
  'The last note on the door says: “SLEEPING. Crumble at sunrise. Everyone welcome. (We mean it.)” The glowing jar dims to a tiny dot. Goodnight, Crumbleford Hollow. Goodnight, {name}.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'In Crumbleford Hollow, {name} is the evening postie, with a jar of glowing moss for a lamp and a satchel for notes. The first note on the badgers’ round green door says: “Bedtime, Tibble. Love, Mum.”',
  'Back comes a wobbly note in purple crayon, with a drawing of a very awake badger: “Dear Mum, I am NOT sleepy. One more story? One more drink? One more anything? From Tibble (NOT sleepy, NOT AT ALL).”',
  'Mrs Brambleton is very tired, and there is charcoal smudged on her nose from all her notes. She grabs the nearest leaf and writes in big, cross capitals: “IF YOU DON’T SLEEP BY MOONRISE, THE WOLF GETS YOUR CRUMBLE!”',
  'A tall wolf with a checked napkin round his neck is passing by on his evening stroll. He reads the leaf twice, just to be sure. Then he writes: “Dear Madam, how very kind! I accept. Yours hopefully, Ossian Wolf.”',
  'He tucks his note neatly under the doormat, very politely, so as not to disturb anyone by knocking. But nobody sees it there. Not Mrs Brambleton. Not Tibble. Not yet. Notes under mats are easy to miss.',
  'Ossian sits down under the round window, with his spoon on a string and his napkin tucked in, and waits for moonrise. He is a very patient wolf, and he is extremely fond of blueberry crumble.',
  'He counts stars to pass the time. Star one, star two, star forty-seven, star ninety-nine… Inside, Tibble bounces on the bed. Boing! Boing! Boing! Nobody in the whole burrow is anywhere near sleeping.',
  'The moon comes up, round and yellow as custard. Tibble is still wide awake, singing a long song about worms. Under the window, Ossian polishes his spoon on his napkin until it shines like a little star.',
  'Inside, Mrs Brambleton’s crossness melts away, and she gives Tibble a big, warm hug. Then she pins up a brand-new note: “Never mind! The crumble is safe. If the wolf comes, he gets NOT ONE CRUMB!”',
  'Ossian reads it. He writes on his napkin: “Dear Madam, first you said one thing, then another. Grown-ups often do. My spoon is very disappointed.” And he walks slowly away into the drizzle.',
  'Collecting the evening post, {name} finds the wolf’s notes, one under the mat and one on the step, a little damp. So a wolf was waiting out there all along! The notes go straight inside to the kitchen.',
  'Mrs Brambleton reads them, and her stripy ears droop. “Oh dear. I said it because I was cross and tired. I didn’t really mean it, and poor Ossian believed every single word I wrote.”',
  'She writes quickly, in small, kind letters this time: “Dear Ossian, I’m so sorry. I should only say what I mean. Please come back.” {name} grabs the note and runs down the lane after the wolf.',
  'Ossian comes back up the path, napkin tucked in again, tail wagging hopefully. Tibble peeks round the door, eyes like saucers. “A real wolf! And he’s so polite! He even wiped his paws on the mat!”',
  '“Crumble for everyone at sunrise,” writes Mrs Brambleton, “a fresh one, still warm from the oven. I promise, and this time I mean it.” Ossian bows so low that his spoon touches the ground.',
  'Then Ossian writes one more note and slips it under Tibble’s door: “Dear Tibble, close your eyes. The crumble will be warm at sunrise, and I will save you the crunchy corner. That is a real promise.” Tibble yawns a huge yawn.',
  'The last note on the door says: “SLEEPING. Crumble at sunrise. Everyone welcome. (We mean it.)” The glowing jar dims to a tiny green dot. Goodnight, Tibble. Goodnight, Crumbleford Hollow. Goodnight, {name}.',
];

export default {
  id: 'yours-hopefully-ossian-wolf',
  title: 'Yours Hopefully, Ossian Wolf',
  mood: 'bedtime',
  genre: 'fablesTruth',
  voice: 'letters',
  touches: ['grumpy-heart', 'slow-down'],
  source: { tale: 'The Mother and the Wolf', origin: 'Aesop’s Fables (Townsend no. 281)' },
  blurb:
    'A tired badger mum writes that the wolf can have Tibble’s crumble if Tibble won’t sleep. Unfortunately, a very polite wolf reads the note, and he would like his crumble, please.',
  lesson: 'Say what you mean, even when you’re cross, so others can trust your words.',
  artStyle:
    'Hushed, cozy ink-and-wash picture-book art with soft charcoal lines and pools of watercolor, a moonlit hollow of roots and ferns with a round green burrow door, a round glowing window and a doormat with a corner of paper peeking out. Palette of indigo night, moss green, blueberry purple and warm lamp gold, getting deeper and quieter page by page. Every note is drawn as a real object: leaves, napkins, crayon scraps, pinned to the door or tucked under the mat. Mrs Brambleton is a plump, tired badger in a flowery apron with a smudge of charcoal on her nose. Tibble is a tiny, round badger cub in striped pyjamas with a bouncy tuft of fur on top. Ossian Wolf is a tall, thin, silver-grey wolf with kind amber eyes, a red-and-white checked napkin tucked under his chin and a silver spoon hanging on a string round his neck. The child carries a glass jar of glowing green moss and a little satchel.',
  scenes: [
    'Dusk in Crumbleford Hollow: the child with a jar of glowing moss reading a note pinned to the badgers’ round green door.',
    'Tibble the badger cub in striped pyjamas bouncing on the bed, pushing a wobbly crayon note under the door.',
    'Mrs Brambleton, charcoal on her nose, scribbling a big cross note on a leaf and pinning it up.',
    'A tall grey wolf with a checked napkin and a spoon on a string reading the leaf, delighted, writing a reply.',
    'The wolf tucking his note under the doormat; the corner of paper just showing.',
    'Ossian sitting patiently under the round window, napkin tucked in, spoon ready, looking up at the sky.',
    'Ossian counting stars on his claws; through the window, Tibble bouncing on the bed.',
    'A big custard-yellow moon rising; Tibble singing inside; Ossian polishing his spoon.',
    'Inside, Mrs Brambleton hugging Tibble, then pinning up a new note with NOT ONE CRUMB underlined.',
    'Ossian reading the note in the drizzle, ears down, writing on his napkin, then walking away down the lane.',
    'The child lifting the doormat by the light of the moss jar and finding the wolf’s two notes.',
    'Mrs Brambleton in the kitchen reading the notes, ears drooping, a hand on her cheek.',
    'The child running down the moonlit lane, glowing jar swinging, holding out a small kind note.',
    'Ossian back at the door, wiping his paws on the mat; Tibble peeking round the door in amazement.',
    'Mrs Brambleton writing the promise note while Ossian bows so low his spoon touches the ground.',
    'Tibble in bed reading a napkin note by moss-light, mid-yawn; Ossian tiptoeing away.',
    'The burrow door at night with the last note: SLEEPING; everyone asleep inside and Ossian curled on the doorstep, the moss jar dimming.',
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
      ask: 'What should {name} bring the waiting wolf: a little lantern or a big leaf umbrella?',
      options: [
        {
          icon: '🏮',
          label: 'A little lantern',
          line: '{name} hangs a little lantern by the window. The wolf says thank you, very politely.',
        },
        {
          icon: '🍃',
          label: 'A leaf umbrella',
          line: '{name} props a big leaf over the wolf. The wolf says thank you, very politely.',
        },
      ],
    },
    {
      afterPage: 13,
      ask: 'How should {name} catch up with Ossian: run fast on tiptoe or ring a little bell?',
      options: [
        {
          icon: '🦶',
          label: 'Run on tiptoe',
          line: '{name} runs fast on tiptoe, so as not to wake the hollow, and taps the wolf on the arm.',
        },
        {
          icon: '🔔',
          label: 'Ring a little bell',
          line: '{name} rings a little bell, ting-a-ling, and the wolf turns round.',
        },
      ],
    },
  ],
} satisfies StarterStory;
