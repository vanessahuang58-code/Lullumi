import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Off we go, {name}!',
  'Melons for Lobelia.',
  'Pillows for Wellesley.',
  'Uphill. Puff, puff!',
  'Not my load!',
  'My bubble! Middle!',
  'Please help, Wellesley!',
  'Not my load!',
  'Plonk! Lobelia sits.',
  'Melons on Wellesley!',
  'Lobelia too! Wobble!',
  'ALL my load!',
  'Oh dear. Hmph.',
  'The market! Hooray!',
  'A big pot!',
  'Half for me!',
  'OUR load!',
  'Melon snack, {name}!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  '{name} and Mrs Melonby walk up the hill. They go to the market. It’s quiet and still.',
  'Lobelia’s a donkey. She carries the melons. Twelve heavy, big green ones!',
  'Wellesley’s a mule. He has pillows, so light. He watches a bubble to help him walk right.',
  'The road goes up, up. It’s so hard for her now! One melon rolls off. {name} catches it! Wow!',
  '“Could you take one?” Lobelia asks on the road. “Not my load! Not my load! It’s not MY load!”',
  '“My bubble would tip if I did,” says Wellesley. “No!” He could take just one. But he won’t, though.',
  'The hill is so steep now. She’s tired. She sways. “Please help her!” says {name}. But Wellesley looks away.',
  '“Not my load! Not my load! Not on this road!” One more melon rolls off. {name} grabs it! Whoa!',
  'Lobelia’s legs wobble. She sits on the ground. PLONK! She can’t go on now. She doesn’t make a sound.',
  'So who takes the melons? Mrs Melonby knows! She puts them on Wellesley! Oh my! On they go!',
  'She puts sleepy Lobelia on top of him too! Snore! Oh, Wellesley, what will you do?',
  '“ALL my load! ALL my load! All on this road!” Wellesley puffs up the hill. It’s so hard, and so slow!',
  '“I could have helped her with one melon,” he said. “Then I’d have just one. Now I have ALL instead!”',
  'They get to the top. It’s the market! Hooray! They sell all the pillows and melons that day.',
  'Then Mrs Melonby buys a big pot. She buys lots of turnips. That’s heavy! A lot!',
  '“I’ll take half,” says Wellesley. Nobody asked! “We’ll each carry some, and we’ll get home so fast!”',
  'The pot’s on Lobelia. The turnips on him. “OUR load!” they both say, and they give a big grin.',
  'They walk down the hill now. They’re all side by side. They share one last melon with {name}. Open wide!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Off to Crater Hill Market, the moon going down! {name} and Mrs Melonby are leaving the town.',
  'Lobelia the donkey has melons, twelve green and round. Her back sags so low that it nearly touches the ground.',
  'Wellesley the mule carries pillows, so light, with a glass bubble on top that must always sit right.',
  'The road goes up steeply. Poor Lobelia says, “Phew!” A melon rolls backwards. {name} grabs it. Woo-hoo!',
  '“Could you carry one melon, if it’s no bother?” “Not my load! Not my load! Not one bit on Crater Road!”',
  '“One melon would tip it,” says Wellesley, “you see? My bubble must sit in the middle for me.”',
  'The hill becomes steeper. Lobelia wobbles and sways. “Please help her!” {name} calls in the loudest of ways.',
  '“Not my load! Not my load! Not one bit on Crater Road!” Then off rolls a melon, and {name} grabs it. Whoa!',
  'Lobelia’s knees go all wibbly. She sits down. PLONK! Her ears flop, her tail flops, her hooves go ker-clonk.',
  'Mrs Melonby looks at the melons. Then, slow, she moves every one onto Wellesley. Oh no!',
  'And next, sleepy Lobelia goes up on the top! The bubble zooms sideways and will not stop.',
  '“ALL my load! ALL my load! All of it on Crater Road!” groans Wellesley, wobbling uphill.',
  '“If I had just taken one melon,” he sighs, “I would only have one.” He blinks his big eyes.',
  'At last, at the top, there’s the market, hooray! They sell all the melons and pillows away.',
  'Mrs Melonby buys a big pot made of tin, and a sack of fat turnips to cook supper in.',
  'Then Wellesley speaks up, before anyone asks: “I’ll carry half, please. We can share all the tasks.”',
  'The pot goes on Lobelia, the turnips on him. The bubble slides into the middle. “OUR load!”',
  'Then down the hill, homeward, they trot side by side, and share the runaway melon with {name}, open wide!',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Off to Crater Hill Market, the moon going down! {name} and Mrs Melonby set off from the town, with a donkey, a mule, and a long dusty road.',
  'Lobelia the donkey has melons, twelve green and round. They are heavy as boulders. Her back sags toward the ground. She is gentle and kind, and she never complains.',
  'Wellesley the mule carries pillows, so light, with a glass bubble level that must sit just right. “In the middle,” he says, and he polishes it. “Perfect.”',
  'The road goes up steeply. Poor Lobelia says, “Phew!” A melon rolls backwards. {name} grabs it. Woo-hoo! {name} puts it back gently on top of the pile.',
  'Lobelia whispers so softly, “Could you carry one, if it is no bother?” Wellesley lifts his nose. “Not my load! Not my load! Not one bit on Crater Road!”',
  '“One melon would tip it,” says Wellesley, “you see? My bubble must sit in the middle for me. A mule with a wonky bubble? Unthinkable!”',
  'The hill becomes steeper. Lobelia wobbles and sways. “Wellesley, please help her!” {name} calls in the loudest of ways, so the birds on the hedge all look round.',
  '“Not my load! Not my load! Not one bit on Crater Road!” Then off rolls a melon, and {name} grabs it. Whoa! Wellesley polishes his bubble again.',
  'Lobelia’s knees go all wibbly. She sits down. PLONK! Her ears flop, her tail flops, her hooves go ker-clonk. “I can’t take one more step,” she says.',
  'Mrs Melonby looks at the melons. She looks at the mule. Then, slowly and calmly, she moves every one onto Wellesley’s back. Every. Single. One.',
  'And next, sleepy Lobelia goes up on the top, on the soft pile of pillows. The bubble zooms sideways and will not stop. Lobelia starts to snore.',
  '“ALL my load! ALL my load! All of it on Crater Road!” groans Wellesley, wobbling and puffing uphill, one slow, crooked step at a time.',
  '“If I had just taken one melon,” he sighs, “I would only have one.” He blinks his big eyes. “That was not very clever of me, was it, {name}?”',
  'At last, at the top, there’s the market, hooray! They sell all the melons and pillows away. Lobelia wakes up, rested and smiling, and stretches her legs.',
  'Mrs Melonby buys a big pot made of tin, and a sack of fat turnips to cook supper in. It’s a very heavy load to carry home.',
  'Then Wellesley speaks up, before anyone asks: “I’ll carry half, please. We can share all the tasks.” And Lobelia says clearly, “Yes, please. Half each.”',
  'The pot goes on Lobelia, the turnips on him. The bubble slides gently… right into the middle! “OUR load! OUR load! Both of us on Crater Road!”',
  'Then down the hill, homeward, they trot side by side, and share the runaway melon with {name}, juicy and wide. Two even loads are lighter than one.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Off to Crater Hill Market, the moon going down! {name} and Mrs Melonby set off from the town, with a donkey, a mule, and a long dusty road that twists up the hill like a ribbon.',
  'Lobelia the donkey has melons, twelve green and round. They are heavy as boulders. Her back sags toward the ground. She is gentle and kind, and she never complains, not even a little.',
  'Wellesley the mule carries pillows, so light, with a glass bubble level that must sit just right. “In the middle,” he says, and he polishes it with his tail. “Perfect, as usual.”',
  'The road goes up steeply. Poor Lobelia says, “Phew!” A melon rolls backwards. {name} grabs it. Woo-hoo! {name} puts it back gently on top of the pile, and Lobelia gives a tired smile.',
  'Lobelia whispers so softly, “Could you carry just one, if it is no bother?” Wellesley pretends not to hear, then lifts his nose. “Not my load! Not my load! Not one bit on Crater Road!”',
  '“One melon would tip it,” says Wellesley, “you see? My bubble must sit in the middle for me. A mule with a wonky bubble? Unthinkable! Everyone at the market would talk.”',
  'The hill becomes steeper. Lobelia wobbles and sways. “Wellesley, please help her!” {name} calls in the loudest of ways, so loud that the birds on the hedge all turn round to look.',
  '“Not my load! Not my load! Not one bit on Crater Road!” Then off rolls a melon, and {name} grabs it. Whoa! Wellesley just polishes his bubble again, humming to himself.',
  'Lobelia’s knees go all wibbly. She sits down. PLONK! Her ears flop, her tail flops, her hooves go ker-clonk. “I’m sorry,” she says, “but I can’t take one more step.”',
  'Mrs Melonby looks at the melons. She looks at the mule. Then, slowly and calmly, without a word, she moves every one onto Wellesley’s back, on top of the pillows. Every. Single. One.',
  'And next, sleepy Lobelia goes up on the top, snuggled into the soft pillows. The bubble zooms sideways and will not stop. Lobelia closes her eyes and starts to snore. Hee-zzz. Haw-zzz.',
  '“ALL my load! ALL my load! All of it on Crater Road!” groans Wellesley, wobbling and puffing uphill, one slow, crooked step at a time, with a donkey snoring in his ear.',
  '“If I had just taken one melon,” he sighs, “I would only have one.” He blinks his big eyes. “Instead I have twelve melons and a donkey. Not very clever, was it, {name}?”',
  'At last, at the top, there’s the market, hooray! They sell all the melons and pillows away. Lobelia wakes up, rested and smiling, and says a polite thank you to Wellesley.',
  'Mrs Melonby buys a big pot made of tin, and a sack of fat turnips to cook supper in. It’s a very heavy load to carry home, much too heavy for one.',
  'Then Wellesley speaks up, before anyone asks: “I’ll carry half, please. We can share all the tasks.” And Lobelia says clearly, not one bit softly, “Yes, please. Half each.”',
  'The pot goes on Lobelia, the turnips on him. The bubble slides gently… right into the middle! Wellesley gasps. “OUR load! OUR load! Both of us on Crater Road!”',
  'Then down the hill, homeward, they trot side by side, and share the runaway melon with {name}, juicy and wide. Two even loads, it turns out, are much lighter than one big one.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'Off to Crater Hill Market, the moon going down! {name} and Mrs Melonby set off from the town, with a donkey, a mule, and a long dusty road that twists up the hill like a ribbon, all the way to the stalls.',
  'Lobelia the donkey has melons, twelve green and round. They are heavy as boulders. Her back sags toward the ground. She is gentle and kind, and she never complains, because asking for help makes her feel shy.',
  'Wellesley the mule carries pillows, so light, with a glass bubble level that must sit just right. “In the middle,” he says, and he polishes it with the tip of his tail. “Perfectly balanced, as usual. Splendid.”',
  'The road goes up steeply. Poor Lobelia says, “Phew!” A melon rolls backwards. {name} grabs it. Woo-hoo! {name} puts it back gently on top of the pile. Lobelia gives a tired, grateful smile, her long ears drooping low.',
  'Lobelia whispers so softly, “Could you carry just one, if it is no bother?” Wellesley pretends not to hear, though he heard perfectly well. Then he lifts his nose. “Not my load! Not my load! Not one bit on Crater Road!”',
  '“One melon would tip it,” says Wellesley, “you see? My bubble must sit in the middle for me. A mule with a wonky bubble? Unthinkable! Everyone at the market would talk about it for weeks.”',
  'The hill becomes steeper. Lobelia wobbles and sways. “Wellesley, please help her!” {name} calls in the loudest of ways, so loud that the birds on the hedge all turn round to look, and one of them drops its worm.',
  '“Not my load! Not my load! Not one bit on Crater Road!” Then off rolls a melon, and {name} grabs it. Whoa! Wellesley just polishes his bubble again, humming to himself and admiring his perfectly balanced pillows.',
  'Lobelia’s knees go all wibbly. She sits down. PLONK! Her ears flop, her tail flops, her hooves go ker-clonk. “I’m sorry,” she says in a very small voice, “but I really can’t take one more step.”',
  'Mrs Melonby looks at the melons. She looks at the mule. Then, slowly and calmly, without saying a word, she moves every one onto Wellesley’s back, on top of his precious pillows. Every. Single. One. Plonk, plonk, plonk.',
  'And next, sleepy Lobelia goes up on the top, snuggled into the soft pillows like a queen on a throne. The bubble zooms sideways and will not stop. Lobelia closes her eyes and starts to snore. Hee-zzz. Haw-zzz.',
  '“ALL my load! ALL my load! All of it on Crater Road!” groans Wellesley, wobbling and puffing uphill, one slow, crooked step at a time, with twelve melons on his back and a donkey snoring in his ear.',
  '“If I had just taken one melon,” he sighs, “I would only have one.” He blinks his big eyes. “Instead I have twelve melons, a pile of pillows and a donkey. That was not very clever, was it, {name}?”',
  'At last, at the top, there’s the market, hooray! They sell all the melons and pillows away. Lobelia wakes up, rested and smiling, stretches her legs, and says a polite thank you to Wellesley, who goes rather pink.',
  'Mrs Melonby buys a big pot made of tin, and a sack of fat turnips to cook supper in. It’s a very heavy load to carry home, much too heavy for one animal, even a strong and splendid mule.',
  'Then Wellesley speaks up, before anyone asks: “I’ll carry half, please. We can share all the tasks.” And Lobelia says clearly, not one bit softly, “Yes, please. Half each. And next time, I will ask out loud.”',
  'The pot goes on Lobelia, the turnips on him. The bubble slides gently… slowly… right into the middle! Wellesley gasps with delight. “Look, {name}! Perfectly balanced! OUR load! OUR load! Both of us on Crater Road!”',
  'Then down the hill, homeward, they trot side by side, and share the runaway melon with {name}, juicy and wide. Two even loads, it turns out, are much lighter than one enormous one. Wellesley hums the whole way home.',
];

