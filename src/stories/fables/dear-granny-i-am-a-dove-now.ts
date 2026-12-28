import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Doves only, {name}.',
  'Dear Granny: Pudding!',
  'Splat! White paint.',
  'Welcome, new dove!',
  'Coo? Coo is hard.',
  'Seconds! Yum!',
  'CHAK! Uh-oh.',
  'Doves don’t chak.',
  'Who are you?',
  'Dear {name}: Help.',
  'Dear Jasper: Bath!',
  'It’s me. Sorry.',
  'Come home! Come Thursday!',
  'Goodnight, {name}. Chak.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  '{name} brings letters at night. There’s a house where the doves live. The sign says, “We have pudding every night! DOVES ONLY.”',
  '“Dear Granny, I can smell pudding! I want some! But I’m a jackdaw. That’s a black bird. So I have a plan. CHAK! Love, Jasper.”',
  '“Dear {name}, I sat in a bucket of white paint! Doves are white, and now I am too! Do I look like a dove? Jasper.”',
  '“Dear new dove, Welcome! You look a little lumpy. But come and eat with us! Love, Madame Velvetcoo.” She thinks he’s a dove!',
  '“Dear Granny, It worked! The pudding is so good! But I have to say coo, like a dove. It’s hard! Love, Jasper.”',
  'Here are the doves’ rules. “One. Say coo very softly. Two. Don’t flap. Three. Good doves get more pudding!”',
  'More pudding! Jasper is so happy that he forgets to say coo. He says… CHAK! All the doves stop and stare at him.',
  '“Dear new dove, Doves don’t say chak! And you’re dripping paint. You’re not a dove. Please go home. Madame Velvetcoo.”',
  'So he goes home. But his family doesn’t know him! “Dear white bird, Who are you? Our Jasper is black. From Granny.”',
  '“Dear {name}, The doves don’t want me. Granny doesn’t know me. I’m not anybody! I’m just sticky and cold. Please help! Jasper.”',
  '“Dear Jasper, Wash the paint off in the pond. Then tell everyone the truth. Your friend, {name}.”',
  '“Dear Granny and Doves, It’s me! I was under the paint. I acted like a dove so I could get pudding. I’m sorry. Love, Jasper.”',
  '“Come home right now! Your nest is warm,” writes Granny. “You can come and visit us too,” write the doves. “Come as a jackdaw!”',
  'There’s a note on Jasper’s nest. “It’s so much easier to be me. Goodnight, {name}. Chak.” He says it very softly.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'It is bedtime on Hush Hill, and {name} is the night postie. A sign hangs on the dovecote: Moonseed Pudding every night. DOVES ONLY. Sorry.',
  'Dear Granny, I can smell the pudding from our chimney. It smells wobbly. I have a plan. Yours crumbily, Jasper. P.S. CHAK!',
  'Dear {name}, please don’t tell. I sat in a bucket of white fence paint. I am very white and a bit sticky. Am I a dove? Jasper',
  'Dear New Dove, welcome to the dovecote! You are a little lumpy, but do come to supper. Please coo. With softest coos, Madame Velvetcoo',
  'Dear Granny, I’m IN! The pudding is wonderful. But I have to say coo, and my beak keeps wanting to say something else. Jasper (Dove)',
  'DOVECOTE SUPPER RULES. One: coo softly. Two: no flapping at the table. Three: good doves get seconds. (Scribbled underneath: SECONDS!!!)',
  'Here come the seconds. Jasper is so excited that it pops right out: CHAK! Every dove stops chewing. Drip, drip goes his paint onto the tablecloth.',
  'Dear New Dove, we heard a CHAK. Doves do not chak. Also, you are dripping. Please fly home. Politely, Madame Velvetcoo',
  'Dear White Bird, we do not know any white birds. Our Jasper is black and grey with silvery eyes. Please get off our chimney. Granny Sootwing',
  'Dear {name}, I’m not a dove. I’m not a jackdaw. I’m a sticky white nobody on a gate, and it’s cold. What do I do? Jasper',
  'Dear Jasper, splash in the moon pond till the paint comes off. Then write the truth to everybody. Your friend, {name}. P.S. Scrub behind your wings.',
  'Dear Granny and Dear Doves, it’s me, Jasper, under the paint. I pretended to be someone else, just for pudding. I’m sorry. Yours truly, Jasper (jackdaw)',
  'Dear Jasper, come home this minute, your nest is warm! Love, Granny. And: Dear Jasper, jackdaws may visit on Thursdays. As jackdaws. Madame Velvetcoo',
  'A note on a cosy nest: Gone to sleep. Being me is much easier. Goodnight, Granny. Goodnight, Doves. Goodnight, {name}. P.S. chak (very quietly)',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'It is bedtime on Hush Hill, and {name} is the night postie. A sign hangs on the dovecote door: Moonseed Pudding served every night. DOVES ONLY. Sorry.',
  'Dear Granny, I can smell that pudding from our chimney. It smells warm and wobbly and full of honey. I have a plan. Yours crumbily, Jasper Chakworth. P.S. CHAK!',
  'Dear {name}, don’t tell. I sat in a bucket of white fence paint. Now I’m very white and a bit sticky. Do I look like a dove? Yours drippily, Jasper',
  'Dear New Dove, welcome to the dovecote! You are rather lumpy, and stuck to the doorstep, but do come to supper. Please coo. With softest coos, Madame Velvetcoo',
  'Dear Granny, I’m IN! The pudding is wonderful. But I must say coo, and my beak keeps wanting to say something else. I’m holding it in. Jasper (Dove)',
  'DOVECOTE SUPPER RULES. One: coo softly. Two: no flapping at the table. Three: good doves get seconds. Underneath, in sticky writing, someone has added: SECONDS!!! YES PLEASE!!!',
  'Here come the seconds, a whole wobbly bowl. Jasper is so excited that it pops right out: CHAK! Every dove stops chewing. Drip, drip goes his paint onto the tablecloth.',
  'Dear New Dove, we heard a CHAK. Doves do not chak. Also, you dripped on Aunt Coobella. You are a jackdaw, we think. Please fly home. Politely, Madame Velvetcoo',
  'Dear White Bird, we do not know any white birds. Our Jasper is black and grey, with silvery eyes and one tail feather sticking up. Please get off our chimney. Granny Sootwing',
  'Dear {name}, I’m not a dove. I’m not a jackdaw. I’m a sticky white nobody on a gate, and it’s getting cold. I only wanted pudding. What do I do? Jasper',
  'Dear Jasper, splash in the moon pond till the paint floats away. Then write the truth to everybody, the doves and Granny too. Your friend, {name}. P.S. Scrub behind your wings.',
  'Dear Granny and Dear Doves, it’s me, Jasper, under the paint. I pretended to be someone else for pudding, and ended up belonging nowhere. I’m sorry. Yours truly, Jasper (jackdaw)',
  'Dear Jasper, come home this minute, your nest is warm! Love, Granny. And: Dear Jasper, jackdaws may visit on Thursdays. As jackdaws. You may chak once. Madame Velvetcoo',
  'A note pinned to a cosy nest: Gone to sleep. Being me is much easier. Goodnight, Granny. Goodnight, Doves. Goodnight, {name}. Yours sleepily, Jasper. P.S. chak (very quietly)',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'It is bedtime on Hush Hill, and {name} is the night postie, with a bag full of letters. A sign hangs on the dovecote door: Moonseed Pudding served every night. DOVES ONLY. Sorry.',
  'Dear Granny, I can smell that pudding all the way from our chimney. It smells warm and wobbly and full of honey. I have a plan. Yours crumbily, Jasper Chakworth. P.S. CHAK!',
  'Dear {name}, please don’t tell anyone. I sat in a bucket of white fence paint. I am now extremely white and a bit sticky. Do I look like a dove? Yours drippily, Jasper',
  'Dear New Dove, welcome to the Dovecote of Hush Hill! You are lumpier than most doves, and you seem stuck to the doorstep, but do come to supper. Please coo. With softest coos, Madame Velvetcoo',
  'Dear Granny, I’m IN! The pudding is wonderful. But I have to say coo all the time, and my beak keeps wanting to say something else. I am holding it in very hard. Jasper (Dove)',
  'DOVECOTE SUPPER RULES. One: coo softly. Two: no flapping at the table. Three: good doves get seconds. Underneath, in wobbly, sticky writing, someone has added: SECONDS!!! YES PLEASE!!!',
  'Here come the seconds, a whole wobbly bowl of them. Jasper is so excited that it pops right out of his beak: CHAK! Every dove stops chewing. Drip, drip goes his paint onto the lacy tablecloth.',
  'Dear New Dove, we all heard a CHAK. Doves do not chak. Also, you have dripped on the tablecloth, the doorstep and Aunt Coobella. We think you are a jackdaw. Please fly home. Politely, Madame Velvetcoo',
  'Dear White Bird, we do not know any white birds. Our Jasper is black and grey, with silvery eyes and one tail feather that sticks straight up. Please get off our chimney. Yours, Granny Sootwing',
  'Dear {name}, I’m not a dove. I’m not a jackdaw. I’m a sticky white nobody sitting on a gate, and it’s getting cold. I only wanted pudding. What do I do? Yours sadly, Jasper',
  'Dear Jasper, splash in the moon pond until the paint floats away. Then write the truth to everybody, the doves and Granny too. Your friend, {name}. P.S. Scrub behind your wings.',
  'Dear Granny and Dear Doves, it’s me, Jasper, under the paint. I pretended to be someone else, just for pudding, and I ended up belonging nowhere. I’m sorry. Yours truly, Jasper (jackdaw)',
  'Dear Jasper, come home this minute, your nest is warm! Love, Granny. And from the dovecote: Dear Jasper, jackdaws may visit on Thursdays. As jackdaws. You may chak once. Madame Velvetcoo',
  'A note pinned to a cosy nest: Gone to sleep. Being me is much easier than being a dove. Goodnight, Granny. Goodnight, Doves. Goodnight, {name}. Yours sleepily, Jasper. P.S. chak (very quietly)',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'It is bedtime on Hush Hill, and {name} is the night postie, with a bag full of letters and a little lantern. A sign hangs on the dovecote door: Moonseed Pudding served every night. DOVES ONLY. Sorry.',
  'Dear Granny, I can smell that pudding all the way from our chimney. It smells warm and wobbly and full of honey, and my tummy is rumbling like thunder. I have a plan. Yours crumbily, Jasper Chakworth. P.S. CHAK!',
  'Dear {name}, please don’t tell anyone. I sat in a bucket of white fence paint. I am now extremely white and a bit sticky, and a leaf is stuck to my bottom. Do I look like a dove? Yours drippily, Jasper',
  'Dear New Dove, welcome to the Dovecote of Hush Hill! You are a little lumpier than most doves, and you seem to be stuck to the doorstep, but do come to supper. Please coo. With softest coos, Madame Velvetcoo',
  'Dear Granny, I’m IN! The pudding is wonderful, the bowls are tiny and the doves are very polite. But I have to say coo all the time, and my beak keeps wanting to say something else. I am holding it in very hard. Jasper (Dove)',
  'DOVECOTE SUPPER RULES. One: coo softly. Two: no flapping at the table. Three: good doves get seconds. Underneath, in wobbly, sticky, slightly white writing, someone has added: SECONDS!!! YES PLEASE!!!',
  'Here come the seconds, a whole wobbly bowl of honey pudding. Jasper is so excited that it pops right out of his beak before he can stop it: CHAK! Every dove stops chewing. Drip, drip goes his paint onto the lacy tablecloth.',
  'Dear New Dove, we all heard a CHAK. Doves do not chak. Also, you have dripped on the tablecloth, the doorstep and poor Aunt Coobella. We think you are a jackdaw. Please fly home. Politely, but firmly, Madame Velvetcoo',
  'Dear White Bird, we do not know any white birds. Our Jasper is black and grey, with silvery eyes and one tail feather that sticks straight up. Please get off our chimney, you are scaring the sparrows. Yours, Granny Sootwing',
  'Dear {name}, I’m not a dove. I’m not a jackdaw. I’m a sticky white nobody sitting on a gate, and it’s getting cold and dark. I only wanted some pudding. What do I do now? Yours very sadly, Jasper',
  'Dear Jasper, splash in the moon pond until every bit of paint floats away. Then write the truth to everybody, the doves and Granny too. The truth is the quickest way home. Your friend, {name}. P.S. Scrub behind your wings.',
  'Dear Granny and Dear Doves, it’s me, Jasper, under the paint. I pretended to be someone else, just for pudding, and I ended up belonging nowhere at all. I’m sorry about the tablecloth. Yours truly, Jasper (jackdaw)',
  'Dear Jasper, come home this minute, your nest is warm and so is your granny! Love, Granny. And from the dovecote: Dear Jasper, jackdaws may visit on Thursdays. As jackdaws. You may chak once. Madame Velvetcoo',
  'A note pinned to a cosy nest on the chimney: Gone to sleep. Being me is much easier than being a dove. Goodnight, Granny. Goodnight, Doves. Goodnight, {name}. Yours sleepily, Jasper. P.S. chak (very, very quietly)',
];

