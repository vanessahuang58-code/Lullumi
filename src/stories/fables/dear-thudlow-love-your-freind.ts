import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  '“Guard the melon, Thudlow!”',
  'A biscuit! A bow!',
  '“No nap, thank you.”',
  'Squeak, squeak, duck!',
  '“What do you want?”',
  'Cushion. Lullaby. Yawn…',
  '“I see a tail!”',
  '“It’s me, Ma!”',
  'Purple ink? Best friend?',
  '“Whistle our tune!”',
  'Pfff… pfft.',
  'Door stays shut!',
  'Fweee! Real Ma! Oops!',
  '“Sorry. Lucan.”',
  '“Just ask. Bring a spoon.”',
  'Melon for everyone, {name}!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Thudlow is a big guard dog. {name} is helping him today. There’s a note from Ma. “Don’t open the door for anyone! I’ll say MOONBEAM and whistle our song.”',
  'Here’s a box with a big bow! “Dear Dog, Here’s a treat! Now take a nap. From your best friend!!!” Hmm. Who sent it?',
  'Thudlow writes back. “Thank you for the bow. But I will NOT nap. I have to guard Ma’s melon.”',
  'Here’s another box. It’s a toy duck! “Go and play with it, very far away! From your best friend!!!”',
  '“You keep giving me presents,” writes Thudlow. “Why? I think you want something!”',
  'Here’s a soft pillow and a music box. It plays a sleepy song. Thudlow yawns. His eyes start to close…',
  'Thudlow wakes up! “That was close!” he writes. “And I can see you! There’s a fluffy tail behind that cart!”',
  'Now here’s a new note. “It’s me, Ma! MOONBEAM! Open the door! From your best friend, Ma.”',
  '“Wait!” says {name}. “This note is in purple pen. Ma always writes with a pencil!” Is it really Ma?',
  'Thudlow knows what to do. He writes, “If you’re really Ma, whistle our song.”',
  'Pfff… pfft… honk! That’s not a song! “I have a cold,” says the note. “Just open the door!”',
  '“Ma says the word AND she whistles,” writes Thudlow. “You can’t whistle. So you’re not Ma. The door stays shut!”',
  'Here comes the real Ma! She’s whistling their song. The sneaky one runs away and trips on the bows! It’s a fox!',
  'The fox writes a note. “I’m sorry. I tried to trick you. I just wanted to taste the melon. From Lucan.”',
  '“Next time, just ask me,” writes Ma. “Come to the fair with us, and bring a spoon!”',
  'They all eat the melon at the fair. Yum! “Thank you, {name},” writes Thudlow. “You’re my REAL friend.”',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'A note on the greenhouse: “Thudlow, guard the Glowmelon. Open only for MOONBEAM and our tune. Both! Love, Ma.” {name} helps guard.',
  'A parcel with a big purple bow arrives. “Dearest Brave Dog, a biscuit for no reason. Have a nap. Your best friend!!!”',
  'Thudlow writes back: “Thank you for the bow. I am keeping it. I am not napping. Nobody sends a guard dog biscuits for nothing.”',
  'Parcel two: a squeaky duck. “Dearest Handsome Dog, go and squeak this far away, by the pond, for ages. Your best friend!!!”',
  'Thudlow writes: “The more presents you send, the more I wonder what you want. I am keeping the ribbon.”',
  'Parcel three: a velvet cushion and a lullaby box. “Lie down. Close your eyes.” Thudlow yawns. His eyes droop…',
  'Thudlow writes: “Nearly! But I can see a bushy brown tail behind the wheelbarrow.” The tail whisks away.',
  'Then a new note slides under the door: “Dear Thudlow, it is me, Ma. MOONBEAM. Open up. Your best friend, Ma.”',
  'Thudlow reaches for the latch. “Wait!” says {name}. Ma writes in pencil. This is purple ink. And Ma never signs “best friend”. She signs “Love, Ma”!',
  'Thudlow pushes a note back under the door: “If you are really Ma, whistle our tune.”',
  'From outside comes a whistle: “Pfff… fweh… pfft.” Then a note: “Sorry, I have a cold. Just open. Your best friend, Ma.”',
  'Thudlow writes: “Ma always says the password AND whistles. You only did one. The door stays shut.”',
  'Then the real Ma comes home, whistling the Pumpkin Polka. The sneak tiptoes off and trips into Thudlow’s pile of ribbons!',
  'A note pokes out of the bows: “Dear Thudlow and Ma, sorry. I only wanted to taste a Glowmelon. I cannot whistle. Lucan.”',
  'Ma writes back in pencil: “Dear Lucan, next time, just ask. Come to the Glimmerfield Show. Bring a spoon. Practise whistling.”',
  'At the show, the Glowmelon wins! Everyone gets a slice. Last note: “Thank you, {name}. Your REAL friend, Thudlow.”',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'A note is pinned to the greenhouse: “Thudlow, I’m off to market. Guard the Glowmelon. Open the door ONLY for someone who says MOONBEAM and whistles our tune. Both! Love, Ma.” {name} helps guard.',
  'A parcel arrives with a big purple bow. “Dearest Brave Dog, here is a biscuit for no reason at all. Why not have a little nap? Your best friend!!!” Thudlow loves the bow.',
  'Thudlow tells {name} what to write back: “Dear A Friend, thank you for the bow. I am keeping the bow. I am NOT napping. Nobody sends a guard dog biscuits for nothing. Thudlow.”',
  'Parcel two: a squeaky duck with a pink ribbon. “Dearest Handsome Dog, please take this duck and squeak it far, far away, down by the pond, for a long time. Your best friend!!!”',
  'Thudlow writes: “Dear A Friend, the more presents you send, the more I wonder what you really want. I am keeping the ribbon. I am not going to the pond. Thudlow.”',
  'Parcel three: a velvet cushion and a music box that plays a lullaby. “Dearest Sleepy Dog, lie down, close your eyes, and don’t open them till Tuesday.” Thudlow yawns. His eyes droop…',
  'Thudlow shakes his ears and writes: “Dear A Friend, nearly! But I can see a bushy brown tail behind the wheelbarrow.” The tail whisks out of sight.',
  'Then a new note slides under the greenhouse door. “Dear Thudlow, it is me, Ma, home early. The password is MOONBEAM. Open the door. Your best friend, Ma.”',
  'Thudlow reaches for the latch. But {name} looks closely. Ma always writes in pencil. This note is in swirly purple ink, with glitter. And Ma never signs “best friend”. She always signs “Love, Ma”!',
  'So Thudlow remembers Ma’s rule and pushes a note back under the door: “Dear Ma, if you are really Ma, please whistle our tune.”',
  'From outside comes a whistle: “Pfff… fweh… pfffft.” Then a note: “Sorry, I have a cold. Just open the door, there’s a good dog. Your best friend, Ma.”',
  'Thudlow writes: “Ma always says the password AND whistles our tune. You only did one. And a present to make me forget my job is not a present. The door stays shut.”',
  'Then the real Ma comes slowly up the path, whistling the Pumpkin Polka. MOONBEAM, she says. The sneak tries to tiptoe away and trips right into Thudlow’s great pile of ribbons!',
  'A note pokes out of the bows: “Dear Thudlow and Ma, I am sorry. I only wanted to taste a Glowmelon. I have never tasted one. Also I cannot whistle. Lucan.”',
  'Ma writes back slowly, in pencil: “Dear Lucan, next time, just ask. Come to the Glimmerfield Show tomorrow. Bring a spoon. And practise your whistling.”',
  'At the show, the Glowmelon wins a rosette, and everyone gets a glowing slice. Lucan manages one small “fweet!” The last note says: “Thank you, {name}. Your REAL friend, Thudlow.”',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'A note is pinned to the greenhouse: “Thudlow, I’m off to market. Guard the Glowmelon. Open the door ONLY for someone who says MOONBEAM and whistles our tune. Both, mind! Love, Ma.” {name} is staying to help guard.',
  'A parcel arrives with an enormous purple bow. “Dearest Brave Dog, here is a biscuit for no reason at all. Why not have a little nap? Your best friend!!!” Thudlow loves the bow very much.',
  'Thudlow tells {name} what to write back: “Dear A Friend, thank you for the bow. I am keeping the bow. I am NOT napping. Nobody sends a guard dog biscuits for nothing. Yours, Thudlow.”',
  'Parcel two: a squeaky duck tied with a pink ribbon. “Dearest Handsome Dog, please take this duck and squeak it far, far away, down by the pond, for a very long time. Your best friend!!!”',
  'Thudlow writes: “Dear A Friend, the more presents you send, the more I wonder what you really want. I am keeping the ribbon. I am not going to the pond. Thudlow.”',
  'Parcel three: a velvet cushion and a music box that plays a lullaby. “Dearest Sleepy Dog, lie down, close your eyes, and don’t open them till Tuesday.” Thudlow yawns a huge yawn. His eyes droop…',
  'Thudlow shakes his big ears and writes: “Dear A Friend, nearly! But I can see a bushy brown tail sticking out behind the wheelbarrow.” The tail whisks quickly out of sight.',
  'Then a new note slides under the greenhouse door. “Dear Thudlow, it is me, Ma, home early from market. The password is MOONBEAM. Open the door, please. Your best friend, Ma.”',
  'Thudlow reaches for the latch. But {name} looks very closely at the note. Ma always writes in pencil. This note is in swirly purple ink, with glitter. And Ma never, ever signs “best friend”. She always signs “Love, Ma”!',
  'So Thudlow remembers Ma’s rule about BOTH, and pushes a note back under the door: “Dear Ma, if you are really Ma, please whistle our tune. The one with the pumpkins in it.”',
  'From outside comes a whistle: “Pfff… fweh… pfffft.” Then another note: “Sorry, I have a dreadful cold. Just open the door, there’s a good dog. Your best friend, Ma.”',
  'Thudlow writes: “Ma always says the password AND whistles our tune. You only did one. And a present to make me forget my job is not really a present. The door stays shut.”',
  'Then the real Ma comes slowly up the path, whistling the Pumpkin Polka perfectly. “MOONBEAM,” she says. The sneak tries to tiptoe away and trips right into Thudlow’s great pile of ribbons!',
  'A note pokes out of the tangle of bows: “Dear Thudlow and Ma, I am sorry. I only wanted to taste a Glowmelon. I have never tasted one in my whole life. Also I cannot whistle. Lucan.”',
  'Ma writes back slowly, in pencil: “Dear Lucan, next time, just ask. Come to the Glimmerfield Show tomorrow. Bring a spoon. And practise your whistling. Love, Ma.”',
  'At the show, the Glowmelon wins a rosette, and everyone gets a glowing slice. Lucan manages one small “fweet!” The last note says: “Dear {name}, thank you for spotting the fake friend. Your REAL friend, Thudlow.”',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'A note is pinned to the greenhouse in wobbly pencil: “Thudlow, I’m off to market. Guard the Glowmelon. Open the door ONLY for someone who says MOONBEAM and whistles our tune. Both, mind! Love, Ma.” {name} is staying to help guard.',
  'A parcel arrives with an enormous purple bow on top. “Dearest Brave Dog, here is a biscuit for no reason at all. Why not have a little nap in the sunshine? Your best friend!!!” Thudlow loves the bow very, very much.',
  'Thudlow tells {name} what to write back: “Dear A Friend, thank you for the bow. I am keeping the bow. I am NOT napping. In my experience, nobody sends a guard dog biscuits for nothing. Yours, Thudlow.”',
  'Parcel two: a squeaky rubber duck tied with a pink ribbon. “Dearest Handsome Dog, please take this duck and squeak it far, far away, down by the pond, for a very, very long time. Your best friend!!!”',
  'Thudlow writes: “Dear A Friend, the more presents you send, the more I wonder what you really want. I am keeping the ribbon. I am keeping the duck. I am not going to the pond. Thudlow.”',
  'Parcel three: a velvet cushion and a music box that plays a soft lullaby. “Dearest Sleepy Dog, lie down, close your eyes, and don’t open them till Tuesday.” Thudlow yawns a yawn as big as a barn door. His eyes droop…',
  'Thudlow shakes his big floppy ears and writes: “Dear A Friend, nearly! But I can see a bushy brown tail sticking out behind the wheelbarrow, and it is not mine.” The tail whisks quickly out of sight.',
  'Then a new note slides under the greenhouse door. “Dear Thudlow, it is me, Ma, home early from market. The password is MOONBEAM. Please open the door at once. Your best friend, Ma.”',
  'Thudlow reaches for the latch, tail wagging. But {name} looks very closely at the note. Ma always writes in wobbly pencil. This note is in swirly purple ink, with glitter. And Ma never, ever signs “best friend”. She always signs “Love, Ma”!',
  'So Thudlow remembers Ma’s rule about BOTH, and pushes a note back under the door: “Dear Ma, if you are really Ma, please whistle our tune. You know the one. It has pumpkins in it.”',
  'From outside comes a whistle: “Pfff… fweh… pfffft… honk.” Then another note: “Sorry, I have a truly dreadful cold. Just open the door, there’s a good dog. Your best friend, Ma.”',
  'Thudlow writes: “Ma always says the password AND whistles our tune. You only did one. Also, a present given to make me forget my job is not really a present at all. The door stays shut.”',
  'Then the real Ma comes slowly up the path, whistling the Pumpkin Polka, every note perfect. “MOONBEAM,” she says. The sneak tries to tiptoe away, and trips right into Thudlow’s great pile of kept ribbons!',
  'A note pokes out of the tangle of bows: “Dear Thudlow and Ma, I am sorry. I only wanted to taste a Glowmelon. I have never tasted one in my whole life. Also I cannot whistle. Lucan (the pine marten).”',
  'Ma writes back slowly, in pencil: “Dear Lucan, next time, just ask. Come to the Glimmerfield Show tomorrow. Bring a spoon. And practise your whistling. It took me sixty years. Love, Ma.”',
  'At the show, the Glowmelon wins a rosette, and everyone gets a glowing slice. Lucan manages one small “fweet!” Thudlow wears every ribbon. The last note says: “Dear {name}, thank you for spotting the fake friend. Your REAL friend, Thudlow.”',
];

