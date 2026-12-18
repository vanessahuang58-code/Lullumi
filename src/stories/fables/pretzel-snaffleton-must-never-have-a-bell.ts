import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Pretzel. Very long.',
  'Pretzel loves socks.',
  'Tiptoe… SNAFFLE!',
  'Rule three: no bells!',
  'Jingle-jingle! Check your socks!',
  '“I’m important!”',
  'Strut, strut, jingle.',
  'Everyone runs home.',
  '{name} sees socks hiding.',
  'Aunt Hortensia. Knit, knit.',
  '“A bell means warning.”',
  'Too many socks!',
  'Give them back!',
  'Hooray, Pretzel!',
  'Check your socks!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'This is Pretzel Snaffleton, the longest dog on Comet Crescent.',
  'Rule one: Pretzel loves socks. Stripy ones, spotty ones, all ones.',
  'Rule two: Pretzel is sneaky. Tiptoe, tiptoe… SNAFFLE! A sock is gone!',
  'Rule three: never, ever give a sneaky dachshund a bell.',
  'So Mrs. Puddifoot gives him a bell. Jingle-jingle! Check your socks!',
  'Pretzel looks at his bell. “I must be very important!”',
  'He struts down the street. Jingle-jingle! Everyone points and stares.',
  'He jingles at the Moon Market. Everyone packs up and runs home.',
  '{name} spots something. At every jingle, folk hide their socks!',
  '{name} fetches Great-Aunt Hortensia, who is knitting something long.',
  '“That bell isn’t a prize, dear,” says Hortensia. “It’s a warning.”',
  'Pretzel has two hundred socks and only four paws. Oh dear.',
  'Pretzel gives every sock back, with a very sorry bow.',
  'Now the jingle means a friend is coming. Hooray, Pretzel!',
  'He still loves socks. But if you hear a jingle… check your socks!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Everything you need to know about Pretzel Snaffleton: he’s so long, his back half arrives a second after his front.',
  'Rule one: Pretzel loves socks. Stripy socks, spotty socks, and most of all odd socks. He wears one as a scarf.',
  'Rule two: Pretzel is sneaky. He tiptoes under the washing lines and… SNAFFLE! Another sock is gone.',
  'Soon grumpy neighbours queue at the laundry. Which brings us to rule three: never, ever give a dachshund a bell.',
  'So, of course, Mrs. Puddifoot ties a bell on Pretzel. Jingle-jingle! Everyone shouts, “Check your socks!”',
  'But Pretzel doesn’t understand bells. “Only the finest dogs get bells,” he whispers. “I must be terribly important.”',
  'He struts down the street, jingle-jingle, nose in the air. Everyone points and whispers. “Fans,” sighs Pretzel. “So many fans.”',
  'He jingles loudly at the Moon Market. Everyone packs up and hurries home. “Off to tell their friends,” says Pretzel.',
  '{name} notices something. Every time the bell jingles, nobody cheers. Folk tuck their socks into their boots.',
  '{name} fetches Great-Aunt Hortensia, an old basset hound with ears tied in a bow. She’s knitting something very long.',
  '“That bell isn’t a medal, dear. It’s a warning,” says Hortensia. “Being noticed isn’t the same as being liked.” Pretzel droops.',
  'Pretzel counts his socks: two hundred and twelve. Four paws. He can’t wear them, and nobody else can either. Hmm.',
  'So Pretzel digs out the whole sock mountain. Jingle-jingle, door to door, he hands back every pair with a sorry bow.',
  'Doors fly open. “It’s Pretzel!” Now folk really cheer. Hortensia finishes her knitting: one sock long enough for all of Pretzel.',
  'Now you know. Pretzel still loves socks, but he asks first. And if you hear a jingle? Check your socks!',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Here is everything you need to know about Pretzel Snaffleton. He is the longest dachshund on Comet Crescent, so long that his back half arrives a whole second after his front half.',
  'Rule number one: Pretzel loves socks. Stripy socks, spotty socks, fluffy bedsocks, and most of all odd socks. He wears one round his neck like a scarf.',
  'Rule number two: Pretzel is sneaky. He tiptoes under the washing lines, front half first, back half later, and… SNAFFLE! Another sock is gone.',
  'Soon Mrs. Puddifoot’s Moonwash Laundry has a queue of grumpy neighbours, each holding one lonely sock. Which brings us to rule number three: never, ever give a dachshund a bell.',
  'So, of course, Mrs. Puddifoot ties a tiny silver bell on Pretzel’s collar. Jingle-jingle! Now everybody hears him coming and shouts, “Jingle-jingle! Check your socks!”',
  'But Pretzel does not understand bells. He admires himself in a puddle. “Only the finest dogs get bells,” he whispers. “I must be terribly important.”',
  'He struts down Comet Crescent, nose in the air, jingle-jingle. Everyone points. Everyone whispers. “Fans,” sighs Pretzel. “So many fans.” He signs pawprints nobody asked for.',
  'He polishes the bell twice a day and jingles it extra loudly at the Moon Market. The whole market packs up and hurries home. “Off to tell their friends,” says Pretzel.',
  '{name} is watching from the laundry step and notices something. Every time the bell jingles, nobody cheers. Folk tuck their socks deep into their boots.',
  '{name} fetches Great-Aunt Hortensia Droopjowl, an old basset hound with long ears tied in a bow on top. She is knitting something very, very long, as usual.',
  '“Oh, Pretzel, dear,” says Hortensia. “That bell isn’t a medal. It’s a warning. Being noticed isn’t the same as being liked.” Pretzel droops in three places.',
  'Pretzel counts his socks: two hundred and twelve. Four paws. He can’t wear them, and nobody else can either. Then {name} asks, “What if the bell meant something nice?”',
  'So Pretzel digs the whole sock mountain out from under his basket. Jingle-jingle, door to door he goes, handing back every pair with a small, sorry bow.',
  'Soon doors open before he knocks. “Jingle-jingle! It’s Pretzel!” This time folk really are cheering. Hortensia finishes her knitting: one stripy sock long enough for all of Pretzel.',
  'So now you know everything. Pretzel still loves socks, but he asks first. His bell means a friend is coming. And if you hear a jingle on Comet Crescent? Check your socks.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Here is everything you need to know about Pretzel Snaffleton. He is the longest dachshund on Comet Crescent, so long that his back half turns up a whole second after his front half. One ear is always inside out.',
  'Rule number one: Pretzel loves socks. Stripy socks, spotty socks, fluffy bedsocks, and most of all odd socks, the lonely kind. He wears one round his neck like a very fancy scarf.',
  'Rule number two: Pretzel is sneaky. He tiptoes under the washing lines, front half first and back half later, and… SNAFFLE! Off goes the baker’s Sunday sock.',
  'Soon Mrs. Puddifoot’s Moonwash Laundry has a queue of grumpy neighbours, each holding up one lonely sock. Which brings us to rule number three: never, ever give a dachshund a bell.',
  'So, of course, Mrs. Puddifoot ties a tiny silver bell on Pretzel’s collar. Jingle-jingle! Now everybody hears him coming from three gardens away and shouts, “Jingle-jingle! Check your socks!”',
  'But Pretzel does not understand bells. He admires himself in a puddle. “A silver bell,” he whispers. “Only the finest dogs get bells. I must be terribly important.”',
  'He struts down Comet Crescent, nose in the air, jingle-jingle. Everyone points. Everyone whispers. Everyone grabs their socks. “Fans,” sighs Pretzel. “So many fans.” He signs pawprints nobody asked for.',
  'He polishes the bell twice a day and jingles it extra loudly at the Moon Market. The whole market packs up and hurries home. “They’ve gone to tell their friends about me,” says Pretzel.',
  '{name} is watching from the laundry step and notices something. Every single time the bell jingles, nobody waves and nobody cheers. Folk tuck their socks deep into their boots and hold on tight.',
  '{name} fetches Great-Aunt Hortensia Droopjowl, an old basset hound whose long ears are tied in a bow on top. She is knitting something very, very long, as usual, and peers over her needles.',
  '“Oh, Pretzel, dear,” says Hortensia. “That bell isn’t a medal. It’s a warning. Nobody is cheering. Being noticed isn’t the same as being liked.” Pretzel droops in three places. Ting.',
  'Pretzel counts his socks: two hundred and twelve. Four paws. He can’t wear them, and nobody else can either. Then {name} asks a very good question: “What if the bell meant something nice?”',
  'So Pretzel digs the whole sock mountain out from under his basket, plus Mrs. Puddifoot’s lucky bedsock. Jingle-jingle, door to door he goes, handing back every pair with a small, sorry bow.',
  'Soon doors open before he even knocks. “Jingle-jingle! It’s Pretzel!” This time folk really are cheering. Hortensia finishes her knitting: one stripy sock, long enough for all of Pretzel, front and back.',
  'So now you know everything about Pretzel. He still loves socks, but he asks first. His bell means a friend is coming. And if you hear a jingle on Comet Crescent? Check your socks. Just in case.',
];

