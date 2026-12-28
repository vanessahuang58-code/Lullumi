import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Psst, {name}! Say WONDERFUL!',
  'Strong! Say WONDERFUL!',
  'A test? Easy!',
  'Left? Right?',
  'Sniff, sniff. Buns!',
  'Wiggle the book!',
  '“Back you go.”',
  'Hmph. My fault.',
  'Shout SECOND CHANCE!',
  'Heave and ho!',
  'FLUMP! Lounsbury too!',
  '“I’ll take you both!”',
  'Now say WONDERFUL!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Psst, {name}! I’m Hubbard the donkey. I need a job. A farmer is coming to look at me! When she does, say WONDERFUL!',
  'Here she is. She’s tiny! She looks at my teeth. “I’m SO strong!” I tell her. Now say it! WONDERFUL!',
  '“You can work in my field today,” she says. “Then I’ll see if I want to keep you.” That’s easy! Stay with me, {name}.',
  'On the left, two donkey sisters work hard. On the right, a donkey named Lounsbury is lying in a hammock with some buns. Which way?',
  'Sniff, sniff. My nose can smell the buns! It makes me go right. “Do you want one?” asks Lounsbury. Well, just one!',
  'Oh no, here comes the farmer! Quick, {name}! Wiggle the book, so it looks like I’m working! Wiggle, wiggle!',
  'It doesn’t work. “I’ve seen enough,” says the farmer. “There’s a hard worker, and there’s a lazy one. You went to the lazy one.”',
  'She doesn’t want to keep me. Hmph! It’s your fault, {name}! No, it isn’t. It’s my fault. I’m sorry.',
  'Please help me! Shout SECOND CHANCE! Louder! “All right,” says the farmer. “One more hour.” But the buns still smell good!',
  '{name} puts something under my nose, so I can’t smell the buns. Now I go left! I work, and I sing. Heave and ho, row by row!',
  'Lounsbury hears our song. It’s so good that he taps his foot. FLUMP! He falls out of his hammock! He wants to work too!',
  '“First you went to him,” says the farmer. “Now look! He came to you. I’ll keep you both!”',
  'You can say it now, {name}. WONDERFUL! Thank you. That wasn’t for you, Lounsbury! Oh, all right. It was for you too.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Psst, {name}! Down here. I’m Hubbard, and I’m being interviewed. A farmer might buy me! When she looks, say WONDERFUL. Practise. Good!',
  'Tiny Farmer Thimblewhisk climbs her stepladder to look at my teeth. “I can carry a hundred sacks!” I say. Say WONDERFUL!',
  '“Hmm,” she says. “I’ll try you out for one afternoon in my field. Then I’ll decide.” Easy peasy. Stay close, {name}.',
  'On the left, the Clatterhoof sisters are ploughing and singing. On the right, Lounsbury lies in a hammock with cream buns. Point, {name}!',
  'Sniff. Sniff. My nose has smelled the buns. It goes where it likes! “Bun?” says Lounsbury. Well. Just one. Cover him with your thumb!',
  'She’s coming! Quick, {name}, wiggle the book so I look busy! Wiggle! I pretend to plough with a bun. It isn’t working.',
  '“No need for the whole afternoon,” says the farmer. “A donkey in a new field walks straight to the friend he wants to be like.”',
  '“Back to the market.” Hmph. This is YOUR fault, {name}. … No. It’s my nose’s fault. … Fine. It’s mine. Don’t look at me.',
  'Okay, look. Shout SECOND CHANCE! Louder! The farmer sighs. “One more hour.” But my nose! What if the buns call again?',
  'With a sprig of peppermint under my nose, I march left. “Heave and ho, row by row!” Hum it with us, {name}!',
  'Over in the hammock, Lounsbury’s hoof starts tapping. The song is very catchy. FLUMP! He rolls out, buns and all, and joins in.',
  'Farmer Thimblewhisk climbs her ladder. “I watched who you walked to,” she says. “And look who walked after you. I’ll take you both!”',
  'You can say it now, {name}. WONDERFUL! … Thank you. Lounsbury, that was not for you. … Oh, fine. That one was.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Psst, {name}! Down here. I’m Hubbard Brayworth, and I am in a very important interview. That farmer might buy me! When she looks this way, say WONDERFUL. Let’s practise. Nice and loud. Good!',
  'Tiny Farmer Thimblewhisk climbs her stepladder to look at my teeth and my hooves. “I can carry a hundred sacks of moon-oats!” I tell her. “Uphill! Backwards!” Quick, say WONDERFUL!',
  '“Hmm,” she says, writing in a little book. “I’ll try you out for one afternoon in my field. Then I’ll decide.” Easy peasy. Stay close, {name}. You’re my lucky charm.',
  'Here’s the field. On the left, the Clatterhoof sisters are ploughing and singing. On the right, Lounsbury Fairweather lies in a hammock with a tower of cream buns. Which way, {name}? Point!',
  'Sniff. Sniff. Oh no. My nose has smelled the buns, and my nose goes wherever it likes. “Bun?” says Lounsbury. Well. Just one. Put your thumb over Lounsbury, {name}, so nobody sees the hammock.',
  'She’s coming! Quick, {name}, wiggle the book so I look busy! Wiggle harder! I pretend to plough with a cream bun. I don’t think it’s working. There’s cream on my nose.',
  '“No need for the whole afternoon,” says Farmer Thimblewhisk. “I’ve seen enough. A donkey in a new field walks straight to the friend he wants to be like. Back to the market with you.”',
  'Hmph. This is all YOUR fault, {name}. … No. It’s my nose’s fault. … Fine. It’s mine. I picked the hammock. I’m sitting with my back to you now. Don’t look at me.',
  'Okay, you can look. I have a plan. Shout SECOND CHANCE! Louder! LOUDER! The farmer sighs a tiny sigh. “One more hour.” But what about my nose? What if the buns call again?',
  'With a sprig of peppermint tucked under my nose, I march left, straight to the Clatterhoofs. “Heave and ho, row by row!” Hum it with us, {name}! I’m ploughing! Properly! Look at my muscles!',
  'Over in the hammock, Lounsbury’s hoof starts tapping. The song is very catchy. His ears start wiggling. FLUMP! He rolls right out of the hammock, buns and all, and trots over to join in.',
  'Farmer Thimblewhisk climbs her ladder and looks for a long time. “I watched who you walked to this time,” she says. “And look who walked after you. I’ll take you both. The buns are for lunch.”',
  'You can say it now, {name}. One last time, really loud. WONDERFUL! … Thank you. Lounsbury, that was not for you. … Oh, fine. That one was a little bit for you.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Psst, {name}! Down here, in the knitted jumper. I’m Hubbard Brayworth, and I am in a very important interview. That farmer might buy me! When she looks this way, say WONDERFUL. Let’s practise. Nice and loud. Good!',
  'Tiny Farmer Thimblewhisk climbs her stepladder to look at my teeth, my hooves and my jumper. “I can carry a hundred sacks of moon-oats!” I tell her. “Uphill! Backwards! In the rain!” Quick, say WONDERFUL!',
  '“Hmm,” she says, writing in a very small book. “I’ll try you out for one afternoon in my field. Then I’ll decide.” Easy peasy lemon squeezy. Stay close, {name}. You’re my lucky charm.',
  'Here’s the field. On the left, the Clatterhoof sisters are ploughing hard and singing. On the right, Lounsbury Fairweather lies in a hammock beside a tower of cream buns. Which way should I go, {name}? Point!',
  'Sniff. Sniff. Oh no. My nose has smelled the buns, and my nose goes wherever it likes. “Bun?” says Lounsbury lazily. Well. Just one. Put your thumb over Lounsbury, {name}, so nobody can see a thing.',
  'She’s coming! Quick, {name}, wiggle the book so I look busy! Wiggle harder! I pretend to plough the grass with a cream bun. I don’t think it’s working. There’s cream on my nose. And my ears.',
  '“No need for the whole afternoon,” says Farmer Thimblewhisk, folding her ladder. “I’ve seen enough. A donkey in a new field walks straight to the friend he’d most like to be. Back to the market with you.”',
  'Hmph. This is all YOUR fault, {name}. … No. It’s my nose’s fault. … Fine. It’s mine. I walked to the hammock all by myself. I’m sitting with my back to you now. Don’t look at me.',
  'Okay, you can look. I have a plan. Shout SECOND CHANCE! Louder! LOUDER! The farmer sighs a tiny, tiny sigh. “One more hour.” Hooray! But what about my nose? What if the buns call again?',
  'With a sprig of peppermint tucked under my nose, I march left, straight to the Clatterhoofs. “Heave and ho, row by row!” Hum it with us, {name}! I’m ploughing! Properly! Look at my muscles! Well, look at where they will be.',
  'Over in the hammock, Lounsbury’s hoof starts tapping. The song is very, very catchy. His ears start wiggling. FLUMP! He rolls right out of the hammock, buns and all, and trots over to help, humming loudly.',
  'Farmer Thimblewhisk climbs her ladder and looks for a long, long time. “I watched who you walked to this time,” she says. “And look who walked after you. I’ll take you both. The buns can be our lunch.”',
  'You can say it now, {name}. One last time, really, really loud. WONDERFUL! … Thank you. Lounsbury, that was not for you. … Oh, fine. That one was a little bit for you. Pass a bun.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'Psst, {name}! Down here, in the knitted jumper with my name on it. I’m Hubbard Brayworth, and I am in a very important interview. That farmer might buy me! When she looks this way, say WONDERFUL. Let’s practise. Nice and loud. Good!',
  'Tiny Farmer Thimblewhisk climbs her stepladder to inspect my teeth, my hooves and my jumper. “I can carry a hundred sacks of moon-oats!” I tell her. “Uphill! Backwards! In the rain! With my eyes shut!” Quick, say WONDERFUL!',
  '“Hmm,” she says, scribbling in a very small notebook. “I’ll try you out for one afternoon in my field under the two suns. Then I’ll decide.” Easy peasy lemon squeezy. Stay close, {name}. You’re my lucky charm.',
  'Here’s the field. On the left, the Clatterhoof sisters are ploughing hard and singing their work song. On the right, Lounsbury Fairweather lies in a hammock beside a wobbling tower of cream buns. Which way should I go, {name}? Point!',
  'Sniff. Sniff. Oh no. My nose has smelled the buns, and my nose goes wherever it likes, like a dog on a lead. “Bun?” says Lounsbury lazily. Well. Just one. Put your thumb over Lounsbury, {name}, so nobody can see a thing.',
  'She’s coming! Quick, {name}, wiggle the book so I look busy! Wiggle harder! I pretend to plough the grass with a cream bun. I don’t think it’s working. There’s cream on my nose. And my ears. And, somehow, my tail.',
  '“No need for the whole afternoon,” says Farmer Thimblewhisk, folding up her ladder with a snap. “I’ve seen enough. A donkey in a new field walks straight to the friend he’d most like to be. Back to the market with you.”',
  'Hmph. This is all YOUR fault, {name}. … No. It’s my nose’s fault. … Fine. It’s mine. Nobody pushed me. I walked to the hammock all by myself. I’m sitting with my back to you now. Don’t look at me.',
  'Okay, you can look. I have a plan. Shout SECOND CHANCE! Louder! LOUDER! So loud the crows jump! The farmer sighs a tiny, tiny sigh. “One more hour.” Hooray! But what about my nose? What if the buns call again?',
  'With a sprig of peppermint tucked under my nose, I march left, straight to the Clatterhoof sisters. “Heave and ho, row by row!” Hum it with us, {name}! I’m ploughing! Properly! Look at my muscles! Well, look at where they will be soon.',
  'Over in the hammock, Lounsbury’s hoof starts tapping. The song is very, very catchy. His ears start wiggling, then his tail. FLUMP! He rolls right out of the hammock, buns and all, and trots over to help, humming the loudest of anyone.',
  'Farmer Thimblewhisk climbs her ladder and watches for a long, long time. “I watched who you walked to this time,” she says. “And look who walked after you. Good company is catching. I’ll take you both. The buns can be our lunch.”',
  'You can say it now, {name}. One last time, really, really loud. WONDERFUL! … Thank you. Lounsbury, that was not for you. … Oh, fine. That one was a little bit for you. Now pass me a bun, please. Just one.',
];

