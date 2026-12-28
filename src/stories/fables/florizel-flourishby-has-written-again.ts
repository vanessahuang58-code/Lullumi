import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  '“Dear Crane, so GREY!”',
  '“YES. GREY. I.S.”',
  '“Look! Me!” Blot.',
  '“NICE BLOTS.”',
  '“Not blots! ART!”',
  '“OFF TO THE CLOUDS.”',
  '“Pfff. Easy.” Thump.',
  '“PINK SUNRISE.”',
  '“Me too!” Splash.',
  '“HOME TUESDAY.”',
  '“Is it lovely?”',
  'Fog! “Help!” says {name}.',
  '“COMING!”',
  'Shiny! Land!',
  '“Sorry, Ingeborg.”',
  '“THANK YOU.”',
  '“Grey birds, front!”',
  '“FOR FLORIZEL.”',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  '{name} brings the mail. Florizel is a peacock with a big, pretty tail. He writes, “Dear Crane, You are SO grey!”',
  'The crane is a tall, quiet bird named Ingeborg. She writes back. “DEAR PEACOCK, YES. I AM GREY.”',
  '“Dear Crane, Here’s a painting of ME. Now you can see some colours!” Oops! His tail knocks over the ink. Splat! Now there are blots all over it.',
  '“DEAR PEACOCK, THANK YOU FOR THE PICTURE. NICE SPOTS.” Now Florizel is mad. They’re not supposed to be spots!',
  '“Dear Crane, Those aren’t spots! That’s ART! I’m having a party. Grey birds have to stand in the back.”',
  '“DEAR PEACOCK, I CAN’T COME. I’M FLYING WAY UP OVER THE CLOUDS. I’LL BE BACK ON TUESDAY.”',
  '“Dear Crane, I could fly that high too. I just don’t want to!” Then he tries it. Flap, flap, thump! He falls down.',
  'Here’s a card from the crane. “THE CLOUDS LOOK LIKE SHEEP FROM UP HERE. THE SUN IS PINK WHEN IT COMES UP.”',
  '“Dear Crane, I’m up high too! I’m on top of a wall!” Then… splash! He falls into the water.',
  'Here’s one more card. “TODAY I SAW SEVEN RIVERS AND ONE WHALE! I’LL BE HOME ON TUESDAY.”',
  'Now Florizel tells the truth. “Dear Crane, I tried to fly, but my tail is too heavy. Is it pretty up there?”',
  'It’s Tuesday. It’s so foggy that you can’t see a thing! Where’s the crane? {name} writes to Florizel. “Help! She’s lost!”',
  '“I’M COMING!” writes Florizel. He climbs up on the tallest wall. He opens his big, shiny tail.',
  'His tail shines in the fog, like lots of little lights. The crane sees it! Now she knows the way. She lands!',
  '“Dear Ingeborg, I’m sorry I was mean about grey. Your wings can take you anywhere! Pretty feathers aren’t everything.”',
  '“DEAR FLORIZEL, YOUR TAIL HELPED ME GET HOME. IT ISN’T JUST PRETTY. THANK YOU.”',
  '“Come to my party! Grey birds can stand in the FRONT. Love, Florizel.”',
  '{name} has one last card for him. It’s a picture of the pink sun over the clouds! “FOR FLORIZEL. LOVE, INGEBORG.”',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  '{name} brings the morning post. “Dear Crane, I notice you are grey. VERY grey. Yours, Florizel Flourishby, Most Dazzling.”',
  'The reply comes in tiny, neat capitals. “DEAR PEACOCK. YES. I AM GREY. IT IS A GOOD COLOUR FOR CLOUDS. I.S.”',
  '“Dear Crane, here is a painting of ME, so you can see what colours are.” His tail knocks the ink over. Blot!',
  '“DEAR PEACOCK. THANK YOU FOR THE PAINTING. NICE BLOTS. I.S.” Florizel reads it three times, getting crosser each time.',
  '“Dear Crane, they are not blots. They are ART. I am having a party. Grey birds may come if they stand at the back.”',
  '“DEAR PEACOCK. CANNOT COME. I AM FLYING OVER THE MOUNTAINS, ABOVE THE CLOUDS. BACK ON TUESDAY. I.S.”',
  '“Dear Crane, above the clouds? Pfff. I could easily fly that high. I just prefer the ground.” Out in the garden: flap, flap, thump.',
  'A postcard arrives from the mountains: “THE CLOUDS LOOK LIKE SHEEP FROM UP HERE. THE SUN COMES UP PINK. I.S.”',
  '“Dear Crane, I am ALSO high up. On the garden wall. It is very high.” Then a splash. He has fallen in the fountain.',
  'Another postcard: “SAW SEVEN RIVERS, ONE WHALE AND A SNOWY PEAK. HOME ON TUESDAY. I.S.” Florizel reads it very slowly.',
  '“Dear Crane, I tried to fly up to see the pink sun. My tail is too heavy. Is it lovely up there? From Florizel.”',
  'Tuesday comes, thick with fog. No crane. {name} waits and waits, then scribbles a note: “Florizel! Ingeborg is lost in the fog!”',
  'The answer is one blotty word: “COMING!” Florizel climbs the tallest wall at the edge of the marsh and spreads his tail wide.',
  'Two hundred feather eyes shimmer in the fog like little lanterns. High above, a grey shape turns towards the light. Ingeborg lands!',
  '“Dear Ingeborg, sorry for all the grey letters. Your wings take you places. Fancy feathers are not everything. From Florizel.”',
  '“DEAR FLORIZEL. YOUR TAIL BROUGHT ME HOME. IT IS NOT ABOUT FEATHERS. IT IS WHAT YOU DO WITH THEM. I.S.”',
  '“Party on Saturday! Grey birds at the FRONT, please. Love, Florizel.” No more Most Dazzling. Just Florizel.',
  'The last postcard is a painting of a pink sunrise over the clouds. “FOR FLORIZEL. LOVE, I.S.” {name} delivers it with a grin.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  '{name} runs the post at Whistling Marsh, on a blue bike with a big basket. Today’s letter says: “Dear Crane, I notice you are grey. VERY grey. Yours, Florizel Flourishby, Most Dazzling.”',
  'The reply comes on folded reed paper, in tiny, neat capitals. “DEAR PEACOCK. YES. I AM GREY. IT IS A GOOD COLOUR FOR CLOUDS. FROM I. STILTWELL.”',
  '“Dear Crane, here is a painting of ME, so you can see what colours look like.” As Florizel turns to post it, his enormous tail knocks over the ink. Blot! Blot! Blot!',
  '“DEAR PEACOCK. THANK YOU FOR THE PAINTING. NICE BLOTS. I.S.” Florizel reads it three times. His wobbly crest wobbles crosser each time.',
  '“Dear Crane, they are NOT blots. They are ART. I am having a party in the rose garden. Grey birds may come if they stand at the back. Florizel, Most Dazzling.”',
  '“DEAR PEACOCK. CANNOT COME. I AM FLYING OVER THE MOUNTAINS TOMORROW, ABOVE THE CLOUDS. BACK ON TUESDAY. I.S.”',
  '“Dear Crane, above the clouds? Pfff. I could easily fly that high. I simply prefer the ground.” Out in the garden, {name} sees some practice. Flap, flap, flap… thump.',
  'A postcard arrives from the mountains, a little bit snowy. “THE CLOUDS LOOK LIKE SHEEP FROM UP HERE. THE SUN COMES UP PINK. VERY QUIET. I.S.”',
  '“Dear Crane, I am ALSO high up. I am on the garden wall. It is extremely high.” Then a wobble. Then a splash. He has fallen into the fountain.',
  'Another postcard: “SAW SEVEN RIVERS, ONE WHALE AND A SNOWY PEAK SHAPED LIKE A SPOON. HOME ON TUESDAY. I.S.” Florizel reads it very slowly, twice.',
  '“Dear Crane, I tried to fly up to see the pink sunrise. My tail is too heavy. I only got as high as a hen. Is it lovely up there? From Florizel.”',
  'Tuesday comes, thick and grey with fog. No crane. {name} waits and waits by the reeds. Nothing. So {name} scribbles a quick note: “Florizel! Ingeborg is lost in the fog!”',
  'The answer is one very blotty word: “COMING!” Florizel hurries to the tallest wall at the edge of the marsh, climbs up, and spreads his tail as wide as it goes.',
  'Two hundred feather eyes shimmer in the fog like little blue lanterns. High above, a long grey shape turns towards the light, and glides down, down, down. Ingeborg lands!',
  '“Dear Ingeborg, I am sorry for all the grey letters. Your wings take you to mountains and whales. My tail takes me to the fountain. Fancy feathers are not everything. From Florizel.”',
  '“DEAR FLORIZEL. YOUR TAIL BROUGHT ME HOME TONIGHT. IT IS NOT ABOUT FEATHERS. IT IS WHAT YOU DO WITH THEM. THANK YOU. I.S.”',
  '“You are invited to a party on Saturday! Grey birds at the FRONT, please. Love, Florizel.” No more Most Dazzling. Just Florizel, and only one small blot.',
  'The last postcard is a painting of a pink sunrise over the sheep-clouds. “FOR FLORIZEL, SO YOU CAN SEE IT TOO. LOVE, I.S.” {name} delivers it with the biggest grin.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  '{name} runs the post at Whistling Marsh, on a blue bike with a big wicker basket. Today’s first letter is enormous and smells of roses: “Dear Crane, I notice you are grey. VERY grey. Yours, Florizel Flourishby, Most Dazzling.”',
  'The reply comes on folded reed paper, in tiny, neat capitals, written while standing on one leg. “DEAR PEACOCK. YES. I AM GREY. IT IS A GOOD COLOUR FOR CLOUDS. FROM I. STILTWELL.”',
  '“Dear Crane, here is a painting of ME, so you can see what colours look like.” As Florizel turns to post it, his enormous tail sweeps across the desk and knocks over the ink. Blot! Blot! Blot!',
  '“DEAR PEACOCK. THANK YOU FOR THE PAINTING. NICE BLOTS. I.S.” Florizel reads it three times. The wobbly feathers on top of his head wobble crosser each time.',
  '“Dear Crane, they are NOT blots. They are ART. I am having a party in the rose garden. Grey birds may come if they stand at the very back. Florizel Flourishby, Most Dazzling, Keeper of the Fountain.”',
  '“DEAR PEACOCK. CANNOT COME. I AM FLYING OVER THE MOUNTAINS TOMORROW, HIGH ABOVE THE CLOUDS. BACK ON TUESDAY. I.S.” The letter has a tiny pressed snowflake inside.',
  '“Dear Crane, above the clouds? Pfff. I could easily fly that high. I simply prefer the ground.” Out in the garden, {name} sees some secret practice. Flap, flap, flap, flap… thump.',
  'A postcard arrives from the mountains, slightly snowy at the corners. “THE CLOUDS LOOK LIKE SHEEP FROM UP HERE. THE SUN COMES UP PINK. IT IS VERY QUIET. I.S.”',
  '“Dear Crane, I am ALSO high up. I am writing this on the garden wall. It is extremely high.” Then comes a wobble. Then comes a splash. He has fallen into the fountain. Again.',
  'Another postcard: “SAW SEVEN RIVERS, ONE WHALE AND A SNOWY PEAK SHAPED LIKE A SPOON. HOME ON TUESDAY. I.S.” Florizel reads it very slowly, twice, and goes quiet.',
  '“Dear Crane, I tried to fly up to see the pink sunrise. My tail is much too heavy. I only got as high as a hen. Is it lovely up there? From Florizel.” No long name this time.',
  'Tuesday comes, thick and grey with fog. No crane. {name} waits and waits by the whistling reeds. Nothing. So {name} scribbles a quick note and pedals hard: “Florizel! Ingeborg is lost in the fog!”',
  'The answer is one very blotty word: “COMING!” Florizel hurries to the tallest wall at the edge of the marsh, scrambles all the way up, and spreads his tail as wide as it will go.',
  'Two hundred feather eyes shimmer in the fog like little blue and green lanterns. High above, a long grey shape turns towards the light, and glides down, down, down. Ingeborg lands on one leg!',
  '“Dear Ingeborg, I am sorry for all the grey letters. Your wings take you to mountains and whales. My tail takes me to the fountain. Fancy feathers are not everything. From Florizel.”',
  '“DEAR FLORIZEL. YOUR TAIL BROUGHT ME HOME TONIGHT. IT IS NOT ABOUT WHAT FEATHERS LOOK LIKE. IT IS WHAT YOU DO WITH THEM. THANK YOU. I.S.” This one is the longest letter she has ever written.',
  '“You are invited to a party on Saturday! Grey birds at the FRONT, please. Love, Florizel.” No more Most Dazzling. No more Keeper of the Fountain. Just Florizel, and only one small blot.',
  'The last postcard is a painting of a pink sunrise over the sheep-clouds, done very carefully. “FOR FLORIZEL, SO YOU CAN SEE IT TOO. LOVE, I.S.” {name} delivers it with the biggest grin of the week.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  '{name} runs the post at Whistling Marsh, on a blue bike with a big wicker basket and a bell that goes ting. Today’s first letter is enormous and smells of roses: “Dear Crane, I notice you are grey. VERY grey. Yours, Florizel Flourishby, Most Dazzling.”',
  'The reply comes on folded reed paper, in tiny, neat capitals, written while standing on one leg in the shallows. “DEAR PEACOCK. YES. I AM GREY. IT IS A GOOD COLOUR FOR CLOUDS. FROM I. STILTWELL.”',
  '“Dear Crane, here is a painting of ME, so you can see what colours look like.” As Florizel turns to post it, his enormous tail sweeps across the desk and knocks over the ink pot. Blot! Blot! Blot!',
  '“DEAR PEACOCK. THANK YOU FOR THE PAINTING. NICE BLOTS. I.S.” Florizel reads it three times, very slowly. The wobbly little fountain of feathers on top of his head wobbles crosser each time.',
  '“Dear Crane, they are NOT blots. They are ART. I am having a party in the rose garden. Grey birds may come if they stand at the very back, behind the hedge. Florizel Flourishby, Most Dazzling, Keeper of the Fountain.”',
  '“DEAR PEACOCK. CANNOT COME. I AM FLYING OVER THE MOUNTAINS TOMORROW, HIGH ABOVE THE CLOUDS, WHERE THE AIR IS THIN AND COLD. BACK ON TUESDAY. I.S.” The letter has a tiny pressed snowflake inside.',
  '“Dear Crane, above the clouds? Pfff. I could easily fly that high. I simply prefer the ground. It is more elegant.” Out in the garden, {name} spots some secret practice. Flap, flap, flap, flap… thump.',
  'A postcard arrives from the mountains, slightly snowy at the corners and smelling of pine. “THE CLOUDS LOOK LIKE SHEEP FROM UP HERE. THE SUN COMES UP PINK. IT IS VERY QUIET. I.S.”',
  '“Dear Crane, I am ALSO high up. I am writing this on the garden wall. It is extremely high, practically a mountain.” Then comes a wobble. Then comes a splash. He has fallen into the fountain. Again.',
  'Another postcard: “SAW SEVEN RIVERS, ONE WHALE AND A SNOWY PEAK SHAPED LIKE A SPOON. HOME ON TUESDAY. I.S.” Florizel reads it very slowly, twice, and then goes unusually quiet for a peacock.',
  '“Dear Crane, I tried to fly up to see the pink sunrise. My tail is much too heavy. I only got as high as a hen, and the hen laughed. Is it lovely up there? From Florizel.” No long name this time.',
  'Tuesday comes, thick and grey with fog, so thick that the reeds vanish. No crane. {name} waits and waits by the whistling reeds. Nothing at all. So {name} scribbles a quick note and pedals hard: “Florizel! Ingeborg is lost in the fog!”',
  'The answer is one very blotty word: “COMING!” Florizel hurries to the tallest wall at the edge of the marsh, scrambles all the way to the top, puffing, and spreads his magnificent tail as wide as it will go.',
  'Two hundred feather eyes shimmer in the fog like little blue and green lanterns, glowing brighter and brighter. High above, a long grey shape turns towards the light, and glides down, down, down. Ingeborg lands, on one leg!',
  '“Dear Ingeborg, I am sorry for all the grey letters. Your wings take you to mountains, rivers and whales. My tail takes me to the fountain. Fancy feathers are not everything. From Florizel.”',
  '“DEAR FLORIZEL. YOUR TAIL BROUGHT ME HOME TONIGHT. IT IS NOT ABOUT WHAT FEATHERS LOOK LIKE. IT IS WHAT YOU DO WITH THEM. THANK YOU. I.S.” It is the longest letter she has ever written, and it took two pieces of reed paper.',
  '“You are invited to a party on Saturday! Grey birds at the FRONT, please. Love, Florizel.” No more Most Dazzling. No more Keeper of the Fountain. Just Florizel, and only one small blot, which is almost on purpose.',
  'The very last postcard is a painting of a pink sunrise over the sheep-clouds, done very carefully with a feather. “FOR FLORIZEL, SO YOU CAN SEE IT TOO. LOVE, I.S.” {name} rings the bell and delivers it with the biggest grin of the week.',
];