/** Ages 8-9 challenging. */
const step6: PageTexts = [
  'Here is everything you need to know about Pretzel Snaffleton. He is the longest dachshund on Comet Crescent, so long that his back half turns up a whole second after his front half. One ear is always inside out.',
  'Rule number one: Pretzel loves socks. Stripy socks, spotty socks, fluffy bedsocks, and most of all odd socks, the lonely kind with no partner. He wears one round his neck like a very fancy scarf and thinks nobody has noticed.',
  'Rule number two: Pretzel is sneaky. He tiptoes under the washing lines, front half first and back half later, and… SNAFFLE! Off goes the baker’s Sunday sock. Then a whole pair, just to be safe.',
  'Soon Mrs. Puddifoot’s Moonwash Laundry has a queue of grumpy neighbours, each holding one lonely sock. Mrs. Puddifoot sighs so hard that the pegs on her ears rattle. Which brings us to rule number three: never, ever give a dachshund a bell.',
  'So, of course, Mrs. Puddifoot ties a tiny silver bell on Pretzel’s collar. Jingle-jingle! Now everybody hears him coming from three gardens away, and everybody shouts the very same thing: “Jingle-jingle! Check your socks!”',
  'But Pretzel does not understand bells. He admires himself in a puddle. “A silver bell,” he whispers. “Only the very finest dogs get bells. I must be terribly important.” His inside-out ear stands up with pride.',
  'He struts down Comet Crescent, nose in the air, jingle-jingle, back half trotting proudly behind. Everyone points. Everyone whispers. Everyone grabs their socks. “Fans,” sighs Pretzel. “So many fans.” He signs pawprint autographs that nobody asked for.',
  'He polishes the bell twice a day and jingles it on purpose, extra loudly, all round the Moon Market. The whole market packs up and hurries home. “They’ve gone to tell their friends about me,” says Pretzel happily.',
  '{name} is watching from the laundry step and notices something important. Every single time the bell jingles, nobody waves and nobody cheers. Folk tuck their socks deep into their boots and hold their washing baskets very tight.',
  '{name} fetches Great-Aunt Hortensia Droopjowl, a wise old basset hound whose long ears are tied in a bow on top. She is knitting something very, very long, as usual. She peers over her needles at the bell and the parade.',
  '“Oh, Pretzel, dear,” says Hortensia. “That bell isn’t a medal. It’s a warning. They’re guarding their socks. Being noticed isn’t the same as being liked.” Pretzel’s long body droops in three places, and the bell goes ting.',
  '“And what are all those socks for?” asks Hortensia. Pretzel counts: two hundred and twelve. Four paws. He can’t wear them, and nobody else can either. Then {name} asks a very good question: “What if the bell meant something nice?”',
  'So Pretzel digs the whole sock mountain out from under his basket, plus Mrs. Puddifoot’s long-lost lucky bedsock. Then, jingle-jingle, door to door he goes, handing back every pair with a very small, very sorry bow.',
  'Soon doors open before he even knocks. “Jingle-jingle! It’s Pretzel!” And this time folk really are cheering. Hortensia finishes her knitting at last: one enormous stripy sock, long enough for the whole of Pretzel, front half and back half.',
  'So now you know everything about Pretzel. He still loves socks, but he asks first. His bell still jingles, but now it means a friend is coming. And if you hear a jingle-jingle on Comet Crescent? Check your socks. Just in case.',
];

