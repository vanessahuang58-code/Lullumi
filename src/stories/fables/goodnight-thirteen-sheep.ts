import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Goodnight, hill. Goodnight, {name}.',
  'Goodnight, wolf. Brrr.',
  'Goodnight, zip. Zzzip.',
  'Goodnight, tall sheep.',
  'Goodnight, grass. Yuck.',
  'Goodnight, brush. Ouch.',
  'Goodnight, bell. Ting.',
  'Count, {name}. Thirteen?',
  'Thirteen again. Yawn.',
  'Goodnight, bath. Splosh.',
  'Goodnight, socks. Socks?',
  '“I am a wolf.”',
  'Goodnight, sorry.',
  'Goodnight, cocoa. Mmm.',
  'Goodnight, {name}. Shhh.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Goodnight, hill. Goodnight, twelve sheep. {name} holds the lantern for Mrs. Nod. She takes care of the sheep.',
  'Goodnight, Howlsby the wolf. He’s on a cold rock, and he can’t sleep. He smells hot cocoa down the hill. Mmm!',
  'Goodnight, fluffy white suit. Howlsby puts it on so he looks like a sheep! Zzzip! Now he can go and get cocoa.',
  'Goodnight, thirteen sheep. One is very tall. One has socks on. “Baa,” he says, in a very low voice.',
  'Goodnight, dinner. Sheep eat grass. “Mmm,” says the tall sheep. But he doesn’t like it. Yuck!',
  'Goodnight, brush. All the sheep get their fluff brushed one hundred times. “Ouch! Ouch! Baa!” says the tall sheep.',
  'Goodnight, little bell. All the sheep wear one. The tall sheep walks to the cocoa on his toes. Ting! Everyone looks at him!',
  'Goodnight, counting. Mrs. Nod falls asleep, so {name} counts the sheep. “…eleven, twelve… thirteen?” That’s one too many!',
  'Goodnight, counting again. Thirteen again! Nobody gets cocoa until it’s right. The tall sheep feels hot in his suit.',
  'Goodnight, bath. The fluffiest sheep has to take one. That’s the tall one! Splosh! Wolves don’t like baths.',
  'Goodnight, wet suit. {name} looks at the tall sheep’s feet. Two socks! Sheep don’t wear socks!',
  '“I’m not a sheep. I’m a wolf,” whispers Howlsby. “I just wanted cocoa and a warm bed.”',
  'Goodnight, sorry. “I’m sorry I tricked you,” says Howlsby. “You could have just asked us!” say the sheep.',
  'Goodnight, cocoa. {name} counts again. There are twelve sheep and one wolf. That’s right! They all get cocoa.',
  'Goodnight, socks. Goodnight, wolf. He has a warm bed now. Goodnight, {name}. Shhh.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Goodnight, Pillow Hill, under two round moons. Goodnight, twelve woolly sheep. Goodnight, {name}, who holds the lantern for sleepy Mrs. Nod.',
  'Goodnight, Howlsby Oddsock, the wolf on the cold, windy rock. Howlsby cannot sleep. And down the hill, he can smell bedtime cocoa.',
  'Goodnight, woolly white sleepsuit with a zip. Howlsby has an idea. (It is not a good idea.) Zzzip. Goodnight, wolf. Hello, sheep.',
  'Goodnight, thirteen sheep. Goodnight, one rather tall sheep with odd socks, who tiptoes in and says “Baa” in a very deep voice.',
  'Goodnight, supper. Supper is grass. “Mmm,” says the tall sheep. (He does not mean it.) Goodnight, grass. Goodnight, more grass.',
  'Goodnight, brush. Every sheep gets one hundred strokes before bed. “Ooh. Ow. Baa,” says the tall sheep. Goodnight, fluff.',
  'Goodnight, little night bell. The tall sheep creeps toward the cocoa pot. Ting. He stops. Ting, ting. Everybody looks.',
  'Goodnight, counting. Mrs. Nod counts, “…five, six, seven…” Snore. So {name} counts the rest. “Twelve… thirteen?” That is not right.',
  'Goodnight, counting again. Thirteen. Again. Thirteen. No cocoa and no sleep until the count is right. The tall sheep feels very warm.',
  'Goodnight, bubble bath. The woolliest sheep gets it, and tonight that is the tall one. Splosh. Wolves do not like baths.',
  'Goodnight, soggy sleepsuit. Goodnight, stuck zip. Then {name} lifts the lantern. One striped sock. One spotty sock. Sheep do not wear socks.',
  '“I am a wolf,” whispers Howlsby. “I only wanted cocoa and a warm bed.” Instead he got grass, a bell and a bath.',
  'Goodnight, sorry. “I am sorry I fooled you,” says Howlsby. “Silly wolf,” says the oldest sheep. “You could have just asked.”',
  'Goodnight, cocoa, at last. {name} counts once more: twelve sheep and one wolf. That is right. Goodnight, thirteen warm cups.',
  'Goodnight, sleepsuit, just pyjamas now. Goodnight, odd socks. Goodnight, Howlsby, a wolf who is a wolf. Goodnight, {name}. Shhh.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Goodnight, Pillow Hill, under two round moons. Goodnight, twelve woolly sheep, yawning in a row. Goodnight, sleepy Mrs. Nod the shepherd. And goodnight, {name}, who holds the lantern steady.',
  'Goodnight, Howlsby Oddsock, the wolf on the cold, windy rock. Howlsby cannot sleep. He never can. And down the hill, the sheep are having bedtime cocoa. He can smell it.',
  'Goodnight, woolly white sleepsuit with a zip up the front. Howlsby has an idea. (It is not a good idea.) Zzzip. Goodnight, wolf. Hello, sheep. Goodnight, two odd socks, poking out.',
  'Goodnight, thirteen sheep in the fold. Goodnight, one rather tall sheep with a long grey nose, who tiptoes in and says “Baa” in a very deep voice. Nobody looks up.',
  'Goodnight, supper. On Pillow Hill, supper comes before cocoa, and supper is grass. “Mmm,” says the tall sheep. (He does not mean it.) Goodnight, grass. Goodnight, more grass.',
  'Goodnight, brush. Every sheep gets one hundred strokes before bed. Fluff comes off the tall sheep in handfuls. “Ooh. Ow. Baa,” he says. Goodnight, ninety-nine. Goodnight, one hundred.',
  'Goodnight, little night bell. Every sheep wears one. Now the tall sheep creeps toward the cocoa pot. Ting. He stops. He creeps again. Ting, ting. Every sheep turns to look.',
  'Goodnight, counting. Mrs. Nod counts, “One, two, three, four, five, six, seven…” Snore. She always falls asleep at seven. So {name} counts the rest. “Eleven, twelve… thirteen?” That is not right.',
  'Goodnight, counting again. Thirteen. And again. Thirteen. No cocoa and no sleep until the count comes out right. The sheep sigh. Inside the woolly suit, the tall sheep is very warm and very worried.',
  'Goodnight, bubble bath. On Pillow Hill, the woolliest sheep gets the bath tonight. And who is woolliest? The tall one. In he goes. Splosh. Wolves do not like baths.',
  'Goodnight, soggy sleepsuit, heavy and dripping. Goodnight, zip, which is stuck. Then {name} lifts the lantern and sees something small. One striped sock. One spotty sock. Sheep do not wear socks.',
  'Goodnight, pretending. “I am a wolf,” whispers Howlsby. “I only wanted a cup of cocoa. And a warm bed.” Instead he got grass, a brushing, a bell and a bath.',
  'Goodnight, sorry. “I am sorry I fooled you,” says Howlsby. The oldest sheep looks at him. “Silly wolf,” she says. “You could have just asked.” Howlsby had not thought of that.',
  'Goodnight, cocoa, at last. Goodnight, thirteen warm cups. {name} counts one more time: twelve sheep and one wolf. That is right. Mrs. Nod opens one eye. “Seven,” she says.',
  'Goodnight, sleepsuit, dry by the fire, just pyjamas now. Goodnight, odd socks. Goodnight, twelve sheep. Goodnight, Howlsby, a wolf who is a wolf. Goodnight, two moons. Goodnight, {name}. Shhh.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Goodnight, Pillow Hill, under two round moons. Goodnight, stone wall and wooden gate. Goodnight, twelve woolly sheep, yawning in a row. Goodnight, sleepy Mrs. Nod the shepherd. And goodnight, {name}, who holds the lantern steady.',
  'Goodnight, Howlsby Oddsock, the wolf on the cold, windy rock. Goodnight, drafty den. Howlsby cannot sleep. He never can. And down the hill, the sheep are having bedtime cocoa. He can smell it from here.',
  'Goodnight, woolly white sleepsuit with a zip up the front and floppy ears on the hood. Howlsby has an idea. (It is not a good idea.) Zzzip. Goodnight, wolf. Hello, sheep. Goodnight, two odd socks, poking out.',
  'Goodnight, thirteen sheep in the fold. Goodnight, small sheep and round sheep. Goodnight, one rather tall sheep with a long grey nose, who tiptoes in and says “Baa” in a very deep voice. Nobody looks up.',
  'Goodnight, supper. On Pillow Hill, supper comes before cocoa, and supper is grass. A big green heap of it. “Mmm,” says the tall sheep. “Delicious.” (He does not mean it.) Goodnight, grass. Goodnight, more grass.',
  'Goodnight, brush. Every sheep gets one hundred strokes before bed, so the wool is smooth. Fluff comes off the tall sheep in handfuls. “Ooh. Ow. Baa,” he says. Goodnight, ninety-eight. Goodnight, ninety-nine. Goodnight, one hundred.',
  'Goodnight, little night bell, tied on with a ribbon. Every sheep wears one. Now the tall sheep creeps toward the cocoa pot. Ting. He stops. He creeps again. Ting, ting. Every sheep turns to look. “Baa,” he says.',
  'Goodnight, counting. Mrs. Nod counts her sheep each night. “One, two, three, four, five, six, seven…” Snore. She always falls asleep at seven. So {name} counts the rest, very softly. “Ten, eleven, twelve… thirteen?” That is not right.',
  'Goodnight, counting again. Thirteen. And again. Thirteen. Rule of Pillow Hill: no cocoa and no sleep until the count comes out right. The sheep sigh. Inside the woolly suit, the tall sheep is getting very warm and very worried.',
  'Goodnight, bubble bath. Another rule of Pillow Hill: the woolliest sheep gets the bath tonight. And who is woolliest? The tall one, by far. In he goes. Splosh. Wolves do not like baths. Goodnight, bubbles.',
  'Goodnight, soggy sleepsuit, heavy and droopy and dripping. Goodnight, zip, which is stuck. Then {name} lifts the lantern and sees something small. One striped sock. One spotty sock. Sheep on Pillow Hill do not wear socks.',
  'Goodnight, pretending. “I am a wolf,” whispers Howlsby, very small. “I only wanted a cup of cocoa. And a bed where the wind does not blow.” Instead he got grass, a brushing, a bell and a bath.',
  'Goodnight, sorry. “I am sorry I fooled you,” says Howlsby. Bleatina, the oldest sheep, looks at him over her spectacles. “Silly wolf,” she says. “You could have just asked.” Howlsby blinks. He had not thought of that.',
  'Goodnight, cocoa, at last. Goodnight, thirteen warm cups. {name} counts one more time: twelve sheep and one wolf. That is right. Mrs. Nod opens one eye. “Seven,” she says, and goes back to sleep.',
  'Goodnight, sleepsuit, dry by the fire, just pyjamas now. Goodnight, odd socks. Goodnight, twelve sheep. Goodnight, Howlsby, a wolf who is a wolf, asleep at last. Goodnight, two moons. Goodnight, {name}. Shhh.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'Goodnight, Pillow Hill, under two round moons. Goodnight, stone wall and wooden gate. Goodnight, twelve woolly sheep, yawning in a row. Goodnight, sleepy Mrs. Nod the shepherd. And goodnight, {name}, who holds the lantern steady while the stars come out.',
  'Goodnight, Howlsby Oddsock, the wolf on the cold, windy rock. Goodnight, drafty den and lumpy pillow. Howlsby cannot sleep. He never can. And down the hill, the sheep are having bedtime cocoa. He can smell it from here. Goodnight, sniffing nose.',
  'Goodnight, woolly white sleepsuit with a zip up the front and two floppy ears on the hood. Howlsby has an idea. (It is not a good idea.) Zzzip. Goodnight, wolf. Hello, sheep. More or less. Goodnight, one striped sock and one spotty sock, poking out.',
  'Goodnight, thirteen sheep in the fold. Goodnight, small sheep and round sheep. Goodnight, one rather tall sheep with a long grey nose, who tiptoes in and says “Baa” in a very deep voice. Nobody looks up. Everybody is too sleepy. Goodnight, gate. Click.',
  'Goodnight, supper. On Pillow Hill, supper comes before cocoa, and supper is grass. A big green heap of it. “Mmm,” says the tall sheep. “Delicious.” (He does not mean it.) Goodnight, grass. Goodnight, more grass. Goodnight, the bit stuck in his teeth.',
  'Goodnight, brush. Every sheep on Pillow Hill gets one hundred strokes before bed, so the wool is smooth. Fluff comes off the tall sheep in handfuls. “Ooh. Ow. Baa,” he says. Goodnight, ninety-eight. Goodnight, ninety-nine. Goodnight, one hundred. Goodnight, bald patch.',
  'Goodnight, little night bell, tied on with a ribbon. Every sheep wears one. Now the tall sheep creeps toward the cocoa pot. Ting. He stops. He creeps again. Ting, ting. Every sheep turns to look. “Baa,” he says, and sits down. Goodnight, cocoa pot, so near and so far.',
  'Goodnight, counting. Mrs. Nod counts her sheep each night. “One, two, three, four, five, six, seven…” Snore. She always falls asleep at seven. So {name} counts the rest, very softly. “Eight, nine, ten, eleven, twelve… thirteen?” That is not right. There are only twelve sheep on Pillow Hill.',
  'Goodnight, counting again. Thirteen. And again. Thirteen. Rule of Pillow Hill: no cocoa and no sleep until the count comes out right. The sheep sigh. The moons climb. Inside the woolly suit, the tall sheep is getting very warm and very worried. Goodnight, itchy collar.',
  'Goodnight, bubble bath. Another rule of Pillow Hill: the woolliest sheep gets the bath tonight. And who is woolliest? The tall one, by far. In he goes. Splosh. Wolves do not like baths. “Baa-aa-aa-CHOO,” says the tall sheep. Goodnight, bubbles. Goodnight, rubber duck.',
  'Goodnight, soggy sleepsuit, heavy and droopy and dripping. Goodnight, zip, which is stuck. Then {name} lifts the lantern and sees something small. One striped sock. One spotty sock. Sheep on Pillow Hill do not wear socks. And they do not have long grey tails.',
  'Goodnight, pretending. “I am a wolf,” whispers Howlsby, very small. “I only wanted a cup of cocoa. And a bed where the wind does not blow.” Instead he got grass, a brushing, a bell and a bath. That is the trouble with a trick. It tangles up the trickster.',
  'Goodnight, sorry. “I am sorry I fooled you,” says Howlsby. Bleatina, the oldest sheep, looks at him over her spectacles. “Silly wolf,” she says. “You could have just asked.” Howlsby blinks. He had not thought of that. Asking is so much easier than zipping.',
  'Goodnight, cocoa, at last. Goodnight, thirteen warm cups and thirteen cocoa moustaches. {name} counts one more time: twelve sheep and one wolf. That is right. Mrs. Nod opens one eye. “Seven,” she says, and goes back to sleep. Goodnight, Mrs. Nod.',
  'Goodnight, sleepsuit, dry by the fire, just pyjamas now, zip undone. Goodnight, odd socks. Goodnight, twelve sheep. Goodnight, Howlsby, a wolf who is a wolf, asleep at last where no wind blows. Goodnight, two moons. Goodnight, {name}. Shhh.',
];

