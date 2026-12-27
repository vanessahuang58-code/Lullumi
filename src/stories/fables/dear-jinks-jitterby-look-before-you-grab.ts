import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'PRICKETS WANTED!',
  'Help, {name}! Quick!',
  'Chirp! Chirp!',
  'Grab, grab, grab!',
  'My SLIPPER!',
  'One more singer!',
  'Yours most prickly.',
  'Grab it QUICK!',
  'STOP! Look first!',
  'Look before you grab.',
  'Sorry. Slowly.',
  'Tap-tap-tap!',
  'Chirp! Tap! Chirp!',
  'Goodnight… slowly.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  '{name} sees a sign. “I NEED PRICKETS! They sing chirp, chirp! Come to my show tonight! Love, Jinks.” Jinks meant CRICKETS, but was in a hurry and wrote it wrong!',
  '“Dear {name}, I need ten crickets to be the singers in my show, and I need them tonight! Please help me find them. Hurry! From Jinks.”',
  '“Dear Jinks, I’m a cricket! I can sing in your show. But please be gentle when you pick me up. Love, Trilly.”',
  'Here’s a list from Jinks. “I have five crickets! I have a pinecone and a stick too. Oops! I grab so fast that I don’t look!”',
  '“Dear Jinks, You grabbed my SLIPPER! It isn’t a cricket! Now my foot is cold. Please look first. From Granny Mabwell the gerbil.”',
  '“Dear {name}, Now I have nine crickets! I just need one more. I’ll grab the next thing I see! From Jinks.”',
  '“Dear Jinks, I saw your sign for PRICKETS. Well, I’m very prickly! I’ll wait for you by the cactus. From Mrs Quillpinch.”',
  '“{name}! There’s a big one by the cactus! It must be a cricket. I’m going to grab it really fast! From Jinks.”',
  '“STOP, Jinks! Look first! It has claws and a curly tail. That’s not a cricket! That’s a SCORPION! From {name}.”',
  '“Thank you, {name}. If you grab me, Jinks, I might sting you by mistake. Ouch! Always look before you grab. From Mrs Quillpinch.”',
  '“Dear Mrs Quillpinch, I’m sorry. I was going too fast. I’ll slow down and look first now. From Jinks.”',
  '“Dear Jinks, That’s okay. I can’t chirp like a cricket. But I can tap my claws. Tap, tap, tap! Do you need a drummer?”',
  'It’s time for the show! The nine crickets sing. Mrs Quillpinch taps her claws. {name} holds the light. Chirp, chirp, tap, tap!',
  '“Dear {name}, Everyone is asleep now. Thank you for your help. I’m writing this very… slowly. Goodnight. Love, Jinks.”',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'A sign on the Big Rock, scribbled fast: “PRICKETS WANTED! For the Moonlight Chirp-Along. Come tonight! Love, Jinks (in a hurry).”',
  '“Dear {name}, I need ten singers for my concert, and the moons are nearly up! Bring a lantern. Quick, quick, quick! Jinks.”',
  '“Dear Jinks, I would love to sing! I chirp high and sweet. Please hop gently, and mind my feelers. Love, Trilly Fiddlewing.”',
  'Jinks’s list, very wobbly: “Singers: five crickets! Also one pinecone, one twig, one fluffy thing. Grab, grab, grab! No time to look!”',
  '“Dear Jinks, the fluffy thing was my SLIPPER. My foot is cold. Please look before you grab. Warmly, Granny Mabwell the gerbil.”',
  '“Dear {name}, nine singers in the basket! Only one more! Grab anything that chirps, or anything that looks chirpy! Hurry! Jinks.”',
  '“Dear Young Jerboa, I have come about your sign for PRICKETS. I am extremely prickly. I will wait by the cactus. Yours most prickly, Esmerelda Quillpinch.”',
  '“{name}! The last singer is waiting by the cactus! It’s big! I’m going to grab it QUICK, before it hops away! Jinks.”',
  '“STOP, Jinks! LOOK FIRST! Crickets don’t have pinchy claws. Crickets don’t have a tail curled up like a question mark! From {name}.”',
  '“Well spotted, {name}. Grab me, young Jinks, and you’d get a nasty prickle, drop your basket, and lose all nine singers. Look before you grab. E.Q.”',
  'A note in big, neat, slow letters: “Dear Mrs Quillpinch, I am sorry. I read too fast. I wrote too fast. I will look first now. Jinks.”',
  '“Apology accepted. I cannot chirp, I’m afraid. But I can tap my claws on a seed pod. Tap-tap-tap. Do you need a drummer? E.Q.”',
  'Concert programme: “The Moonlight Chirp-Along! Nine crickets. One prickly drummer. One jerboa conductor. And {name}, holding the lantern.” Chirp, chirp, tap-tap!',
  '“Dear {name}, the crickets are asleep. Mrs Quillpinch is asleep. Granny has her slipper back. I am writing this… very… slowly. Goodnight. Jinks.”',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'A sign on the Big Rock, scribbled very fast with one letter wrong: “PRICKETS WANTED! For the Moonlight Chirp-Along under the two moons. Come tonight! Love, Jinks Jitterby (in a hurry).”',
  '“Dear {name}, I need ten singers for my concert, and the moons are nearly up! Please bring a lantern. I have a basket with comfy seats. Quick, quick, quick! Jinks.”',
  '“Dear Jinks, I would love to sing! I chirp high and sweet, like a tiny fiddle. Please hop gently, and mind my feelers. They tangle. Love, Trilly Fiddlewing (cricket).”',
  'Jinks’s list, very wobbly: “Singers so far: five crickets! Also one pinecone, one twig, one beetle who was busy, and one fluffy thing. Grab, grab, grab! No time to look!”',
  '“Dear Jinks, the fluffy thing was my SLIPPER. I was wearing it at the time. My foot is now cold. Please look before you grab. Warmly (half of me), Granny Mabwell the gerbil.”',
  '“Dear {name}, nine singers in the basket! Only ONE more! Grab anything that chirps, or anything that looks a bit chirpy! The moons are up! Hurry, hurry! Jinks.”',
  '“Dear Young Jerboa, I have come about your sign asking for PRICKETS. I am extremely prickly. I shall wait by the tall cactus at moonrise. Yours most prickly, Esmerelda Quillpinch.”',
  '“{name}! Jinks here. The last singer is waiting by the cactus! It’s big, it’s sandy and it has a sort of curly bit! I’m going to grab it QUICK, before it hops away!”',
  '“STOP, Jinks! LOOK FIRST! Crickets don’t have big pinchy claws. Crickets don’t have a tail curled up like a question mark. That is NOT a cricket. From {name}.”',
  '“Well spotted, {name}. Grab me in a hurry, young Jinks, and you’d get a nasty prickle, drop your basket, and all nine singers would hop away into the night. Look before you grab. E. Quillpinch.”',
  'A note in big, neat, slow letters: “Dear Mrs Quillpinch, I am sorry I nearly grabbed you. I read too fast. I wrote too fast. I will look first now. From Jinks (going slowly).”',
  '“Dear Jinks, apology accepted. I cannot chirp, I’m afraid. But I can tap my claws on a seed pod, very neatly. Tap-tap-tap. Do you need a drummer? Yours most prickly, E.Q.”',
  'Concert programme: “The Moonlight Chirp-Along! Starring nine crickets, one prickly drummer and one jerboa conductor, with {name} holding the lantern. Please clap gently.” Chirp, chirp, tap-tap, chirp!',
  '“Dear {name}, the crickets are asleep. Mrs Quillpinch is asleep. Granny Mabwell has her slipper back. I am writing this… very… slowly… because I am… very… sleepy. Goodnight. Jinks.”',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'A sign on the Big Rock, scribbled very fast, with one letter wrong: “PRICKETS WANTED! For the Moonlight Chirp-Along, under the two moons. Come tonight! Comfy seats! Love, Jinks Jitterby (in a hurry).”',
  '“Dear {name}, I need ten singers for my concert, and the moons are nearly up! Please bring a lantern. I have a singers’ basket with comfy moss seats. Quick, quick, quick! Your friend, Jinks.”',
  '“Dear Jinks, I would love to sing! I chirp high and sweet, like a tiny fiddle. Please hop gently, and mind my feelers. They tangle very easily. Love, Trilly Fiddlewing (cricket, high notes).”',
  'Jinks’s list, very wobbly: “Singers so far: five crickets! Also one pinecone, one twig, one beetle who was busy, and one fluffy thing. Grab, grab, grab! No time to look! Moons nearly up!”',
  '“Dear Jinks, the fluffy thing was my SLIPPER. I was wearing it at the time. My foot is now quite cold. Please look before you grab. Warmly (well, half of me), Granny Mabwell the gerbil.”',
  '“Dear {name}, nine singers in the basket! Only ONE more! Grab anything that chirps, or anything that looks even a little bit chirpy! The moons are up! Hurry, hurry, hurry! Jinks.”',
  '“Dear Young Jerboa, I have come about your sign asking for PRICKETS. I am, I must say, extremely prickly. I shall wait by the tall cactus at moonrise. Yours most prickly, Esmerelda Quillpinch.”',
  '“{name}! Jinks here. The last singer is waiting by the cactus! It’s big, it’s sandy, it has claws for clapping, and a sort of curly bit! I’m going to grab it QUICK, before it hops away!”',
  '“STOP, Jinks! LOOK FIRST! Crickets don’t have big pinchy claws. Crickets don’t have a tail curled up like a question mark. Crickets hop. This one is strolling. That is NOT a cricket. From {name}.”',
  '“Well spotted, {name}. Grab me in a hurry, young Jinks, and you’d get a nasty prickle, drop your basket, and all nine singers would hop away into the night. Look before you grab, dear. Yours most prickly, E. Quillpinch.”',
  'A note in big, neat, slow letters: “Dear Mrs Quillpinch, I am sorry I nearly grabbed you. I read too fast. I wrote too fast. I grabbed too fast. I will look first now. From Jinks (going slowly).”',
  '“Dear Jinks, apology accepted. I cannot chirp, I’m afraid. My voice is more of a creak. But I can tap my claws on a seed pod, very neatly. Tap-tap-tap. Do you need a drummer? Yours most prickly, E.Q.”',
  'Concert programme: “The Moonlight Chirp-Along! Starring nine crickets, one prickly drummer and one jerboa conductor, with {name} holding the lantern. Granny Mabwell in the front row. Please clap gently.” Chirp, chirp, tap-tap, chirp!',
  '“Dear {name}, the crickets are asleep in their basket. Mrs Quillpinch is asleep by her cactus. Granny Mabwell has her slipper back. I am writing this… very… slowly… because I am… very… sleepy. Goodnight. Jinks.”',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'A sign pinned to the Big Rock, scribbled very fast, with one letter wrong and a pawprint smudge: “PRICKETS WANTED! For the Moonlight Chirp-Along, under the two moons. Come tonight! Comfy seats! Love, Jinks Jitterby (in a hurry).”',
  '“Dear {name}, I need ten singers for my concert, and the moons are nearly up! Please bring a lantern. I have a singers’ basket with comfy moss seats and a little roof. Quick, quick, quick, quick! Your friend, Jinks.”',
  '“Dear Jinks, I would love to sing! I chirp high and sweet, like a tiny fiddle, and I know four songs. Please hop gently, and mind my feelers. They tangle very easily. Love, Trilly Fiddlewing (cricket, high notes).”',
  'Jinks’s list, very wobbly: “Singers so far: five crickets! Also one pinecone, one twig, one beetle who was busy going somewhere, and one fluffy thing. Grab, grab, grab! No time to look! Moons nearly up! Must go faster!”',
  '“Dear Jinks, the fluffy thing was my SLIPPER. I was wearing it at the time. My foot is now quite cold, and I am hopping. Please look before you grab. Warmly (well, half of me), Granny Mabwell the gerbil.”',
  '“Dear {name}, nine singers in the basket! Only ONE more! Grab anything that chirps, or anything that looks even a little bit chirpy! The moons are up and the audience is arriving! Hurry, hurry, hurry! Jinks.”',
  '“Dear Young Jerboa, I have come about your sign asking for PRICKETS. I am, I must say, extremely prickly, and I have never been in a concert. I shall wait by the tall cactus at moonrise. Yours most prickly, Esmerelda Quillpinch.”',
  '“{name}! Jinks here, writing on the run. The last singer is waiting by the cactus! It’s big, it’s sandy, it has claws for clapping, and a sort of curly bit at the back! I’m going to grab it QUICK, before it hops away!”',
  '“STOP, Jinks! LOOK FIRST! Crickets don’t have big pinchy claws. Crickets don’t have a tail curled up like a question mark. Crickets hop. This one is strolling, very slowly, like a grandma. That is NOT a cricket. From {name}.”',
  '“Well spotted, {name}. Grab me in a hurry, young Jinks, and you would get a very nasty prickle, drop your basket, and all nine of your singers would hop away into the night. Look before you grab, dear. Yours most prickly, E. Quillpinch.”',
  'A note in big, neat, slow letters, with no smudges at all: “Dear Mrs Quillpinch, I am sorry I nearly grabbed you. I read too fast. I wrote too fast. I grabbed too fast. I will look first now. From Jinks (going slowly).”',
  '“Dear Jinks, apology accepted. I cannot chirp, I’m afraid. My voice is more of a creak, like an old door. But I can tap my claws on a seed pod, very neatly. Tap-tap-tap. Do you need a drummer? Yours most prickly, E.Q.”',
  'Concert programme: “The Moonlight Chirp-Along! Starring nine crickets, one prickly drummer and one jerboa conductor, with {name} holding the lantern. Granny Mabwell (two slippers) in the front row. Please clap gently, and do not grab the performers.” Chirp, chirp, tap-tap, chirp!',
  '“Dear {name}, the crickets are asleep in their basket. Mrs Quillpinch is snoring by her cactus. Granny Mabwell has her slipper back. The two moons are low. I am writing this… very… slowly… because I am… very… sleepy. Goodnight. Jinks.”',
];

