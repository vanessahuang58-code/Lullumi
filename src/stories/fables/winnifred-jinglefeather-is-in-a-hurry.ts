import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Dear {name}. Hmph!',
  'Wing better! Flap!',
  'One more week.',
  'Pie tomorrow! Love.',
  'Gone home! HURRY!',
  'Gone out. Slippers.',
  'Wool in my bakery!',
  'MOO. Wool tail.',
  'HELP! Upside down!',
  'Hold still! Coming!',
  'Sorry. Slowly now.',
  'Come in! Beds!',
  'Snip! Free.',
  'Home. Thank you, {name}.',
  'Goodnight. Sleepily, Mudgely.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Dear {name}, thanks for minding the bird. Yours grumpily, Mudgely.',
  'Dear {name}, my wing is better! This string is itchy. Winnifred.',
  'Dear Winnifred, the string keeps you safe. One more week. Mudgely.',
  'Dear Winnifred, Granny’s pie is tomorrow! Love, the Rookery.',
  'Dear Mr. Mudgely, I can’t wait. Gone home! HURRY, Winnifred.',
  'GONE OUT. Following the wool. In my slippers. Not happy. Mudgely.',
  'Dear Mr. Mudgely, your wool went through my bakery! Mrs. Doughwell.',
  'MOO. Your wool is round my tail. Moo. Gwendolyn the cow.',
  'HELP! Stuck in a tree, upside down! Winnifred.',
  'Dear Winnifred, hold still. We’re coming up! Mudgely and {name}.',
  'Dear both, I rushed off and got tangled. I’m sorry. Winnifred.',
  'Dear visitors, she’s stuck on our doorstep! Come in! Granny Jinglefeather.',
  'Dear Winnifred, snip! Your wing is strong. Next time, ask. Mudgely.',
  'Dear {name}, I’m home. I gave back the spoons. Mostly. Winnifred.',
  'Dear {name}, goodnight. I’m knitting Winnifred a scarf. No string! Mudgely.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Dear {name}, thank you for minding the jackdaw. She pinches my spoons. Yours grumpily, Oswald Mudgely.',
  'Dear {name}, my wing is BETTER! Flap, flap! But this woolly string on my ankle is itchy. In a HURRY, Winnifred.',
  'Dear Winnifred, the wool is tied to my knitting, so no fluttering off. One more week. Grumpily, O. Mudgely.',
  'Dear Winnifred, Granny’s starplum pie is TOMORROW! We miss your clatter. Come home soon! Love, everyone at Tallpine Hill.',
  'Dear Mr. Mudgely, I can’t wait a week. Gone home. Don’t fuss. In a HURRY, Winnifred. P.S. I took one spoon.',
  'GONE OUT. The wool is still tied on! Following it in my slippers. NOT happy. O. Mudgely (and {name})',
  'Dear Mr. Mudgely, your wool came through my bakery and out the chimney! Floury regards, Mrs. Doughwell.',
  'MOO. There is green wool round my tail. And round my bell. Moo. From Gwendolyn the cow.',
  'HELP! The wool caught on a pine branch. I am upside down. Not in a hurry anymore. Winnifred.',
  'Dear Winnifred, we see you! Hold still. We’re coming up. And please stop dropping spoons. O. Mudgely and {name}.',
  'Dear Mr. Mudgely and {name}, I rushed off without asking, and got tangled. I’m sorry. Slowly, Winnifred.',
  'Dear visitors, our Winnifred got stuck right outside the Rookery! Come in. There’s pie in the morning. Love, Granny Jinglefeather.',
  'Dear Winnifred, snip! Your wing is strong now. Next time, ask first, and we’ll untie it together. Hardly grumpy, O.M.',
  'Dear {name}, I’m tucked in my nest at home. I gave back all the spoons. Well, nearly all. Sleepily, Winnifred.',
  'Dear {name}, home again, wool rolled up. I’m knitting Winnifred a scarf, with no string attached. Goodnight. Sleepily, Oswald Mudgely.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Dear {name}, thank you for helping me mind the jackdaw with the sore wing. She is noisy, nosy, and pinches my spoons. Yours grumpily, Oswald Mudgely, Mole.',
  'Dear {name}, my wing is BETTER! Flap, flap, flap! But this woolly string on my ankle is SO itchy, tied to Mr. Mudgely’s knitting. In a HURRY, Winnifred.',
  'Dear Winnifred, the wool is there so you can’t flutter off before your wing is strong. One more week. Also, give back my spoons. Grumpily, O. Mudgely.',
  'Dear Winnifred, Granny’s starplum pie is TOMORROW! The whole Rookery misses your clatter and your shiny things. Come home soon! Love, everyone at Tallpine Hill.',
  'Dear Mr. Mudgely, I can’t wait a whole week. Pie is tomorrow! So I’ve gone home tonight. Don’t fuss. In a HURRY, Winnifred. P.S. I took one spoon. P.P.S. Two.',
  'GONE OUT. That bird flew off with the wool still tied on! My knitting is unrolling! Following it in my slippers. NOT happy. O. Mudgely (and {name})',
  'Dear Mr. Mudgely, your green wool came in through my bakery window, round my rolling pin, and out the chimney! Please collect it. Floury regards, Mrs. Doughwell, Goose.',
  'MOO. There is green wool round my tail. And round my bell. And round my other bell. It goes up the hill. Moo. From Gwendolyn, the cow.',
  'HELP! The wool snagged on a branch of the tallest pine, and I’m upside down. I flew too fast to think. Not in a hurry anymore. Upside-downly, Winnifred.',
  'Dear Winnifred, we see you! Hold still. We’re climbing up. And please stop dropping spoons on my head. There are eleven down here. O. Mudgely and {name}.',
  'Dear Mr. Mudgely and {name}, I rushed off without asking, and got more tangled. But the wool that tangled me is the wool that led you to me. I’m sorry. Slowly, Winnifred.',
  'Dear visitors, our Winnifred got stuck right outside the Rookery, one branch from home! Come in. There are beds, and pie in the morning. Love, Granny Jinglefeather.',
  'Dear Winnifred, snip! Your wing is strong now. Next time, just ask, and we’ll take the string off together and say a proper goodbye. Hardly grumpy, O.M.',
  'Dear {name}, I’m tucked up in my own nest at last. I gave back all the spoons. Well, nearly all. Thank you for following the wool. Sleepily, Winnifred.',
  'Dear {name}, home again, and the wool is rolled up. I’m knitting Winnifred a scarf, with no string attached. Pie tomorrow. Goodnight. Yours sleepily, Oswald Mudgely.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Dear {name}, thank you for helping me mind the jackdaw with the sore wing. She is noisy, she is nosy, and she keeps pinching my spoons. Yours grumpily, Oswald Mudgely, Mole, Puddlecombe Lane.',
  'Dear {name}, my wing is BETTER! Flap, flap, flap! But this woolly string on my ankle is SO itchy, and it’s tied to Mr. Mudgely’s knitting basket. In a HURRY, Winnifred.',
  'Dear Winnifred, the wool is there so you can’t flutter off before your wing is strong. One more week. Then we’ll snip it together. Also, give back my spoons. Grumpily, O. Mudgely.',
  'Dear Winnifred, Granny’s starplum pie is TOMORROW! The whole Rookery misses your clatter, your chatter and your shiny things. Come home as soon as you can! Love, everyone at Tallpine Hill.',
  'Dear Mr. Mudgely, I can’t wait a whole week. Pie is tomorrow! So I’ve gone home tonight, out the window. Don’t fuss. In a HURRY, Winnifred. P.S. I took one spoon. P.P.S. Two.',
  'GONE OUT. That bird flew off with the wool still tied on! My knitting is unrolling out of the window. Following it in my slippers. NOT happy. O. Mudgely (and {name})',
  'Dear Mr. Mudgely, your green wool came in through my bakery window, round my rolling pin, through a jam tart and out the chimney! Please collect it at once. Floury regards, Mrs. Doughwell, Goose.',
  'MOO. There is green wool round my tail. And round my bell. And round my other bell. It goes on up the hill, towards the tall pines. Moo. Yours sincerely, Gwendolyn, the cow.',
  'HELP! The wool snagged on a branch of the tallest pine, and now I’m dangling upside down. I flew too fast to think. I’m not in a hurry anymore. Upside-downly yours, Winnifred.',
  'Dear Winnifred, we can see you! Hold still, and don’t wriggle. We’re climbing up. And please stop dropping spoons on my head. There are eleven down here already. O. Mudgely and {name}.',
  'Dear Mr. Mudgely and {name}, I rushed off without asking, and got more tangled. But the wool that tangled me is the wool that led you to me. I’m sorry. Slowly, Winnifred.',
  'Dear visitors, our Winnifred got stuck right outside the Rookery, one branch from her own front door! Come in, all of you. There are beds, and pie in the morning. Love, Granny Jinglefeather.',
  'Dear Winnifred, snip! Your wing is strong now. Next time you want to go, just ask. We’ll take the string off together and say a proper goodbye. Hardly grumpy, O.M.',
  'Dear {name}, I’m tucked up in my own nest at last, between Granny and my seven cousins. I gave back all the spoons. Well, nearly all. Thank you for following the wool. Sleepily, Winnifred.',
  'Dear {name}, home again, and the wool is all rolled up. I’m knitting Winnifred a scarf, with no string attached. Pie tomorrow, remember. Now, goodnight. Yours sleepily, Oswald Mudgely.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'Dear {name}, thank you for helping me mind the jackdaw with the sore wing. She is noisy, she is nosy, and she keeps pinching my spoons for her shiny collection. Yours grumpily, Oswald Mudgely, Mole, 3 Puddlecombe Lane.',
  'Dear {name}, my wing is BETTER! Flap, flap, flap! But this woolly string on my ankle is SO itchy, and it’s tied to Mr. Mudgely’s knitting basket. When can I go home? In a HURRY, Winnifred.',
  'Dear Winnifred, the wool is there so you can’t flutter off before your wing is properly strong. One more week. Then we’ll snip it together, and you can go. Also, give back my spoons. All of them. Grumpily, O. Mudgely.',
  'Dear Winnifred, Granny’s famous starplum pie is TOMORROW! The whole Rookery misses your clatter, your chatter and your pockets full of shiny things. Come home as soon as ever you can! Love and crumbs, everyone at Tallpine Hill.',
  'Dear Mr. Mudgely, I can’t possibly wait a whole week. Pie is tomorrow! So I’ve gone home tonight, out the kitchen window. Don’t fuss. In a HURRY, Winnifred. P.S. I took one spoon. P.P.S. Two. P.P.P.S. Three.',
  'GONE OUT. That bird flew off with the wool still tied on! My knitting is unrolling out of the window and down the lane. Following it in my slippers and nightcap. NOT happy. O. Mudgely (and {name}, with a lantern)',
  'Dear Mr. Mudgely, your green wool came in through my bakery window, round my rolling pin, through a jam tart, twice round my best cake stand and out the chimney! Please collect it at once. Floury regards, Mrs. Doughwell, Goose.',
  'MOO. There is green wool round my tail. And round my bell. And round my other bell. It goes on up the hill, towards the tall pines where the noisy birds live. Moo. Yours sincerely, Gwendolyn, the cow.',
  'HELP! The wool snagged on a branch of the tallest pine, and now I’m dangling upside down like a sock on a washing line. I flew too fast to think. I am not in a hurry anymore. Upside-downly yours, Winnifred.',
  'Dear Winnifred, we can see you! Hold still, and don’t wriggle, or you’ll tangle tighter. We’re climbing up. And please stop dropping spoons on my head. There are eleven down here already. O. Mudgely and {name}.',
  'Dear Mr. Mudgely and {name}, I rushed off without asking, and I got more tangled than ever. But the wool that tangled me is the very same wool that led you to me. I’m sorry. Slowly and carefully, Winnifred.',
  'Dear visitors, our Winnifred got stuck right outside the Rookery, one branch away from her own front door! Come in, all of you. There are spare beds, warm milk, and pie in the morning. Love, Granny Jinglefeather.',
  'Dear Winnifred, snip! Your wing is strong now, and you are free. Next time you want to go somewhere, just ask. We’ll take the string off together, and say a proper goodbye. Hardly grumpy at all, O.M.',
  'Dear {name}, I’m tucked up in my own nest at last, squashed between Granny and my seven cousins. I gave back all the spoons. Well, nearly all. Thank you for following the wool all that way. Sleepily, Winnifred.',
  'Dear {name}, home again, and the wool is all rolled up. I’m knitting Winnifred a long green scarf, with no string attached. Pie tomorrow, remember. Now blow out your lamp. Goodnight. Yours sleepily, Oswald Mudgely.',
];

