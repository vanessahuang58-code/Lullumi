import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'How to get goats out, {name}!',
  'A lion. Click-clack, knit.',
  'Seven goats. Oops, yarn!',
  'Into the cave!',
  'Step one: ask. Giggle.',
  'Step two: roar. Rrr?',
  'Step three: carrot. Gone!',
  'Step four: BRAY!',
  'HEE-HAAAW!',
  'One, two… seven goats!',
  'Was I scary?',
  '“No. I know you.”',
  'That’s the supper call!',
  '{name} asks, “Why scary?”',
  'Big goat hug!',
  'Supper! Munch.',
  'Supper call, {name}!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Hi, {name}! I’m Hortensio. I’m a very loud donkey. I’ll tell you how to get goats out of a cave.',
  'First, get a scary lion. This is my friend Ramsay. He’s a lion. But he’s not scary. He’s knitting a sock!',
  'We were taking care of seven little goats. Oops! Ramsay dropped his ball of yarn, and it rolled away.',
  'The goats ran after it. It rolled into a dark cave, and they all went in. Now they won’t come out!',
  'Step one: ask nicely. “It’s time for supper!” says Ramsay. But the goats just giggle.',
  'Step two: scare them out. Ramsay tries to roar. “Rrr?” It’s so quiet! The goats giggle more.',
  'Step three: hold out a carrot. A little goat grabs it, and runs back in. Crunch! No goats came out.',
  'Step four: that’s me! I’m the loudest donkey on this hill. I’ll scare them. Cover your ears!',
  '“HEE-HAAAW!” It’s so loud that the cave shakes. The wind of it blows Ramsay’s hair back!',
  'And out they come! One, two, three, four, five, six, seven goats! It worked!',
  '“Did you see that?” asks Hortensio. “Was I scary? Was I the scariest donkey ever?”',
  '“Yes, very,” says Ramsay. “But I know you. You’re not scary. You cry when the sun goes down!”',
  'The goats laugh. “We weren’t scared! You make that sound every night, to call us for supper!”',
  'Now Hortensio is sad. “Why do you want to be scary?” asks {name}. “They came out because they like you!”',
  'Hortensio thinks about it. Then seven little goats give him a big hug. He likes that better.',
  'They all eat supper. Ramsay is done knitting. It’s not a sock. It’s a sweater for Hortensio!',
  'So here’s how you do it, {name}. Just call them for supper! HEE-HAW!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'This is a guide to getting goats out of a cave, by Hortensio Plinkett, the loudest donkey on Fennel Hill. Read carefully, {name}.',
  'First, get a fearsome partner. I picked Ramsay Winkworth, a lion. Lions are scary. This one is knitting a very long sock.',
  'Next, you need goats. We were minding the seven Butterhorn kids. Then Ramsay dropped his ball of yarn. It rolled away.',
  'Down the hill it bounced, and into Echo Cave. And seven little goats chased it in. “Ours now!”',
  'Step one: ask nicely. Ramsay calls softly, “Supper time, little ones!” The cave just giggles back. Nobody comes out.',
  'Step two: get the lion to roar. Ramsay clears his throat. “Rrr?” It is a very small, polite roar. More giggles.',
  'Step three: wave a carrot. A tiny hoof pops out, grabs the carrot and pops back in. Crunch. Still no goats.',
  'Step four: the Secret Weapon. That’s me. I have the loudest bray on Fennel Hill. Stand back, please.',
  '“HEE-HAAAAW!” It bounces round the cave. The leaves shake. Ramsay’s mane blows straight back like a dandelion.',
  'And out they tumble, tangled in yarn: one, two, three, four, five, six, seven goats! Step four worked!',
  'Hortensio struts in a circle. “Did you see that? Was I terrifying? Was I the most fearsome thing ever?”',
  '“Very,” says Ramsay, still knitting. “I’d have run off myself, if I didn’t know you. You cry at sunsets.”',
  'Then the smallest goat giggles. “We weren’t scared! That’s your supper bray! You do it every night!”',
  'Hortensio’s ears droop. {name} asks, “Why do you want to be scary? They came out because they love your supper bray.”',
  'Hortensio thinks about that. Then seven little goats jump on him for a hug. He sniffs, just a little.',
  'Everybody eats supper on the hill. Ramsay finishes his knitting. It isn’t a sock. It’s a jumper for Hortensio!',
  'Final step, not in the guide: just call them for supper. Showing off can’t fool friends. Right, {name}? “HEE-HAW!”',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'This is a guide to getting goats out of a cave, written by me, Hortensio Plinkett, the loudest donkey on Fennel Hill. I am also very fearsome. Please read it carefully, {name}.',
  'First, get a fearsome partner. I picked Ramsay Winkworth, a lion. Lions are the scariest animals there are. This one is sitting on a rock, knitting a very long green sock.',
  'Next, you need goats. We were minding the seven Butterhorn kids while their mum went to the Moon Market. Then Ramsay dropped his ball of yarn, and it rolled away down the hill.',
  'It bounced past the windmill, past the pond, and right into the dark mouth of Echo Cave. And seven little goats chased it in, shouting, “Ours now!”',
  'Step one: ask nicely. Ramsay leans into the cave and calls softly, “Supper time, little ones!” The echo says, “Little ones!” The cave giggles. Nobody comes out.',
  'Step two: get the lion to roar. Ramsay puts down his needles and clears his throat. “Rrr?” It is the smallest, most polite roar in history. The echo says, “Rrr?” More giggles.',
  'Step three: wave a tasty carrot. A tiny hoof pops out, grabs the carrot and pops back in. Crunch, crunch, crunch. Still no goats. Also, now, no carrot.',
  'Step four: the Secret Weapon. That’s me. I have the loudest bray on Fennel Hill. I fluff my ears. I puff my chest. I straighten my red bandana. Stand back, please.',
  '“HEE-HAAAAAW!” It bounces round and round the cave. The leaves shake on the trees. Ramsay’s golden mane blows straight back, like a dandelion in a gale.',
  'And out they tumble, all tangled up in green yarn: one, two, three, four, five, six, seven goats! Step four worked! I am a genius! Write that down!',
  'Hortensio struts round in a big circle, nose in the air. “Did you see that? Was I terrifying? Was I the most fearsome thing you have ever seen?”',
  '“Oh, very,” says Ramsay, picking up his knitting again. “I’d have run off myself, if I didn’t know you, Hortensio. You cry at sunsets. You sleep with a teddy carrot.”',
  'Then the smallest goat giggles. “We weren’t scared at all! That’s your supper bray! You do it every single night when our dinner is ready!”',
  'Hortensio’s ears droop right down. {name} asks gently, “Why do you want to be scary? They came out because your bray means supper. That’s better than scary.”',
  'Hortensio thinks about that for a long time. Then seven little goats jump on him all at once for a hug. He sniffs, just a little. Ramsay hands him a hanky.',
  'Everybody eats supper on the hilltop: clover, carrots and oat cakes. Ramsay finishes his knitting. It isn’t a long sock after all. It’s a warm green jumper for Hortensio!',
  'Final step, not in the guide: just call them for supper. Showing off doesn’t fool your friends, {name}. They know the real you. “HEE-HAW!” Supper time!',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'This is a guide to getting goats out of a cave, written by me, Hortensio Plinkett, the loudest donkey on Fennel Hill. I am also extremely fearsome. Please read it carefully, {name}, and follow every step exactly.',
  'First, get a fearsome partner. I picked Ramsay Winkworth, a lion. Lions are the scariest animals there are. This one is sitting on a warm rock, knitting a very long green sock and humming.',
  'Next, you need goats. We were minding the seven Butterhorn kids while their mum went shopping at the Moon Market. Then Ramsay dropped his ball of yarn, and it rolled away down the hill.',
  'It bounced past the windmill, past the duck pond, and right into the dark mouth of Echo Cave. And seven little goats chased it in, all shouting, “Ours now! Ours now!”',
  'Step one: ask nicely. Ramsay leans into the cave and calls softly, “Supper time, little ones!” The echo says, “Little ones! Little ones!” The cave giggles. Nobody comes out.',
  'Step two: get the lion to roar. Ramsay puts down his needles and clears his throat. “Rrr?” It is the smallest, most polite roar in the whole history of lions. The echo says, “Rrr?” More giggles.',
  'Step three: wave a tasty carrot. A tiny hoof pops out of the dark, grabs the carrot and pops straight back in. Crunch, crunch, crunch. Still no goats. Also, now, no carrot.',
  'Step four: the Secret Weapon. That’s me. I have the loudest bray on Fennel Hill. I fluff my enormous ears. I puff out my chest. I straighten my red bandana. Stand well back, please.',
  '“HEE-HAAAAAW!” It bounces round and round the cave like a runaway ball. The leaves shake on the trees. Ramsay’s golden mane blows straight back, like a dandelion in a gale.',
  'And out they tumble, all tangled up in green yarn: one, two, three, four, five, six, seven goats! Step four worked perfectly! I am a genius! Somebody write that down!',
  'Hortensio struts round in a big circle with his nose in the air. “Did you see that? Was I terrifying? Was I the most fearsome, frightening, ferocious thing you have ever seen?”',
  '“Oh, very,” says Ramsay, picking up his knitting again. “I’d have run off myself, if I didn’t know you, Hortensio. You cry at sunsets. You sleep with a teddy shaped like a carrot.”',
  'Then the smallest goat giggles so hard she falls over. “We weren’t scared at all! That’s your supper bray! You do it every single night when our dinner is ready!”',
  'Hortensio’s ears droop right down to his nose. {name} asks gently, “Why do you want to be scary? They came out because your bray means supper. Isn’t that even better than scary?”',
  'Hortensio thinks about that for a long, long time. Then seven little goats jump on him all at once for a giant hug. He sniffs, just a little. Ramsay quietly hands him a hanky.',
  'Everybody eats supper on the hilltop: clover, crunchy carrots and warm oat cakes. Ramsay finishes his knitting. It isn’t a long sock after all. It’s a warm green jumper for Hortensio, with a carrot on the front!',
  'Final step, not in the guide: just call them for supper. Showing off doesn’t fool your friends, {name}. They already know the real you, and they like that one best. “HEE-HAW!” Supper time!',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'This is a guide to getting goats out of a cave, written by me, Hortensio Plinkett, the loudest donkey on Fennel Hill, under the purple evening sky. I am also extremely fearsome. Please read it carefully, {name}, and follow every step exactly as written.',
  'First, get a fearsome partner. I picked Ramsay Winkworth, a lion. Everybody knows lions are the scariest animals there are. This one is sitting on a warm rock, knitting a very long green sock and humming to himself.',
  'Next, you need goats. We were minding the seven Butterhorn kids while their mum went shopping at the Moon Market. Then Ramsay dropped his ball of yarn, and it rolled away down the hill, unwinding as it went.',
  'It bounced past the windmill, past the duck pond, over a sleeping tortoise, and right into the dark mouth of Echo Cave. And seven little goats chased it in, all shouting, “Ours now! Ours now!”',
  'Step one: ask nicely. Ramsay leans into the cave and calls softly, “Supper time, little ones!” The echo says, “Little ones! Little ones!” The cave giggles in seven different voices. Nobody comes out.',
  'Step two: get the lion to roar. Ramsay puts down his needles and clears his throat importantly. “Rrr?” It is the smallest, most polite roar in the whole history of lions. The echo says, “Rrr?” More giggles.',
  'Step three: wave a tasty carrot. A tiny hoof pops out of the dark, grabs the carrot and pops straight back in. Crunch, crunch, crunch. Still no goats. Also, now, no carrot. This step needs more work.',
  'Step four: the Secret Weapon. That’s me. I have the loudest bray on Fennel Hill, and possibly the whole planet. I fluff my enormous ears. I puff out my chest. I straighten my red bandana. Stand well back, please.',
  '“HEE-HAAAAAW!” It bounces round and round the cave like a runaway ball. The leaves shake on the trees. A pigeon falls off the windmill. Ramsay’s golden mane blows straight back, like a dandelion in a gale.',
  'And out they tumble, all tangled up in green yarn: one, two, three, four, five, six, seven goats! Step four worked perfectly! I am a genius! Somebody please write that down in very large letters!',
  'Hortensio struts round in a big circle with his nose in the air, bandana flapping. “Did you see that? Was I terrifying? Was I the most fearsome, frightening, ferocious thing you have ever seen in your whole life?”',
  '“Oh, very,” says Ramsay, picking up his knitting again. “I’d have run off myself, if I didn’t know you, Hortensio. You cry at sunsets. You say sorry to snails. You sleep with a teddy shaped like a carrot.”',
  'Then the smallest goat giggles so hard she falls over backwards. “We weren’t scared at all! That’s your supper bray! You do it every single night when our dinner is ready! We came out for supper!”',
  'Hortensio’s ears droop right down to his nose. {name} asks gently, “Why do you want to be scary at all? They came out because your bray means supper, and supper means you. Isn’t that even better than scary?”',
  'Hortensio thinks about that for a long, long time, chewing his bandana. Then seven little goats jump on him all at once for a giant, squashy hug. He sniffs, just a little. Ramsay quietly hands him a hanky.',
  'Everybody eats supper on the hilltop: clover, crunchy carrots and warm oat cakes. Ramsay finishes his knitting with a flourish. It isn’t a long sock after all. It’s a warm green jumper for Hortensio, with a carrot on the front!',
  'Final step, not in the guide: just call them for supper. Showing off doesn’t fool your friends, {name}. They already know the real you, and the real you is the one they like best. “HEE-HAW!” Supper time, everybody!',
];

