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
  'Dear {name}, thank you for helping me look after the bird with the hurt wing. She takes my spoons! Yours grumpily, Mr. Mudgely.',
  'Dear {name}, my wing is all better now! I want to go home. But Mr. Mudgely tied a string to my leg, and it is itchy. Love, Jemima the bird.',
  'Dear Jemima, the string keeps you here, so you can’t fly off too soon. Please wait one more week. Mr. Mudgely.',
  'Dear Jemima, we are having Granny’s pie tomorrow! Please come home! Love, your bird family.',
  'Dear Mr. Mudgely, I can’t wait a week! I have flown home. I am in a HURRY! Jemima. P.S. I took one spoon.',
  'To everyone: I HAVE GONE OUT. Jemima still has the string on her leg! I am following it, in my slippers. I am not happy. Mr. Mudgely.',
  'Dear Mr. Mudgely, your bird flew in my bakery and out again. Now your string is all over my shop! Mrs. Doughwell.',
  'MOO. She flew past me too. Now your string is all around my tail. Moo. From Clovinda the cow.',
  'HELP! My string got caught on a tree. Now I am stuck, upside down! I am not in a hurry now. Jemima.',
  'Dear Jemima, we followed the string, and we can see you! Hold still. We’re coming up to help! Mr. Mudgely and {name}.',
  'Dear both, I was in such a hurry that I didn’t ask for help with my string. So I got stuck. I’m sorry. Jemima.',
  'Dear visitors, Jemima got stuck right outside our front door! She was almost home. Come in and have some pie! Granny Jinglefeather.',
  'Dear Jemima, snip! I cut the string off. Your wing is strong now. Next time, ask, and I will help you. Mr. Mudgely.',
  'Dear {name}, I’m home in my nest. I gave Mr. Mudgely his spoons back. Well, most of them. Jemima.',
  'Dear {name}, I’m home too. I’m making a warm scarf for Jemima. This time, it has no string! Goodnight. Mr. Mudgely.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Dear {name}, thank you for helping me look after the jackdaw while her wing mends. That bird pinches my spoons! Yours grumpily, Digbert Mudgely.',
  'Dear {name}, my wing is BETTER! Flap, flap! But Mr. Mudgely tied a woolly string to my ankle, and it is itchy. In a HURRY, Jemima.',
  'Dear Jemima, the wool is tied to my knitting, so you can’t fly off before your wing is strong. One more week. Grumpily, O. Mudgely.',
  'Dear Jemima, Granny’s starplum pie is TOMORROW! We miss your clatter. Come home soon! Love, everyone at Tallpine Hill.',
  'Dear Mr. Mudgely, I can’t wait a week. Gone home. Don’t fuss. In a HURRY, Jemima. P.S. I took one spoon.',
  'GONE OUT. Jemima flew off with the wool still tied on! It goes on for miles. We are following it, in my slippers. NOT happy. O. Mudgely (and {name})',
  'Dear Mr. Mudgely, your bird flew into my bakery and out the chimney! Now your wool is wrapped around all my buns. Floury regards, Mrs. Doughwell.',
  'MOO. There is green wool round my tail. And round my bell. Moo. From Clovinda the cow. She flew round me twice.',
  'HELP! The wool caught on a pine branch. I am upside down. Not in a hurry anymore. Jemima.',
  'Dear Jemima, we see you! Hold still. We’re coming up. And please stop dropping spoons. O. Mudgely and {name}. We are nearly there.',
  'Dear Mr. Mudgely and {name}, I rushed off without asking for help with my string, and I got tangled. I’m sorry. Slowly, Jemima.',
  'Dear visitors, our Jemima got stuck right outside the Rookery! Come in. There’s pie in the morning. Love, Granny Jinglefeather.',
  'Dear Jemima, snip! Your wing is strong now. Next time, ask first, and we’ll untie it together. Hardly grumpy, O.M.',
  'Dear {name}, I’m tucked in my nest at home. I gave back all the spoons. Well, nearly all. Sleepily, Jemima.',
  'Dear {name}, home again, wool rolled up. I’m knitting Jemima a scarf, with no string attached. Goodnight. Sleepily, Digbert Mudgely.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Dear {name}, thank you for helping me mind the jackdaw with the sore wing. She is noisy, nosy, and pinches my spoons. Yours grumpily, Digbert Mudgely, Mole.',
  'Dear {name}, my wing is BETTER! Flap, flap, flap! But this woolly string on my ankle is SO itchy, tied to Mr. Mudgely’s knitting. In a HURRY, Jemima.',
  'Dear Jemima, the wool is there so you can’t flutter off before your wing is strong. One more week. Also, give back my spoons. Grumpily, O. Mudgely.',
  'Dear Jemima, Granny’s starplum pie is TOMORROW! The whole Rookery misses your clatter and your shiny things. Come home soon! Love, everyone at Tallpine Hill.',
  'Dear Mr. Mudgely, I can’t wait a whole week. Pie is tomorrow! So I’ve gone home tonight. Don’t fuss. In a HURRY, Jemima. P.S. I took one spoon. P.P.S. Two.',
  'GONE OUT. That bird flew off with the wool still tied on! My knitting is unrolling! Following it in my slippers. NOT happy. O. Mudgely (and {name})',
  'Dear Mr. Mudgely, your green wool came in through my bakery window, round my rolling pin, and out the chimney! Please collect it. Floury regards, Mrs. Doughwell, Goose.',
  'MOO. There is green wool round my tail. And round my bell. And round my other bell. It goes up the hill. Moo. From Clovinda, the cow.',
  'HELP! The wool snagged on a branch of the tallest pine, and I’m upside down. I flew too fast to think. Not in a hurry anymore. Upside-downly, Jemima.',
  'Dear Jemima, we see you! Hold still. We’re climbing up. And please stop dropping spoons on my head. There are eleven down here. O. Mudgely and {name}.',
  'Dear Mr. Mudgely and {name}, I rushed off without asking, and got more tangled. But the wool that tangled me is the wool that led you to me. I’m sorry. Slowly, Jemima.',
  'Dear visitors, our Jemima got stuck right outside the Rookery, one branch from home! Come in. There are beds, and pie in the morning. Love, Granny Jinglefeather.',
  'Dear Jemima, snip! Your wing is strong now. Next time, just ask, and we’ll take the string off together and say a proper goodbye. Hardly grumpy, O.M.',
  'Dear {name}, I’m tucked up in my own nest at last. I gave back all the spoons. Well, nearly all. Thank you for following the wool. Sleepily, Jemima.',
  'Dear {name}, home again, and the wool is rolled up. I’m knitting Jemima a scarf, with no string attached. Pie tomorrow. Goodnight. Yours sleepily, Digbert Mudgely.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Dear {name}, thank you for helping me mind the jackdaw with the sore wing. She is noisy, she is nosy, and she keeps pinching my spoons. Yours grumpily, Digbert Mudgely, Mole, Puddlecombe Lane.',
  'Dear {name}, my wing is BETTER! Flap, flap, flap! But this woolly string on my ankle is SO itchy, and it’s tied to Mr. Mudgely’s knitting basket. In a HURRY, Jemima.',
  'Dear Jemima, the wool is there so you can’t flutter off before your wing is strong. One more week. Then we’ll snip it together. Also, give back my spoons. Grumpily, O. Mudgely.',
  'Dear Jemima, Granny’s starplum pie is TOMORROW! The whole Rookery misses your clatter, your chatter and your shiny things. Come home as soon as you can! Love, everyone at Tallpine Hill.',
  'Dear Mr. Mudgely, I can’t wait a whole week. Pie is tomorrow! So I’ve gone home tonight, out the window. Don’t fuss. In a HURRY, Jemima. P.S. I took one spoon. P.P.S. Two.',
  'GONE OUT. That bird flew off with the wool still tied on! My knitting is unrolling out of the window. Following it in my slippers. NOT happy. O. Mudgely (and {name})',
  'Dear Mr. Mudgely, your green wool came in through my bakery window, round my rolling pin, through a jam tart and out the chimney! Please collect it at once. Floury regards, Mrs. Doughwell, Goose.',
  'MOO. There is green wool round my tail. And round my bell. And round my other bell. It goes on up the hill, towards the tall pines. Moo. Yours sincerely, Clovinda, the cow.',
  'HELP! The wool snagged on a branch of the tallest pine, and now I’m dangling upside down. I flew too fast to think. I’m not in a hurry anymore. Upside-downly yours, Jemima.',
  'Dear Jemima, we can see you! Hold still, and don’t wriggle. We’re climbing up. And please stop dropping spoons on my head. There are eleven down here already. O. Mudgely and {name}.',
  'Dear Mr. Mudgely and {name}, I rushed off without asking, and got more tangled. But the wool that tangled me is the wool that led you to me. I’m sorry. Slowly, Jemima.',
  'Dear visitors, our Jemima got stuck right outside the Rookery, one branch from her own front door! Come in, all of you. There are beds, and pie in the morning. Love, Granny Jinglefeather.',
  'Dear Jemima, snip! Your wing is strong now. Next time you want to go, just ask. We’ll take the string off together and say a proper goodbye. Hardly grumpy, O.M.',
  'Dear {name}, I’m tucked up in my own nest at last, between Granny and my seven cousins. I gave back all the spoons. Well, nearly all. Thank you for following the wool. Sleepily, Jemima.',
  'Dear {name}, home again, and the wool is all rolled up. I’m knitting Jemima a scarf, with no string attached. Pie tomorrow, remember. Now, goodnight. Yours sleepily, Digbert Mudgely.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'Dear {name}, thank you for helping me mind the jackdaw with the sore wing. She is noisy, she is nosy, and she keeps pinching my spoons for her shiny collection. Yours grumpily, Digbert Mudgely, Mole, 3 Puddlecombe Lane.',
  'Dear {name}, my wing is BETTER! Flap, flap, flap! But this woolly string on my ankle is SO itchy, and it’s tied to Mr. Mudgely’s knitting basket. When can I go home? In a HURRY, Jemima.',
  'Dear Jemima, the wool is there so you can’t flutter off before your wing is properly strong. One more week. Then we’ll snip it together, and you can go. Also, give back my spoons. All of them. Grumpily, O. Mudgely.',
  'Dear Jemima, Granny’s famous starplum pie is TOMORROW! The whole Rookery misses your clatter, your chatter and your pockets full of shiny things. Come home as soon as ever you can! Love and crumbs, everyone at Tallpine Hill.',
  'Dear Mr. Mudgely, I can’t possibly wait a whole week. Pie is tomorrow! So I’ve gone home tonight, out the kitchen window. Don’t fuss. In a HURRY, Jemima. P.S. I took one spoon. P.P.S. Two. P.P.P.S. Three.',
  'GONE OUT. That bird flew off with the wool still tied on! My knitting is unrolling out of the window and down the lane. Following it in my slippers and nightcap. NOT happy. O. Mudgely (and {name}, with a lantern)',
  'Dear Mr. Mudgely, your green wool came in through my bakery window, round my rolling pin, through a jam tart, twice round my best cake stand and out the chimney! Please collect it at once. Floury regards, Mrs. Doughwell, Goose.',
  'MOO. There is green wool round my tail. And round my bell. And round my other bell. It goes on up the hill, towards the tall pines where the noisy birds live. Moo. Yours sincerely, Clovinda, the cow.',
  'HELP! The wool snagged on a branch of the tallest pine, and now I’m dangling upside down like a sock on a washing line. I flew too fast to think. I am not in a hurry anymore. Upside-downly yours, Jemima.',
  'Dear Jemima, we can see you! Hold still, and don’t wriggle, or you’ll tangle tighter. We’re climbing up. And please stop dropping spoons on my head. There are eleven down here already. O. Mudgely and {name}.',
  'Dear Mr. Mudgely and {name}, I rushed off without asking, and I got more tangled than ever. But the wool that tangled me is the very same wool that led you to me. I’m sorry. Slowly and carefully, Jemima.',
  'Dear visitors, our Jemima got stuck right outside the Rookery, one branch away from her own front door! Come in, all of you. There are spare beds, warm milk, and pie in the morning. Love, Granny Jinglefeather.',
  'Dear Jemima, snip! Your wing is strong now, and you are free. Next time you want to go somewhere, just ask. We’ll take the string off together, and say a proper goodbye. Hardly grumpy at all, O.M.',
  'Dear {name}, I’m tucked up in my own nest at last, squashed between Granny and my seven cousins. I gave back all the spoons. Well, nearly all. Thank you for following the wool all that way. Sleepily, Jemima.',
  'Dear {name}, home again, and the wool is all rolled up. I’m knitting Jemima a long green scarf, with no string attached. Pie tomorrow, remember. Now blow out your lamp. Goodnight. Yours sleepily, Digbert Mudgely.',
];

