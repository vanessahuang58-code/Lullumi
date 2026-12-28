import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'A party! Come, {name}!',
  'Dear {name}: Talents? Hmm.',
  'I DANCE! Jingle!',
  'Clap, clap, clap!',
  'My plan: Dance!',
  'Feathers, please?',
  'Fine. Comb them.',
  'Spin! Oops!',
  'Dizzy. Flop.',
  'Tonight: Dottie!',
  'Feathers fly! Oh no!',
  'Don’t look. Sniff.',
  'You hum! Love, {name}',
  'Carry me? Yawn.',
  'Hum again, please.',
  'Hum… sway… sway…',
  'Goodnight, {name}. Zzz.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  '{name} gets a letter from the Mayor. “There’s a big party in the desert! Everyone will do something they’re good at. Please come and help!”',
  '“Dear {name}, I’m a camel. I can hum. I can carry things. I’m slow. That’s no good for a party! Love, Dottie.”',
  '“HELLO, EVERYBODY! I’M GOING TO DANCE! FLIP! SPIN! JINGLE! From Flipwick.” Flipwick is a little ape with bells on.',
  '“Party news! Flipwick danced for us. Flip! Spin! Everybody clapped and clapped! From the Mayor.”',
  '“Dear {name}, I want them to clap for me too! So I’m going to dance just like Flipwick. Love, Dottie.”',
  '“Dear Lord Fanflare, You’re a peacock, and your feathers are so pretty. Can I wear some when I dance? Love, Dottie.”',
  '“Dear Dottie, Yes, you can. But please comb them all! Camels don’t need to be fancy, you know. From Lord Fanflare.”',
  '“DOTTIE! I’ll teach you! First, SPIN! Oops! You hit a tree! You don’t have to be like me, you know. From Flipwick.”',
  '“The big show is soon! I tried to spin, and I got dizzy. I tried to flip, and I fell down. Now I’m just lying here. From Dottie.”',
  '“Come to the show tonight! First, Flipwick will flip. Then Dottie will dance in three hundred feathers! From the Mayor.”',
  '“News! It didn’t go well! The feathers all flew off. Dottie bumped the party melons, and they rolled away. Then she fell down in the sand!”',
  '“Dear {name}, I’m hiding behind a dune. That’s a hill made of sand. I’m too big and too slow to dance. Please don’t look at me. Love, Dottie.”',
  '“Dear Dottie, I heard you humming back there. It was so soft that all the babies fell asleep! That’s what you’re good at! Love, {name}.”',
  '“Dottie, I can’t put anyone to sleep! I can’t even sit still! Now I’m so tired. Can you carry me home? From Flipwick.”',
  '“Dear Dottie, I have my feathers back. You look better as you. Will you hum that song again? From Lord Fanflare.”',
  '“One last show! Dottie will hum a sleepy song. Then she’ll carry everyone home on her back. From the Mayor.”',
  '“Dear {name}, Everyone is asleep on my back. I’m good at humming and at carrying, and I like being me! Goodnight. Love, Dottie.”',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'YOU ARE INVITED to the Moonmango Party at the Twin-Moon Oasis! Bring a talent. Wear a hat. {name}, please be my helper! Mayor Pomfrey',
  'Dear {name}, I made a list of my talents. 1. Humming. 2. Carrying things. 3. Walking slowly. 4. Eyelashes. Not party talents! Worriedly, Dottie',
  'DEAR EVERYBODY! I WILL DANCE! FLIP! SPIN! JINGLE! P.S. I can’t sit still long enough to write more. P.P.S. JINGLE! Flipwick the gibbon',
  'PARTY NEWS from the Mayor: Flipwick danced on the melon cart. Flip! Spin! Jingle! Everybody clapped for nine whole minutes. My paws hurt.',
  'Dear {name}, Everyone clapped for Flipwick. I want them to clap for ME. Tomorrow I will dance too. I have a plan. It has 47 steps. Dottie',
  'Dear Lord Fanflare, Step one of my plan is feathers. May I borrow some of your tail feathers, please? Hopefully, Dottie Lumpwhistle',
  'Madam, you may borrow 300 feathers. Comb each one before you return it. Camels are not meant to be fancy. Magnificently, Lord Fanflare',
  'DOTTIE! DANCE LESSON! Step one: SPIN! Oops, the palm tree. Step two: FLIP! Oops, the melon cart. P.S. You don’t have to be me! Flipwick',
  'Practice notes, by Dottie: Spin: very dizzy. Flip: my humps went one way and I went the other. Step 23: lie down. Steps 24 to 47: still lying down.',
  'TONIGHT’S SHOW: 1. Flipwick flips. 2. Dorothea Lumpwhistle performs the Dance of Three Hundred Feathers! 3. Melons for everyone. Mayor Pomfrey',
  'THE OASIS NEWS: CAMEL DANCE CAUSES COMMOTION! The feathers flew off. The melons rolled away. The flags got tangled. The camel sat down in the sand.',
  'Dear {name}, I am hiding behind the big dune. I am not a dancer. I am too big and too slow. Please don’t look. Sniffily, Dottie',
  'Dear Dottie, I came anyway. While you hummed sadly behind the dune, all the baby jerboas fell fast asleep. That’s a real talent! Love, {name}',
  'Dottie! I can dance, but I can’t sit still long enough to make ANYONE sleep. Also I’m SO tired. Carry me home? Flipwick. P.S. Yawn.',
  'Madam, feathers returned and combed, mostly. They looked silly on a camel. You look better as yourself. Please hum that tune again. Grudgingly, Lord F.',
  'LAST SHOW OF THE NIGHT: Dorothea Lumpwhistle will hum the Moon Lullaby and carry everyone home. Slowly. Very slowly. Yawn. Mayor Pomfrey',
  'Dear {name}, Everyone is asleep on my humps. My new list: 1. Humming. 2. Carrying. 3. Being me. Dancing: no. That’s fine. Goodnight. Love, Dottie',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'YOU ARE INVITED to the Moonmango Party at the Twin-Moon Oasis, where two moons hang in the palm trees like pears! Bring a talent to share. Hats welcome. {name}, please be my special helper! Mayor Pomfrey (jerboa)',
  'Dear {name}, I have made a list of my talents. 1. Humming. 2. Carrying things. 3. Walking very slowly. 4. Long eyelashes, curled every morning. None of these are party talents! Worriedly, Dottie Lumpwhistle (camel)',
  'DEAR EVERYBODY! I WILL DANCE! FLIP! SPIN! JINGLE! (That is my ankle bells.) P.S. I cannot sit still long enough to write a proper letter. P.P.S. JINGLE! P.P.P.S. Sorry about the jam. Flipwick (gibbon)',
  'PARTY NEWS from the Mayor: Last night, Flipwick danced on top of the melon cart. Flip! Spin! Jingle! Everybody clapped for nine whole minutes. My tiny paws still hurt from clapping.',
  'Dear {name}, Did you see? Everyone clapped for Flipwick. Nobody ever claps for humming. Tomorrow, I shall dance too. I have written a plan. It has forty-seven steps. Determinedly, Dottie. P.S. Step one is feathers.',
  'Dear Lord Fanflare, I am told you have the finest tail in the whole desert. May I please borrow some of your feathers for my dance? I will be very careful. Hopefully, Dottie Lumpwhistle',
  'Madam, you may borrow three hundred feathers. Please comb each one before you return it. I must say, camels are not meant to be fancy. Magnificently, Lord Fanflare Shimmertail (peacock)',
  'DOTTIE! DANCE LESSON! Step one: SPIN! (Oops, the palm tree.) Step two: FLIP! (Oops, the melon cart.) Step three: JINGLE! P.S. You don’t have to be like me, you know. But OK! Flipwick',
  'Practice notes, by Dottie: Spin: very dizzy. Flip: my humps went one way and I went the other way. Step twenty-three: lie down. Steps twenty-four to forty-seven: still lying down.',
  'TONIGHT’S GRAND SHOW: 1. Flipwick flips. 2. Dorothea Lumpwhistle performs the Dance of Three Hundred Feathers, for the very first time! 3. Melons for everyone. Please do not sit on the melons. Mayor Pomfrey',
  'THE OASIS NEWS: CAMEL DANCE CAUSES COMMOTION! The camel spun. The feathers flew off. The melons rolled into the pond. The flags got tangled round her humps. Nobody was hurt. The camel sat down in the sand.',
  'Dear {name}, I am hiding behind the big dune. I am not a dancer. I am too big, too slow and too lumpy, and I dropped three hundred feathers. Please don’t come and look. Sniffily, Dottie',
  'Dear Dottie, I came anyway, sorry. While you were humming sadly behind the dune, all the baby jerboas stopped fussing and fell fast asleep. Every single one. That’s a real talent! Love, {name}',
  'Dottie! I can dance, but I can’t sit still long enough to make ANYBODY sleep. Also I am SO tired. Can you carry me home? P.S. You are the best at being you. P.P.S. Yawn. Flipwick',
  'Madam, feathers returned and combed, mostly. They looked silly on a camel, just as my feathers would. You look better as yourself. Also, would you please hum that tune again? Grudgingly, Lord F.',
  'LAST SHOW OF THE NIGHT: Dorothea Lumpwhistle will hum the Moon Lullaby and give everybody a ride home on her humps. Slowly. Very slowly. Please climb on quietly. Yawn. Mayor Pomfrey',
  'Dear {name}, Everyone is asleep on my humps. My new list: 1. Humming. 2. Carrying. 3. Swaying slowly. 4. Being me. Dancing: no. And that’s just fine. Goodnight, {name}. Love, Dottie',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'YOU ARE INVITED to the Moonmango Party at the Twin-Moon Oasis, where two moons hang in the palm trees like ripe pears! Bring a talent to share. Hats welcome. {name}, would you please be my special helper? Yours, Mayor Pomfrey (jerboa, top hat)',
  'Dear {name}, I have made a list of my talents. 1. Humming. 2. Carrying heavy things. 3. Walking very, very slowly. 4. Long eyelashes, curled every morning with a spoon. None of these are party talents! Worriedly, Dottie Lumpwhistle (camel)',
  'DEAR EVERYBODY! I WILL DANCE AT THE PARTY! FLIP! SPIN! JINGLE! (That is my ankle bells.) P.S. I cannot sit still long enough to write a proper letter. P.P.S. JINGLE! P.P.P.S. Sorry about the jam on this note. Flipwick (gibbon)',
  'PARTY NEWS from the Mayor: Last night, Flipwick danced on top of the melon cart. Flip! Spin! Jingle! Everybody clapped for nine whole minutes, and the bats clapped upside down. My tiny paws still hurt from all the clapping.',
  'Dear {name}, Did you see? Everyone clapped for Flipwick. Nobody ever claps for humming, or for carrying things. Tomorrow, I shall dance too. I have written a plan. It has forty-seven steps. Determinedly, Dottie. P.S. Step one is feathers.',
  'Dear Lord Fanflare, I am told you have the finest tail in the whole desert. May I please borrow some of your feathers for my dance? I promise to be very, very careful with them. Hopefully, and with a curtsy, Dottie Lumpwhistle',
  'Madam, you may borrow three hundred feathers. Please comb each one before you return it. I must say, camels are not meant to be fancy. Peacocks are meant to be fancy. Magnificently, Lord Fanflare Shimmertail (peacock, obviously)',
  'DOTTIE! DANCE LESSON! Step one: SPIN! (Oops, the palm tree.) Step two: FLIP! (Oops, the melon cart.) Step three: JINGLE! P.S. You don’t have to be like me, you know. You could just be you. But OK! Flipwick',
  'Practice notes, by Dottie: Spin: very dizzy. Flip: my humps went one way and I went the other way. Step twenty-three: lie down for a rest. Steps twenty-four to forty-seven: still lying down. Feathers: itchy.',
  'TONIGHT’S GRAND SHOW: 1. Flipwick flips. 2. Dorothea Lumpwhistle performs the Dance of Three Hundred Feathers, for the very first time anywhere! 3. Melons for everyone. Please do not sit on the melons. Yours excitedly, Mayor Pomfrey',
  'THE OASIS NEWS: CAMEL DANCE CAUSES COMMOTION! The camel spun once. The feathers flew off like fireworks. The melons rolled into the pond. The party flags got tangled round her humps. Nobody was hurt. The camel sat down in the sand.',
  'Dear {name}, I am hiding behind the big dune. I am not a dancer. I am too big, too slow and too lumpy, and I dropped three hundred borrowed feathers. Please don’t come and look at me. Sniffily, Dottie',
  'Dear Dottie, I came anyway, sorry. While you were humming sadly behind the dune, all the cranky baby jerboas stopped fussing and fell fast asleep. Every single one. Nobody else can do that. That’s a real talent! Love, {name}',
  'Dottie! I can dance, but I can’t sit still long enough to make ANYBODY fall asleep. Not even a snail. Also, I am SO tired. Can you carry me home? P.S. You are the best at being you. P.P.S. Yawn. Flipwick',
  'Madam, feathers returned and combed, mostly. They looked silly on a camel, just as my feathers would look silly on anyone but me. You look better as yourself. Also, would you please hum that tune again? Grudgingly, Lord F.',
  'LAST SHOW OF THE NIGHT: Dorothea Lumpwhistle will hum the Moon Lullaby and give everybody a ride home on her humps. Slowly. Very, very slowly. Please climb on quietly and bring a pillow. Yawn. Sleepily, Mayor Pomfrey',
  'Dear {name}, Everyone is asleep on my humps: Flipwick, the Mayor and nine baby jerboas. My new list: 1. Humming. 2. Carrying. 3. Swaying slowly. 4. Being me. Dancing: no. And that’s just fine. Goodnight, {name}. Love, Dottie',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'YOU ARE INVITED to the Moonmango Party at the Twin-Moon Oasis, where two moons hang in the palm trees like ripe pears and the sand stays warm all night! Bring a talent to share. Hats welcome. {name}, would you please be my special helper? Yours, Mayor Pomfrey (jerboa, very tall top hat)',
  'Dear {name}, I have made a list of my talents, because I make lists of everything. 1. Humming. 2. Carrying heavy things. 3. Walking very, very slowly. 4. Long eyelashes, curled every morning with a spoon. None of these are party talents! Worriedly, Dottie Lumpwhistle (camel)',
  'DEAR EVERYBODY! I WILL DANCE AT THE PARTY! FLIP! SPIN! JINGLE! (That is my ankle bells. I never take them off.) P.S. I cannot sit still long enough to write a proper letter. P.P.S. JINGLE! P.P.P.S. Sorry about the jam on this note. Flipwick (gibbon)',
  'PARTY NEWS from the Mayor: Last night, Flipwick danced on top of the melon cart. Flip! Spin! Jingle! Everybody clapped for nine whole minutes, and the bats clapped upside down. My tiny paws still hurt from all that clapping. Tomorrow is the Grand Show!',
  'Dear {name}, Did you see? Everyone clapped for Flipwick. Nobody ever claps for humming, or for carrying things, or for walking slowly. So tomorrow, I shall dance too. I have written a plan. It has forty-seven steps and two diagrams. Determinedly, Dottie. P.S. Step one is feathers.',
  'Dear Lord Fanflare, I am told you have the finest tail in the whole desert, and possibly the universe. May I please borrow some of your feathers for my dance? I promise to be very, very careful with them. Hopefully, and with a wobbly curtsy, Dottie Lumpwhistle',
  'Madam, you may borrow three hundred feathers. Please comb each one before you return it, and do not sneeze on them. I must say, camels are not meant to be fancy. Peacocks are meant to be fancy. Magnificently, Lord Fanflare Shimmertail (peacock, obviously)',
  'DOTTIE! DANCE LESSON! Step one: SPIN! (Oops, the palm tree. Sorry, palm tree.) Step two: FLIP! (Oops, the melon cart.) Step three: JINGLE! P.S. You don’t have to be like me, you know. You could just be you. But OK, if you really want! Flipwick',
  'Practice notes, by Dottie: Spin: very dizzy. Flip: my humps went one way and I went the other way. Step twenty-three: lie down for a little rest. Steps twenty-four to forty-seven: still lying down. Feathers: itchy. Plan: needs work.',
  'TONIGHT’S GRAND SHOW: 1. Flipwick flips and jingles. 2. Dorothea Lumpwhistle performs the Dance of Three Hundred Feathers, for the very first time anywhere! 3. Melons for everyone. Please do not sit on the melons. Yours excitedly, Mayor Pomfrey. P.S. Good luck, Dottie!',
  'THE OASIS NEWS: CAMEL DANCE CAUSES COMMOTION! The camel spun once, then twice. The feathers flew off like fireworks. The melons rolled into the pond. The party flags got tangled round her humps. Nobody was hurt, but some laughed. The camel sat down in the sand.',
  'Dear {name}, I am hiding behind the big dune. I am not a dancer. I am too big, too slow and too lumpy, and I dropped three hundred borrowed feathers in the pond. Please don’t come and look at me. I am humming to myself. Sniffily, Dottie',
  'Dear Dottie, I came anyway, sorry. While you were humming sadly behind the dune, all the cranky baby jerboas stopped fussing, curled up and fell fast asleep. Every single one. Nobody else at the party can do that. That’s a real talent! Love, {name}',
  'Dottie! I can dance, but I can’t sit still long enough to make ANYBODY fall asleep. Not even a snail. Not even a sleepy snail. Also, I am SO tired. Can you carry me home? P.S. You are the best in the world at being you. P.P.S. Yawn. Flipwick',
  'Madam, feathers returned and combed, mostly. They looked silly on a camel, just as my feathers would look silly on anyone but me. Borrowed feathers never fit. You look much better as yourself. Also, would you please hum that tune again? Grudgingly, Lord F.',
  'LAST SHOW OF THE NIGHT: Dorothea Lumpwhistle will hum the Moon Lullaby and give everybody a ride home on her humps. Slowly. Very, very slowly. Sway, sway. Please climb on quietly and bring a pillow. Yawn. Sleepily, Mayor Pomfrey. P.S. Shh.',
  'Dear {name}, Everyone is asleep on my humps: Flipwick, the Mayor, nine baby jerboas and, somehow, Lord Fanflare. My new list: 1. Humming. 2. Carrying. 3. Swaying slowly. 4. Being me. Dancing: no. And that’s just fine. Goodnight, {name}. Love, Dottie. P.S. Flipwick snores.',
];

