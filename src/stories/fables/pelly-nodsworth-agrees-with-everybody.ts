import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Dear {name}: post, please!',
  'Dear Pelly: COLD is best!',
  '“Mm-hm! Cold!” Love, Pelly.',
  'Dear Pelly: WARM is best! “Mm-hm!”',
  'Come for porridge!',
  'Hooo! Ffff! Hot AND cold?',
  'Dear Yak: me too!',
  'Dear Pelly: WHICH?',
  'What do YOU like? Love, {name}.',
  'Ptoo! Seeds out!',
  'Dear Pelly: thank you!',
  'Hooo! Ffff! Hooray!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  '“Dear {name}, I live between the cold side and the hot side of our planet. Please ride my tricycle and carry my letters! Mm-hm! Love, Pelly the hamster.”',
  '“Dear Pelly, I live on the cold side. Cold is the best! Don’t you think so? From Ulfred the yak.” A yak is a big, furry animal.',
  '“Dear Ulfred, mm-hm! Cold is the best! I love it! Love, Pelly.” Pelly says yes to everyone. That’s how he makes them happy.',
  '“Dear Pelly, I live on the hot side. Warm is the best! From Sunniva the gecko.” “Dear Sunniva, mm-hm! Warm is the best! Love, Pelly.” Uh-oh!',
  '“Dear Pelly, please come and eat with me on Tuesday. {name} can come too! We’ll have hot porridge. From Ulfred.”',
  '“Dear Sunniva, Pelly says he loves cold. But he blew on his paws to make them warm! What does he really like? From Ulfred.”',
  '“Dear Ulfred, that’s funny! Pelly told me that he doesn’t like cold at all! Let’s look at each other’s letters. From Sunniva.”',
  '“Dear Pelly, we read all your letters! You told us two different things. Which one do you like, cold or warm? From Ulfred and Sunniva.”',
  '“Dear Pelly, what do YOU like? Don’t say what they want to hear. Just tell the truth! Love, {name}.”',
  '“Dear Ulfred and Sunniva, I like both! I like cold for sledding. I like warm for my toes. I’m sorry I didn’t say so. Love, Pelly.”',
  '“Dear Pelly, thank you for telling the truth! Now we know what you really like. Let’s have a party! From Ulfred and Sunniva.”',
  'First they go sledding in the cold. Then they warm up their toes. Everyone likes it, and Pelly likes it the most! {name} cheers.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Dear {name}, Welcome to my Post Office on the Middle Stripe of Planet Ticklemoss. Please carry my letters! Agreeably yours, Pelly the hamster.',
  'Dear Pelly, Up here on the Cold Side, cold is best. Snow is best. Warm is soggy. Agree? Coldly (nicely), Ulfred the yak.',
  'Dear Ulfred, Mm-hm! Cold is THE best! I love cold! I always say so! Agreeably yours, Pelly. P.S. Sorry about the seed.',
  'Dear Pelly, Down on the Hot Side, warm is best. Agree? Toastily, Sunniva the gecko. Dear Sunniva, Mm-hm! Warm is THE best! Agreeably, Pelly. Uh-oh! Now Pelly has said yes to both of them.',
  'Dear Pelly, Come up for porridge on Tuesday. {name} can come too. Please bring nothing warm. Coldly (nicely), Ulfred.',
  'Dear Gecko, Pelly told me he loves cold. But he blew on his paws to warm them. HOOO. Then he blew on his porridge to cool it. FFFF. Same mouth! What does he really like? Worried, Ulfred.',
  'Dear Yak, Funny you ask. Pelly wrote that he HATES cold. Here is his letter. Send me yours. Toastily, Sunniva.',
  'Dear Pelly, We swapped letters. Which is it, cold or warm? Signed, Ulfred (cold) and Sunniva (warm). P.S. We write to each other now.',
  'Dear Pelly, I carried all your letters. What do YOU like? Not Ulfred. Not Sunniva. You. Love, {name}. P.S. Empty your cheeks first.',
  'Dear Ulfred and Sunniva, Ptoo! Seeds out. The truth: I like cold for sledging and warm for toes. Sorry. Honestly yours, Pelly.',
  'Dear Pelly, Thank you. Now when you say something, we know you mean it. Party on the Middle Stripe! Ulfred and Sunniva.',
  'A sign: SLEDGING AT TWO. WARM TOES AT THREE. Pelly blows HOOO on his paws and FFFF on his cocoa. {name} cheers.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Dear {name}, Welcome to my Post Office on the Middle Stripe of Planet Ticklemoss, between the Cold Side and the Hot Side. Please help me carry my letters! Agreeably yours, Pelly Nodsworth (hamster, cheeks full).',
  'Dear Pelly, Up here on the Cold Side, cold is best. Snow is best. Icicles are best. Warm is soggy and nobody needs it. You agree, yes? Coldly (in a nice way), Ulfred Snowshag, Very Large Yak.',
  'Dear Ulfred, Mm-hm! Cold is THE best! I love cold so much! I always say so! Agreeably yours, Pelly. P.S. Sorry about the sunflower seed stuck to this. My cheeks are very full.',
  'Dear Pelly, Down here on the Hot Side, warm is best. Cold is horrid. Agree? Toastily, Sunniva Basksworth, Gecko. Dear Sunniva, Mm-hm! Warm is THE best! I hate cold! Agreeably, Pelly.',
  'Dear Pelly, Please come up for porridge on Tuesday. Your helper {name} can come too. Please bring nothing warm. I have named all my icicles and they get nervous. Coldly (nicely), Ulfred.',
  'Dear Gecko, We have never met, but I must tell somebody. Pelly blew on his paws to warm them up. HOOO. Then he blew on his porridge to cool it down. FFFF. Same mouth! Which one is the real Pelly? Worried, Ulfred.',
  'Dear Yak, Funny you should ask. Pelly wrote to me that he HATES cold. I am sending you his letter. Please send me yours. I think we should compare. Toastily, Sunniva.',
  'Dear Pelly, We have swapped your letters. One says you love cold. One says you hate it. Which is it? Signed, Ulfred (cold) and Sunniva (warm). P.S. We write to each other every day now.',
  'Dear Pelly, I carried every one of your letters, so I know. What do YOU like? Not Ulfred. Not Sunniva. You. Love, {name}. P.S. Maybe empty your cheeks first. It might help.',
  'Dear Ulfred and Sunniva, Ptoo! Forty-seven seeds out. Here is the truth. I like cold for sledging and warm for toes. I said mm-hm to everybody so you would both like me. Sorry. Honestly yours, Pelly.',
  'Dear Pelly, Thank you. That is the first letter that sounds like you. Now when you say something, we will know you mean it. Party on the Middle Stripe, Saturday! Ulfred brings snow. Sunniva brings sun.',
  'A sign at the party: SLEDGING AT TWO. WARM TOES AT THREE. Pelly blows HOOO on his cold paws and FFFF on his hot cocoa. {name} hands out the mugs. Nobody minds one bit.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Dear {name}, Welcome to my Post Office on the Middle Stripe of Planet Ticklemoss, the thin bit between the Cold Side and the Hot Side. Please help me carry my letters on the post tricycle! Agreeably yours, Pelly Nodsworth (hamster, cheeks full).',
  'Dear Pelly, Up here on the Cold Side, cold is best. Snow is best. Icicles are best. Warm is soggy and nobody needs it, except possibly soup. You agree, yes? Coldly (in a nice way), Ulfred Snowshag, Very Large Yak.',
  'Dear Ulfred, Mm-hm! Cold is THE best! I love cold so very much! I always say so! Agreeably yours, Pelly. P.S. Sorry about the sunflower seed stuck to this letter. My cheeks are very full. They usually are.',
  'Dear Pelly, Down here on the Hot Side, warm is best. Cold is horrid and makes my toes go stiff. Agree? Toastily, Sunniva Basksworth, Gecko. Dear Sunniva, Mm-hm! Warm is THE best! I hate cold! Agreeably, Pelly.',
  'Dear Pelly, Please come up for porridge on Tuesday. Your helper {name} can come too. Please bring nothing warm. I have named all my icicles, and they get nervous around warm things. Coldly (nicely), Ulfred.',
  'Dear Gecko, We have never met, but I must tell somebody. At breakfast, Pelly blew on his paws to warm them up. HOOO. Then he blew on his porridge to cool it down. FFFF. The very same mouth! Which one is the real Pelly? Worried, Ulfred.',
  'Dear Yak, Funny you should ask. Pelly wrote to me that he HATES cold. I have his letter right here, and I am sending it to you. Please send me yours. I think we should compare. Toastily, Sunniva.',
  'Dear Pelly, We have swapped your letters. One says you love cold. One says you hate it. They cannot both be true. Which is it? Signed, Ulfred (cold) and Sunniva (warm). P.S. We write to each other every single day now.',
  'Dear Pelly, I carried every one of your letters up and down the mountain, so I know what they say. What do YOU like? Not Ulfred. Not Sunniva. You. Love, {name}. P.S. Maybe empty your cheeks first. It might help.',
  'Dear Ulfred and Sunniva, Ptoo! Forty-seven seeds out. Now I can talk properly. Here is the truth. I like cold for sledging and warm for toes. I said mm-hm to everybody so you would both like me. I am sorry. Honestly yours, Pelly.',
  'Dear Pelly, Thank you. That is the very first letter that sounds like you. From now on, when you say something, we will know you mean it. Party on the Middle Stripe, Saturday! Ulfred brings snow. Sunniva brings sunshine.',
  'A sign at the party: SLEDGING AT TWO. WARM TOES AT THREE. Pelly zooms down the snow, then blows HOOO on his cold paws and FFFF on his hot cocoa. {name} hands out the mugs. Nobody minds one little bit.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'Dear {name}, Welcome to my Post Office on the Middle Stripe of Planet Ticklemoss, the thin, in-between bit where the Cold Side meets the Hot Side. Please help me carry my letters on the squeaky post tricycle! Agreeably yours, Pelly Nodsworth (hamster, cheeks full).',
  'Dear Pelly, Up here on the Cold Side, cold is best. Snow is best. Icicles are absolutely best. Warm is soggy and nobody needs it, except possibly soup, and even then only a little. You agree, yes? Coldly (in a nice way), Ulfred Snowshag, Very Large Yak.',
  'Dear Ulfred, Mm-hm! Cold is THE best! I love cold so very, very much! I always say so! Agreeably yours, Pelly. P.S. Sorry about the sunflower seed stuck to this letter. My cheeks are extremely full. They usually are, which makes talking tricky.',
  'Dear Pelly, Down here on the Hot Side, warm is best. Cold is horrid and makes my toes go stiff as twigs. Agree? Toastily, Sunniva Basksworth, Gecko. Dear Sunniva, Mm-hm! Warm is THE best! I hate cold! I always say so! Agreeably, Pelly.',
  'Dear Pelly, Please come up for porridge on Tuesday. Your helper {name} can come too, if wrapped up well. Please bring nothing warm. I have named all of my icicles, and they get terribly nervous around warm things. Coldly (nicely), Ulfred.',
  'Dear Gecko, We have never met, but I must tell somebody. At breakfast, Pelly blew on his paws to warm them up. HOOO. A minute later, he blew on his porridge to cool it down. FFFF. The very same mouth! Hot AND cold! Which one is the real Pelly? Worried, Ulfred.',
  'Dear Yak, Funny you should ask. Pelly wrote to me that he HATES cold, with three underlines. I have his letter right here, and I am sending it to you. Please send me yours. I think we should compare them carefully. Toastily, Sunniva.',
  'Dear Pelly, We have swapped your letters. One says you love cold. One says you hate it. They cannot both be true, and we are a little bit hurt. Which is it? Signed, Ulfred (cold) and Sunniva (warm). P.S. We write to each other every single day now.',
  'Dear Pelly, I carried every one of your letters up and down that mountain, so I know exactly what they say. What do YOU like? Not Ulfred. Not Sunniva. You. Love, {name}. P.S. Maybe empty your cheeks first. It might really help.',
  'Dear Ulfred and Sunniva, Ptoo! Forty-seven seeds out, and one raisin. Now I can talk properly. Here is the truth. I like cold for sledging and warm for toes. I said mm-hm to everybody so you would both like me, but it just muddled you. I am sorry. Honestly yours, Pelly.',
  'Dear Pelly, Thank you. That is the very first letter that truly sounds like you. From now on, when you say something, we will know you really mean it. Party on the Middle Stripe, Saturday! Ulfred brings snow. Sunniva brings sunshine. Bring yourself.',
  'A sign at the party: SLEDGING AT TWO. WARM TOES AT THREE. Pelly zooms down the snow, then blows HOOO on his cold paws and FFFF on his hot cocoa. {name} hands out the mugs. Ulfred and Sunniva just smile. They know which Pelly is real now: both.',
];