export default {
  id: 'dear-thudlow-love-your-freind',
  title: 'Dear Thudlow, Love From Your Friend (Signed Wrong)',
  mood: 'daytime',
  genre: 'fablesClever',
  voice: 'letters',
  touches: ['kind-heroes', 'animal-detectives'],
  source: { tale: 'The Thief and the Housedog', origin: "Aesop's Fables (Townsend no. 205)" },
  blurb:
    'Somebody keeps sending Thudlow the guard dog presents: a biscuit, a squeaky duck, a lullaby cushion. All with lovely bows. All signed “your best friend”. Thudlow keeps the bows and keeps one eye open, and {name} spots the clue that saves the Glowmelon. A daytime story in notes, parcels and purple ink.',
  lesson:
    'If someone gives you a present to make you forget your job, be careful. Kind friends don’t need tricks.',
  artStyle:
    'Warm, sunny watercolour and coloured pencil with a scrapbook feel: real-looking notes, parcel tags and ribbons pasted across each page. A glass greenhouse at the end of a cottage garden, with a wheelbarrow, a pond and rows of pumpkins; inside sits the Glowmelon, a huge round melon that glows soft gold like a small moon. Thudlow is an enormous shaggy grey-and-white dog with floppy ears and a happy pink tongue, who wears every ribbon he is given, so he gets more bow-covered page by page. Ma Shellcroft is an old tortoise in a green gardening apron and wellies, with a stubby pencil and a slate. Lucan Velvetwhisk is a sleek brown pine marten with a creamy bib, a bushy tail and a plum velvet waistcoat; his notes are in swirly purple ink with glitter and always say “freind”. Ma’s notes are in wobbly grey pencil. The child carries a notebook and pencil.',
  scenes: [
    'The glass greenhouse with the glowing Glowmelon inside; Ma’s pencil note pinned to the door; Thudlow and the child on guard.',
    'A parcel with an enormous purple bow; Thudlow hugging the bow, ignoring the biscuit.',
    'The child writing Thudlow’s reply in a notebook while Thudlow, wearing the purple bow, dictates sternly.',
    'A squeaky duck with a pink ribbon; the pond far away in the background; Thudlow staying put.',
    'Thudlow’s ribbon pile growing by the door; Thudlow wearing two bows now, writing with a stern face.',
    'A velvet cushion and an open music box with music notes floating; Thudlow mid-yawn, eyes drooping; the child ready to help.',
    'A bushy brown tail poking out from behind the wheelbarrow, then whisking away.',
    'A purple, glittery note sliding under the greenhouse door, signed “Your best friend, Ma”.',
    'Close-up: the child holding the purple glitter note next to Ma’s grey pencil note, pointing at the sign-off “best friend”.',
    'Thudlow pushing a note back under the door asking for the tune.',
    'Outside the door: Lucan in his velvet waistcoat, puffing his cheeks, a tiny “pfft” cloud coming out instead of a whistle.',
    'Thudlow, now wearing five bows, holding up his final note with his chin raised; the door firmly shut.',
    'The real Ma coming up the path whistling, music notes shaped like pumpkins; Lucan tripping into the giant ribbon pile.',
    'Lucan tangled in bows like a wrapped present, holding up a small sorry note.',
    'Ma writing slowly with her stubby pencil; Lucan reading the note with surprise.',
    'The Glimmerfield Show: the Glowmelon with a rosette, everyone eating glowing slices, Lucan whistling one tiny note, Thudlow covered in ribbons.',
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
      ask: 'Thudlow is falling asleep! Should {name} shut the music box or sing a wake-up song?',
      options: [
        {
          icon: '🎵',
          label: 'Shut the music box',
          line: '{name} snaps the music box shut. Thudlow’s eyes pop open.',
        },
        {
          icon: '📣',
          label: 'Sing a wake-up song',
          line: '{name} sings a loud wake-up song. Thudlow’s eyes pop open.',
        },
      ],
    },
    {
      afterPage: 12,
      ask: 'How will {name} know when the real Ma is coming: listen for the tune, or watch for a pencil?',
      options: [
        {
          icon: '👂',
          label: 'Listen for the tune',
          line: '{name} listens hard. Down the lane comes a whistle.',
        },
        {
          icon: '✏️',
          label: 'Watch for a pencil',
          line: '{name} watches the lane. A stubby pencil is waving.',
        },
      ],
    },
  ],
} satisfies StarterStory;
