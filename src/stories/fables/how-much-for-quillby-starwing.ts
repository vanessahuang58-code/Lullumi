import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Who’s the best?',
  'Beak up high!',
  'Shh! Disguise!',
  'Wooden friends!',
  'Three! Four!',
  'And me? The best?',
  'Free?! Oh dear.',
  'Wobble… CLONK!',
  'Look down. A letter!',
  'Chip, chip. Stand!',
  'For {name}! Goodnight.',
  'Beak down. Sleep tight.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Quillby the bird brings the mail at night. He thinks that he’s such a beautiful sight!',
  'He stops to look at himself, so he’s late, late, late. {name} wants a letter, and has to wait!',
  '“Do folks on Driftwood Lane like me? I’ll stick on a mustache, and then I’ll see!”',
  'Quillby goes into a shop full of toys. Bettony Beaver carves wood. What a noise!',
  '“How much is the moose?” “Three acorns, my dear,” says Bettony. “And it’s four for the queen here.”',
  'There’s a wooden bird that looks just like him! “How much for that one? He’s so tall and slim!”',
  '“Him? Just buy those two, and he comes for free.” “He’s FREE?” says Quillby. “But that bird is ME!”',
  '“His beak is up high, so he falls down,” says she. CLONK! Down goes the bird. “Oh dear, oh dear me!”',
  'Quillby looks down, for he wants to see. “Oh no! {name}’s letter! It’s late because of me!”',
  '“It’s me,” says Quillby. Bettony says, “Yes, dear, I know.” She cuts the toy bird’s beak so it points down low.',
  'He gives {name} the letter. “Here you are. Goodnight! I’m not the best bird. But I’ll do my job right.”',
  'He looks where he’s going and flies away. Goodnight, {name}. Sleep tight until day.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Quillby the heron flies the Night Post round, with a star-stamped satchel and his beak off the ground. “Who’s the finest? Who’s the best?”',
  'Quillby stops at each puddle to preen and to pose. And {name} waits for a letter, up on tiptoes.',
  '“Do they think I’m grand down below?” he cries. “I’ll go and find out, in a clever disguise!”',
  'Down on Driftwood Lane is a carving shop, with wooden friends from the floor to the top.',
  '“How much for the moose?” “Three acorns, dear.” “And the Moon Queen?” “Four. She’s the best one here.”',
  'Quillby puffs up. “And that heron? He’s grand! Surely the finest, the best in the land!”',
  'Bettony yawns. “Him? Buy those two, you see, and I’ll throw in the heron for free.” Quillby’s moustache falls off.',
  '“Why?” asks {name}. “His beak’s up too high. He tips right over. Watch!” CLONK! Oh my.',
  'Quillby looks down, and what does he see? A letter for {name}, as late as can be!',
  '“It’s me,” Quillby says. Bettony grins, “I know.” Chip, chip! She carves the beak a bit low. Now it stands!',
  'Quillby gives {name} the letter. “Goodnight!” it says. “Not the finest, not the best, just a heron who helps the rest.”',
  'Beak down low, Quillby glides off through the night. Goodnight, {name}, and the wooden heron. Sleep tight.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Quillby the heron, so tall and so proud, flies the Night Post round over cushiony cloud. “Who’s the finest? Who’s the best? Who shines brighter than the rest?”',
  'He stops at each puddle to preen and to pose, and signs every letter with loops and with bows. And {name} waits for a letter, up on tiptoes.',
  '“Do they think I’m grand down below?” Quillby cries. “I’ll go and find out, in a clever disguise!” He sticks on a moustache, all fluffy and new.',
  'Down on Driftwood Lane is a carving shop, with wooden friends from the floor to the top. Bettony the beaver is whittling there. And {name} is choosing a toy with care.',
  'Quillby points with a wing. “What’s the price of the moose?” “Three acorns, dear.” “And the Moon Queen?” “Four. She’s the best one here.”',
  'Then Quillby puffs out his chest, very proud. “And THAT handsome heron?” he asks, rather loud. “Who’s the finest? Who’s the best? A hundred acorns, more than the rest?”',
  'Bettony yawns a big beaver yawn. “Him? Buy those two, dear, and I’ll throw him in free.” Quillby’s moustache flutters down to his knee. “FREE?”',
  '“Why is he free?” asks {name}, puzzled. Bettony sighs. “I carved him just like the real one, beak up to the skies. He can’t keep his balance.” CLONK! Over he goes!',
  'Quillby lowers his beak, for the very first time, and peeks in his satchel. And what does he see? A letter for {name}, as late as can be!',
  '“It’s me,” Quillby mumbles. Bettony grins. “I know, dear. Your legs.” Chip, chip! She carves the wood beak down low, and the little heron stands steady. Quillby laughs. “Ho, ho!”',
  'Quillby hands {name} the letter at last. It says, “Goodnight, sleep tight,” from the Moon. “Not the finest, not the best,” Quillby says softly, “just a heron who helps the rest.”',
  'Bettony gives {name} the little wooden heron, for free. Beak down low, Quillby glides off through the night, every letter on time. Goodnight, {name}. Sleep tight.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Quillby the heron, so tall and so proud, flies the Night Post round over cushiony cloud, with a star-stamped satchel slung over his wing. “Who’s the finest? Who’s the best? Who shines brighter than the rest?” he boasts.',
  'He stops at each puddle to preen and to pose, and signs every letter with curly-wurly bows. The post runs later and later each night, and {name} waits on tiptoe by the window light.',
  '“Do they think I’m grand down below?” Quillby cries. “I’ll go and find out, in a clever disguise!” He sticks on a moustache, all fluffy and new. (But his long, silver legs still poke right through.)',
  'Down on Driftwood Lane is a carving shop, with wooden friends from the floor to the top. Bettony the beaver is whittling there, with curls of wood in her whiskers and hair. And {name} is choosing a toy with care.',
  'Quillby points with a wing at the Weather Keeper moose. “Three acorns,” says Bettony, “his antlers are loose.” “And the Moon Queen, there?” “Four acorns, dear. She’s the very best one here.”',
  'Then Quillby puffs out his chest, very proud, and points at the heron, and asks, rather loud, “And THAT handsome fellow? Who’s the finest? Who’s the best? He must cost a hundred, much more than the rest!”',
  'Bettony yawns a big, toothy beaver yawn. “Him? Buy the other two, dear, and you’ll see, I’ll throw in the heron for nothing. For free.” Quillby’s moustache flutters down to his knee. “F-F-FREE?”',
  '“But why is he free?” asks {name}. Bettony sighs. “I carved him just like the real one, beak up to the skies. He can’t keep his balance, not even a bit.” CLONK! Over he tumbles. “You see? That is it.”',
  'Quillby lowers his beak, for the very first time, and peeks in his starry satchel. And what does he see? A crumpled old letter for {name}, signed with loops, as late as can be!',
  '“It’s me,” Quillby mumbles. “The Postmaster. Oh no.” Bettony grins. “I knew from your legs, dear. I know.” Chip, chip! She carves the wooden beak down low, and the little heron stands steady. Quillby laughs. “Ho, ho!”',
  'Quillby hands {name} the letter at last, a little bit crumpled, a little bit late. It says, “Goodnight, sleep tight,” from the Moon. “Not the finest, not the best,” Quillby says softly, “just a heron who helps the rest.”',
  'Bettony gives {name} the little wooden heron, for free, and it stands on the shelf, as steady as can be. Beak down low, Quillby glides off through the night, every letter on time. Goodnight, {name}. Sleep tight.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'Quillby the heron, so tall and so proud, flies the Night Post round over cushiony cloud, with a star-stamped satchel slung over his wing and a silver-tipped crest, and he loves to boast: “Who’s the finest? Who’s the best? Who shines brighter than the rest?”',
  'He stops at each puddle to preen and to pose, and signs every letter with curly-wurly bows, his beak held so high that he can’t see the ground. And {name} waits on tiptoe, but no letter is found.',
  '“Do they think I’m grand down below?” Quillby cries. “I’ll go down and find out, in a clever disguise!” He sticks on a moustache, all fluffy and new, and a big coat of straw. (But his long, silver legs still poke right through.)',
  'Down on Driftwood Lane is a carving shop, with wooden friends from the floor to the top. Bettony the beaver is whittling there, with curls of wood in her whiskers and hair. And {name} is choosing a bedtime toy, slowly, with care.',
  'Quillby points with a wing at the Weather Keeper moose. “Three acorns,” says Bettony, “although his antlers are loose.” “And the Moon Queen, with the crown made of light?” “Four acorns, dear. She glows in the night.”',
  'Then Quillby puffs out his chest, very proud, and points at the heron, and asks, rather loud, “And THAT handsome fellow, so silver and tall? Who’s the finest? Who’s the best? He must cost a hundred, the most of them all!”',
  'Bettony yawns a big, toothy, sawdusty yawn. “Him? Oh, buy the other two, dear, and you’ll see, I’ll throw in the heron for nothing. For free.” Quillby’s fluffy moustache flutters down to his knee. “F-F-FREE? But… but… why ever not ME?”',
  '“But why is he free?” asks {name}, with a frown. Bettony sighs. “Because he keeps falling down. I carved him just like the real one, beak up to the skies, so he can’t keep his balance, however he tries.” CLONK! Over he tumbles, right on cue.',
  'Quillby lowers his beak, slowly, for the very first time ever, and peeks inside his starry satchel. And what does he see? A crumpled old letter for {name}, covered in curly-wurly loops, three whole nights late, as late as can be!',
  '“It’s me,” Quillby mumbles, “the Night Postmaster. Oh no.” Bettony grins. “I knew from your long silver legs, dear. I know.” Chip, chip! She carves the wooden beak gently down low, and the little heron stands steady at last. Quillby laughs at himself. “Ho, ho, ho!”',
  'Quillby hands {name} the letter at last, a little bit crumpled, a little bit late. It says, “Goodnight, sleep tight, and sweet dreams,” from the Moon. “Not the finest, not the best,” Quillby says softly, “just a heron who helps the rest.”',
  'Bettony gives {name} the little wooden heron for free, and it stands by the bed, as steady as steady can be. Beak down low, Quillby glides home through the night, every letter on time, humming low. Goodnight, {name}. Sleep tight.',
];