export default {
  id: 'pelly-nodsworth-agrees-with-everybody',
  title: 'Pelly Nodsworth Agrees With Everybody (Mm-hm!)',
  mood: 'daytime',
  genre: 'fablesTruth',
  voice: 'letters',
  touches: ['opposite-pals', 'grumpy-heart'],
  source: { tale: 'The Man and the Satyr', origin: "Aesop's Fables (Townsend no. 257)" },
  blurb:
    'Pelly the hamster’s cheeks are so full of seeds that all he can say is “Mm-hm!” So he tells a snowy yak that cold is best, and a sunny gecko that warm is best. Then the yak sees him blow hot AND cold at breakfast, and {name} is carrying all the letters.',
  lesson: 'Say the same true thing to everyone, and your friends will know they can trust you.',
  artStyle:
    'Cosy mixed-media picture-book art: every page is a real-looking letter, postcard or sign laid over a painted background, with stamps, smudges, a stray sunflower seed and doodles in the margins. Planet Ticklemoss is split down the middle: the Cold Side in icy blues, lilac and white with a snowy mountain, the Hot Side in apricot, sand and coral with sun-baked rocks, and the Middle Stripe in soft twilight violet where a tiny round post office with a red door sits. Pelly Nodsworth is a small golden hamster with enormously stuffed cheeks, a red postal sash and a satchel; seeds poke out of his mouth until page ten, when his cheeks are suddenly slim. His letters are in small loopy writing. Ulfred Snowshag is a huge shaggy white yak with blue-grey horns hung with tiny named icicles on strings; his letters are in giant blocky capitals on pale blue paper. Sunniva Basksworth is a slim apricot gecko with freckled toes, a striped beach towel over one shoulder and an ice-lolly-shaped fan; her letters are on sandy yellow paper with sun stamps. The child rides a squeaky red post tricycle with a basket of letters.',
  scenes: [
    'A tiny round post office on the twilight Middle Stripe; Pelly the hamster with stuffed cheeks handing the child a postal sash; a letter in loopy writing.',
    'A giant blocky-capital letter on blue paper; behind it Ulfred the yak on a snowy peak, icicles dangling from his horns, frowning at the sun.',
    'Pelly’s reply with a sunflower seed stuck to it; Pelly nodding hard, seeds popping from his cheeks.',
    'A sandy yellow letter with sun stamps from Sunniva the gecko lounging on a hot rock; Pelly’s identical eager reply beside it.',
    'An invitation card shaped like a porridge bowl; the child pedalling the post tricycle up the snowy mountain.',
    'Ulfred’s worried letter; in the picture, Pelly blowing HOOO on his paws, then FFFF on his porridge, while Ulfred stares with wide eyes.',
    'Sunniva’s letter with Pelly’s old letter clipped to it; Ulfred and Sunniva each reading at opposite ends of the planet.',
    'A letter in two handwritings, giant capitals and neat sunny script; Pelly reading it with his cheeks bulging even bigger in panic.',
    'The child’s own postcard, in round child writing with a drawing of a hamster with smaller cheeks.',
    'Pelly spitting a shower of forty-seven seeds into a bucket; his honest letter, cheeks finally slim.',
    'A joyful party invitation decorated with a snowflake on one side and a sun on the other.',
    'A party on the Middle Stripe: a snow slope on one side, a warm sunny rug on the other; Pelly blowing on his paws and his cocoa; the child handing out mugs; Ulfred and Sunniva side by side.',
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
      ask: 'Which way should {name} pedal the post tricycle first: up to the snowy Cold Side, or down to the sunny Hot Side?',
      options: [
        {
          icon: '❄️',
          label: 'Up to the snow',
          line: '{name} pedals up the snowy mountain first. Brrr! A new letter is waiting.',
        },
        {
          icon: '☀️',
          label: 'Down to the sun',
          line: '{name} pedals down to the sunny rocks first. Phew! A new letter is waiting.',
        },
      ],
    },
    {
      afterPage: 8,
      ask: 'Pelly is in a muddle. Should {name} write to Pelly on a snowman postcard or a sunshine postcard?',
      options: [
        {
          icon: '⛄',
          label: 'Snowman postcard',
          line: '{name} picks a postcard with a snowman on it.',
        },
        {
          icon: '🌞',
          label: 'Sunshine postcard',
          line: '{name} picks a postcard with a big sun on it.',
        },
      ],
    },
  ],
} satisfies StarterStory;