export default {
  id: 'hubbard-brayworth-is-wonderful-say-it',
  title: 'Hubbard Brayworth Is WONDERFUL (Say It!)',
  mood: 'daytime',
  genre: 'fablesTogether',
  voice: 'argues-with-reader',
  touches: ['talks-to-reader', 'shout-along', 'silly-food'],
  source: { tale: 'The Ass and His Purchaser', origin: "Aesop's Fables (Townsend no. 255)" },
  blurb:
    'Hubbard the donkey is on trial for a new job, and he needs YOU to shout WONDERFUL. But his nose has smelled cream buns, the laziest donkey on the farm has a hammock, and the tiny farmer is watching which friend he walks to. {name} will need to wiggle, shout and help him try again.',
  lesson: 'The friends you choose show who you are, so pick friends who help you be your best.',
  artStyle:
    'Bright risograph-style prints in three or four bold inks (tomato red, sunflower yellow, teal and a soft pink) with grainy overprints and slightly off-register edges, on a farm under two small suns. Hubbard speaks straight out of the page, often leaning toward the reader with a hoof raised or his face pressed close, and the pictures show what he will not admit. Hubbard Brayworth is a scruffy grey donkey with one ear that stands up and one that flops, a big twitchy nose that always points toward food, and a baggy, hand-knitted orange jumper with his name, HUBBARD, knitted in big letters on the front. Farmer Philomena Thimblewhisk is a tiny brown shrew in green dungarees and wellies who carries a folding red stepladder everywhere so she can look donkeys in the eye, plus a very small notebook. Lounsbury Fairweather is a plump, cream-colored donkey with a sleepy smile, lying in a striped hammock between two apple trees next to a teetering tower of cream buns and a faded sign that says BACK IN FIVE MINUTES. Polly and Pansy Clatterhoof are two strong, cheerful brown donkey sisters in matching red neckerchiefs, pulling a plough and singing. The field is split in two: tidy ploughed rows on the left, a lazy patch of long grass on the right.',
  scenes: [
    'Hubbard the donkey in his knitted HUBBARD name jumper leaning close to the reader, whispering, while tiny Farmer Thimblewhisk sets up her stepladder behind him.',
    'The farmer on her stepladder peering into Hubbard’s mouth; Hubbard boasting with a hoof in the air while the picture shows him wobbling under one single sack.',
    'The farmer writing in her tiny notebook and pointing toward a gate; Hubbard winking at the reader.',
    'The split field: the Clatterhoof sisters ploughing and singing on the left; Lounsbury in a striped hammock with a tower of cream buns on the right; Hubbard in the middle, his nose already pointing right.',
    'Hubbard’s nose dragging him toward the buns like a lead; Lounsbury offering a bun; a big round space on the page where the reader’s thumb should cover Lounsbury.',
    'Hubbard frantically pretending to plough the grass with a cream bun, cream on his nose and ears, wobble lines around the whole picture; the farmer’s ladder approaching in the distance.',
    'The farmer on her ladder, folding her notebook shut; Hubbard with his mouth open in shock; Lounsbury still eating.',
    'Hubbard sitting with his back to the reader, ears down, sulking; a single crumb on his jumper.',
    'Hubbard with his hooves cupped to his mouth, shouting with the reader; the farmer covering her ears and holding up one finger for one more hour.',
    'Hubbard with a peppermint sprig under his nose like a moustache, ploughing proudly beside the Clatterhoof sisters; musical notes floating over the rows.',
    'Lounsbury’s hoof tapping, ears wiggling, then tumbling out of the hammock with a FLUMP, cream buns flying, and trotting toward the song.',
    'The farmer on her ladder smiling; all four donkeys lined up in the ploughed field; the cream buns laid out on a cloth for lunch.',
    'Hubbard beaming at the reader with a bun, Lounsbury pointing at himself hopefully, the sisters laughing; the BACK IN FIVE MINUTES sign now leaning against an empty hammock.',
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
      ask: 'Which way should {name} point Hubbard: left to the busy sisters, or right to the hammock?',
      options: [
        {
          icon: '👈',
          label: 'Left, to the sisters',
          line: '{name} points left, to the busy sisters. But Hubbard’s nose is pointing right.',
        },
        {
          icon: '👉',
          label: 'Right, to the hammock',
          line: '{name} points right, to the hammock. Hubbard’s nose agrees at once.',
        },
      ],
    },
    {
      afterPage: 9,
      ask: 'Hubbard needs to beat the smell of cream buns. What should {name} give him: a peppermint sprig or a lemon peel?',
      options: [
        {
          icon: '🌿',
          label: 'A peppermint sprig',
          line: '{name} tucks a cool peppermint sprig into Hubbard’s jumper, right under his nose.',
        },
        {
          icon: '🍋',
          label: 'A lemon peel',
          line: '{name} tucks a zingy lemon peel into Hubbard’s jumper, then adds a peppermint sprig for luck.',
        },
      ],
    },
  ],
} satisfies StarterStory;
