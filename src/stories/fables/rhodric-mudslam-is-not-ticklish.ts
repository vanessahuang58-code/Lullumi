import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Hello, {name}! GRRR!',
  'Fierce Face! Hee!',
  'Not ticklish. Shh!',
  'A flea! Help!',
  'Hee hee! REFEREE!',
  'Clomp, clomp, clomp.',
  'No flea. Sigh.',
  'REFEREE! Clomp… clomp.',
  '“Fix it yourself.”',
  'Roll! Flop! Bump!',
  'A tiny book!',
  'A fan! Sign!',
  'Little trouble, little fix.',
  'Big wind! REFEREE!',
  'Pull, pull, PULL!',
  'Hooray, Mudslam!',
  'Little fix, {name}!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Hello, {name}! I’m Rhodric. I’m a rhino, and I’m a wrestler. I’m the toughest one of all! GRRR!',
  'I have a big match tonight. So I make a mean face in the mirror. Something tickles me. Hee! I mean, GRRR!',
  'That was NOT a laugh. Tough rhinos are NOT ticklish! Promise you won’t tell anyone, {name}!',
  'Oh no! There’s a FLEA on me! It’s a tiny, tiny bug. {name}, do something, quick!',
  'Now it’s in my ear! Hee hee! We need the referee. She’s the boss of the match. Help me shout! REFEREE!',
  'Here comes Gunhilda the yak. She walks down four hundred steps! “What’s wrong?” she asks. “There’s a flea,” I say.',
  'But now the flea hides. She can’t see it. So she walks all the way back up. It WAS there, {name}!',
  'It’s back! Shout again, {name}! REFEREE! She walks all the way down again. Now she’s so tired. Puff, puff!',
  '“Call me for BIG problems,” she says. “If I come for every flea, I get too tired. You can fix the little ones.”',
  'Fix it by MYSELF? Fine! I jump on the flea. Roll! Flop! I miss, and I fall on my bottom.',
  'We look at the flea up close. It has a tiny book! “I’m Squidge,” it says. “I think you’re the best! Can you write your name for me?”',
  'Oh! So that’s what it wanted. It wasn’t trying to be mean! I write my name in the tiny book.',
  'Now Squidge is my friend. It was just a little problem, and I fixed it! That was easier than shouting.',
  'That night, a big wind blows. It lifts up the whole tent! {name}, this is a BIG problem. REFEREE!',
  'Gunhilda runs down very fast. She’s not tired now! We all pull on the ropes. The tent is safe!',
  'Now it’s time for my match. Squidge cheers for me, and tickles me too. I laugh! And nobody minds.',
  'So for a little problem, try to fix it. For a big problem, shout for help! Bye, {name}!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Hello, {name}. Yes, you, holding this book! I am Rhodric Mudslam, the toughest rhino on Gravel Moon. GRRR!',
  'Tonight is the Grand Final. I practise my Fierce Face in my mirror. Then something tickles. Hee! I mean, GRRR.',
  'That was NOT a laugh. Champions are NOT ticklish. Put your hand on the page and promise you won’t tell, {name}.',
  'Wait. There is a FLEA on me! On the Grand Champion! {name}, this is a disaster. Do something, quick!',
  'Now the flea hops into my ear. Hee hee HOO! Help me shout for the Referee. One, two… REFEREE!',
  'Gunhilda the yak puts down her watering can and clomps down four hundred steps. “Landslide? Runaway moon buggy?” “A flea.”',
  'The flea hides behind my horn. Gunhilda sighs and clomps back up. Don’t look at me like that, {name}. It was BIG.',
  'It’s back! Shout again, {name}, please! You can wear my cape. REFEREE! Gunhilda clomps down slower, puffing, holding a tomato.',
  '“Rhodric, I come for BIG troubles. If I come for every flea, my legs get too tired. Fix little ones yourself.”',
  'Fix it MYSELF? Fine. I wrestle the flea. Rumble Roll! Thunder Flop! I land on my own bottom. Then {name} spots something.',
  'The flea holds a tiny book and pencil. “I’m Squidge, your Number One Fan! May I have your autograph?”',
  '“I tried to ask all morning, but you kept shrieking.” Oh. I sign the book with the tip of a toothpick.',
  'Squidge does a backflip and sits on my shoulder. Little trouble, little fix. That was much easier than shouting, {name}.',
  'That night, a big moon-gust lifts the tent roof, with everybody inside! {name}, THIS is big trouble. Biggest shout ever: REFEREE!',
  'Gunhilda bounds down fast, with fresh, rested legs. Everyone grabs a rope. Squidge yells “PULL!” The tent settles, safe and snug.',
  'Gunhilda smiles. “THAT was worth four hundred steps.” In the big match, Squidge tickles me and I laugh. Nobody minds!',
  'So, {name}: little trouble, little fix. Big trouble, big shout. If something tickles you, say hello. It might be a fan!',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Hello, {name}. Yes, you, holding this book! I am Rhodric Mudslam, Grand Champion of the Rumbledome on Gravel Moon. Don’t be scared. I am very, very tough. GRRR!',
  'Tonight is the Grand Final, so I am practising my Fierce Face in my little hand mirror. Squint. Snarl. Snort. Then something tickles behind my ear. Hee! I mean, GRRR.',
  'That was NOT a laugh. Champions are NOT ticklish. Nobody can ever know. Put your hand flat on the page, {name}, and promise you won’t tell a single soul.',
  'Wait. There is a FLEA on me! A flea, on the Grand Champion, on Final Day! {name}, this is a disaster. You have to do something, and quick!',
  'Now the flea hops into my ear. Hee hee HOO! I roll about the mat. There’s only one thing for it. Help me shout for the Referee. One, two… REFEREE!',
  'At the top of four hundred steps, Gunhilda the yak puts down her watering can and clomps all the way down. “A landslide? A runaway moon buggy?” “A flea.”',
  'But the flea hides behind my horn. Gunhilda looks and looks, sighs, and clomps all the way back up. Don’t look at me like that, {name}. It was a very BIG flea.',
  'It’s back! Shout again, {name}, please! You can wear my cape. REFEREE! Gunhilda clomps down again, slower this time, puffing, still holding a half-picked tomato.',
  '“Rhodric,” she says, “I come down for BIG troubles. If I come for every flea, my legs will be too tired when the big trouble comes. Little troubles, you can fix yourself.”',
  'Fix it MYSELF? I’m a wrestler, not a flea-catcher! Fine. Rumble Roll! Thunder Flop! Spinning Horn! I land on my own bottom. The flea just waits. Then {name} spots something.',
  'The flea is holding a tiny book and a crumb-sized pencil. “Hello! I’m Squidge, your Number One Fan,” it squeaks. “Please may I have your autograph?”',
  '“I tried to ask all morning, but every time I got close, you shrieked.” Oh. Oh dear. I sign Squidge’s book very carefully with the tip of a toothpick.',
  'Squidge does a backflip and settles on my shoulder to watch the Final. Little trouble, little fix. That was much easier than shouting, {name}. Don’t tell Gunhilda.',
  'That night, in the big striped tent, a moon-gust lifts the roof, with the whole crowd inside! The ropes flap. {name}, THIS is big trouble. Biggest shout ever. REFEREE!',
  'Gunhilda bounds down the steps, fast, on fresh, rested legs. She grabs a rope. I grab a rope. Everybody grabs a rope. Squidge yells “PULL!” The tent settles down, safe and snug.',
  'Gunhilda dusts off her hooves. “Now THAT was worth four hundred steps.” In the Final, Squidge tickles me once, and I laugh out loud. The crowd cheers anyway. MUD-SLAM!',
  'So, {name}, remember: little trouble, little fix. Big trouble, big shout. And if something ever tickles you, don’t shriek. Say hello. It might be a fan.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Hello, {name}. Yes, you, holding this book! I am Rhodric Mudslam, Grand Champion of the Rumbledome on Gravel Moon. Please don’t be scared. I am very, very tough. Look at my horn. GRRR!',
  'Tonight is the Grand Final, so I am practising my Fierce Face in my little hand mirror. Squint. Snarl. Snort. Then something tickles, right behind my left ear. Hee! I mean, GRRR.',
  'That was NOT a laugh. Champions are NOT ticklish. Nobody can ever, ever know. Put your hand flat on the page, {name}, and promise you won’t tell a single soul. Thank you.',
  'Wait. There is a FLEA on me! A flea, on the Grand Champion, on Final Day, in front of my mirror! {name}, this is a disaster. You have to do something. Quick, before it moves!',
  'Too late. The flea hops right into my ear. Hee hee HOO! I roll about on the mat. There’s only one thing for it. Help me shout for the Referee. One, two… REFEREE!',
  'At the top of four hundred steps, Gunhilda the yak puts down her watering can and clomps all the way down. “What is it? A landslide? A runaway moon buggy?” I point. “A flea.”',
  'But the flea hides behind my horn. Gunhilda looks, and looks. Then she sighs and clomps all the way back up. Don’t look at me like that, {name}. It was a very BIG flea.',
  'It’s back! Shout again, {name}, please! You can wear my cape. You can keep my mirror. REFEREE! Gunhilda clomps down again, much slower this time, puffing, still holding a half-picked tomato.',
  '“Rhodric,” she says, “I come down four hundred steps for BIG troubles. If I come for every flea, my legs will be too tired when the big trouble comes. Little troubles, you can fix yourself.”',
  'Fix it MYSELF? I’m a wrestler, not a flea-catcher! Fine. Rumble Roll! Thunder Flop! The Spinning Horn! I land on my own bottom, three times. The flea just waits politely. Then {name} spots something.',
  'The flea is holding a tiny book and a crumb-sized pencil. It is wearing a scarf in my colours. “Hello! I’m Squidge, your Number One Fan,” it squeaks. “Please may I have your autograph?”',
  '“I tried to ask all morning, but every time I got close, you shrieked and rolled about.” Oh. Oh dear. I sign Squidge’s book very carefully, with the very tip of a toothpick.',
  'Squidge does a backflip and settles on my shoulder to watch the Final. Little trouble, little fix. No shouting, no steps, no puffing yak. That was much easier, {name}. Don’t tell Gunhilda.',
  'That night, in the big striped tent, a moon-gust lifts the roof, with the whole crowd inside! The ropes flap and the poles wobble. {name}, THIS is big trouble. Biggest shout ever. REFEREE!',
  'Gunhilda bounds down the steps, fast, on fresh, rested legs. She grabs a rope. I grab a rope. Everybody grabs a rope. Squidge sits up top and yells “PULL!” The tent settles, safe and snug.',
  'Gunhilda dusts off her hooves. “Now THAT was worth four hundred steps.” In the Final, Squidge tickles me once, by accident, and I laugh out loud. The crowd cheers anyway. MUD-SLAM! MUD-SLAM!',
  'So, {name}, remember: little trouble, little fix. Big trouble, big shout. And if something ever tickles you, don’t shriek or roll about. Just say hello. It might be a fan.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'Hello, {name}. Yes, you, the one holding this book! I am Rhodric Mudslam, Grand Champion of the Rumbledome on Gravel Moon. Please don’t be scared. I am very, very tough. Look at my enormous horn. GRRR!',
  'Tonight is the Grand Final, so I am practising my Fierce Face in my little hand mirror. Squint. Snarl. Snort. Perfect. Then something tickles, right behind my left ear. Hee hee! I mean, GRRR. Ahem.',
  'That was NOT a laugh. Champions are NOT ticklish. If anybody found out, I would have to move to a different moon. Put your hand flat on the page, {name}, and promise you won’t tell a single soul.',
  'Wait. There is a FLEA on me! A flea, on the Grand Champion, on Final Day, in front of my own mirror! {name}, this is a catastrophe. You have to do something. Quick, before it moves!',
  'Too late. The flea hops right into my ear. Hee hee HOO! I roll about on the mat, kicking my feet in the air. There’s only one thing for it. Help me shout for the Referee. Big breath. One, two… REFEREE!',
  'At the top of four hundred steps, Gunhilda the yak puts down her watering can, sighs, and clomps all the way down. “What is it? A landslide? A runaway moon buggy? A meteor in the car park?” I point. “A flea.”',
  'But the flea hides behind my horn. Gunhilda looks, and looks, and looks. Then she sighs a long, woolly sigh and clomps all the way back up. Don’t look at me like that, {name}. It was a very BIG flea.',
  'It’s back! Shout again, {name}, please! You can wear my cape. You can keep my mirror. You can have my second-best trophy. REFEREE! Gunhilda clomps down again, much slower this time, puffing, still holding a half-picked tomato.',
  '“Rhodric,” she says, wiping her brow, “I come down four hundred steps for BIG troubles. If I come for every flea, my legs will be far too tired when the big trouble really comes. Little troubles, you can fix yourself.”',
  'Fix it MYSELF? I’m a wrestler, not a flea-catcher! Fine. Rumble Roll! Thunder Flop! The Spinning Horn of Doom! I land on my own bottom, three times. The flea just waits, very politely. Then {name} spots something.',
  'The flea is holding a tiny book and a crumb-sized pencil. It is wearing a fuzzy scarf in my colours, orange and purple. “Hello! I’m Squidge, your Number One Fan,” it squeaks. “Please may I have your autograph?”',
  '“I tried to ask all morning, but every time I got close, you shrieked and rolled about and shouted for a yak.” Oh. Oh dear. I sign Squidge’s book very, very carefully, with the tip of a toothpick.',
  'Squidge does a backflip and settles on my shoulder to watch the Final. Little trouble, little fix. No shouting, no steps, no puffing yak, no tomatoes. That was much easier, {name}. But please don’t tell Gunhilda I said so.',
  'That night, in the big striped tent, a howling moon-gust lifts the roof, with the whole crowd inside! The ropes flap. The poles wobble. Popcorn flies everywhere. {name}, THIS is big trouble. Biggest shout ever. REFEREE!',
  'Gunhilda bounds down the steps, fast, on fresh, rested legs. She grabs a rope. I grab a rope. Everybody grabs a rope, even the popcorn seller. Squidge sits up top and yells “PULL!” The tent settles down, safe and snug.',
  'Gunhilda dusts off her hooves. “Now THAT was worth four hundred steps.” In the Final, Squidge tickles me once, by accident, and I laugh out loud, right in the middle of my Thunder Flop. The crowd cheers anyway. MUD-SLAM!',
  'So, {name}, here is what I learned: little trouble, little fix. Big trouble, big shout. And if something ever tickles you, don’t shriek or roll about or call a yak. Just say hello. It might be a fan.',
];

