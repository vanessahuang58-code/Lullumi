import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  '“A pony!” says {name}.',
  'Brush, brush! Jingle!',
  'Gallop! A rosette!',
  '“Next up: kites!”',
  'Dry hay. Hmph.',
  'No hum. No jingle.',
  '“Race tomorrow!”',
  'Plod… plop. Sits!',
  '“I’m a cart pony now.”',
  '“Every day?” asks {name}.',
  'Brush, brush, brush.',
  '“Sorry, Thistlebelle.”',
  'Look! Lanterns.',
  'A rosette for her!',
  'Warm mash. Jingle.',
  'A star for today.',
  'Hum… Goodnight.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  '{name} is staying with Cousin Roz. Roz has a real pony! Her name is Thistlebelle, and she can talk.',
  'There’s a big race tomorrow! They brush Thistlebelle and put little bells in her tail. She’s so happy that she hums.',
  'Off she runs! Jingle, jingle! Thistlebelle wins the race! She gets a big blue ribbon. “Best pony ever!” shouts Roz.',
  'The next day, Roz wants to play with kites. She runs off. She forgets all about Thistlebelle!',
  'Now nobody brushes Thistlebelle. She eats old, dry hay. She pulls a cart full of turnips. And she doesn’t hum.',
  '“Thistlebelle isn’t humming,” says {name}. “Ponies don’t hum,” says Roz. She doesn’t even look up from her kite.',
  'Then Roz sees a sign. There’s another race tomorrow! “Quick, Thistlebelle! It’s time to race!” she says.',
  'Thistlebelle takes one step. Two steps. Three steps. Then she sits down. Plop! She won’t go.',
  '“You made me pull a cart,” says Thistlebelle. “So I’m a cart pony now. You’re only nice to me when there’s a race.”',
  'Roz feels bad. “What if we take care of her every day?” asks {name}. “Not just on race days!”',
  'So they brush her and brush her. They clean her bells. They take all the prickles out of her tail.',
  '“I’m sorry,” says Roz. “I was only nice when I wanted you to win. That wasn’t fair.” “Hmph,” says Thistlebelle. “Do you have a carrot?”',
  'They don’t race that night. They just walk up the hill together and look at the lights. And Thistlebelle hums a little.',
  'Roz gives Thistlebelle one of her own ribbons. It says BEST FRIEND, EVERY DAY.',
  'Now it’s bedtime. Thistlebelle gets warm food and a soft blanket. Jingle, jingle.',
  'Roz puts up a chart by the door, so they won’t forget. They’ll draw a star every day they take care of her. {name} draws the first one!',
  'Thistlebelle hums her soft hum. Goodnight, pony. Goodnight, Roz. Goodnight, {name}.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  '{name} is staying with big Cousin Roz, who has forty rosettes on the wall and a pony called Thistlebelle. “A real pony!”',
  '“Moon Race tomorrow,” says Roz. They brush Thistlebelle a hundred times and plait silver bells into her tail. She hums.',
  'Up Lanternfell Hill they gallop, past all the lanterns. Jingle, jingle! Thistlebelle wins! “Best pony ever!” shouts Roz.',
  'Next morning, Roz pins up the rosette. “Next up: the kite contest!” Off she runs. Thistlebelle waits by the gate.',
  'Days go by. Thistlebelle gets old, dry hay. She pulls the turnip cart. Nobody brushes her. Her bells fill up with prickles.',
  '“Thistlebelle isn’t humming,” says {name}. “Ponies don’t hum,” says Roz, untangling a kite. “I am not sulking,” says Thistlebelle. “This is my face.”',
  'Then Roz spots a poster. “Moon Race TOMORROW? Thistlebelle! Race time!” She grabs the saddle and polishes it fast.',
  'Thistlebelle plods one step, two steps, three… then sits right down in the straw like a big dog. Plop.',
  '“You made me a cart pony,” says Thistlebelle. “Cart ponies don’t race.” “But you’re my champion!” “Only on race days, it seems.”',
  'Roz flops in the straw. {name} flops down too. “What if we looked after her every day, not just race days?” “Even Tuesdays?” “Even Tuesdays.”',
  'So they play Pony Palace. {name} brushes. Roz picks out every prickle. The bells come clean. One ear twitches.',
  '“I’m sorry,” says Roz, nose to nose. “I only loved you on race days. That wasn’t fair.” “Hmph,” says Thistlebelle. “Is there carrot?”',
  '“No race tonight,” says Roz. They walk slowly up the hill, just to watch the lanterns glow. Thistlebelle hums, very quietly.',
  'Back home, Roz takes a rosette off her wall and pins it on Thistlebelle. It says: Best Friend, Every Day.',
  'In the stable it’s getting dark. Warm mash, a soft rug, a sleepy jingle. {name} yawns. Roz yawns. Thistlebelle yawns biggest.',
  'Roz pins a chart beside the stable door: Thistlebelle, Every Day. {name} draws one sleepy star for today.',
  'Up in the hayloft, {name} and Roz snuggle down. Below, Thistlebelle hums her soft hum. Goodnight, Thistlebelle. Goodnight, {name}.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  '{name} is staying with big Cousin Roz, who has forty rosettes on the bedroom wall and a chestnut pony called Thistlebelle. “A real pony!” says {name}. “A champion pony,” says Roz.',
  '“Moon Race tomorrow,” says Roz. So they give Thistlebelle oat cakes, brush her a hundred times, and plait silver bells into her tail. Thistlebelle hums, a low, happy hum.',
  'Up Lanternfell Hill they gallop, round and round the glowing lanterns. Jingle, jingle, jingle! Thistlebelle crosses the line first. “Best pony EVER!” shouts Roz, waving a big blue rosette.',
  'Next morning, Roz pins up the rosette, number forty-one. “Next up,” she says, “the kite contest!” Off she runs with a kite. Thistlebelle waits by the gate. And waits.',
  'Days go by. Thistlebelle gets yesterday’s dry hay. She pulls the turnip cart and carries the log basket. Nobody brushes her, and her silver bells fill up with prickles.',
  '“Thistlebelle isn’t humming,” says {name}. “Ponies don’t hum,” says Roz, untangling a kite string. Thistlebelle sniffs. “I am not sulking,” she says. “This is just my face.”',
  'Then Roz spots a poster on the fence. “The Moon Race is TOMORROW? Thistlebelle! Race time!” She grabs the shiny saddle and polishes it very, very fast.',
  'She saddles Thistlebelle. Thistlebelle plods one step, two steps, three steps… then sits right down in the straw, exactly like a big, tired dog. Plop. “Hrrmph.”',
  '“You turned me into a cart pony,” says Thistlebelle. “Cart ponies don’t race.” “But you’re my champion!” says Roz. “Only on race days,” says Thistlebelle, “it seems.”',
  'Roz flops down in the straw. {name} flops down beside Roz. “What if we looked after her every day, not just on race days?” “Every day? Even boring Tuesdays?” “Even Tuesdays.”',
  'So they play Pony Palace. {name} brushes a hundred strokes. Roz picks out every single prickle. The silver bells come clean and bright. One of Thistlebelle’s ears twitches.',
  '“I’m sorry,” says Roz, nose to nose with her pony. “I only loved you on race days. That wasn’t fair at all.” “Hmph,” says Thistlebelle. Then, “Is there carrot?” There is carrot.',
  '“No race tonight,” Roz decides. “Tonight is just for you.” They walk slowly up the hill to watch the lanterns glow and the ponies run. Thistlebelle hums, very quietly.',
  'Back home, Roz takes the newest rosette off her wall and makes a new one with a felt pen. She pins it on Thistlebelle. It says: Best Friend, Every Day.',
  'In the stable it’s getting dark and cosy. Warm mash, a soft rug, a sleepy little jingle. {name} yawns. Roz yawns. Thistlebelle yawns the biggest yawn of all.',
  'Roz pins a chart beside the stable door: Thistlebelle, Every Day. It has boxes for Monday, Tuesday, every day. {name} draws one small, sleepy star for today.',
  'Up in the hayloft, {name} and Roz snuggle down in the sweet-smelling hay. Below, Thistlebelle hums her soft, happy hum. Goodnight, Thistlebelle. Goodnight, Roz. Goodnight, {name}.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  '{name} is staying with big Cousin Roz, who has forty rosettes on the bedroom wall and a chestnut pony called Thistlebelle, with a white star on the nose. “A real pony!” says {name}. “A champion pony,” says Roz.',
  '“Moon Race tomorrow,” says Roz. So they give Thistlebelle oat cakes, brush her a hundred times, and plait little silver bells into her tail. Thistlebelle hums, a low, happy hum, like a kettle about to sing.',
  'Up Lanternfell Hill they gallop, round and round the glowing lanterns under the big round moon. Jingle, jingle, jingle! Thistlebelle crosses the line first. “Best pony EVER!” shouts Roz, waving a big blue rosette.',
  'Next morning, Roz pins up the rosette, number forty-one. “Right. Next up,” she says, “the kite contest!” Off she runs with a dragon kite. Thistlebelle waits by the gate. And waits. And waits.',
  'Days go by. Thistlebelle gets yesterday’s dry, dusty hay. She pulls the turnip cart and carries the heavy log basket. Nobody brushes her any more, and her silver bells fill up with burrs and prickles.',
  '“Thistlebelle isn’t humming,” says {name}. “Ponies don’t hum,” says Roz, untangling her kite string. Thistlebelle sniffs loudly. “I am not sulking,” she says. “This is just my face. It has always been my face.”',
  'Then Roz spots a poster flapping on the fence. “The Moon Race is TOMORROW? Thistlebelle! Race time!” She grabs the shiny saddle from its hook and polishes it very, very fast.',
  'She saddles Thistlebelle and gives her a pat. Thistlebelle plods one step, two steps, three steps… then sits right down in the straw, exactly like a big, tired dog. Plop. “Hrrmph.”',
  '“You turned me into a cart pony,” says Thistlebelle. “Cart ponies don’t race. Cart ponies pull turnips.” “But you’re my champion!” says Roz. “Only on race days,” says Thistlebelle, “it seems.”',
  'Roz flops down in the straw, very glum. {name} flops down beside Roz. “What if we looked after her every day, not just on race days?” “Every single day? Even boring old Tuesdays?” “Even Tuesdays.”',
  'So they play Pony Palace. {name} is the Royal Brusher and does a hundred strokes. Roz picks out every single prickle. The silver bells come clean and bright. One of Thistlebelle’s ears twitches.',
  '“I’m sorry,” says Roz, nose to nose with her pony. “I only loved you on race days. That wasn’t fair at all.” “Hmph,” says Thistlebelle. Then, a bit softer, “Is there carrot?” There is carrot.',
  '“No race tonight,” Roz decides. “Tonight is just for you.” They walk slowly up the hill, side by side, to watch the lanterns glow and the other ponies run. Thistlebelle hums, very quietly.',
  'Back home, Roz takes her newest rosette off the wall, turns it over and writes on the back with a felt pen. She pins it on Thistlebelle. It says: Best Friend, Every Day.',
  'In the stable it’s getting dark and cosy. There’s warm mash, a soft rug and one sleepy little jingle. {name} yawns. Roz yawns. Thistlebelle yawns the biggest, slowest yawn of all.',
  'Roz pins a chart beside the stable door: Thistlebelle, Every Day. It has a box for Monday, Tuesday and every single day after. {name} draws one small, sleepy star in the box for today.',
  'Up in the hayloft, {name} and Roz snuggle down in the warm, sweet-smelling hay. Below, Thistlebelle hums her soft, happy hum. Goodnight, Thistlebelle. Goodnight, Cousin Roz. Goodnight, {name}.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  '{name} is staying with big Cousin Roz, who has forty rosettes pinned to the bedroom wall and a chestnut pony called Thistlebelle, with a white star on the nose. “A real pony!” says {name}. “A champion pony,” says Roz proudly.',
  '“Moon Race tomorrow,” says Roz. So they feed Thistlebelle oat cakes, brush her a hundred times, and plait tiny silver bells into her tail. Thistlebelle hums a low, happy hum, like a kettle that is just about to sing.',
  'Up Lanternfell Hill they gallop, round and round the glowing lanterns under the big round moon. Jingle, jingle, jingle! Thistlebelle crosses the line first, by a whole nose. “Best pony EVER!” shouts Roz, waving a big blue rosette.',
  'Next morning, Roz pins up the rosette, number forty-one, and steps back to admire it. “Right. Next up,” she says, “the kite contest!” Off she runs with a dragon kite. Thistlebelle waits by the gate. And waits. And waits.',
  'Days go by. Thistlebelle gets yesterday’s dry, dusty hay. She pulls the bumpy turnip cart and carries the heavy log basket. Nobody brushes her any more, and her silver bells slowly fill up with burrs and prickles.',
  '“Thistlebelle isn’t humming,” says {name}. “Ponies don’t hum,” says Roz, untangling her kite string from a bush. Thistlebelle sniffs loudly. “I am not sulking,” she announces. “This is just my face. It has always been my face.”',
  'Then Roz spots a poster flapping on the fence. “The Moon Race is TOMORROW? Already? Thistlebelle! Race time!” She grabs the shiny saddle from its hook and polishes it very, very, very fast.',
  'She saddles Thistlebelle and gives her an encouraging pat. Thistlebelle plods one step, two steps, three steps… then sits right down in the straw, exactly like a big, tired dog. Plop. “Hrrmph.”',
  '“You turned me into a cart pony,” says Thistlebelle. “Cart ponies don’t race. Cart ponies pull turnips.” “But you’re my champion!” says Roz. “Only on race days,” says Thistlebelle, gazing at the ceiling, “it seems.”',
  'Roz flops down in the straw, very glum. {name} flops down right beside Roz. “What if we looked after her every day, not just on race days?” Roz groans. “Every single day? Even boring old Tuesdays?” “Even Tuesdays.”',
  'So they play Pony Palace. {name} is the Royal Brusher and does a hundred long strokes. Roz is the Royal Prickle Picker and picks out every one. The silver bells come clean and bright. One of Thistlebelle’s ears twitches.',
  '“I’m sorry,” says Roz, nose to nose with her pony. “I only loved you on race days, and I forgot you on all the others. That wasn’t fair at all.” “Hmph,” says Thistlebelle. Then, a bit softer, “Is there carrot?” There is carrot.',
  '“No race tonight,” Roz decides. “Tonight is just for you.” They walk slowly up the hill, side by side, to watch the lanterns glow and the other ponies race past. Thistlebelle hums, very, very quietly.',
  'Back home, Roz takes her newest rosette off the wall, turns it over and writes on the back in her best felt-pen letters. She pins it on Thistlebelle. It says: Best Friend, Every Day.',
  'In the stable it’s getting dark and cosy. There’s warm mash in the bucket, a soft rug over Thistlebelle’s back and one sleepy little jingle. {name} yawns. Roz yawns. Thistlebelle yawns the biggest, slowest yawn of all.',
  'Roz pins a chart beside the stable door: Thistlebelle, Every Day. It has a box for Monday, a box for Tuesday and a box for every single day after that. {name} draws one small, sleepy star in the box for today.',
  'Up in the hayloft, {name} and Roz snuggle down in the warm, sweet-smelling hay and listen. Below, Thistlebelle hums her soft, happy hum, slower and slower. Goodnight, Thistlebelle. Goodnight, Cousin Roz. Goodnight, {name}.',
];