export default {
  id: 'goodnight-thirteen-sheep',
  title: 'Goodnight, Thirteen Sheep',
  mood: 'bedtime',
  genre: 'fablesTruth',
  voice: 'hushed-list',
  touches: ['grumpy-heart', 'counting-along', 'slow-down'],
  source: { tale: "The Wolf in Sheep's Clothing", origin: "Aesop's Fables (Townsend no. 41)" },
  blurb:
    'There are twelve sheep on Pillow Hill, so why does {name} keep counting thirteen? A sleepless wolf in a zip-up woolly sleepsuit wanted cocoa. He gets grass, a bell and a bubble bath instead. A hushed, funny goodnight book.',
  lesson:
    'Pretending to be someone you are not only gets you in a tangle. Be yourself and just ask.',
  artStyle:
    'Soft chalk pastel and coloured pencil on deep blue paper, hushed and cosy, with small funny details to find on every page. Pillow Hill is a round, quilt-like green hill under two round moons (one cream, one pale pink) and a scatter of stars, with a low stone wall, a wooden gate, a little fire, a copper cocoa pot and a tin bathtub. The twelve sheep are small, round and cream, each with a tiny brass night bell on a ribbon; Bleatina, the oldest, wears little round spectacles and curlers. Mrs. Nod the shepherd is a small round woman in a patchwork shawl and a nightcap, almost always asleep on her stool. Howlsby Oddsock is a tall, thin, grey wolf with one droopy ear, tired eyes with dark rings, and odd socks: one red-striped, one blue-spotted. From page 3 he wears a fluffy white zip-up sleepsuit with floppy sheep ears on the hood, clearly too short, so his long grey nose, his grey tail and both odd socks always show. The child carries a warm yellow lantern. Palette: night blues, cream wool, cocoa brown, lantern gold, getting dimmer and quieter toward the last page.',
  scenes: [
    'Pillow Hill under two moons: twelve round sheep yawning in a row by the stone wall, Mrs. Nod dozing on her stool, the child holding a glowing lantern.',
    'Howlsby the wolf wide awake on a bare windy rock above the hill, lumpy pillow under his arm, sniffing a ribbon of cocoa steam drifting up.',
    'Howlsby zipping himself into a too-short fluffy white sheep sleepsuit; one striped sock and one spotty sock poking out at the bottom.',
    'The fold with thirteen sheep: one very tall one with a long grey nose and a grey tail tiptoeing in at the back; the gate clicking shut.',
    'The sheep munching a big heap of grass; the tall sheep chewing with a miserable polite smile, grass in his teeth.',
    'Mrs. Nod, eyes half shut, brushing the tall sheep; tufts of white fluff floating away, a bald patch showing grey fur.',
    'The tall sheep tiptoeing toward the copper cocoa pot with a little bell at his neck going ting; twelve sheep heads turned to stare.',
    'Mrs. Nod asleep mid-count with seven fingers up; the child counting on with the lantern, looking puzzled at the tall sheep.',
    'The child counting again; sheep sighing and drooping; the tall sheep sweating inside his suit, tugging his collar.',
    'The tall sheep sitting in a tin tub of bubbles with a rubber duck on his head, sneezing; small sheep scrubbing his back.',
    'The dripping, droopy sleepsuit sagging; the lantern light falling on one striped sock, one spotty sock and a long grey tail.',
    'Howlsby with the hood down, ears flat, wrapped in a towel or blanket, whispering; the sheep gathered round, listening.',
    'Bleatina the old sheep in spectacles and curlers patting Howlsby’s paw; Howlsby blinking in surprise.',
    'Thirteen cups of cocoa by the fire, cocoa moustaches all round; the child counting on fingers; Mrs. Nod with one eye open holding up seven fingers.',
    'Everyone asleep in a woolly heap by the low fire, Howlsby in the middle in his unzipped sleepsuit and odd socks, the child tucked in beside the lantern, two moons above.',
  ],
  text: {
    '2-3': { simple: step1, harder: step2, challenging: step3 },
    '4-5': { simple: step2, harder: step3, challenging: step4 },
    '6-7': { simple: step3, harder: step4, challenging: step5 },
    '8-9': { simple: step4, harder: step5, challenging: step6 },
  },
  choices: [
    {
      afterPage: 8,
      ask: 'Thirteen? That can’t be right. How should {name} count again: pointing with the lantern, or patting each woolly head?',
      options: [
        {
          icon: '🏮',
          label: 'Point the lantern',
          line: '{name} points the lantern at each sheep, one by one.',
        },
        {
          icon: '🐑',
          label: 'Pat each woolly head',
          line: '{name} pats each woolly head, one by one.',
        },
      ],
    },
    {
      afterPage: 11,
      ask: 'The tall sheep is cold and drippy. What should {name} hold out: a warm towel or a soft blanket?',
      options: [
        {
          icon: '🧺',
          label: 'A warm towel',
          line: '{name} holds out a warm towel. “Are you really a sheep?”',
        },
        {
          icon: '🛏️',
          label: 'A soft blanket',
          line: '{name} holds out a soft blanket. “Are you really a sheep?”',
        },
      ],
    },
  ],
} satisfies StarterStory;
