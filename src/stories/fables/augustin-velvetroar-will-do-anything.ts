import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Augie loves Bryony! Frizz!',
  'Crash! “Comb it!”',
  'Comb! “And trim!”',
  'Comb, trim! “And a sock!”',
  'Comb, trim, sock, slippers!',
  'Comb, trim, sock, slippers… shh!',
  '…and cress!',
  '…and lavender!',
  '“Hmm. Too plain.”',
  '“Ask Bryony, {name}!”',
  '“Where’s your ROAR?”',
  'Ah… ah… ROAR-CHOO!',
  'Ping! Prickly Dad!',
  'Augie and Bryony. ROAR!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Augie is a lion. He loves Bryony. She’s a porcupine, with lots of pointy quills. When he feels nervous, his mane gets big and puffy! {name} is here to help him.',
  'Augie wants to ask Bryony’s dad if he can marry her. But his mane is in his eyes. CRASH! He walks into the bushes! “First, comb that mane!” says her dad.',
  'So Augie combs his mane until it’s flat. “Is that better?” he asks. “Now cut those claws!” says her dad.',
  'Augie combs his mane and cuts his claws. But his tail knocks over a cup. “Now put a sock on that tail!” says her dad.',
  'Mane, claws, sock! But Augie’s big feet go THUMP. “Now put slippers on those feet!” says her dad.',
  'Mane, claws, sock, slippers! Augie says hello, and the windows shake. “Too loud!” says her dad. “Never roar! You have to whisper!”',
  'Mane, claws, sock, slippers, whisper! Augie is hungry now. “You can only eat little green sandwiches!” says her dad.',
  'Mane, claws, sock, slippers, whisper, sandwiches! “Now you smell like a lion,” says her dad. “You have to smell like flowers!”',
  'Augie did all of it. He doesn’t look like a lion now. He doesn’t sound like a lion. “Hmm,” says her dad. “You’re too boring for Bryony!”',
  'Poor Augie! He’s so sad. Then {name} says, “Did anybody ask Bryony what she likes?” No! Nobody did!',
  'Bryony comes home. She looks at Augie. “What happened to your big mane?” she asks. “Where’s your ROAR? I loved your roar!”',
  'The flower smell tickles Augie’s nose. Ah… ah… ROAR-CHOO! Off go the slippers! Off goes the sock! His mane gets big and puffy again!',
  'The roar was so big that it hit Bryony’s dad too. PING! All his flat quills stick up! “You look like you again, Dad!” says Bryony. And he laughs.',
  '“Will you marry me?” asks Augie. “Yes!” says Bryony. She loves him just the way he is. And they all ROAR together!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Augustin Velvetroar the lion, called Augie, loves Bryony the porcupine. When he is nervous, his mane frizzes up huge. Today he is VERY nervous, so {name} is helping him.',
  'Augie has come to ask Bryony’s dad if he can marry her. But he can’t see past his mane. CRASH, through the hedge! Mr Pinchquill frowns. “First, comb that mane flat.”',
  'So Augie combs his mane as flat as a pancake. Mr Pinchquill still isn’t happy. He writes on his clipboard. “And trim those big claws.”',
  'So Augie combs his mane and trims his claws. His tail knocks over a teacup. “And put a sock on that tail!”',
  'So Augie combs his mane, trims his claws and wears a sock on his tail. Thump, thump, go his big paws. “And put slippers on those paws!”',
  'Comb, trim, sock, slippers. Augie says hello in his great big voice, and the windows rattle. “Whisper,” says Mr Pinchquill. “And never, ever roar!”',
  'Comb, trim, sock, slippers, whisper. Augie’s tummy rumbles, very loudly. “And you may only eat tiny green cress sandwiches!” says Mr Pinchquill.',
  'Comb, trim, sock, slippers, whisper, cress. Mr Pinchquill sniffs. “And smell of lavender, not lion!”',
  'Now Augie is flat and quiet, and he smells purple. He doesn’t seem like a lion at all. Mr Pinchquill frowns. “Hmm. Too plain for my Bryony.”',
  'Augie droops. He did everything, and it was still wrong! Then {name} asks, “Has anybody asked Bryony what SHE likes?” Mr Pinchquill blinks. Nobody has.',
  'Bryony bounces home from the seaside. She stares. “Augie? Where is your mane? Where is your ROAR? I loved your roar!”',
  'The lavender tickles Augie’s nose. Ah… ah… ROAR-CHOO! It’s the biggest roar ever. Off fly the slippers, the sock, the comb! Up springs his mane!',
  'The roar ruffles Mr Pinchquill too. PING! All the quills he ironed flat stand straight up. “Dad,” laughs Bryony, “you’re allowed to be prickly!” And he laughs too.',
  'Then Augie asks Bryony himself. “Yes!” she says. “I love you just as you are.” Mr Pinchquill writes one new rule: Be yourself. And they all roar together.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Augustin Velvetroar, called Augie, is a big lion who loves Bryony Pinchquill the porcupine. When he’s nervous, his mane frizzes up as big as a haystack. {name} helps Augie practise a love poem.',
  'Augie marches to Bryony’s house, but his frizzy mane covers his eyes. CRASH, through the hedge! Mr Pinchquill, Bryony’s dad, frowns. “Marry my Bryony? First, comb that mane flat.”',
  'So Augie combs his mane flat, which takes all morning. Mr Pinchquill, whose own quills are ironed very neatly, writes on his clipboard. “And trim those big claws.”',
  'So Augie combs his mane and trims his claws. Then his tail swishes and knocks a teacup off the table. “And put a sock on that tail,” says Mr Pinchquill.',
  'So Augie combs his mane, trims his claws and wears a tail sock. Thump, thump, go his big paws on the floor. “And slippers on those paws!”',
  'Comb the mane, trim the claws, sock on the tail, slippers on the paws. Augie says hello, and the windows rattle. “Whisper,” says Mr Pinchquill. “Never roar.”',
  'Comb the mane, trim the claws, sock on the tail, slippers on the paws, whisper, never roar. Augie’s tummy rumbles. “And only cress sandwiches,” says Mr Pinchquill.',
  'Comb, trim, sock, slippers, whisper, cress. Mr Pinchquill sniffs. “And you smell of lion. Lavender, please!” So Augie is sprayed with lavender from mane to sock.',
  'Now Augie is a flat, quiet, purple-smelling cushion of a lion. Mr Pinchquill walks around him twice. “Hmm. Now you’re much too plain for my Bryony.”',
  'Augie’s ears droop. He did everything on the list! Then {name} asks a question. “Has anybody asked Bryony what she likes?” Mr Pinchquill blinks. Nobody has.',
  'Bryony bounces home from her granny’s at the seaside. She stares at Augie. “Where is your huge mane? Where is your ROAR? I loved your roar most of all!”',
  'The lavender tickles Augie’s nose. Ah… ah… ROAR-CHOO! Off fly the slippers, the tail sock and the comb, and the cress sandwiches land in the pond. His mane springs up!',
  'The big sneeze ruffles Mr Pinchquill too. PING! All his ironed quills stand straight up. “Oh, Dad,” laughs Bryony. “You’re allowed to be prickly, you know.” And he laughs too.',
  'This time Augie asks Bryony herself, and she says yes. Mr Pinchquill writes one new rule on his clipboard: Be yourself. Then all of them roar together, as loud as they like.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Augustin Velvetroar, called Augie, is a big golden lion who loves Bryony Pinchquill the porcupine. Whenever he’s nervous, his mane frizzes up as big as a haystack. {name} helps Augie practise a love poem. It does not rhyme.',
  'Augie marches to Bryony’s house, but his frizzy mane covers his eyes. CRASH, right through the hedge! Mr Pinchquill, Bryony’s dad, frowns. “Marry my Bryony? A lion? Well. First, comb that mane flat.”',
  'So Augie combs his mane flat, which takes all morning and three combs. Mr Pinchquill, whose own quills are ironed very neatly, writes on his clipboard. “And trim those big claws.”',
  'So Augie combs his mane and trims his claws. Then his happy tail swishes and knocks a teacup off the table. “And put a sock on that tail,” says Mr Pinchquill.',
  'So Augie combs his mane, trims his claws and wears a tail sock. Thump, thump, thump, go his big paws on the polished floor. “And slippers on those paws,” says Mr Pinchquill.',
  'Comb the mane, trim the claws, sock on the tail, slippers on the paws. Augie says a cheerful hello, and all the windows rattle. “Whisper,” says Mr Pinchquill. “Never roar.”',
  'Comb the mane, trim the claws, sock on the tail, slippers on the paws, whisper and never roar. Augie’s tummy rumbles. “And only cress sandwiches,” says Mr Pinchquill.',
  'Comb, trim, sock, slippers, whisper, cress. Mr Pinchquill sniffs. “You still smell of lion. Lavender, please!” So Augie is sprayed with lavender from the tip of his mane to the end of his sock.',
  'Now Augie is a flat, quiet, purple-smelling cushion of a lion. Mr Pinchquill walks around him twice. “Hmm,” he says. “Now you’re much too plain for my Bryony. Not special at all.”',
  'Augie’s ears droop. He did everything on the list! Then {name} asks a small, important question. “Has anybody asked Bryony what she likes?” Mr Pinchquill blinks. Augie blinks. Nobody has.',
  'Just then Bryony bounces home from her granny’s at the seaside. She stares at Augie. “Augie? Where is your huge mane? Where is your ROAR? I loved your roar most of all!”',
  'And the lavender tickles Augie’s nose. Ah… ah… ROAR-CHOO! Off fly the slippers, the tail sock and the comb, and the cress sandwiches splash into the pond. Boing! His mane springs up!',
  'The big sneeze ruffles Mr Pinchquill too. PING! All his ironed quills stand straight up on end. “Oh, Dad,” laughs Bryony. “You’re allowed to be prickly, you know.” And Mr Pinchquill laughs too.',
  'This time Augie asks Bryony herself, and she says yes. Mr Pinchquill crosses out his whole list and writes one new rule on his clipboard: Be yourself. Then all of them roar together, as loud as they like.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'Augustin Velvetroar, called Augie, is a big golden lion who is head over paws in love with Bryony Pinchquill the porcupine. Whenever he’s nervous, his mane frizzes up as big as a haystack. {name} helps Augie practise a love poem. It does not rhyme at all.',
  'Augie marches to Bryony’s house, but his frizzy mane flops right over his eyes. CRASH, straight through the hedge! Mr Pinchquill, Bryony’s dad, frowns over his clipboard. “Marry my Bryony? A lion? Well. First, comb that mane flat.”',
  'So Augie combs his mane flat, which takes all morning and three snapped combs. Mr Pinchquill, whose own quills are ironed very, very neatly, makes a note on his clipboard. “And trim those big claws.”',
  'So Augie combs his mane and trims his claws. Then his happy tail swishes and knocks Mr Pinchquill’s best teacup clean off the table. “And put a sock on that tail,” says Mr Pinchquill.',
  'So Augie combs his mane, trims his claws and wears a tail sock. Thump, thump, thump, go his big paws across the polished floor. “And slippers on those paws,” says Mr Pinchquill, writing it down.',
  'Comb the mane, trim the claws, sock on the tail, slippers on the paws. Augie says a cheerful hello, and every window in the house rattles. “Whisper,” says Mr Pinchquill. “Never, ever roar.”',
  'Comb the mane, trim the claws, sock on the tail, slippers on the paws, whisper and never roar. Then Augie’s tummy rumbles like thunder. “And only cress sandwiches,” says Mr Pinchquill.',
  'Comb, trim, sock, slippers, whisper, cress. Mr Pinchquill sniffs. “You still smell of lion. Lavender, please!” So Augie is sprayed with lavender water from the tip of his mane all the way down to his sock.',
  'Now Augie is a flat, quiet, purple-smelling cushion of a lion. Mr Pinchquill walks around him twice, tapping his clipboard. “Hmm,” he says. “Now you’re much too plain for my Bryony. Not special at all.”',
  'Augie’s ears droop. He did every single thing on the list! Then {name} asks a small, important question. “Has anybody asked Bryony what she likes?” Mr Pinchquill blinks. Augie blinks. Nobody has. Not once.',
  'Just then Bryony bounces home from her granny’s at the seaside, sandy and smiling. She stares at Augie. “Augie? Where is your huge mane? Where is your ROAR? I loved your roar most of all!”',
  'And the lavender tickles Augie’s nose. Ah… ah… ROAR-CHOO! Off fly the slippers, the tail sock and the comb, and the cress sandwiches splash into the pond. Boing! His mane springs back up, bigger than ever!',
  'The great sneeze ruffles Mr Pinchquill too. PING! Every one of his ironed quills stands straight up on end. “Oh, Dad,” laughs Bryony. “You’re allowed to be prickly, you know.” And Mr Pinchquill, at last, laughs too.',
  'This time Augie asks Bryony herself, and she says yes. Mr Pinchquill crosses out his whole long list and writes one new rule on his clipboard: Be yourself. Then all of them roar together, as loud as they like.',
];