export default {
  id: 'dottie-lumpwhistle-would-like-to-dance',
  title: 'Dottie Lumpwhistle Would Like to Dance, Please',
  mood: 'bedtime',
  genre: 'fablesYourself',
  voice: 'letters',
  touches: ['star-on-stage', 'oops-to-wow'],
  source: { tale: 'The Camel Who Danced', origin: 'Aesopic tradition' },
  blurb:
    'Everyone claps for Flipwick the dancing gibbon, so Dottie the camel writes a forty-seven-step plan, borrows three hundred peacock feathers and tries it herself. The melons roll. The feathers fly. Then {name} notices what happens to the cranky baby jerboas whenever Dottie hums. A bedtime story in letters, notes and one very honest newspaper.',
  lesson: 'You don’t have to copy anyone else to shine. Your own way is your best talent.',
  artStyle:
    'Warm gouache paintings with soft pencil lines, collaged with the story’s papers: an invitation with a scalloped edge, lined notebook pages, a jam-smudged note, a crisp newspaper, a postcard, each with handwriting that matches its writer. Desert-night palette of indigo, apricot, rose and sand gold, getting darker, softer and quieter toward the last pages. The Twin-Moon Oasis has a small pond, date palms with two round pale moons caught in their fronds like pears, a melon cart, strings of paper party flags and lanterns. Dorothea “Dottie” Lumpwhistle is a tall, gentle, sandy camel with enormously long curled eyelashes, round reading glasses on a beaded chain, a pencil behind one ear, and two knitted hump cosies (one red-striped, one blue-spotted). Flipwick Tappington is a small, springy, silver-grey gibbon with very long arms, a yellow bow tie and jingle-bell anklets, always mid-bounce, with jam on his fingers. Lord Fanflare Shimmertail is a snooty blue peacock with a huge fanned tail, half-closed eyes and a monocle on a ribbon. Mayor Pomfrey is a tiny sand-colored jerboa with huge ears and a very tall black top hat. The baby jerboas are fluffy and tiny, with big feet. The child is the Mayor’s helper with a lantern. On the dance page, feathers fly like fireworks and melons roll, but nobody is hurt.',
  scenes: [
    'A scalloped invitation pinned to a palm tree at the Twin-Moon Oasis, two moons in the fronds; Mayor Pomfrey in his tall top hat handing the child a lantern.',
    'Dottie the camel in hump cosies and reading glasses, writing a list on a long scroll by lamplight, looking worried.',
    'A jam-smudged note in big wobbly capitals; Flipwick the gibbon mid-flip, bells jingling, unable to sit still on his stool.',
    'Flipwick dancing on top of the melon cart under lanterns; everyone clapping, bats clapping upside down; Dottie watching from the back, eyelashes drooping.',
    'Dottie’s letter with a long plan pinned beside it: forty-seven numbered steps and two diagrams of a camel twirling.',
    'Dottie writing to the peacock with a wobbly curtsy; her envelope sealed with a camel stamp.',
    'Lord Fanflare, monocle on, plucking feathers with a sniff and handing over a bundle tied with ribbon and a comb.',
    'Flipwick teaching dance moves; Dottie spinning into a palm tree that leans over, then flipping toward the melon cart; a sign on the palm: CLOSED FOR REPAIRS.',
    'Dottie lying flat in the sand with her humps tilted one way, feathers stuck to her, notebook open to “Steps 24 to 47: still lying down.”',
    'A printed show programme on a little stage; Dottie in a towering feather costume waiting in the wings; the child giving her a good-luck card.',
    'A newspaper front page: Dottie mid-spin, feathers flying like fireworks, melons rolling into the pond, party flags tangled around her humps; everyone safe, some laughing.',
    'Behind a big moonlit dune, Dottie curled up small with her head under a hump cosy, humming; a soft, sad note in the sand.',
    'The child peeking over the dune with a lantern; behind Dottie, a row of tiny baby jerboas curled up fast asleep against her side.',
    'Flipwick yawning, sitting still for once, holding up his note; his bells quiet.',
    'Lord Fanflare’s note on fine paper, the combed feathers back in his tail; the peacock leaning in, eyes closed, listening to Dottie hum.',
    'Night procession across silver dunes: Dottie swaying slowly, humming, with the Mayor, Flipwick and baby jerboas climbing onto her humps with pillows.',
    'Dottie lying down under the two moons, everyone asleep on and around her humps (Flipwick snoring, the peacock’s tail as a blanket); the last letter tucked under a lantern.',
  ],
  text: {
    '2-3': { simple: step1, harder: step2, challenging: step3 },
    '4-5': { simple: step2, harder: step3, challenging: step4 },
    '6-7': { simple: step3, harder: step4, challenging: step5 },
    '8-9': { simple: step4, harder: step5, challenging: step6 },
  },
  choices: [
    {
      afterPage: 9,
      ask: 'Dottie is nervous about the big show. What should {name} draw on a good-luck card: a bright star or a smiling moon?',
      options: [
        {
          icon: '⭐',
          label: 'A bright star',
          line: '{name} slips a good-luck card with a bright star under Dottie’s tent flap.',
        },
        {
          icon: '🌙',
          label: 'A smiling moon',
          line: '{name} slips a good-luck card with a smiling moon under Dottie’s tent flap.',
        },
      ],
    },
    {
      afterPage: 13,
      ask: 'Dottie is still behind the dune. What should {name} bring: a cup of warm cocoa or a cosy blanket?',
      options: [
        {
          icon: '☕',
          label: 'Warm cocoa',
          line: '{name} brings Dottie a cup of warm cocoa, and a note comes flying over the dune.',
        },
        {
          icon: '🧶',
          label: 'A cosy blanket',
          line: '{name} brings Dottie a cosy blanket, and a note comes flying over the dune.',
        },
      ],
    },
  ],
} satisfies StarterStory;