export default {
  id: 'dear-granny-i-am-a-dove-now',
  title: 'Dear Granny, I Am a Dove Now (Love, Jasper)',
  mood: 'bedtime',
  genre: 'fablesYourself',
  voice: 'letters',
  touches: ['oops-to-wow', 'grumpy-heart'],
  source: { tale: 'The Jackdaw and the Doves', origin: 'Aesop’s Fables (Townsend no. 201)' },
  blurb:
    'Jasper Chakworth would do anything for the doves’ honey pudding, even sit in a bucket of white paint. The doves aren’t fooled for long, Granny doesn’t recognise him, and only night postie {name} knows what to write back.',
  lesson:
    'If you pretend to be someone you’re not, you can lose your place everywhere. Being you is the cosiest place to be.',
  artStyle:
    'Ink line and soft watercolor on cream paper, made to look like a scrapbook of real letters: each page shows the letter itself (torn notebook paper with honey smudges for Jasper, lilac scalloped notepaper with curly writing for Madame Velvetcoo, big wobbly capitals on brown parcel paper for Granny, a neat card from the child) laid over a small night scene. Palette of moonlight blue, lavender, soot grey and honey gold. Hush Hill is a round hill with a tall white wooden dovecote full of little arched doors, lit from inside, and, across a dip, a crooked brick chimney with a messy jackdaw nest on top; at the bottom is a still, silver moon pond. Jasper Chakworth is a scruffy jackdaw, black with a soft grey hood, pale silvery eyes and one tail feather that sticks straight up; a tiny pudding spoon is always tucked under his wing. Painted, he is lumpy and drippy white with black showing at the edges, a leaf stuck to his bottom. Madame Velvetcoo is a plump, pearly lilac dove with a lace collar of feathers; Aunt Coobella is a small white dove who ends up with a white paint drip on her head. Granny Sootwing is an old jackdaw with a grey shawl and narrowed, squinty eyes. The child carries a postbag and a small lantern.',
  scenes: [
    'Night on Hush Hill: the child with a postbag and lantern reading the DOVES ONLY sign on the glowing dovecote.',
    'Jasper on the chimney, sniffing the air dreamily, writing a smudgy letter; Granny asleep in the nest behind.',
    'Jasper climbing out of a bucket of white fence paint behind the bakery, dripping, a leaf stuck to his bottom.',
    'Madame Velvetcoo welcoming a lumpy white “dove” whose feet are stuck to the doorstep.',
    'Jasper at the supper table among neat doves, beak clamped shut, cheeks bulging, trying to coo.',
    'The supper rules on a pinned card, with SECONDS!!! scribbled underneath in sticky white.',
    'A big bowl of honey pudding arriving; Jasper with beak wide open mid-CHAK; every dove frozen; paint dripping on lace.',
    'Madame Velvetcoo pointing politely at the door; Aunt Coobella with a white drip on her head.',
    'Granny Sootwing on the chimney squinting at the white bird, shooing; sparrows peeking out.',
    'Jasper alone on a gate in the dark, sticky and small, writing a letter.',
    'The child writing back by lantern light; then Jasper splashing in the silver moon pond, paint floating off.',
    'A clean black-and-grey Jasper writing one letter to two places, the child carrying it.',
    'Granny with wings wide open on the chimney; the dovecote sign with a new line: JACKDAWS WELCOME ON THURSDAYS.',
    'Jasper asleep in the cosy nest beside Granny, a note pinned to the edge, the moon shining on Hush Hill.',
  ],
  text: {
    '2-3': { simple: step1, harder: step2, challenging: step3 },
    '4-5': { simple: step2, harder: step3, challenging: step4 },
    '6-7': { simple: step3, harder: step4, challenging: step5 },
    '8-9': { simple: step4, harder: step5, challenging: step6 },
  },
  choices: [
    {
      afterPage: 3,
      ask: 'Jasper wants an answer. What should {name} write back: “You look very white!” or “You look like a sticky jackdaw!”?',
      options: [
        {
          icon: '🤍',
          label: 'You look very white!',
          line: '{name} writes back: You look very white! (And very drippy.)',
        },
        {
          icon: '🖤',
          label: 'A sticky jackdaw!',
          line: '{name} writes back: You look like a sticky jackdaw! But off Jasper flies anyway.',
        },
      ],
    },
    {
      afterPage: 10,
      ask: 'What should {name} send along with the next letter to Jasper: a fluffy towel or a bar of blueberry soap?',
      options: [
        {
          icon: '🧺',
          label: 'A fluffy towel',
          line: '{name} tucks a fluffy towel into the postbag.',
        },
        {
          icon: '🫧',
          label: 'Blueberry soap',
          line: '{name} tucks a bar of blueberry soap into the postbag.',
        },
      ],
    },
  ],
} satisfies StarterStory;