export default {
  id: 'pretzel-snaffleton-must-never-have-a-bell',
  title: 'Pretzel Snaffleton Must Never Have a Bell',
  mood: 'daytime',
  genre: 'fablesYourself',
  voice: 'silly-rules',
  touches: ['shout-along', 'oops-to-wow'],
  source: { tale: 'The Mischievous Dog', origin: "Aesop's Fables (Townsend no. 58)" },
  blurb:
    'Rule one: Pretzel the dachshund loves socks. Rule two: he is very sneaky. Rule three: NEVER give him a bell, because he will think it is a medal. {name} is the one who notices what the jingle really means. (Jingle-jingle! Check your socks!)',
  lesson: 'Being noticed isn’t the same as being liked, so be known for the good things you do.',
  artStyle:
    'Chunky cut-paper collage with patterned papers, visible scissor edges and little stitched details, in a cosy palette of tomato red, teal, butter yellow and sock-stripe pinks, on warm cream backgrounds. Comet Crescent is a curving street of crooked terraced houses with washing lines strung between chimneys, a small blue moon hanging low over the rooftops all day, and the Moon Market of striped stalls at the end. Pretzel Snaffleton is an extremely long, chestnut-brown dachshund with short legs, a left ear that is always flipped inside out showing pink, a stolen red-and-white stripy sock worn as a scarf, and later a tiny silver bell on a blue collar; his body is so long it often bends round corners or across a page turn. Mrs. Puddifoot is a round badger laundress in a flowery apron with wooden clothes pegs clipped to both ears. Great-Aunt Hortensia Droopjowl is a stout, wise, tan-and-white basset hound with her very long ears tied up in a yellow bow on top of her head and half-moon glasses, always knitting an enormously long stripy something that trails behind her. The neighbours are a hedgehog postman, a goose baker in a floury hat and assorted rabbits and mice. Funny, warm, busy with socks, nothing scary.',
  scenes: [
    'A “Rules” title card above a fold-out picture of Pretzel stretched across the whole page, his back half only just arriving round a corner; the blue moon over Comet Crescent.',
    'RULE ONE card: Pretzel lying in a pile of stripy, spotty and fluffy socks, wearing a stripy sock as a scarf, looking innocent.',
    'RULE TWO card: Pretzel tiptoeing under the washing lines, front half already past, back half still tiptoeing; a sock vanishing from a peg with a SNAFFLE.',
    'A long queue of grumpy neighbours outside the Moonwash Laundry, each holding one odd sock; Mrs. Puddifoot sighing, her ear-pegs rattling; a big RULE THREE card: NO BELLS.',
    'Mrs. Puddifoot tying a tiny silver bell to Pretzel’s collar; across the street, neighbours cupping their ears and shouting “Check your socks!”',
    'Pretzel admiring his reflection and his bell in a puddle, inside-out ear standing tall with pride.',
    'Pretzel strutting down the street, nose in the air; neighbours pointing and clutching their socks; Pretzel signing a pawprint on a startled goose’s hat.',
    'The Moon Market packing up in a hurry, stalls folding, rabbits fleeing with sock baskets; Pretzel jingling in the middle, beaming.',
    'The child on the laundry step watching closely as a hedgehog stuffs his socks into his boots at the sound of the jingle.',
    'The child leading Great-Aunt Hortensia, ears in a yellow bow, her long knitting trailing all the way back down the street.',
    'Hortensia explaining gently over her glasses; Pretzel drooping in three places along his long body; a tiny “ting”.',
    'Pretzel sitting on top of a towering mountain of socks, counting on four paws; the child pointing at the bell with a bright idea.',
    'Pretzel and the child going door to door with a basket of matched sock pairs; Pretzel bowing low to the hedgehog postman.',
    'Neighbours flinging open doors and cheering; Hortensia holding up one enormous finished stripy sock that fits Pretzel from nose to tail.',
    'A final RULES card: Pretzel snug in his giant sock, bell jingling, while a mouse in the corner quietly checks its own socks.',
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
      ask: 'Which sock does Pretzel snaffle next, {name}: a spotty one or a fluffy one?',
      options: [
        {
          icon: '🧦',
          label: 'A spotty sock',
          line: 'SNAFFLE! Off goes a spotty sock, and that is one sock too many.',
        },
        {
          icon: '☁️',
          label: 'A fluffy sock',
          line: 'SNAFFLE! Off goes a fluffy sock, and that is one sock too many.',
        },
      ],
    },
    {
      afterPage: 12,
      ask: 'How should {name} help Pretzel give the socks back: carry the basket, or match the pairs?',
      options: [
        {
          icon: '🧺',
          label: 'Carry the basket',
          line: '{name} picks up the big sock basket, ready to go.',
        },
        {
          icon: '👯',
          label: 'Match the pairs',
          line: '{name} lines the socks up in pairs, ready to go.',
        },
      ],
    },
  ],
} satisfies StarterStory;