export default {
  id: 'not-my-load-said-wellesley-hitchcombe',
  title: 'Not My Load, Said Wellesley Hitchcombe (Wobble, Wobble!)',
  mood: 'daytime',
  genre: 'fablesTogether',
  voice: 'rhyme-chant',
  touches: ['shout-along', 'grumpy-heart'],
  source: { tale: 'The Ass and the Mule', origin: "Aesop's Fables (Townsend no. 52)" },
  blurb:
    'Wellesley the mule won’t carry ONE melon for tired Lobelia, because it would tip the little bubble on his saddle. So guess who ends up carrying all twelve, plus a snoring donkey? Shout “Not my load!” with {name} all the way up Crater Road.',
  lesson:
    'When a friend asks you to share a heavy load, help: if you don’t, you might end up carrying all of it.',
  artStyle:
    'Warm, chunky cut-paper collage with crayon scribble texture, on a winding dusty road that zigzags up Crater Hill under a pale morning moon, with pebbly craters, gorse bushes and a little market of striped stalls at the top. Palette of sandy ochre, melon green, dusty pink and soft lilac sky. Wellesley Hitchcombe is a tall, glossy chestnut mule with a neat cream muzzle, a striped saddle blanket, and a small brass spirit level with a green glass bubble strapped to the top of his load; the bubble is drawn big enough to see on every page, and it slides wildly when he is overloaded. Lobelia Hollowhoof is a small grey donkey with a white tummy, very long eyelashes, a daisy tucked behind one ear and twelve striped green melons in rope nets. Mrs Melonby is a round, cheerful pedlar in a sun hat with a turnip on the brim and a green apron. One melon has a little crayon smiley face drawn on it and keeps rolling away on every page it appears.',
  scenes: [
    'Dawn at the foot of Crater Hill: the child and Mrs Melonby setting off with a grey donkey and a chestnut mule, a pale moon going down.',
    'Lobelia the donkey loaded with twelve striped melons, her back sagging, her eyelashes brave.',
    'Wellesley the mule with a tall, fluffy stack of pillows and a brass bubble level on top, polishing it with his tail.',
    'The road turns steep; the smiley-faced melon rolls backwards and the child dives to catch it.',
    'Lobelia whispering a question; Wellesley with his nose in the air, mid-“Not my load!”',
    'Close-up of the bubble sitting perfectly in the middle, Wellesley looking smug.',
    'The child calling out with cupped hands; birds on a hedge all turning to look.',
    'The smiley melon rolling again, the child catching it, Wellesley polishing his bubble and humming.',
    'Lobelia sitting flat in the dust with her ears, tail and hooves all flopped out.',
    'Mrs Melonby calmly stacking melon after melon onto Wellesley’s pillows; his eyes growing wider.',
    'Lobelia asleep on top of the whole tower like a queen; the bubble zooming off to one end.',
    'Wellesley wobbling uphill under a teetering tower of melons, pillows and a snoring donkey.',
    'Wellesley stopping to sigh, the child beside him, a thought bubble showing just one melon.',
    'The striped stalls of Crater Hill Market; melons and pillows being sold; Lobelia stretching, wide awake.',
    'Mrs Melonby holding up a huge tin pot and a bulging sack of turnips.',
    'Wellesley stepping forward before anyone asks, Lobelia nodding clearly.',
    'Pot on Lobelia, turnips on Wellesley, and the green bubble right in the middle; both cheering.',
    'Trotting home downhill side by side at sunset, sharing the smiley melon in juicy slices with the child.',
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
      ask: 'How should {name} help tired Lobelia: sing a marching song, or give her a pat?',
      options: [
        {
          icon: '🥁',
          label: 'Sing a marching song',
          line: '{name} sings a marching song for Lobelia. Left, right, left!',
        },
        {
          icon: '🤚',
          label: 'Give her a pat',
          line: '{name} pats Lobelia’s soft neck and whispers, “Nearly there.”',
        },
      ],
    },
    {
      afterPage: 11,
      ask: 'What should {name} do for snoring Lobelia: tuck in a pillow, or hum a lullaby?',
      options: [
        {
          icon: '🛏️',
          label: 'Tuck in a pillow',
          line: '{name} tucks a pillow under Lobelia’s chin. Snore!',
        },
        {
          icon: '🎵',
          label: 'Hum a lullaby',
          line: '{name} hums Lobelia a little lullaby. Snore!',
        },
      ],
    },
  ],
} satisfies StarterStory;
