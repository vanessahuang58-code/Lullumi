import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Sir Cinderwick, {name}!',
  'Rule one: NEW things!',
  'Rule two: never bored!',
  'Rain. BORING!',
  'Knock, knock. Swap?',
  'Rug for trumpet. Toot!',
  'Kettle for top. Spin!',
  'Glimmett for lamp?',
  'We’re next!',
  'Shh, {name}.',
  'Who reads stories?',
  'Cold. Quiet.',
  'Run, Sir Cinderwick!',
  'Swap back, please!',
  'Sorry, friends.',
  'Shadow puppets!',
  'Never swap a friend.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'This is Sir Cinderwick. He’s a dragon. {name} came to see him today. Here are the rules about dragons.',
  'Rule one: dragons love NEW things. They like shiny things and squeaky things. But not old things!',
  'Rule two: a dragon must NEVER be bored. Bored means you have nothing fun to do. Puff, puff!',
  'But it rains all week, so he can’t go out. Drum, drum goes his tail. “I’m BORED!”',
  'Knock, knock! Here’s Mister Swapsalot the emu with a cart. “Give me old things, and I’ll give you new things!”',
  'Sir Cinderwick gives him his old rug. He gets a new trumpet. Toot! But soon he’s bored again.',
  'He gives away his kettle, and he gets a spinning top. Soon he’s bored again. And now he can’t make tea!',
  'Glimmett is an old glow-worm. He lights up the cave. Sir Cinderwick gives HIM away, for a new lamp!',
  'Two little salamanders live there too. “He gave Glimmett away!” they say. “We’re next!” So they pack their bags.',
  '{name} sees them sneak out. “Shh!” they say. “He gives his friends away!” They’re so sad.',
  '“Sir Cinderwick,” says {name}, “who will read you a story tonight?” Glimmett always did that.',
  'A lamp can’t read. It’s cold and quiet in the cave. He misses his friend. “Oh no,” he says.',
  'He runs out in the rain to find Glimmett. Dragons don’t like rain! It puts out his fire. Fizzle!',
  '“Please give him back!” he says. “Glimmett isn’t a thing. He’s my friend!” So Mister Swapsalot gives him back.',
  '“I’m sorry,” he tells the salamanders. “You’re not things. I’ll never give a friend away.” So they stay!',
  'It’s still raining. But {name} has an idea. They make shadow shapes on the wall! Now nobody is bored.',
  'Here’s the last rule. Dragons like new things. But they never, ever give away a friend.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Here is everything you need to know about dragons. Well, one dragon: Sir Cinderwick. {name} is visiting today.',
  'Rule one: dragons love NEW things. Shiny things. Squeaky things. Things nobody has ever touched. Old things? Yawn.',
  'Rule two: a dragon must NEVER be bored. A bored dragon drums his tail and puffs grey smoke like question marks.',
  'Rule three: it must never rain for a week. Of course, it rains all week. Drum, drum. “BORING!”',
  'Knock, knock! It’s Mister Swapsalot the emu with a creaky cart full of new things. “Swap anything for anything!”',
  'Sir Cinderwick swaps his lumpy old rug for a shiny trumpet. TOOT! Fun for three minutes. “BORING.”',
  'He swaps his singing kettle for a spinning top. Spin, spin… “BORING.” And now there’s no tea.',
  'Then he swaps old Glimmett the glow-worm, who has lit his cave for a hundred years, for a shiny lamp!',
  'Spatter and Kindle the little salamanders whisper, “If he swapped Glimmett, he’ll swap us next!” They pack.',
  '{name} spots them tiptoeing out with tiny suitcases. “Shh!” says Kindle. “Look how he treats his oldest friend.”',
  '{name} asks, “Sir Cinderwick, who will read your bedtime story tonight?” The lamp just plays a tune.',
  'The fire goes out. The cave is cold and quiet. The lamp plays the same tune again. “Oh no.”',
  'Sir Cinderwick runs out into the rain after the cart. Rule four: dragons hate rain. His flame goes fizzle!',
  '“Swap back, please!” he puffs. “Glimmett isn’t a thing. He’s my friend!” Mister Swapsalot smiles and nods.',
  'At home, Sir Cinderwick tells the salamanders, “I’m sorry. You are not things. I’ll never swap a friend.”',
  'The rain keeps falling. {name} has an idea: shadow puppets by Glimmett’s glow! Not boring at all!',
  'So here is the very last rule about dragons: they may love new things, but never, ever swap a friend.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Here is everything you need to know about dragons. Well, about one dragon: Sir Cinderwick of Drizzlecrag Cave, who is as green as a pickle. {name} is visiting the cave today.',
  'Rule one: dragons love NEW things. Shiny things. Squeaky things. Things in boxes that nobody has ever touched. Old things? Dragons yawn at old things.',
  'Rule two: a dragon must NEVER be bored. A bored dragon drums his tail on the floor and puffs little grey clouds of smoke that hang about like question marks.',
  'Rule three: it must never, ever rain for a whole week. Of course, it rains for a whole week. Drum, drum, drum. Puff. “BORING!” says Sir Cinderwick.',
  'Knock, knock! It’s Mister Swapsalot the emu, with a creaky cart piled high with new things. “Swap anything for anything!” he sings. Sir Cinderwick’s eyes light up.',
  'Sir Cinderwick swaps his lumpy old rug for a shiny brass trumpet. TOOT! TOOT! It is fun for exactly three minutes. Then, drum, drum. “BORING.”',
  'He swaps his singing kettle for a spinning top. Spin, spin… wobble… flop. “BORING.” And now there’s no tea, so everyone is a tiny bit grumpy.',
  'Then he swaps old Glimmett the glow-worm, who has lit the cave for a hundred years and reads the bedtime stories, for a shiny new lamp that plays music.',
  'Spatter and Kindle, the little salamanders who keep his fire just right, peep out of the fireplace. “If he swapped Glimmett,” they whisper, “he’ll swap us next!”',
  '{name} spots them tiptoeing out with matchbox suitcases. “Shh!” says Kindle. “Look how he treats his oldest friend. That’s how he’ll treat us.”',
  '{name} asks, “Sir Cinderwick, who will read your bedtime story tonight?” Sir Cinderwick looks at the shiny lamp. It does not read. It just plays its one tune.',
  'Without the salamanders, the fire splutters out. The cave grows cold and quiet. The lamp plays its tune for the forty-seventh time. Sir Cinderwick shivers. “Oh no.”',
  'Sir Cinderwick dashes out into the rain after the creaky cart. Rule four: dragons hate rain. His flame goes fizzle, then hiccup, then a very small puff.',
  '“Swap back, please!” he puffs at Mister Swapsalot. “The trumpet, the top and the lamp, for Glimmett. He isn’t a thing. He’s my friend!” The emu smiles and nods.',
  'At the cave door, Sir Cinderwick kneels down to Spatter and Kindle. “I’m sorry. You are not things. You’re my friends, and I will never swap a friend.” They unpack.',
  'The rain keeps falling. Drum, drum goes the tail. But {name} has an idea: shadow puppets by Glimmett’s glow! A bunny, a bird, a dragon. Not boring at all!',
  'So here is the very last thing you need to know about dragons. They may love new things, but a good dragon never, ever swaps a friend. Not even on a rainy day.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Here is everything you need to know about dragons. Well, about one dragon: Sir Cinderwick of Drizzlecrag Cave, who is as green as a pickle and wears a scarf he never ties. {name} is visiting the cave today.',
  'Rule one: dragons love NEW things. Shiny things. Squeaky things. Things in boxes that nobody has ever touched. Old things? Dragons yawn at old things, very loudly.',
  'Rule two: a dragon must NEVER be bored. A bored dragon drums his tail on the floor and puffs little grey clouds of smoke that hang about in the air like question marks.',
  'Rule three: it must never, ever rain for a whole week. Of course, it rains for a whole week. Drum, drum, drum. Puff, puff. “BORING!” groans Sir Cinderwick, flopping onto his back.',
  'Knock, knock! It’s Mister Swapsalot the emu, with a creaky cart piled high with new things. “Swap anything for anything!” he sings. Sir Cinderwick’s eyes light up like lanterns.',
  'Sir Cinderwick swaps his lumpy old rug for a shiny brass trumpet. TOOT! TOOT! It is fun for exactly three minutes. Then, drum, drum. “BORING.” His toes are cold on the bare stone.',
  'He swaps his singing kettle for a spinning top. Spin, spin… wobble… flop. “BORING.” And now there’s no tea in Drizzlecrag Cave, so everyone is a tiny bit grumpy.',
  'Then he swaps old Glimmett the glow-worm, who has lit the cave for a hundred years and reads all the bedtime stories, for a shiny new lamp that plays music. Glimmett goes without a word.',
  'Spatter and Kindle, the little salamanders who keep his fire just right, peep out of the fireplace. “If he swapped Glimmett,” they whisper, “he’ll swap us next!” They start to pack.',
  '{name} spots them tiptoeing out with matchbox suitcases. “Shh!” says Kindle. “Look how he treats his oldest friend. That’s exactly how he’ll treat us.”',
  '{name} asks, “Sir Cinderwick, who will read your bedtime story tonight?” Sir Cinderwick looks at the shiny lamp. It does not read. It just plays its one tinkly tune.',
  'Without the salamanders, the fire splutters out. The cave grows cold and quiet. The lamp plays its tune for the forty-seventh time. Sir Cinderwick shivers. “Oh no. Oh dear. Oh no.”',
  'Sir Cinderwick dashes out into the pouring rain after the creaky cart. Rule four: dragons hate rain. His flame goes fizzle, then hiccup, then one very small, soggy puff.',
  '“Swap back, please!” he puffs at Mister Swapsalot. “The trumpet, the top and the lamp, for Glimmett. He isn’t a thing. He’s my friend!” The emu smiles and hands back the kettle too.',
  'At the cave door, Sir Cinderwick kneels down to Spatter and Kindle. “I’m sorry. You are not things. You’re my friends, and I will never swap a friend again.” Slowly, they unpack.',
  'The rain keeps falling. Drum, drum goes the tail. But {name} has an idea: shadow puppets by Glimmett’s glow! A bunny, a bird, a wobbly dragon. Not boring at all!',
  'So here is the very last thing you need to know about dragons. They may love new things, but a good dragon never, ever swaps a friend. Not even on the rainiest day.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'Here is everything you need to know about dragons. Well, about one dragon: Sir Cinderwick of Drizzlecrag Cave, who is as green as a pickle and wears a long striped scarf that he never ties. {name} is visiting the cave today.',
  'Rule one: dragons love NEW things. Shiny things. Squeaky things. Things in boxes with crinkly paper and ribbons that nobody has ever touched. Old things? Dragons yawn at old things, very loudly, with smoke.',
  'Rule two: a dragon must NEVER be bored. A bored dragon drums his tail on the floor and puffs little grey clouds of smoke that hang about in the air like question marks, bumping into everyone.',
  'Rule three: it must never, ever rain for a whole week. Of course, it rains for a whole week. Drum, drum, drum. Puff, puff. “BORING!” groans Sir Cinderwick, flopping onto his back with his legs in the air.',
  'Knock, knock! It’s Mister Swapsalot the emu, with a creaky cart piled high with new things and a bell that goes clank. “Swap anything for anything!” he sings. Sir Cinderwick’s eyes light up like lanterns.',
  'Sir Cinderwick swaps his lumpy old rug for a shiny brass trumpet. TOOT! TOOT! It is fun for exactly three minutes. Then, drum, drum. “BORING.” And without the rug, his toes are cold on the bare stone.',
  'Next he swaps his singing kettle, which whistles a little tune at teatime, for a spinning top. Spin, spin… wobble… flop. “BORING.” And now there’s no tea in Drizzlecrag Cave, so everybody, even the spiders, is a tiny bit grumpy.',
  'Then he swaps old Glimmett the glow-worm, who has lit the cave for a hundred years and reads all the bedtime stories, for a shiny new lamp that plays music. Glimmett leaves without a single word.',
  'Spatter and Kindle, the little salamanders who keep his fire exactly right, peep out of the fireplace. “If he swapped Glimmett, his oldest friend,” they whisper, “he’ll swap us next!” They begin to pack.',
  '{name} spots them tiptoeing out with matchbox suitcases. “Shh!” says Kindle. “Look at how he treats his oldest friend. That’s exactly how he’ll treat us, sooner or later. We’re off.”',
  '{name} asks, “Sir Cinderwick, who will read your bedtime story tonight?” Sir Cinderwick looks at the shiny lamp. It does not read. It does not hug. It does not glow softly. It just plays its one tinkly tune.',
  'Without the salamanders, the fire splutters out. The cave grows cold and dark and quiet. The lamp plays its tune for the forty-seventh time. Sir Cinderwick shivers in his scarf. “Oh no. Oh dear. Oh no.”',
  'Sir Cinderwick dashes out into the pouring rain after the creaky cart. Rule four: dragons hate rain. His proud flame goes fizzle, then hiccup, then one very small, very soggy puff, like a damp birthday candle.',
  '“Swap back, please!” he puffs at Mister Swapsalot. “The trumpet, the top and the lamp, for Glimmett. He isn’t a thing. He’s my friend!” The kind emu smiles and quietly hands back the kettle and the lumpy rug too.',
  'At the cave door, Sir Cinderwick kneels down to Spatter and Kindle. “I’m sorry,” he says. “You are not things. You’re my friends, and I will never, ever swap a friend again.” Slowly, they unpack.',
  'The rain keeps falling. Drum, drum goes the tail. But {name} has an idea: shadow puppets by Glimmett’s glow! A bunny, a bird, a very wobbly dragon. Not boring at all! The kettle sings along.',
  'So here is the very last thing you need to know about dragons. They may love new things, and that’s fine. But a good dragon never, ever swaps a friend. Not even on the rainiest, most boring day.',
];