export default {
  id: 'cousin-roz-only-brushes-on-race-day',
  title: 'Cousin Roz Only Brushes on Race Day (Jingle… Hmph)',
  mood: 'bedtime',
  genre: 'fablesKindness',
  voice: 'family-talk',
  touches: ['grumpy-heart', 'pretend-turns-real', 'big-little-moments'],
  source: { tale: 'The Horse and His Rider', origin: 'Aesop’s Fables (Townsend no. 75)' },
  blurb:
    'Cousin Roz pampers her pony Thistlebelle before the Moon Race, then forgets her for the kite contest. When the next race comes, Thistlebelle simply sits down. {name} has an idea: what about Tuesdays?',
  lesson: 'Look after your friends every day, not only on the days you need them.',
  artStyle:
    'Soft ink-and-watercolour with loose, scratchy pen lines and gentle washes that bloom at the edges, in hay gold, chestnut brown, rosette blue, warm lantern orange and a deepening dusk violet, getting darker and calmer toward the end. Lanternfell Stables sit at the foot of Lanternfell Hill, where a ring of paper lanterns glows round the race track under a big round moon. Cousin Roz is a lanky, freckly older cousin with a long brown plait, muddy riding boots and a little notebook titled NEXT UP sticking out of her jacket. Thistlebelle is a stout chestnut pony with a white star on the nose, a cream mane and a tail plaited with tiny silver bells; when she is neglected the bells are clogged with burrs and her coat is dull and dusty; when cared for she shines. Her grumpy face is a flat, deadpan half-lidded stare. Roz’s bedroom wall is covered with blue and red rosettes. The stable door later carries a hand-drawn chart with a star.',
  scenes: [
    'Lanternfell Stables: the child meeting Thistlebelle, a stout chestnut pony with a white star; Cousin Roz beside her with a wall of rosettes glimpsed through a window.',
    'The child and Roz brushing Thistlebelle and plaiting silver bells into her tail; oat cakes; the pony humming with musical notes.',
    'Night race up Lanternfell Hill round a ring of glowing lanterns; Thistlebelle galloping first, bells jingling; Roz waving a blue rosette.',
    'Morning: Roz pinning rosette number forty-one, then running off with a dragon kite; Thistlebelle waiting alone at the gate.',
    'A montage of days: Thistlebelle with dusty hay, pulling a turnip cart, carrying logs; her bells clogged with prickles.',
    'The child pointing at the unhappy pony; Roz tangled in kite string; Thistlebelle giving a deadpan stare.',
    'Roz spotting a Moon Race poster on the fence and frantically polishing a saddle.',
    'Thistlebelle, saddled, sitting down in the straw like a big tired dog; Roz astonished.',
    'Thistlebelle gazing at the ceiling, talking; Roz pleading with clasped hands.',
    'Roz and the child flopped side by side in the straw, talking it over.',
    'Pony Palace: the child brushing as Royal Brusher, Roz picking prickles from the bells; one of the pony’s ears twitching.',
    'Roz nose to nose with Thistlebelle, apologising; the child holding out a carrot.',
    'The three walking slowly up the hill at dusk to watch the lantern race from the side; the pony humming.',
    'Roz pinning a hand-written rosette reading Best Friend, Every Day on Thistlebelle.',
    'The cosy stable at night: warm mash, a soft rug on the pony, everyone yawning.',
    'A chart beside the stable door with boxes for every day; the child drawing a small star.',
    'The hayloft: the child and Roz asleep in the hay; below, Thistlebelle dozing and humming, moonlight through the window.',
  ],
  text: {
    '2-3': { simple: step1, harder: step2, challenging: step3 },
    '4-5': { simple: step2, harder: step3, challenging: step4 },
    '6-7': { simple: step3, harder: step4, challenging: step5 },
    '8-9': { simple: step4, harder: step5, challenging: step6 },
  },
  choices: [
    {
      afterPage: 2,
      ask: 'What should {name} give Thistlebelle for luck: an apple, or a kiss on the nose?',
      options: [
        { icon: '🍎', label: 'An apple', line: '{name} holds out a shiny apple. Crunch!' },
        { icon: '😘', label: 'A kiss on the nose', line: '{name} kisses the white star. Mwah!' },
      ],
    },
    {
      afterPage: 10,
      ask: 'What should {name} hum while brushing the pony: a lullaby, or a marching song?',
      options: [
        { icon: '🎶', label: 'A lullaby', line: '{name} hums a soft lullaby.' },
        { icon: '🥁', label: 'A marching song', line: '{name} hums a marching song.' },
      ],
    },
  ],
} satisfies StarterStory;