export default {
  id: 'florizel-flourishby-has-written-again',
  title: 'Florizel Flourishby, Most Dazzling, Has Written Again',
  mood: 'daytime',
  genre: 'fablesYourself',
  voice: 'letters',
  touches: ['grumpy-heart', 'opposite-pals'],
  source: { tale: 'The Peacock and the Crane', origin: "Aesop's Fables (Townsend no. 168)" },
  blurb:
    'Florizel the peacock keeps writing to tell the crane she is grey. The crane keeps writing back in tiny capitals. Then she flies above the clouds, and {name}, who delivers the post, has to deliver the most important note of all.',
  lesson: 'What you can do matters more than how fancy your feathers look.',
  artStyle:
    'Bright watercolour and ink-line picture book with real-looking paper props drawn on every page: rose-scented letters on thick cream paper covered in giant loopy handwriting and ink blots, and folded reed-paper notes in tiny neat grey capitals, plus postcards with stamps. Whistling Marsh is a misty blue-green marsh of tall reeds beside a fancy rose garden with a tiered stone fountain and a long garden wall. Palette of peacock teal, sapphire and emerald against soft greys, misty lilacs and sunrise pinks. Florizel Flourishby is a peacock with a huge, sweeping tail of two hundred blue-green feather eyes that knocks things over wherever he turns, a wobbly little fountain of crest feathers on his head that wobbles more when he is cross, and inky blue smudges on his wingtips from writing. Ingeborg Stiltwell is a very tall, calm grey crane with a red patch on her head, long black legs, a neat black neck stripe, usually standing on one leg, with a pencil-thin reed pen tucked under one wing. The child rides a blue bike with a big wicker basket and a bell. Gentle comic contrast: his letters are huge and blotty, hers are tiny and tidy.',
  scenes: [
    'The child on a blue bike with a wicker basket, holding up a giant rose-pink letter at the edge of Whistling Marsh.',
    'Ingeborg the tall grey crane standing on one leg in the reeds, writing a tiny note in neat capitals.',
    'Florizel at his desk, proudly holding up a painting of himself while his huge tail knocks over the ink pot behind him.',
    'Florizel reading the tiny “NICE BLOTS” note, his crest feathers wobbling crossly.',
    'A huge loopy party invitation with a drawing of grey birds behind a hedge at the back.',
    'Ingeborg’s small note with a pressed snowflake; in the distance, snowy mountains above the clouds.',
    'Florizel flapping hard in the garden, managing a tiny hop, then landing with a thump; the child watching from the bike.',
    'A snowy-cornered postcard: tiny Ingeborg flying over sheep-shaped clouds into a pink sunrise.',
    'Florizel teetering on the garden wall writing a letter, then splashing into the fountain.',
    'A postcard showing seven rivers, a whale and a spoon-shaped snowy peak; Florizel reading it quietly.',
    'Florizel, damp, writing a smaller letter while a hen watches; only “Florizel” signed at the bottom.',
    'Thick grey fog over the marsh; the child scribbling a note and pedalling hard towards the rose garden.',
    'A note with one blotty word “COMING!”; Florizel scrambling up the tallest wall at the marsh’s edge.',
    'Florizel’s tail spread wide on the wall, two hundred feather eyes glowing like lanterns in the fog; Ingeborg gliding down towards it.',
    'Florizel writing a sorry letter, shown with a tiny drawing of mountains, rivers and a whale beside a fountain.',
    'Ingeborg’s two-page reed-paper letter in tiny capitals; Florizel holding it gently.',
    'A party in the rose garden with grey birds at the very front and Florizel beaming; one small blot on the invitation.',
    'The child delivering a postcard painting of a pink sunrise; Florizel pinning it up in pride of place; Ingeborg on one leg beside him.',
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
      ask: 'Florizel’s painting is covered in blots! What should {name} do: post it just as it is, or try to wipe the blots off?',
      options: [
        {
          icon: '📮',
          label: 'Post it as it is',
          line: '{name} posts the painting, blots and all.',
        },
        {
          icon: '🧽',
          label: 'Wipe the blots',
          line: '{name} wipes the blots. Now they are bigger.',
        },
      ],
    },
    {
      afterPage: 12,
      ask: 'The crane is lost in the fog! How should {name} get the note to Florizel fast: pedal like the wind, or ring the bell all the way?',
      options: [
        {
          icon: '🚲',
          label: 'Pedal like the wind',
          line: '{name} pedals like the wind to the rose garden.',
        },
        {
          icon: '🔔',
          label: 'Ring the bell',
          line: 'Ting-ting-ting! {name} rings the bell all the way.',
        },
      ],
    },
  ],
} satisfies StarterStory;