export default {
  id: 'dear-jinks-jitterby-look-before-you-grab',
  title: 'Dear Jinks Jitterby, Look Before You Grab (Yours Most Prickly)',
  mood: 'bedtime',
  genre: 'fablesCareful',
  voice: 'letters',
  touches: ['slow-down', 'oops-to-wow'],
  source: { tale: 'The Boy Hunting Locusts', origin: "Aesop's Fables (Townsend no. 14)" },
  blurb:
    'Jinks the jerboa needs ten singers for his moonlight concert, and he is in SUCH a hurry that his sign says PRICKETS. Guess who answers it. A bedtime story in notes and letters, where {name} is the one who says: look first!',
  lesson: 'Look carefully before you grab; things that look alike aren’t always the same.',
  artStyle:
    'Cosy desert-night ink and watercolour, with every page built around a real-looking piece of paper (a scribbled sign, a torn notebook list, a neat letter on cream card, a folded concert programme) laid over the scene, each in its writer’s own handwriting. Deep blue-violet sky with two moons (one large and honey-gold, one small and pale pink), glowing sand dunes, a big flat Big Rock, and one tall, friendly saguaro cactus. Jinks Jitterby is a tiny sand-coloured jerboa with enormous round ears, huge dark eyes, kangaroo-like back feet and a very long thin tail with a white tuft; a pencil stub is always tied to his tail tuft with string, his notes are smudged and slanted, and he carries a woven singers’ basket with moss seats and a little leaf roof. Esmerelda Quillpinch is a small, elderly, honey-coloured scorpion with a white lace collar, a tiny quill pen, perfect curly copperplate handwriting and a tail curled exactly like a question mark; she is stern but plainly kind, never scary. Trilly Fiddlewing and the other crickets are bright green with long tangly feelers and little bow-tie wings. Granny Mabwell is a round, cream gerbil wearing one pink fluffy slipper (two by the end). The child carries a glowing paper lantern.',
  scenes: [
    'The Big Rock at dusk under two moons; Jinks’s scribbled sign “PRICKETS WANTED!” pinned up with a pawprint smudge; Jinks already hopping off in a blur.',
    'A hasty note to the child, smudged and slanted; Jinks bouncing with his empty singers’ basket; two moons just rising.',
    'Trilly the green cricket’s small neat letter; Trilly climbing into the basket’s moss seat, feelers tangled.',
    'Jinks’s wobbly list; the basket holding five crickets plus a pinecone, a twig, a startled busy beetle and a fluffy pink slipper.',
    'Granny Mabwell the gerbil hopping on one slippered foot, waving her letter, the other foot bare and cold.',
    'Jinks’s note: nine crickets in the basket tuning up; Jinks pointing every which way; desert animals arriving with cushions for the concert.',
    'Esmerelda Quillpinch’s beautiful letter in curly handwriting on cream card; Esmerelda settling by the tall cactus, lace collar, question-mark tail.',
    'Jinks mid-hop towards the cactus, paws reaching out to grab a sandy shape in the shadows; only a curly tail outline is visible.',
    'The child holding a big STOP note in front of Jinks; lantern light showing the pincers, the question-mark tail and the lace collar clearly.',
    'Esmerelda’s calm letter; a small inset showing what would have happened (basket dropped, nine crickets hopping off under the moons); Jinks’s ears drooping.',
    'Jinks writing very slowly with his tongue poking out, the letters big and neat; a corrected sign behind him now reads CRICKETS.',
    'Esmerelda tapping her claws on a dry seed pod like a tiny drum; the crickets peeking out, delighted.',
    'The concert on the Big Rock: nine crickets singing, Esmerelda drumming, Jinks conducting with his pencil-stub tail, the child holding the lantern high, Granny Mabwell in the front row in two slippers.',
    'Late night: the basket of sleeping crickets, Esmerelda snoring by the cactus, Granny tucked in, Jinks writing his last slow note by the dimming lantern; two moons low over the dunes.',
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
      ask: 'What should {name} bring to help Jinks: a glowing lantern, or a bag of seed snacks for the singers?',
      options: [
        {
          icon: '🏮',
          label: 'A glowing lantern',
          line: '{name} brings a glowing lantern and hops off after Jinks.',
        },
        {
          icon: '🌻',
          label: 'Seed snacks',
          line: '{name} brings a bag of seed snacks and hops off after Jinks.',
        },
      ],
    },
    {
      afterPage: 8,
      ask: 'How should {name} stop Jinks in time: hold the lantern up high, or write a big STOP note?',
      options: [
        {
          icon: '🔦',
          label: 'Lantern up high',
          line: '{name} holds the lantern up high. Now the shape by the cactus is easy to see.',
        },
        {
          icon: '✏️',
          label: 'Write a STOP note',
          line: '{name} grabs a pencil and writes in the biggest letters ever.',
        },
      ],
    },
  ],
} satisfies StarterStory;
