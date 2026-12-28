import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Psst, {name}! So sleepy.',
  'BAAA! Too loud!',
  'Pillow, come here! Oops!',
  'No wolves. Hmph.',
  'Go in! Tell her!',
  'BAAA! SHHHH!',
  'Shake the book! Shake!',
  '“No, thank you!”',
  'Yaaawn. Sleepy wolf?',
  'Promise? Promise!',
  'Soft now… shhh…',
  'SNORRRK! SHHHH!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Psst, {name}! I’m Ludlow. I’m a wolf, and I’m so tired. I haven’t slept for nine nights!',
  'It’s all because of Winsome the lamb. She sings all night. BAAA! But her wool looks so soft…',
  'She can be my pillow! I run after her. Oops! I trip. She runs into the library, where I can’t get her.',
  'I can’t go in. There’s a sign on the door! It says wolves need a library card. I don’t have one. Hmph!',
  'You go in, {name}! Tell her to come out. Tell her it’s scary in there! Madam Shushworth shushes everyone who’s loud.',
  'Winsome wants to whisper. But she’s so loud! “BAAA!” “SHHHH!” says Madam Shushworth. It blows her hair flat. See? It’s scary!',
  '{name}, shake this book, so the lamb falls out! You didn’t shake it, did you? Hmph!',
  'Winsome looks out of the window. “I like it in here!” she says. “I don’t want to be your pillow!”',
  'Yaaawn! {name} looks at me. “Ludlow, are you mean, or are you just very, very tired?” I’m just tired.',
  'Here comes Madam Shushworth. “Here’s a library card for books, Ludlow,” she says. “But no running after lambs! And you have to whisper.”',
  'She shows Winsome how to sing softly, as soft as wool. It’s so nice and quiet now. My eyes start to close.',
  'Now I’m asleep at last! But I snore. SNORRRK! “SHHHH!” says Madam Shushworth. Close the book softly, {name}. Goodnight.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Psst. Yes, you, {name}. I’m Ludlow the wolf. See my baggy eyes? I have not slept for nine nights.',
  'It’s her fault. Winsome the lamb sings on the hill all night. BAAA! And her curly wool looks so soft…',
  'So she can be my pillow. Forever. I run after her, but I trip on my belt. Oops! She runs into the library.',
  'Now read the sign. NO GROWLING. NO HOWLING. NO WOLVES WITHOUT A LIBRARY CARD. And I have no card. Hmph.',
  'Go in, {name}, and tell that lamb it’s dangerous. Madam Shushworth lives in there. Her SHUSH can blow your ears inside out!',
  'Winsome tries to whisper back, but she can’t whisper. “BAAA!” SHHHHHH! The shush blows her curls flat. See? Dangerous!',
  'Quick, {name}, shake the book! Shake the lamb out! … You didn’t shake, did you? Fine. Blow on the page, then.',
  'Winsome peeps out of the window. “I’d rather be shushed a hundred times in here than be your pillow out there!”',
  'I am not sulking. Yaaawn! But {name} looks at my baggy eyes and asks, “Ludlow, are you just very tired?” … Yes.',
  'Out comes Madam Shushworth, very slowly. “A card for a wolf? Only if you promise. No chasing. Whispers only.”',
  'In the Quiet Corner, Madam Shushworth teaches Winsome to sing softly, as soft as wool. My heavy eyes close at last.',
  'Psst, {name}, it’s Winsome now. Ludlow is snoring. SNORRRK! “SHHHHH!” says Madam Shushworth. Close the book softly.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Psst. Yes, YOU, {name}. Look at me, not the pictures. I’m Ludlow the wolf. See these droopy bags under my eyes? I have not slept for nine whole nights.',
  'It’s her fault. Winsome the lamb sings on Thistledown Hill all night. BAAA! BAAA! BAAA! My pillow is full of lumpy pinecones. And look at her curly wool. So soft…',
  'So she can be my pillow. Forever. Simple! I run after her, but I trip on my dressing-gown belt. Oops! She runs straight into the library.',
  'Now read the sign, {name}. NO GROWLING. NO HOWLING. NO WOLVES WITHOUT A LIBRARY CARD. And I have no card. Hmph. But you do, don’t you?',
  'So go in, {name}, and tell that lamb it’s dangerous in there. Madam Shushworth the librarian’s SHUSH can blow your ears inside out! Tell her to come out.',
  'Winsome tries to whisper back. But Winsome has never whispered in her life. “BAAA!” SHHHHHHH! goes Madam Shushworth, and the shush blows her curls flat. See? Dangerous!',
  'Quick, {name}, shake the book! Shake that lamb out! … You didn’t shake, did you? I can tell. Fine. Blow on the page, then. Harder. Yaaawn. Where was I?',
  'Winsome peeps out of the window, curls still flat. “Ludlow, I would rather be shushed a hundred times in here,” she says, “than be your pillow out there!”',
  'I am not sulking. Yaaawn. I am not yawning either. But {name} looks at my baggy eyes and my lumpy pillow, and asks, “Ludlow… are you just very tired?”',
  'Out comes Madam Shushworth, very slowly, because she is a tortoise. “A card for a wolf?” she says. “Only if you promise. No chasing. Whispers only.” I promise.',
  'In the Quiet Corner, on a squashy beanbag, Madam Shushworth teaches Winsome to sing as softly as a feather. It is lovely. And my baggy eyes close at last.',
  'Psst, {name}, it’s me, Winsome. Ludlow is fast asleep. Listen. SNORRRRK! “SHHHHHH!” goes Madam Shushworth. Ha! Now HE is getting shushed. Close the book very softly.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Psst. Yes, YOU, {name}. Stop looking at the pictures and look at me. I am Ludlow Bagsworth, a wolf. See these droopy purple bags under my eyes? I have not slept one wink for nine nights.',
  'It is all her fault. Winsome Bleatwell the lamb sings on Thistledown Hill all night long. BAAA! BAAA! BAAA! My pillow is stuffed with lumpy pinecones. Ouch. And look at her curly wool. So soft…',
  'So I will simply take her home to be my pillow. Forever. Easy! I run after her, but I trip on my own dressing-gown belt. Oops! And she runs straight into the Moonbrook Library.',
  'Now read that sign on the door, {name}. NO GROWLING. NO HOWLING. NO WOLVES WITHOUT A LIBRARY CARD. And I do not have a card. Hmph. But you have one, don’t you? Good.',
  'So go in, {name}, and tell that lamb it is very dangerous in there. Madam Shushworth the librarian has a SHUSH so enormous it can blow your ears inside out! Tell her to come out.',
  'Winsome tries to whisper back. But Winsome has never whispered once in her life. “BAAA!” SHHHHHHH! goes Madam Shushworth, and the great shush blows her curls flat. See? I told you. Dangerous!',
  'Quick, {name}, shake this book! Shake that lamb right out onto the path! … You did not shake, did you? I can always tell. Fine. Blow on the page, then. HARDER. Yaaaawn. Where was I?',
  'Winsome peeps out of the round window, curls still flat. “Ludlow,” she says, “a shush is a small trouble. Being your pillow forever is a big one. I’d rather be shushed a hundred times!”',
  'I am not sulking. Yaaawn. And I am not yawning, either. But {name} looks at my baggy eyes, my lumpy pillow and my dangly belt, and asks gently, “Ludlow, are you just very tired?” … Yes.',
  'Out comes Madam Shushworth, very slowly, because she is a tortoise the size of a bathtub. “A library card for a wolf?” she says. “Only if you promise. No chasing. Whispers only.” I promise.',
  'In the Quiet Corner, on a squashy beanbag, Madam Shushworth teaches Winsome to sing softly, for the first time ever, as softly as a feather. It is the loveliest song. My baggy eyes close, at last…',
  'Psst, {name}, it’s me, Winsome. Ludlow is fast asleep at last. Listen. SNORRRRRK! “SHHHHHH!” goes Madam Shushworth. Ha! Now the wolf is getting shushed. So please, close this book very softly.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'Psst. Yes, YOU, {name}. Stop looking at the pictures and look at me. I am Ludlow Bagsworth, a wolf in a stripy dressing gown. See these droopy purple bags under my eyes? I have not slept one wink for nine nights.',
  'It is all her fault. Winsome Bleatwell the lamb practises singing on Thistledown Hill all night long. BAAA! BAAA! BAAA! She cannot do anything quietly. My pillow is stuffed with lumpy pinecones. And look at her curly wool. So soft…',
  'So I will simply take her home to be my pillow. Forever and ever. Easy-peasy! I run after her, but I trip over my own dangly dressing-gown belt. Oops! And she scampers into the Moonbrook Library, where the books glow.',
  'Now read that sign on the door, {name}. Out loud. NO GROWLING. NO HOWLING. NO WOLVES WITHOUT A LIBRARY CARD. And I have no card, because I keep losing them in my dressing-gown pockets. Hmph. But you have one. Good.',
  'So tiptoe in, {name}, and warn that lamb that it is terribly dangerous in there. Madam Shushworth the librarian is a tortoise as big as a bathtub, and her SHUSH can blow your ears inside out! Tell her to come out.',
  'Winsome tries her very best to whisper back. But Winsome has never whispered once in her whole life. “BAAA!” SHHHHHHHH! goes Madam Shushworth, and the great shush blows every curl flat, like grass in a gale. See? Terribly dangerous!',
  'Quick, {name}, shake this book! Shake it up and down until that lamb tumbles out onto the path! … You did not shake, did you? I can always tell. Fine. Blow on the page instead. HARDER. Yaaaaawn. Sorry. Where was I?',
  'Winsome peeps out of the round library window, curls still squashed flat. “Ludlow,” she says, as quietly as a lamb can, which is not very, “a shush is a little trouble. Being your pillow forever is a big one. I’ll stay right here!”',
  'I am not sulking. Yaaaawn. And I am certainly not yawning. But {name} looks carefully at my baggy purple eyes, my lumpy pinecone pillow and my dangly belt. “Ludlow, are you just very, very tired?” … Yes. Extremely.',
  'Out comes Madam Shushworth, very slowly, because she is a tortoise the size of a bathtub. “A library card for a wolf?” she says. “Only if you promise. No chasing lambs. No growling. Whispers only.” I promise. Paw on heart. STAMP.',
  'In the Quiet Corner, on the squashiest beanbag in the galaxy, Madam Shushworth teaches Winsome to sing softly, for the very first time ever, as softly as a feather landing. It is the loveliest, smallest song. My baggy eyes begin to close, at long last…',
  'Psst, {name}, it’s me, Winsome, because Ludlow is fast asleep, smiling into a pillow that is not me. Listen. SNORRRRRK! “SHHHHHHH!” goes Madam Shushworth. Ha! Now the wolf is getting shushed. So please, close this book very softly.',
];