export default {
  id: 'winnifred-jinglefeather-is-in-a-hurry',
  title: 'Winnifred Jinglefeather Is in a HURRY',
  mood: 'bedtime',
  genre: 'fablesCareful',
  voice: 'letters',
  touches: ['grumpy-heart', 'slow-down'],
  source: { tale: 'The Jackdaw Who Flew Home on a String', origin: 'Aesopic tradition' },
  blurb:
    'Winnifred the jackdaw is far too busy to wait for her wing to finish mending. So off she flies in the night, with grumpy Mr. Mudgely’s knitting still tied to her ankle. A story told in notes, from a bakery goose, a cow, a very cross mole and {name}.',
  lesson:
    'Rushing off without asking can tangle you up worse. Slow down, ask, and go the safe way.',
  artStyle:
    'Ink and soft watercolor wash on cream paper, each page built around one handwritten note, postcard or sign (pinned, folded, tied with a peg, or scratched on a leaf), with a little night scene around it. Bedtime palette of ink blue, candle yellow, pine green and one bright thread of grass-green wool that runs through every picture from the knitting basket on page one to the tallest pine, so children can trace it. Puddlecombe Lane is a crooked row of tiny cottages under a big round moon; Tallpine Hill is a dark hill of very tall pines full of twiggy nests. Winnifred Jinglefeather is a small glossy black jackdaw with a silver-grey hood, pale silver eyes, a cheeky tilt to her head, and a knitted green anklet with a long wool tail; she always has a spoon or a bottle top somewhere. Oswald Mudgely is a round, velvety grey mole with tiny thick spectacles, a lilac bobble nightcap, tartan slippers and knitting needles stuck in his pocket; his notes are in small, cross, tidy handwriting. Mrs. Doughwell is a plump white goose in a flour-dusted apron; Gwendolyn is a gentle brown cow with two bells; Granny Jinglefeather is an old jackdaw in a knitted shawl and half-moon glasses. Winnifred’s notes are big, scrawly and smudged, with exclamation marks everywhere.',
  scenes: [
    'Mr. Mudgely’s cosy burrow-cottage on Puddlecombe Lane: his tidy note to the child, a jackdaw on the mantelpiece with a spoon in her beak.',
    'Winnifred flapping in a loop with a sling just off; a long green wool string running from her ankle to the knitting basket.',
    'Mr. Mudgely’s note pinned to the basket; Mudgely knitting, Winnifred peering at the calendar.',
    'A postcard from Tallpine Hill with a picture of a pie and many jackdaw footprints.',
    'Night: an open kitchen window, Winnifred flying off into the moonlight with three spoons; the green wool unrolling out of the basket.',
    'A cross note pinned to the cottage door; the child with a lantern and Mudgely in slippers and nightcap following the wool.',
    'The wool looping through Mrs. Doughwell’s bakery: round a rolling pin, through a jam tart, out the chimney; a floury note.',
    'Gwendolyn the cow in a moonlit field, wool round her tail and both bells, holding a note in her mouth.',
    'The tallest pine on Tallpine Hill: Winnifred dangling upside down from the wool like a sock on a line; a leaf note fluttering down.',
    'At the foot of the pine: the child and Mudgely looking up, eleven spoons on the ground, a note sent up the wool on a peg.',
    'Winnifred untangled in the child’s arms, writing a small, neat sorry note.',
    'Granny Jinglefeather leaning out of a twiggy nest-house just above, waving the visitors in.',
    'Mudgely snipping the green wool with tiny scissors; Winnifred stretching both wings wide.',
    'Winnifred tucked in a big nest between seven sleepy cousins, a little pile of returned spoons beside it.',
    'Back on Puddlecombe Lane: Mudgely in bed, knitting a long green scarf by candlelight, the wool neatly rolled into a ball.',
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
      ask: 'Winnifred has gone! Should {name} wake Mr. Mudgely right away, or grab a lantern first?',
      options: [
        {
          icon: '🚪',
          label: 'Wake Mr. Mudgely',
          line: '{name} knocks and knocks. Mr. Mudgely wakes up with a grumble.',
        },
        {
          icon: '🏮',
          label: 'Grab a lantern',
          line: '{name} grabs a lantern and knocks. Mr. Mudgely wakes up with a grumble.',
        },
      ],
    },
    {
      afterPage: 9,
      ask: 'How should they reach Winnifred, {name}: knit a woolly ladder, or climb up on Gwendolyn the cow?',
      options: [
        {
          icon: '🧶',
          label: 'Knit a ladder',
          line: 'Click-clack! Mr. Mudgely knits a wobbly woolly ladder.',
        },
        {
          icon: '🐄',
          label: 'Climb on Gwendolyn',
          line: 'Up onto Gwendolyn’s back they go, to reach the lowest branch.',
        },
      ],
    },
  ],
} satisfies StarterStory;