export default {
  id: 'how-much-for-quillby-starwing',
  title: 'How Much for Quillby Starwing?',
  mood: 'bedtime',
  genre: 'fablesYourself',
  voice: 'rhyme-chant',
  touches: ['shout-along', 'oops-to-wow'],
  source: { tale: 'Mercury and the Sculptor', origin: "Aesop's Fables (Townsend no. 127)" },
  blurb:
    'Quillby the Night Postmaster is sure everyone thinks he’s the finest heron in the sky, so he puts on a fluffy moustache to find out. The wood-carver’s answer is not what he hoped, and {name}’s letter is three nights late. A bouncy bedtime rhyme to shout along with.',
  lesson:
    'Fishing for praise can land you a surprise; keep your beak down and help others instead of showing off.',
  artStyle:
    'Ink-and-wash night pictures with gentle line work, soft blue-black washes, silver gouache highlights and warm amber lamplight from windows; a night sky of fat clouds and stars, the crooked, cozy shops of Driftwood Lane, and Bettony’s carving shop full of shelves of little pale wooden figures and curls of wood shavings. Quillby Starwing is a very tall, thin silver-grey heron with a silver-tipped crest, a long yellow beak held high in the air, and a navy satchel stamped with gold stars and stuffed with envelopes signed in huge curly loops; in disguise he wears a fluffy white feather moustache and a straw coat, with his long silver legs clearly poking out underneath. Bettony Chipwhittle is a round, sleepy, kind old beaver in a leather apron, with big orange front teeth, a tiny carving knife-shaped chisel tucked away safely in her apron pocket, and wood curls stuck in her whiskers. The carved figures: a kind giant moose (the Weather Keeper) with wobbly antlers, a Moon Queen with a glowing crown, and a small wooden Quillby with its beak pointing straight up, which keeps toppling over. The refrain floats in curly silver letters.',
  scenes: [
    'The night sky: Quillby the tall silver heron flying the Night Post over cushiony clouds, beak high, star-stamped satchel bulging, refrain in silver letters.',
    'Quillby admiring himself in a puddle, signing an envelope with giant loops; far below, the child on tiptoe at a lit window.',
    'Quillby in a fluffy feather moustache and straw coat, his long silver legs obviously poking out, landing on Driftwood Lane.',
    'Bettony’s carving shop: shelves of wooden figures, wood curls everywhere, Bettony whittling, the child choosing a toy.',
    'Quillby pointing at a wooden moose with wobbly antlers and a glowing Moon Queen; Bettony holding up three, then four acorns.',
    'Quillby puffing out his chest beside a small wooden heron with its beak pointing straight up.',
    'Bettony mid-yawn; Quillby’s feather moustache fluttering down to his knee; his eyes enormous.',
    'The child asking why; the wooden heron toppling with a big CLONK.',
    'Quillby lowering his beak for the first time and finding a crumpled late letter with the child’s name on it.',
    'Bettony gently carving the wooden heron’s beak lower; the little heron now standing; Quillby laughing at himself.',
    'Quillby, beak level, handing the letter to the child; the letter reads Goodnight from the Moon.',
    'The child in bed with the little wooden heron standing steady on the bedside shelf; Quillby gliding home past the window, beak down, stars blinking.',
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
      ask: 'Quillby lands on Driftwood Lane in disguise. What should {name} say: “Very sneaky!” or “I can see your legs!”?',
      options: [
        {
          icon: '🥸',
          label: 'Very sneaky!',
          line: '“Very sneaky!” whispers {name}. Quillby winks.',
        },
        {
          icon: '🦵',
          label: 'I see your legs!',
          line: '“I can see your legs!” says {name}. Quillby doesn’t hear.',
        },
      ],
    },
    {
      afterPage: 9,
      ask: 'Quillby has found a late letter for {name}! What should {name} say: “Better late than never!” or “Can I open it?”',
      options: [
        {
          icon: '💌',
          label: 'Better late than never!',
          line: '“Better late than never!” says {name}. Quillby still blushes.',
        },
        {
          icon: '✉️',
          label: 'Can I open it?',
          line: '“Can I open it?” asks {name}. “In a moment,” says Quillby, blushing.',
        },
      ],
    },
  ],
} satisfies StarterStory;
