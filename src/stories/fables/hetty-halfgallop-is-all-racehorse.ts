import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Here is the farm.',
  'Here is Papa. Hmm-mmm.',
  'Here is Hetty!',
  'Like Mama! Zoom!',
  'Goodnight, hens. ZOOM!',
  'Goodnight, pond. SPLASH!',
  'Goodnight, gate, {name}.',
  'Hmm-mmm? Can’t hear.',
  'One moon. Puff.',
  'Two moons. Tired.',
  'Untie it, {name}.',
  'Ears up! Hmm-mmm!',
  'Clip… clop…',
  'Goodnight, gate.',
  'Papa! Home.',
  'Papa’s ears. Mine!',
  'Goodnight, ribbon.',
  'Goodnight, {name}. Shh.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'It’s the end of the day at the farm. There are two moons in the sky here! Hello, {name}.',
  'Here is Papa. He’s a donkey with long ears. At night, he hums. Hmm-mmm.',
  'Here is Hetty, a little mule. Her mama is a racehorse, and her papa is a donkey. She hides her long ears with a pink ribbon.',
  '“I’m fast like Mama!” says Hetty. “I’m not slow like Papa. I’m ALL racehorse!”',
  'Goodnight, hens. “I can’t stop!” says Hetty. She runs right by them. The hens are mad.',
  'Goodnight, pond. Hetty runs right through it. Splash! Now the frogs are wet. Go faster, Hetty!',
  'Goodnight, gate. Hetty and {name} go over the hill. They go very far.',
  'Papa hums to call them home. But the ribbon holds Hetty’s ears down. She can’t hear him.',
  'Up comes the first moon. Hetty gets tired. She has to slow down. Puff, puff.',
  'Up comes the second moon. Hetty stops. It’s dark. “How do we get home?” she asks.',
  '{name} looks at the ribbon. “It’s on your ears, Hetty. You can’t hear with it on.”',
  'The ribbon comes off! Up go her long ears. Now she can hear something far away. Hmm-mmm. It’s Papa!',
  'The path has lots of stones. A racehorse could trip! But Hetty goes slowly, like Papa. Clip… clop…',
  'Goodnight, gate. Goodnight, pond. Goodnight, hens. Hetty walks by softly this time.',
  'Here is Papa at the gate. He has a light. They’re home!',
  '“Papa! I heard you with my long ears,” says Hetty. “I walked home with my slow feet. I’m like you too!”',
  'Goodnight, pink ribbon. It’s on Papa’s tail now! Goodnight, long ears.',
  'Goodnight, two moons. Goodnight, Hetty. Goodnight, {name}. Hmm-mmm.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Here is Two Moon Farm at the end of the day. Here is the barn, and the hay, and you, {name}.',
  'Here is Papa Bramblehum, a donkey with long, soft ears. He hums his evening hum. Hmm-mmm. Hmm-mmm.',
  'Here is Hetty Halfgallop, a young mule. Her long ears are tied down flat with a pink ribbon. Shh, Hetty.',
  '“Shh? I’m not shushing!” says Hetty. “My mama is a racehorse! I’m ALL racehorse! Nothing like slow old Papa!”',
  'Goodnight, hens. “Can’t stop!” Hetty gallops round the field. The hens fluff up crossly. Goodnight, hens, again.',
  'Goodnight, pond. Hetty splashes straight through it. Goodnight, frogs, who are now very wet. Faster, Hetty! Faster!',
  'Goodnight, gate. Goodnight, windmill. Over the hill go Hetty and {name}, and over the next hill too.',
  'Far behind, Papa hums, “Hmm-mmm, come home.” But Hetty’s ears are tied down tight. She hears nothing.',
  'Here is the first moon, rising. Hetty slows down. Puff. Puff. Racehorses are very fast, but only for a while.',
  'Here is the second moon. Hetty stops. Her legs wobble. The path is stony and dark. “Where is home?”',
  '{name} looks at Hetty’s ears, squashed flat under the ribbon. “Hetty, your ears can’t listen like that.”',
  'Up go Hetty’s ears, long and tall, like two soft spoons. And far, far away… hmm-mmm. Papa’s hum!',
  'The path is stony. Hetty puts one small hoof down, carefully. Then another. Clip… clop… Her feet are steady. Papa feet.',
  'Back they go, soft and slow. Goodnight, windmill. Goodnight, gate. Goodnight, wet frogs. Goodnight, cross hens.',
  'Here is Papa Bramblehum at the gate, with a lantern, his long ears up. Here is home.',
  '“Papa,” whispers Hetty, “my Papa ears heard you. My Papa feet found the way. I’m part you, too.”',
  'Here is the pink ribbon, now a bow on Papa’s tail. Here are Hetty’s ears, up and free. Goodnight, ears.',
  'Goodnight, two moons. Goodnight, Papa. Goodnight, Hetty. Goodnight, {name}. Hmm-mmm. Hmm…',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Here is Two Moon Farm at the end of the day, where the sky turns peach and the barn turns gold. Here is the barn, and the hay, and here is you, {name}.',
  'Here is Papa Bramblehum, a grey donkey with long, soft ears and a tuft on top. Every evening, he hums his slow evening hum. Hmm-mmm. Hmm-mmm. Hmm-mmm.',
  'And here is Hetty Halfgallop, a young mule, half horse and half donkey. Her long ears are tied down flat with a pink ribbon, so nobody can see them. Shh, Hetty. Shh.',
  '“Shh? I don’t do shh!” says Hetty, stamping. “My mama is Moonstreak, the racehorse! I’m ALL racehorse! I’m nothing like slow old Papa!” Papa’s ears droop a little.',
  'Goodnight, hens. “Can’t stop! Racehorse coming through!” Hetty gallops round and round the field. The hens fluff up crossly on their perch. Goodnight, hens, again.',
  'Goodnight, pond. Hetty splashes straight through the middle. Goodnight, frogs, who are now very, very wet. Faster, Hetty! Faster! The farm gets small behind her.',
  'Goodnight, gate. Goodnight, windmill. Over the hill go Hetty and {name}, and over the next hill too, and the one after that, where the stony path begins.',
  'Far behind, Papa stands by the barn and hums, “Hmm-mmm, Hetty, come home.” The hum floats over the hills. But Hetty’s ears are tied down tight. She hears nothing at all.',
  'Here is the first moon, rising, round and white. Hetty slows down. Puff. Puff. Racehorses can run very fast, but only for a little while. Then they need a long rest.',
  'Here is the second moon, small and blue. Hetty stops. Her legs wobble. The path is stony and dark. “{name},” she whispers, “where is home?” Her voice is not loud now.',
  '{name} looks at Hetty’s long ears, squashed flat under the pink ribbon. “Hetty, your ears can’t listen when they’re tied down like that. Let them help.”',
  'Up go Hetty’s ears, long and tall, like two soft spoons. Donkey ears are made for hearing far-away sounds. And far, far away… hmm-mmm. Papa’s hum!',
  'The path is stony and steep. Hetty puts one small hoof down, carefully. Then another. Clip… clop… Her feet don’t slip at all. They are small, steady donkey feet. Papa feet.',
  'Back they go, soft and slow, towards the hum. Goodnight, windmill. Goodnight, gate. Goodnight, wet frogs, nearly dry. Goodnight, cross hens, nearly asleep.',
  'Here is Papa Bramblehum at the gate, holding up a lantern, his long ears standing tall. He has been humming all this time. Here is home.',
  '“Papa,” whispers Hetty, “my Papa ears heard you. My Papa feet found the way. I’m part Mama, and part you. And the you part brought me home.”',
  'Here is the pink ribbon, now a bow on the end of Papa’s tail. He looks very fine. Here are Hetty’s ears, up and free. Goodnight, ribbon. Goodnight, ears.',
  'Goodnight, first moon. Goodnight, second moon. Goodnight, Papa. Goodnight, Hetty, all of her. Goodnight, {name}. Hmm-mmm. Hmm-mmm. Hmm…',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Here is Two Moon Farm at the end of the day, where the sky turns peach and the old barn turns gold. Here is the barn, and the hay, and the sleepy cat. And here is you, {name}.',
  'Here is Papa Bramblehum, a grey donkey with long, soft ears and a tuft on top like a paintbrush. Every evening, he hums his slow evening hum. Hmm-mmm. Hmm-mmm. Hmm-mmm.',
  'And here is Hetty Halfgallop, a young mule, half horse and half donkey. Her long ears are tied down flat with a big pink ribbon, so nobody can see how long they are. Shh, Hetty. Shh.',
  '“Shh? I don’t do shh!” says Hetty, stamping. “My mama is Moonstreak, the champion racehorse! I’m ALL racehorse! I’m nothing like slow old Papa!” Papa’s long ears droop, just a little.',
  'Goodnight, hens. “Can’t stop! Racehorse coming through!” Hetty gallops round and round the field, kicking up the dust. The hens fluff up crossly on their perch. Goodnight, hens, again.',
  'Goodnight, pond. Hetty splashes straight through the middle. Goodnight, frogs, who are now very, very wet and not pleased about it. Faster, Hetty! Faster! The farm gets small behind her.',
  'Goodnight, gate. Goodnight, windmill. Over the hill go Hetty and {name}, and over the next hill too, and the one after that, where the grass stops and the stony path begins.',
  'Far behind, Papa stands by the barn and hums, “Hmm-mmm, Hetty, time to come home.” The hum floats gently over the hills. But Hetty’s ears are tied down tight under the ribbon. She hears nothing at all.',
  'Here is the first moon, rising, round and white. Hetty slows down. Puff. Puff. Puff. Racehorses can run very fast, but only for a little while. Then they need a very long rest.',
  'Here is the second moon, small and blue. Hetty stops. Her legs wobble like jelly. The path is stony and dark. “{name},” she whispers, “where is home?” Her voice is not loud at all now.',
  '{name} looks at Hetty’s long ears, squashed flat under the pink ribbon. “Hetty, your ears can’t listen when they’re tied down like that. They’re good ears. Let them help.”',
  'Up go Hetty’s ears, long and tall, like two soft spoons. Donkey ears are big for a reason: they can hear sounds from very far away. And far, far away… hmm-mmm. Papa’s hum!',
  'The path is stony and steep. Hetty puts one small hoof down, carefully. Then another. Clip… clop… Her feet don’t slip, not once. They are small, steady, careful donkey feet. Papa feet.',
  'Back they go, soft and slow, following the hum. Goodnight, windmill, turning slowly. Goodnight, gate. Goodnight, wet frogs, nearly dry. Goodnight, cross hens, nearly asleep.',
  'Here is Papa Bramblehum at the gate, holding up a lantern, his long ears standing tall. He has been humming the whole time, so the hum would always be there. Here is home.',
  '“Papa,” whispers Hetty, leaning on him, “my Papa ears heard you. My Papa feet found the way. I’m part Mama and part you. And the you part brought me home.” Papa hums, very softly.',
  'Here is the pink ribbon, now a bow on the end of Papa’s tail. He looks very fine indeed. Here are Hetty’s ears, up and free, twitching at the crickets. Goodnight, ribbon. Goodnight, ears.',
  'Goodnight, first moon. Goodnight, second moon. Goodnight, Papa. Goodnight, Hetty, every bit of her. Goodnight, {name}, every bit of you. Hmm-mmm. Hmm-mmm. Hmm…',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'Here is Two Moon Farm at the end of the day, where the sky turns peach and the old barn turns gold. Here is the barn, and the hay, and the sleepy cat on the windowsill. And here is you, {name}, ready for a quiet evening.',
  'Here is Papa Bramblehum, a grey donkey with long, soft ears and a tuft on top like a paintbrush. Every evening, when the work is done, he hums his slow evening hum across the farm. Hmm-mmm. Hmm-mmm. Hmm-mmm.',
  'And here is Hetty Halfgallop, a young mule, half horse and half donkey. Her long ears are tied down flat with a big pink ribbon, so nobody can see how long and donkeyish they are. Shh, Hetty. Shh. It’s evening.',
  '“Shh? I don’t do shh!” says Hetty, stamping her hoof. “My mama is Moonstreak, the champion racehorse! I’m ALL racehorse, every bit! I’m nothing like slow old Papa!” Papa’s long ears droop, just a little, and his hum goes quiet.',
  'Goodnight, hens. “Can’t stop! Racehorse coming through!” Hetty gallops round and round the field, kicking up a cloud of dust. The hens fluff up crossly on their perch and mutter. Goodnight, hens, again. Sorry, hens.',
  'Goodnight, pond. Hetty splashes straight through the middle, splosh. Goodnight, frogs, who are now very, very wet and not pleased about it at all. Faster, Hetty! Faster! The farm gets smaller and smaller behind her.',
  'Goodnight, gate. Goodnight, windmill. Over the hill go Hetty and {name}, and over the next hill too, and the one after that, where the soft grass stops and the stony path begins and the shadows grow long.',
  'Far behind, Papa stands by the barn and hums, “Hmm-mmm, Hetty, time to come home.” The hum floats gently over the hills, like a warm blanket on the wind. But Hetty’s ears are tied down tight under the ribbon. She hears nothing at all.',
  'Here is the first moon, rising, round and white over the hills. Hetty slows down. Puff. Puff. Puff. Racehorses can run very, very fast, but only for a little while. After that, they need a long, long rest.',
  'Here is the second moon, small and blue, peeping up beside the first. Hetty stops. Her legs wobble like jelly. The path is stony and dark. “{name},” she whispers, “where is home?” Her voice is not loud at all now.',
  '{name} looks closely at Hetty’s long ears, squashed flat and crumpled under the pink ribbon. “Hetty, your ears can’t listen when they’re tied down like that. They’re good ears, really. Let them help you.”',
  'Up go Hetty’s ears, long and tall, like two soft spoons pointing at the stars. Donkey ears are big for a reason: they can hear sounds from very, very far away. And far, far away… hmm-mmm. Papa’s hum!',
  'The path is stony and steep. Hetty puts one small hoof down, carefully. Then another. Clip… clop… Clip… clop… Her feet don’t slip, not once. They are small, steady, careful donkey feet, made for stony paths. Papa feet.',
  'Back they go, soft and slow, following the hum all the way. Goodnight, windmill, turning slowly in the dark. Goodnight, gate. Goodnight, wet frogs, nearly dry now. Goodnight, cross hens, nearly asleep and not cross anymore.',
  'Here is Papa Bramblehum at the gate, holding up a little lantern, his long ears standing tall. He has been humming the whole time, so the hum would always be there to follow. Here is the farm. Here is home.',
  '“Papa,” whispers Hetty, leaning her head on his, “my Papa ears heard you. My Papa feet found the way. I’m part Mama, and part you. And it was the you part that brought me home.” Papa hums, very softly.',
  'Here is the pink ribbon, now a bow on the very end of Papa’s tail. He looks very fine indeed, and he knows it. Here are Hetty’s ears, up and free, twitching at the crickets. Goodnight, ribbon. Goodnight, long ears.',
  'Goodnight, first moon. Goodnight, second moon. Goodnight, Papa Bramblehum. Goodnight, Hetty Halfgallop, every bit of her. Goodnight, {name}, every single bit of you. Hmm-mmm. Hmm-mmm. Hmm…',
];