export default {
  id: 'augustin-velvetroar-will-do-anything',
  title: 'Augustin Velvetroar Will Do Anything (Almost)',
  mood: 'daytime',
  genre: 'fablesYourself',
  voice: 'cumulative',
  touches: ['pile-up', 'grumpy-heart'],
  source: {
    tale: 'The Lion in Love',
    origin: 'Aesop’s Fables (Townsend no. 44)',
  },
  blurb:
    'Augie the lion wants to marry Bryony the porcupine, and her very tidy dad has a list. Comb the mane, trim the claws, sock on the tail, slippers, whispering, cress… The list keeps growing until {name} asks the one question nobody thought of, and a lavender sneeze sends everything flying.',
  lesson:
    'Don’t give up who you are to please someone. The right friends like you just as you are.',
  artStyle:
    'Warm, textured crayon and oil-pastel drawing on toned buff paper, with thick wobbly outlines, scribbly shading and bold flat colour, like a very confident child’s drawing done by a grown-up. Palette: lion gold, porcupine brown, hedge green, teacup blue and a soft lavender purple that spreads further across each page as the list grows. The Pinchquill house is a neat little cottage with a round door, a clipped hedge, a pond with a stone frog and very polished floors; a growing list on a clipboard appears in a corner of every page from page 2, each new line ticked off. Augustin “Augie” Velvetroar is a big, round, golden lion with a huge, curly orange mane that frizzes up into an enormous wild haystack whenever he is nervous, big soft paws, and a hopeful, slightly anxious smile; across the story he gains, one by one, a flattened combed mane, neatly trimmed claws, a red-and-white striped sock on the tip of his tail, fluffy pink slippers, a tiny voice shown with tiny letters, a plate of cress sandwiches and a purple cloud of lavender smell, until he looks like a flat beige cushion. Mr Thornbury Pinchquill is a small, upright porcupine in a waistcoat with every quill ironed perfectly flat and parted down the middle, half-moon reading glasses on a chain and a clipboard he never puts down. Bryony Pinchquill is a bouncy young porcupine with wild, springy quills full of seaside sand, a bucket and spade, and a huge laugh. The child has crayon-scribble cheeks and holds Augie’s crumpled love poem. Funny, warm and bright.',
  scenes: [
    'Augie the golden lion, mane frizzed up like a haystack, reading a crumpled love poem to the child under a tree; a little photo of Bryony the porcupine pinned to the trunk.',
    'Augie crashing through the clipped hedge with his mane over his eyes; Mr Pinchquill in his waistcoat, ironed quills, clipboard raised; leaves flying.',
    'Augie combing his huge mane flat with three snapped combs on the ground; Mr Pinchquill writing line two on his clipboard.',
    'Augie at the tea table with trimmed claws, his tail knocking a blue teacup into the air; Mr Pinchquill pointing at the tail.',
    'Augie wearing a red-and-white striped tail sock, his big paws thumping across the polished floor with thump lines; Mr Pinchquill holding up fluffy pink slippers.',
    'Augie in slippers saying hello, every window rattling; Mr Pinchquill with a finger to his lips; the list on the clipboard getting long.',
    'Augie whispering in tiny letters, his tummy rumbling like a storm cloud; Mr Pinchquill presenting a plate of very small cress sandwiches.',
    'Mr Pinchquill spraying Augie with a lavender bottle; a purple cloud from mane to sock; the long list on the clipboard trailing to the floor.',
    'Augie as a flat, beige, purple-smelling cushion of a lion in slippers and a tail sock; Mr Pinchquill walking around him, peering through his half-moon glasses.',
    'Augie with drooping ears; the child asking the question, one finger up; Mr Pinchquill blinking; Augie blinking.',
    'Bryony bouncing through the gate, sandy from the seaside with a bucket and spade, staring at the flattened Augie in surprise.',
    'ROAR-CHOO: slippers, tail sock and comb flying in every direction, cress sandwiches splashing into the pond, Augie’s mane springing up bigger than ever.',
    'Mr Pinchquill with every ironed quill sticking straight up, glasses askew, laughing; Bryony laughing with him; the clipboard spinning in the air.',
    'Augie and Bryony roaring a happy song together by the pond, Mr Pinchquill conducting with his pen, the child roaring too; the clipboard shows one rule: Be yourself.',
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
      ask: 'Which sock should {name} help put on Augie’s tail: a stripy one, or a spotty one?',
      options: [
        {
          icon: '🧦',
          label: 'Stripy sock',
          line: '{name} pulls a stripy sock onto Augie’s tail.',
        },
        {
          icon: '🔴',
          label: 'Spotty sock',
          line: '{name} pulls a spotty sock onto Augie’s tail.',
        },
      ],
    },
    {
      afterPage: 10,
      ask: 'How should {name} send for Bryony: a note by seagull, or a big wave from the gate?',
      options: [
        {
          icon: '🕊️',
          label: 'Note by seagull',
          line: 'A seagull flies off with {name}’s note.',
        },
        {
          icon: '👋',
          label: 'Wave from the gate',
          line: '{name} waves and waves from the gate.',
        },
      ],
    },
  ],
} satisfies StarterStory;
