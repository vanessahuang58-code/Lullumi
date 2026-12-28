import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'I am NOT sleepy!',
  'No yawns! Oops!',
  'Was that a yawn?',
  'Shh? Why shh?',
  'Ooh. Soft pat.',
  'One… two… three…',
  'Lights… go… dim…',
  'Moon shuts one eye.',
  'One more rhyme… um…',
  'I’m not… sleee…',
  'Tuck me in, {name}?',
  'Goodnight, book.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Hello, {name}. I am a book. I can talk! And I am NOT sleepy. Not at all!',
  'There are some things that make me sleepy. Yawns do. Whispers do. Pats and counting do too. Oops! Don’t tell anyone!',
  'Hey! Did you yawn? Uh-oh. When you yawn, I have to yawn too. Yaaawn.',
  'Why are you whispering? Books are loud! Okay, I can whisper too. Shh. That’s nice.',
  'Are you patting my page? Stop that. It feels like a warm blanket. Okay, one more pat. But please don’t count!',
  'One… two… three… You’re counting! I can see them float by, so soft and so slow.',
  'My pictures are getting dark. My little lamp is turning down.',
  'Look at my moon. It just closed one eye. The other eye is still a tiny bit open.',
  'I’ll say a loud rhyme! Twinkle, twinkle, little… Oh. I forgot the words. Hmm… little… sock.',
  'I am not sleepy. I am not… not even a little bit… sleee…',
  'Mmm. {name}? Are you still there? Will you tuck me in? Pull up my ribbon, like a blanket.',
  'Goodnight, little book. Goodnight, {name}. Shh. Now everyone is asleep.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Hello, {name}. Do you know what I am? I am a book. And I am NOT sleepy. Not one tiny bit!',
  'I want to PARTY! But I can’t stand yawns. Or whispers. Or pats. Or counting. Oops. I wasn’t supposed to tell you that.',
  'Hey! Was that a YAWN? Don’t do that. Yawns are catching, you know. Oh no. My letters feel all… yaaawny.',
  'Why are you whispering? Books don’t whisper. Books are LOUD. Fine. I can whisper too. Listen… shh… hmm. That’s nice.',
  'Are you patting my page? Stop that. It feels like a warm blanket. Well… one more pat. But don’t count anything!',
  'One… two… three… Look at them float over the middle of me, slow and soft and fluffy. Four… five…',
  'Something is happening to my pictures. They’re going dim. The little lamp on my page is turning itself down.',
  'And look at my moon. It just closed one eye. Only one! The other one is still… a tiny bit… open.',
  'One more rhyme! A loud one! Twinkle, twinkle, little… What was it? Hmm… little… sock. That was a good rhyme.',
  'I want you to know, {name}, that I am not… not even a little bit… not one teeny bit… sleee…',
  'Mmm. {name}? Are you still there? Will you tuck me in? Pull my ribbon up, nice and snug, like a blanket.',
  'Goodnight, little book. Goodnight, moon with both eyes closed. Goodnight, {name}. Shh. Everybody is sleeping now.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Hello, {name}. Do you know what I am? I am a book. A very busy, very bouncy book. And I am NOT sleepy. Not one tiny bit. Not even a crumb!',
  'I want to PARTY! Look at my drums and balloons! But I can’t stand yawns. Or whispers. Or pats. Or counting. Oops. I’m terrible at secrets. Forget I said that.',
  'Hey! Was that a YAWN? How did you know? Oh. I told you. Yawns are catching, you know. Oh no. Oh no, no, no. All my letters feel stretchy and… yaaawny.',
  'Why are you whispering? Books don’t whisper. Books are LOUD. Books go BOOM. Fine. I can whisper too. Listen… shh… hmm. That’s actually quite nice.',
  'Are you patting my page? Stop that right now. It feels like a warm blanket fresh from the dryer. Well… one more pat. And whatever you do, don’t count anything!',
  'One… two… three… Look at them float over the middle of me, slow and soft and fluffy, like they have nowhere to be. Four… five… six…',
  'Something is happening to my pictures. They’re going dim and cozy. The little lamp on my page is turning itself down, click, click, all by itself.',
  'And look at my moon. It just closed one eye. Only one! The other eye is still open. A tiny bit. A smaller bit. Hardly any bit at all.',
  'This is page nine. Page nine is always the laziest page. Quick, one more rhyme! A loud one! Ready? Twinkle, twinkle, little… What was the word? Something about… a pillow? Hmm… little… sock. That was a very good rhyme.',
  'I want you to know, {name}, that I am not sleepy. Not even a little bit. Not one teeny, weeny bit. I am just resting my pages for a… sleee…',
  'Mmm. {name}? Are you still there? Will you tuck me in? Pull my ribbon bookmark all the way up, nice and snug, like a blanket. Thank you.',
  'Goodnight, little book. Goodnight, moon with both eyes closed. Goodnight, drums and balloons, all quiet now. Goodnight, {name}. Shh. Everybody is sleeping.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Hello, {name}. Do you know what I am? I am a book. A very busy, very bouncy, very wide-awake book. And I am NOT sleepy. Not one tiny bit. Not even a crumb of sleepy!',
  'I want to PARTY! Look at my drums and my dancing balloons! But there are four things I can’t stand: yawns, whispers, pats and counting. Oops. I’m terrible at keeping secrets. Please forget I said that.',
  'Hey! Was that a YAWN? How did you know? Oh. I told you. Yawns are catching, you know, like giggles and colds. Oh no. Oh no, no, no. All my letters feel long and stretchy and… yaaawny.',
  'Why are you whispering? Books don’t whisper. Books are LOUD. Books go BOOM and BANG. Fine. I can whisper too. Listen… shh… hmm. That’s actually quite nice. Do it again.',
  'Are you patting my page? Stop that right now. It feels like a warm blanket fresh from the dryer, or a cat on your lap. Well… one more pat. And whatever you do, don’t count anything!',
  'One… two… three… Look at them float over the middle of me, slow and soft and fluffy, like they have nowhere at all to be tonight. Four… five… six… I am not counting with you.',
  'Something is happening to my pictures. They’re going dim and cozy, like a room after the curtains close. The little lamp on my page is turning itself down, click, click, all by itself.',
  'And look at my moon. It just closed one eye. Only one! The other eye is still open. A tiny bit. A smaller bit. A hardly-any bit. It is watching you very, very sleepily.',
  'This is page nine. Page nine is always the laziest page. Quick, one more rhyme! A loud one! Ready? Twinkle, twinkle, little… What was the word again? Something about… a pillow? And a… warm… hmm… sock. That was a very good rhyme. Was it a rhyme?',
  'I want you to know, {name}, that I am not sleepy. Not even a little bit. Not one teeny, weeny, itty bit. I am only resting my pages for a minute, because they are… sleee…',
  'Mmm. {name}? Are you still there? I had a dream about balloons. Will you tuck me in? Pull my ribbon bookmark all the way up, nice and snug, like a blanket. Thank you.',
  'Goodnight, little book. Goodnight, moon with both eyes closed. Goodnight, drums and balloons, quiet as snow now. Goodnight, little lamp. Goodnight, {name}. Shh. Everybody is sleeping.',
];