export default {
  id: 'jemima-jinglefeather-is-in-a-hurry',
  title: 'Jemima Jinglefeather Is in a HURRY',
  mood: 'bedtime',
  genre: 'fablesCareful',
  voice: 'letters',
  touches: ['grumpy-heart', 'slow-down'],
  source: { tale: 'The Jackdaw Who Flew Home on a String', origin: 'Aesopic tradition' },
  blurb:
    'Jemima the jackdaw is far too busy to wait for her wing to finish mending. So off she flies in the night, with grumpy Mr. Mudgely’s knitting still tied to her ankle. A story told in notes, from a bakery goose, a cow, a very cross mole and {name}.',
  lesson:
    'Rushing off without asking can tangle you up worse. Slow down, ask, and go the safe way.',
  artStyle:
    'Ink and soft watercolor wash on cream paper, each page built around one handwritten note, postcard or sign (pinned, folded, tied with a peg, or scratched on a leaf), with a little night scene around it. Bedtime palette of ink blue, candle yellow, pine green and one bright thread of grass-green wool that runs through every picture from the knitting basket on page one to the tallest pine, so children can trace it. Puddlecombe Lane is a crooked row of tiny cottages under a big round moon; Tallpine Hill is a dark hill of very tall pines full of twiggy nests. Jemima Jinglefeather is a small glossy black jackdaw with a silver-grey hood, pale silver eyes, a cheeky tilt to her head, and a knitted green anklet with a long wool tail; she always has a spoon or a bottle top somewhere. Digbert Mudgely is a round, velvety grey mole with tiny thick spectacles, a lilac bobble nightcap, tartan slippers and knitting needles stuck in his pocket; his notes are in small, cross, tidy handwriting. Mrs. Doughwell is a plump white goose in a flour-dusted apron; Clovinda is a gentle brown cow with two bells; Granny Jinglefeather is an old jackdaw in a knitted shawl and half-moon glasses. Jemima’s notes are big, scrawly and smudged, with exclamation marks everywhere.',
  scenes: [
    'Mr. Mudgely’s cosy burrow-cottage on Puddlecombe Lane: his tidy note to the child, a jackdaw on the mantelpiece with a spoon in her beak.',
    'Jemima flapping in a loop with a sling just off; a long green wool string running from her ankle to the knitting basket.',
    'Mr. Mudgely’s note pinned to the basket; Mudgely knitting, Jemima peering at the calendar.',
    'A postcard from Tallpine Hill with a picture of a pie and many jackdaw footprints.',
    'Night: an open kitchen window, Jemima flying off into the moonlight with three spoons; the green wool unrolling out of the basket.',
    'A cross note pinned to the cottage door; the child with a lantern and Mudgely in slippers and nightcap following the wool.',
    'The wool looping through Mrs. Doughwell’s bakery: round a rolling pin, through a jam tart, out the chimney; a floury note.',
    'Clovinda the cow in a moonlit field, wool round her tail and both bells, holding a note in her mouth.',
    'The tallest pine on Tallpine Hill: Jemima dangling upside down from the wool like a sock on a line; a leaf note fluttering down.',
    'At the foot of the pine: the child and Mudgely looking up, eleven spoons on the ground, a note sent up the wool on a peg.',
    'Jemima untangled in the child’s arms, writing a small, neat sorry note.',
    'Granny Jinglefeather leaning out of a twiggy nest-house just above, waving the visitors in.',
    'Mudgely snipping the green wool with tiny scissors; Jemima stretching both wings wide.',
    'Jemima tucked in a big nest between seven sleepy cousins, a little pile of returned spoons beside it.',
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
      ask: 'Jemima has gone! Should {name} wake Mr. Mudgely right away, or grab a lantern first?',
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
      ask: 'How should they reach Jemima, {name}: knit a woolly ladder, or climb up on Clovinda the cow?',
      options: [
        {
          icon: '🧶',
          label: 'Knit a ladder',
          line: 'Click-clack! Mr. Mudgely knits a wobbly woolly ladder.',
        },
        {
          icon: '🐄',
          label: 'Climb on Clovinda',
          line: 'Up onto Clovinda’s back they go, to reach the lowest branch.',
        },
      ],
    },
  ],
} satisfies StarterStory;