export default {
  id: 'rhodric-mudslam-is-not-ticklish',
  title: 'Rhodric Mudslam Is NOT Ticklish (Shout for the Referee!)',
  mood: 'daytime',
  genre: 'fablesEffort',
  voice: 'argues-with-reader',
  touches: ['talks-to-reader', 'grumpy-heart', 'shout-along'],
  source: { tale: 'The Flea and the Wrestler', origin: 'Aesop’s Fables (Townsend no. 274)' },
  blurb:
    'Rhodric Mudslam, Grand Champion rhino, is definitely not ticklish, and he needs {name} to help him shout for the Referee. Again. About a flea. The yak who lives up four hundred steps would like a word.',
  lesson: 'Save your big shouts for big troubles; little troubles you can often fix yourself.',
  artStyle:
    'Loud, funny wrestling-poster picture-book art in torn-paper collage and thick gouache, with hand-lettered shouts (GRRR!, REFEREE!) bursting across the page and the characters often looking straight out at the reader. Palette of hot orange, royal purple, dusty moon-grey and tomato red against an inky starry sky. Setting: the Rumbledome on Gravel Moon, a big orange-and-purple striped tent beside a crater, with a zigzag of exactly four hundred stone steps climbing to a tiny hut and a tomato patch at the top. Rhodric Mudslam is a huge, round, slate-grey rhino with one big horn and one small one, purple wrestling shorts, an orange cape with R.M. stitched on the back, and a little pink hand mirror he is always holding; when tickled he curls up with his feet in the air. Squidge is a flea the size of a full stop, drawn round and fuzzy with big shiny eyes, wearing an orange-and-purple fan scarf and carrying a tiny autograph book and a crumb-sized pencil; on every page the reader can find Squidge somewhere, waving. Gunhilda is an enormous, shaggy, cream-coloured yak in a black-and-white striped referee shirt with a whistle on a string, gardening gloves, and a watering can or a tomato always in hoof. The child is ringside in a grey hoodie, close to the action.',
  scenes: [
    'Rhodric the rhino leans right out of the page at the reader, flexing in his orange cape; a tiny flea with a scarf waves from the tip of his horn.',
    'Rhodric pulling a Fierce Face into his pink hand mirror; the flea tiptoes behind his left ear; his face cracks into a snort of laughter.',
    'Rhodric pressing one finger to his lips, a big hand flat on the page as if making a pinky promise with the reader; the flea is in the background, waving its little book.',
    'Rhodric goes cross-eyed, staring at the flea on his nose, arms flung wide in horror; the child ringside points.',
    'Rhodric rolling on the mat with his feet in the air, the flea in his ear; Rhodric and the child shouting REFEREE! in huge letters up the steps.',
    'Gunhilda the yak clomping down four hundred zigzag steps with her watering can, puffing; Rhodric pointing at nothing at all.',
    'Gunhilda peering at Rhodric with a magnifying squint; the flea hiding behind his horn, clearly visible to the reader; Rhodric sulking at the reader.',
    'Gunhilda clomping down again, slower, holding a half-picked tomato; Rhodric holding out his cape to the reader as a bribe.',
    'Gunhilda, hooves on hips, explaining; she points back up the long, long staircase; Rhodric looks at his feet.',
    'Rhodric mid-Thunder Flop, landing on his own bottom in a cloud of moon dust; the flea sits calmly on a bench; the child leans in, noticing something.',
    'A huge close-up: Squidge the flea holding up a tiny autograph book and a crumb-sized pencil, scarf fluttering.',
    'Rhodric squinting hard, signing the tiny book with the tip of a toothpick, tongue poking out in concentration.',
    'Squidge doing a backflip on Rhodric’s shoulder; Rhodric looking smug at the reader, a finger on his lips about Gunhilda.',
    'Night: a moon-gust lifting the striped tent roof, ropes whipping, popcorn flying, the crowd inside holding on to their hats; Rhodric and the child shouting.',
    'Gunhilda bounding down the steps two at a time; everyone pulling ropes together; Squidge on top of the tent pole yelling PULL!',
    'The Grand Final under the tent: Rhodric laughing mid-Thunder Flop, Squidge in the front row with the autograph book, Gunhilda nodding, the crowd cheering.',
    'Rhodric waving goodbye to the reader with Squidge on his horn holding up the signed book; Gunhilda back at her tomatoes at the top of the steps.',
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
      ask: 'How should {name} help shoo the flea: blow on it, or shout “Shoo!”?',
      options: [
        {
          icon: '🌬️',
          label: 'Blow on it',
          line: '{name} blows a big puff. The flea just holds on tight.',
        },
        {
          icon: '📣',
          label: 'Shout “Shoo!”',
          line: '“Shoo!” says {name}. The flea just holds on tight.',
        },
      ],
    },
    {
      afterPage: 10,
      ask: 'How should {name} help Rhodric see the flea up close: a magnifying glass, or lie down nose to nose?',
      options: [
        {
          icon: '🔍',
          label: 'Magnifying glass',
          line: '{name} hands Rhodric a magnifying glass, and we look closer.',
        },
        {
          icon: '👃',
          label: 'Nose to nose',
          line: '{name} and Rhodric lie down nose to nose with the flea.',
        },
      ],
    },
  ],
} satisfies StarterStory;