/** Ages 8-9 challenging. */
const step6: PageTexts = [
  'Hello, {name}. Do you know what I am? I am a book. A very busy, very bouncy, very wide-awake book, with all my pages flapping. And I am NOT sleepy. Not one tiny bit. Not even a crumb of sleepy!',
  'I want to PARTY! Look at my drums and my dancing balloons and my disco moon! But there are four things I can’t stand: yawns, whispers, pats and counting. Oops. I’m terrible at keeping secrets. Please, please forget I said that.',
  'Hey! Was that a YAWN? How did you know? Oh. I told you. Yawns are catching, you know, like giggles and hiccups and colds. Oh no. Oh no, no, no. All my letters feel long and stretchy and droopy and… yaaawny.',
  'Why are you whispering? Books don’t whisper. Books are LOUD. Books go BOOM and BANG and WHEE. Fine. I can whisper too. Listen… shh… hmm. That’s actually quite nice. Like rain on a window. Do it again.',
  'Are you patting my page? Stop that right now. It feels like a warm blanket fresh from the dryer, or a cat curled up on your lap. Well… maybe one more pat. And whatever you do, don’t count anything!',
  'One… two… three… Look at them float over the middle of me, slow and soft and fluffy, like they have nowhere at all to be tonight. Four… five… six… I am definitely not counting with you. Seven…',
  'Something is happening to my pictures. They’re going dim and cozy and blue, like a bedroom after the curtains close. The little lamp on my page is turning itself down, click, click, all by itself. I didn’t tell it to.',
  'And look at my moon. It just closed one eye. Only one! The other eye is still open. A tiny bit. A smaller bit. A hardly-any bit. It is watching you very, very sleepily, the way a cat watches a sunbeam.',
  'This is page nine. Page nine is always the laziest page. Quick, one more rhyme! A loud one! Ready? Twinkle, twinkle, little… What was the word again? Something about… a pillow? And a… warm… soft… hmm… sock. That was a very good rhyme, I think. Was it a rhyme? It was a nice mumble.',
  'I want you to know, {name}, that I am not sleepy. Not even a little bit. Not one teeny, weeny, itty, bitty bit. I am only resting my pages for a minute, because they are heavy, and soft, and… sleee…',
  'Mmm. {name}? Are you still there? I had a little dream about balloons floating home. Will you tuck me in? Pull my ribbon bookmark all the way up, nice and snug, like a blanket. Just like that. Thank you.',
  'Goodnight, little book. Goodnight, moon with both eyes closed. Goodnight, drums and balloons, quiet as falling snow. Goodnight, little lamp, turned all the way down. Goodnight, {name}. Shh. Everybody is sleeping now.',
];