export default {
  id: 'sir-cinderwick-must-never-be-bored',
  title: 'Sir Cinderwick Must Never Be Bored',
  mood: 'daytime',
  genre: 'fablesTogether',
  voice: 'silly-rules',
  touches: ['grumpy-heart', 'kind-heroes'],
  source: { tale: 'The Master and His Dogs', origin: "Aesop's Fables (Townsend no. 119)" },
  blurb:
    'Rule one: dragons love new things. Rule two: a dragon must never be bored. So when it rains all week, Sir Cinderwick swaps his rug, his kettle and, oops, his oldest friend. His two little salamanders start packing, and only {name} notices.',
  lesson: 'Watch how someone treats their old friends, and treat yours like treasure.',
  artStyle:
    'Cut-paper collage with torn edges, layered textures and little shadows under each piece, on a rainy blue-grey background with pencil raindrops. Palette of pickle green, slate grey, ember orange, rug red, brass yellow and the soft lime glow of the glow-worm. Drizzlecrag Cave is a round, cozy cave on a craggy hill, with a fireplace, a lumpy patterned rug, a dented singing kettle on a hook and a long curtain of rain at the mouth. Sir Cinderwick is a big, round-bellied dragon as green as a pickle, with small stubby wings, a long drumming tail, droopy eyelids when bored and a long red-and-white striped scarf he never ties; when he is bored, grey smoke puffs drift out of his nose shaped like question marks. Spatter and Kindle are two small orange salamanders with yellow spots, one tall and thin, one short and round, who carry matchbox suitcases. Glimmett is a tiny old glow-worm with spectacles drawn in pencil and a lime-green glowing tail, who holds a storybook bigger than himself. Mister Swapsalot is a tall, gangly emu with a feathery fringe of a tail and a creaky wooden cart piled with new things and a clanky bell. Each rule appears on a little paper banner pinned at the top of its page.',
  scenes: [
    'Drizzlecrag Cave: Sir Cinderwick the pickle-green dragon in his untied striped scarf; the child arriving at the cave mouth; salamanders by the fire and Glimmett glowing on the ceiling.',
    'RULE ONE banner: Sir Cinderwick hugging a pile of shiny new boxes; an old rug and kettle in the corner with sad faces.',
    'RULE TWO banner: Sir Cinderwick drumming his tail, grey question-mark smoke puffs bumping into everybody.',
    'RULE THREE banner: rain pouring past the cave mouth; Sir Cinderwick flopped on his back, legs in the air.',
    'Mister Swapsalot the emu at the cave mouth with a creaky cart of new things and a clanky bell.',
    'Sir Cinderwick blowing a brass trumpet; the old rug rolled onto the cart; his bare toes on cold stone.',
    'A spinning top wobbling and flopping; the kettle on the cart; everyone, even the spiders, looking grumpy.',
    'Glimmett with a tiny suitcase sadly climbing onto the cart; Sir Cinderwick admiring a shiny music lamp.',
    'Spatter and Kindle peeping out of the fireplace, whispering, eyes wide.',
    'The child crouching to meet the two salamanders tiptoeing out with matchbox suitcases.',
    'The child asking a question; Sir Cinderwick staring at the lamp, which plays music notes but holds no book.',
    'A cold, dark cave with a cold, empty fireplace; the lamp’s notes going round and round; Sir Cinderwick shivering in his scarf.',
    'RULE FOUR banner: Sir Cinderwick running through the rain after the cart, his flame fizzling to a soggy puff.',
    'Sir Cinderwick handing back trumpet, top and lamp; Glimmett glowing again in his paw; the emu handing back the kettle.',
    'Sir Cinderwick kneeling at the cave door to the two salamanders; little suitcases being unpacked.',
    'Shadow puppets on the cave wall by Glimmett’s glow: a bunny, a bird and a wobbly dragon; the kettle singing; the child laughing.',
    'THE LAST RULE banner: everyone cozy around a warm fire, Sir Cinderwick on his old rug, Glimmett reading a story, rain outside.',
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
      ask: 'What could Sir Cinderwick do on a rainy day, {name}: build a blanket fort, or play hide and seek?',
      options: [
        {
          icon: '🏰',
          label: 'Blanket fort',
          line: '“A blanket fort?” says {name}. “BORING,” says Sir Cinderwick.',
        },
        {
          icon: '🙈',
          label: 'Hide and seek',
          line: '“Hide and seek?” says {name}. “BORING,” says Sir Cinderwick.',
        },
      ],
    },
    {
      afterPage: 10,
      ask: 'How should {name} talk to Sir Cinderwick: tap his tail gently, or march right up?',
      options: [
        {
          icon: '👆',
          label: 'Tap his tail',
          line: '{name} taps the long green tail, very gently.',
        },
        {
          icon: '🚶',
          label: 'March right up',
          line: '{name} marches right up to the big green dragon.',
        },
      ],
    },
  ],
} satisfies StarterStory;