export default {
  id: 'ludlow-bagsworth-needs-a-pillow',
  title: 'Ludlow Bagsworth Needs a Pillow (Not You, Winsome)',
  mood: 'daytime',
  genre: 'fablesClever',
  voice: 'argues-with-reader',
  touches: ['talks-to-reader', 'grumpy-heart'],
  source: { tale: 'The Lamb and the Wolf', origin: 'Aesop’s Fables (Townsend no. 292)' },
  blurb:
    'Ludlow the wolf has not slept for nine nights, and he would like {name} to help him catch the loud, fluffy lamb who is hiding in the library. He has a plan. He needs you to shake the book. Please. PLEASE.',
  lesson:
    'If someone tries to scare you out of a safe place, stay put: a little trouble where you’re safe beats a big trouble with someone sneaky.',
  artStyle:
    'Cosy, comic picture-book art in soft pencil and gouache on cream paper, with big expressive faces and lots of white space for the wolf to lean into, as if he is pressing up against the page to talk to the reader. Palette of dusky lilac, moss green, butter yellow and the warm amber glow of the library’s shining books. Ludlow Bagsworth is a lanky grey wolf with enormous droopy purple bags under his eyes, a red-and-cream stripy dressing gown with a long dangly belt that is always trailing or tripping him, and a flat, lumpy pillow stuffed with pinecones tucked under one arm (pinecone points poking out). Winsome Bleatwell is a small round lamb with wool so curly it bounces, a wide-open singing mouth and tiny black hooves; whenever she is shushed, her curls are blown flat backwards like grass in wind. Madam Shushworth is a huge, slow, kindly old tortoise the size of a bathtub, with a rubber library stamp on a string round her neck and cheeks that puff out enormously when she shushes. The Moonbrook Library is a round stone building on a hill under a crescent moon, its books softly glowing on the shelves, with a door sign and a Quiet Corner full of squashy beanbags. The child appears as a small library visitor with a library card.',
  scenes: [
    'Ludlow the wolf leaning right up close to the reader, filling the page, droopy purple eye-bags, stripy dressing gown, pinecone pillow under his arm.',
    'Night on Thistledown Hill: tiny curly Winsome singing BAAA-LA-LAAA at the moon while far below Ludlow lies awake on his pinecone pillow, one eye twitching.',
    'Ludlow mid-chase, flat on his face, tangled in his own dressing-gown belt; Winsome scampering through the round door of the glowing Moonbrook Library.',
    'Close-up of the library door sign: NO GROWLING. NO HOWLING. NO WOLVES WITHOUT A LIBRARY CARD. Ludlow turning out his empty dressing-gown pockets (a sock, a pinecone, no card).',
    'Ludlow pointing at the door and whispering instructions to the child, who holds a library card; through the window, a huge tortoise librarian can be seen stamping books.',
    'Inside: Winsome mid-BAAA, Madam Shushworth’s cheeks puffed enormous mid-SHHHH, Winsome’s curls blown flat backwards; pages of a nearby book flapping. Ludlow peering in the window, delighted: “See?”',
    'Ludlow pressing his paws against the edge of the page as if trying to shake the book himself, then caught mid-yawn, enormous, eyes squeezed shut.',
    'Winsome at the round library window, curls still flat, chin up, firmly saying no; Ludlow below with his arms crossed.',
    'Ludlow sitting on the step, “not sulking”, hugging his lumpy pinecone pillow; the child crouched beside him looking kindly at his droopy eye-bags.',
    'Madam Shushworth slowly emerging, holding out a brand-new library card; Ludlow with one paw on his heart; a big STAMP mark in the air.',
    'The Quiet Corner: Ludlow curled on a squashy beanbag, eyes closing; Winsome singing softly with tiny musical notes; Madam Shushworth conducting with one claw.',
    'Ludlow fast asleep and snoring a huge SNORRRK (with a big smile, hugging a real fluffy cushion), Madam Shushworth shushing HIM with puffed cheeks; Winsome turning to the reader with a hoof to her lips.',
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
      ask: 'What should {name} whisper to Winsome inside: the wolf’s message, or “Are you okay?”',
      options: [
        {
          icon: '📨',
          label: 'The wolf’s message',
          line: '{name} tiptoes in and whispers the wolf’s message.',
        },
        {
          icon: '💛',
          label: '“Are you okay?”',
          line: '{name} tiptoes in and whispers, “Are you okay?”',
        },
      ],
    },
    {
      afterPage: 9,
      ask: 'How should {name} help sleepy Ludlow: ask for a library card, or ask for a bedtime book?',
      options: [
        {
          icon: '🪪',
          label: 'A library card',
          line: '{name} knocks on the library door and asks about a library card for Ludlow.',
        },
        {
          icon: '📖',
          label: 'A bedtime book',
          line: '{name} knocks on the library door and asks for a bedtime book for Ludlow.',
        },
      ],
    },
  ],
} satisfies StarterStory;