export default {
  id: 'this-book-is-not-sleepy',
  title: 'This Book Is Not Sleepy',
  mood: 'bedtime',
  genre: 'sleepy',
  voice: 'argues-with-reader',
  touches: ['talks-to-reader', 'slow-down'],
  blurb:
    'This book is wide awake and wants to party! Only {name} can calm it down, with a yawn, a whisper, a soft pat and some very slow counting.',
  lesson: 'Slow, quiet things help busy bodies rest.',
  artStyle:
    'Soft watercolor and colored pencil on thick textured paper, with the book itself as the main character: a small, chunky hardback with round eyes in its cover, a red ribbon bookmark and pages that flap like arms. Early pages burst with bright party color (tangerine drums, cherry balloons, a spinning mirror-ball moon) and big wobbly hand-lettered words; page by page the palette cools to dusky lilac, slate blue and pale gold, the letters stretch and droop, a little lamp drawn on the page dims, and the moon closes one eye, then both. Gentle, cozy and funny, never scary.',
  scenes: [
    'A chunky little book with round eyes, bouncing on a bed, pages flapping.',
    'The book’s pages bursting with drums, balloons and a mirror-ball moon.',
    'Big droopy letters stretching into a yawn across the page.',
    'Tiny whispered letters floating like dandelion fluff.',
    'A hand gently patting the page; the book’s eyes half closed.',
    'Fluffy shapes floating slowly over the book’s middle fold.',
    'A small lamp drawn on the page, turning itself down.',
    'A pale moon on the page with one eye shut.',
    'Musical notes drifting off the page and fading.',
    'The book slumped, mid-word, its last letters trailing away.',
    'A red ribbon bookmark pulled up snug like a blanket.',
    'The book asleep on a pillow beside a sleeping child, room dark and blue.',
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
      ask: 'What sleepy thing should {name} do first: a long stretch or a big yawn?',
      options: [
        {
          icon: '🙆',
          label: 'A long stretch',
          line: '{name} stretches up high… and out comes a great big yawn.',
        },
        {
          icon: '🥱',
          label: 'A big yawn',
          line: '{name} opens wide for a great big yawn. Hooo-aaah.',
        },
      ],
    },
    {
      afterPage: 5,
      ask: 'What should {name} count, very slowly: fluffy sheep or fluffy clouds?',
      options: [
        {
          icon: '🐑',
          label: 'Fluffy sheep',
          line: '{name} counts fluffy sheep, very, very slowly.',
        },
        {
          icon: '☁️',
          label: 'Fluffy clouds',
          line: '{name} counts fluffy clouds, very, very slowly.',
        },
      ],
    },
  ],
} satisfies StarterStory;