export default {
  id: 'how-to-get-seven-goats-out-of-a-cave',
  title: 'How to Get Seven Goats Out of a Cave, by Hortensio Plinkett',
  mood: 'daytime',
  genre: 'fablesTruth',
  voice: 'how-to',
  touches: ['talks-to-reader', 'opposite-pals'],
  source: {
    tale: 'The Lion and the Ass Go Hunting',
    origin: 'Aesopic tradition',
  },
  blurb:
    'Step one: ask nicely. Step two: lion roars (politely). Step four: the loudest bray on Fennel Hill! Hortensio the donkey is very proud of his fearsome guide, until seven giggling goats and {name} point out what his bray really means.',
  lesson:
    'Showing off doesn’t fool friends who know the real you, and the real you is good enough.',
  artStyle:
    'Bright risograph-style print in three or four layered inks (tomato red, teal, mustard and soft pink on cream paper), with slight misregistration and grainy shading, laid out like a handmade instruction manual: each step has a big hand-lettered number, little arrows and diagram labels. Hortensio Plinkett is a small grey donkey with a pale nose, very large ears that stand straight up when proud and flop when sad, and a red bandana knotted at his neck. Ramsay Winkworth is a big, gentle golden lion with a round fluffy mane, sleepy eyes and a striped knitting bag over one shoulder, always holding two needles and green yarn. The seven Butterhorn kids are tiny white goats with pink ears and stubby horns, getting more tangled in green yarn as the book goes on. Echo Cave is a round dark opening in a grassy hill beside a windmill and a duck pond, under a purple evening sky with a pale planet rising.',
  scenes: [
    'A title page like a manual cover: Hortensio in his red bandana proudly holding up his guide; the child reading it.',
    'Diagram-style: Ramsay the lion on a warm rock, knitting a very long green sock, labelled “FEARSOME PARTNER”.',
    'The seven little goats playing near Ramsay’s rock as his ball of green yarn rolls away down the hill.',
    'The yarn bouncing past a windmill and duck pond into Echo Cave, seven goats chasing it in.',
    'STEP 1: Ramsay leaning into the cave calling softly; speech bubbles echoing back; seven pairs of eyes giggling in the dark.',
    'STEP 2: Ramsay clearing his throat with a tiny “Rrr?”; the echo printed smaller and smaller.',
    'STEP 3: a tiny hoof snatching a carrot from Hortensio’s outstretched hoof.',
    'STEP 4: Hortensio fluffing his ears, puffing his chest, straightening his bandana; Ramsay plugging his ears with yarn.',
    'A giant “HEE-HAAAAAW!” filling the page, leaves shaking, a pigeon falling off the windmill, Ramsay’s mane blown back.',
    'Seven yarn-tangled goats tumbling out of the cave in a counted line, one to seven.',
    'Hortensio strutting in a circle, nose in the air, ears straight up.',
    'Ramsay knitting calmly, one eyebrow raised; little thought-pictures of Hortensio crying at a sunset and hugging a carrot teddy.',
    'The smallest goat falling over backwards laughing; the others pointing at the setting sun and a supper bowl.',
    'Hortensio with ears drooping to his nose; the child kneeling beside him, asking gently.',
    'Seven goats piling onto Hortensio in a giant hug; Ramsay handing him a hanky.',
    'Supper on the hilltop: clover, carrots and oat cakes; Ramsay holding up a green jumper with a carrot on it.',
    'Sunset: Hortensio in his new jumper, braying the supper call, the goats racing to him; the guide’s last page with a new handwritten step.',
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
      ask: 'The goats are in the cave! Should {name} call their names, or peek inside?',
      options: [
        {
          icon: '📣',
          label: 'Call their names',
          line: '{name} calls into the cave. Only giggles come back.',
        },
        {
          icon: '👀',
          label: 'Peek inside',
          line: '{name} peeks in. It is dark, with seven pairs of eyes.',
        },
      ],
    },
    {
      afterPage: 11,
      ask: 'Was Hortensio scary? What should {name} say: “Very scary!” or “Hmm, not sure”?',
      options: [
        {
          icon: '😱',
          label: 'Very scary!',
          line: '“Very scary!” says {name}, to be kind. Ramsay smiles.',
        },
        {
          icon: '🤔',
          label: 'Hmm, not sure',
          line: '“Hmm, not sure,” says {name}. Ramsay smiles.',
        },
      ],
    },
  ],
} satisfies StarterStory;