export default {
  id: 'hetty-halfgallop-is-all-racehorse',
  title: 'Hetty Halfgallop Is ALL Racehorse (Shh)',
  mood: 'bedtime',
  genre: 'fablesYourself',
  voice: 'hushed-list',
  touches: ['slow-down'],
  source: { tale: 'The Mule', origin: 'Aesop’s Fables (Townsend no. 188)' },
  blurb:
    'This book would like to say goodnight, quietly. Hetty the mule would like to gallop, loudly, because she is ALL racehorse and nothing like her slow old donkey papa. Two moons later, {name} finds out which half knows the way home.',
  lesson:
    'Be proud of all of you, not just the shiny part. The plain, everyday part of you might be the part that gets you home.',
  artStyle:
    'Soft, hushed bedtime art in chalk pastel on warm grey paper, with gentle smudgy edges and tiny careful details to find on each page: Two Moon Farm in rolling hills, a golden barn, a hen house on stilts, a round pond with lily pads, a wooden gate and a little windmill, all getting darker page by page, from peach sunset to deep blue night with a big round white moon and a small blue second moon. Palette of peach, dusky rose, sage green, slate blue and lantern gold. Papa Bramblehum is a grey donkey with very long soft ears, a paintbrush tuft of dark hair between them, a pale nose and kind half-closed eyes; little curly hum lines float from his mouth like musical notes. Hetty Halfgallop is a young chestnut mule with a horse’s glossy tail and mane but long donkey ears, tied down flat at the start with a big pink satin ribbon bow; her hooves are small and neat. Moonstreak the racehorse appears only in a framed rosette picture in the barn. The farm animals (cross, fluffed-up hens, wet frogs, a sleepy cat) react in the background. Quiet, cosy and funny.',
  scenes: [
    'Two Moon Farm at peach sunset: the golden barn, hay, a sleepy cat on a windowsill, and the child at the gate.',
    'Papa Bramblehum the grey donkey by the barn, eyes half closed, little hum notes floating from his mouth.',
    'Hetty the young chestnut mule with her long ears tied flat under a big pink ribbon, prancing.',
    'Hetty stamping in front of a framed racehorse rosette picture in the barn; Papa’s ears drooping a little behind her.',
    'Hetty galloping round the field in a cloud of dust; the hens fluffed up crossly on their perch.',
    'Hetty splashing through the middle of the pond; soaked frogs on lily pads glaring.',
    'Hetty and the child going over the hill past the gate and the little windmill, the farm small behind them.',
    'Far behind, Papa humming at the barn; hum notes floating over the hills and bouncing off Hetty’s pink ribbon.',
    'The big white moon rising; Hetty slowing down, puffing, head low.',
    'The small blue second moon rising; Hetty stopped on a dark stony path, legs wobbly; the child beside her.',
    'The child looking at Hetty’s squashed, crumpled ears under the ribbon.',
    'Hetty’s long ears springing up tall like two spoons; a faint thread of hum notes curling in from far away.',
    'Hetty stepping carefully down the stony path in the moonlight, small sure hooves, the child close by.',
    'Going home past the turning windmill, the gate, the drying frogs and the nearly-asleep hens.',
    'Papa at the gate holding a little lantern up, ears tall, hum notes around him.',
    'Hetty leaning her head on Papa’s, the child smiling nearby; Papa’s eyes closed in a soft hum.',
    'The pink ribbon now tied in a fine bow on the end of Papa’s tail; Hetty’s ears up and free, crickets in the grass.',
    'The quiet farm under two moons, everyone asleep in the barn, a last tiny hum note drifting up to the stars.',
  ],
  text: {
    '2-3': { simple: step1, harder: step2, challenging: step3 },
    '4-5': { simple: step2, harder: step3, challenging: step4 },
    '6-7': { simple: step3, harder: step4, challenging: step5 },
    '8-9': { simple: step4, harder: step5, challenging: step6 },
  },
  choices: [
    {
      afterPage: 6,
      ask: 'Hetty won’t stop! Should {name} hop on her back, or run along beside her?',
      options: [
        {
          icon: '🐴',
          label: 'Hop on her back',
          line: '{name} hops on. Hold tight!',
        },
        {
          icon: '🏃',
          label: 'Run beside her',
          line: '{name} runs alongside. Puff, puff!',
        },
      ],
    },
    {
      afterPage: 11,
      ask: 'How should {name} free Hetty’s ears: untie the ribbon gently, or ask Hetty to give a big shake?',
      options: [
        {
          icon: '🎀',
          label: 'Untie the ribbon',
          line: '{name} unties the pink bow, gently, gently.',
        },
        {
          icon: '〰️',
          label: 'A big shake',
          line: 'Hetty shakes and shakes, and the pink bow slips off.',
        },
      ],
    },
  ],
} satisfies StarterStory;
