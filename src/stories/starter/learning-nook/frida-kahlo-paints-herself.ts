import type { PageTexts, StarterStory } from '../types';

// A Learning Nook book about Frida Kahlo, guided by Braille the axolotl, who
// finds reading hard and is learning to do things her own way: Frida was
// born in 1907 in Coyoacán, Mexico City, in the Blue House (La Casa Azul),
// now a museum about her; as a child she was very ill and one leg stayed
// thinner, and her father encouraged her to swim, cycle and play sports to
// get strong; as a teenager she was badly hurt in a bus accident and spent
// months in bed; her mother had a special easel made, with a mirror above
// the bed, and Frida began painting herself; about a third of her paintings
// are self-portraits; she wore flowers in her hair and long, colourful
// Tehuana dresses, and painted her bold eyebrows proudly; she kept many pets,
// including monkeys, parrots, a little deer and hairless Mexican dogs, and
// put them in paintings; she loved Mexican folk art and bright colours; she
// married the muralist Diego Rivera; in 1939 the Louvre in Paris bought her
// painting The Frame, the first by a Mexican artist; she said she painted
// herself because she was the subject she knew best.
//
// Facts checked against: Museo Frida Kahlo (La Casa Azul); Google Arts &
// Culture, "Faces of Frida"; Centre Pompidou, "The Frame"; Britannica, "Frida
// Kahlo." The accident is told gently, without its details.

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Hi, {name}. I’m Braille. My own way!',
  'A bright blue house!',
  'Swim! Ride! Strong!',
  'Ouch. Rest in bed.',
  'A mirror! Paint!',
  'That’s me! Flowers!',
  'Monkey! Parrot! Deer!',
  'Bright, bright colours!',
  'Famous Frida!',
  'Paint you, {name}!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Hi, {name}. I’m Braille the axolotl. Reading is hard for me, so I find my own way. Let’s meet Frida Kahlo!',
  'Frida grew up in Mexico, in a house with bright blue walls.',
  'When she was little, she got very sick. So she swam and rode a bike to get strong.',
  'When she was older, she was badly hurt and had to stay in bed for a long time.',
  'Her mum put a mirror above the bed. Frida looked up, and started to paint herself!',
  'She painted flowers in her hair, bright dresses and her big, proud eyebrows.',
  'She had lots of pets: monkeys, parrots and a little deer. They went in her paintings too!',
  'She loved the bright colours of Mexico: pink, yellow, green and blue.',
  'Her paintings became famous all over the world!',
  'Frida found her own way to paint. I find my own way to read. Let’s paint you, {name}!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Hi, {name}. I’m Braille the axolotl. Reading is hard for me. The letters wiggle about, so I go slowly and find my own way. Today, let’s meet an artist who found her own way too: Frida Kahlo!',
  'Frida was born in 1907 in Mexico City, in a house with bright blue walls. Everyone called it the Blue House. Today, it’s a museum all about her!',
  'When Frida was six, she got very sick, and one leg stayed thinner than the other. Her papa helped her get strong. She swam, rode a bike and climbed trees!',
  'When Frida was a teenager, she was badly hurt in a bus accident. She had to stay in bed for months and months, and she felt very bored.',
  'So her mother had a special easel made for the bed, and put a mirror above it. Frida looked up at the mirror, and started to paint the person she saw: herself!',
  'Frida painted lots of pictures of herself, called self-portraits. She painted flowers in her hair, bright dresses and her big, proud eyebrows. She painted exactly who she was.',
  'Frida had lots of pets: monkeys, parrots, a little deer and hairless Mexican dogs. They often went into her paintings with her!',
  'Frida loved the bright colours and folk art of Mexico: pink, yellow, green and blue, with fruit, flowers and leaves everywhere.',
  'Frida married a famous painter named Diego Rivera. Her own paintings became famous all over the world, and a big museum in Paris bought one!',
  'Frida found her own way to paint, even lying in bed. I find my own way to read. Let’s look in a mirror and paint a picture of you, {name}!',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Hi, {name}. I’m Braille the axolotl. Reading is hard for me. The letters wiggle about on the page, so I go slowly, trace them with my finger and find my own way. Today, let’s meet an artist who found her own way too: Frida Kahlo!',
  'Frida was born in 1907 in Coyoacán, part of Mexico City, in a house with bright cobalt-blue walls and a garden full of plants. Everyone called it the Blue House, La Casa Azul. Today, it’s a museum all about her!',
  'When Frida was six, she got a sickness called polio, and one leg stayed thinner than the other. Her papa, a photographer, helped her get strong. She swam, rode a bike, played football and climbed trees, which many girls weren’t allowed to do back then!',
  'When Frida was a teenager, she wanted to be a doctor. But she was badly hurt in a bus accident. She had to stay in bed for months and months, and she felt very bored and stuck.',
  'So her mother had a special easel made that fit over the bed, and put a mirror in the canopy above it. Frida looked up at the mirror, picked up her father’s paints, and started to paint the person she saw: herself!',
  'Frida painted lots of pictures of herself, called self-portraits. She once said she painted herself because she was the subject she knew best. She painted flowers in her hair, long, bright dresses and her big, proud eyebrows, exactly as she was.',
  'Frida had lots of pets in the Blue House: spider monkeys, parrots, an eagle, a little deer called Granizo and hairless Mexican dogs. They often went into her paintings, sitting on her shoulders or peeking over them!',
  'Frida loved Mexico. She wore dresses from the Tehuantepec region and painted with the bright colours of Mexican folk art: pink, yellow, green and blue, with fruit, flowers and leaves everywhere.',
  'Frida married a famous painter named Diego Rivera, who made huge paintings on walls. Her own paintings became famous too. In 1939, the Louvre museum in Paris bought one, the first painting by a Mexican artist it ever owned!',
  'Frida found her own way to paint, even lying in bed. I find my own way to read, slowly and with my finger. Different ways still get there. Let’s look in a mirror and paint a picture of you, {name}!',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Hi, {name}. I’m Braille the axolotl. Reading is hard for me. The letters wiggle about on the page, so I go slowly, trace them with my finger and find my own way. Some days that makes me feel cross. Today, let’s meet an artist who found her own way too: Frida Kahlo!',
  'Frida was born in 1907 in Coyoacán, part of Mexico City, in a house with bright cobalt-blue walls and a courtyard garden full of plants. Everyone called it the Blue House, La Casa Azul. She lived there for most of her life, and today it’s a museum all about her!',
  'When Frida was six, she got a sickness called polio, and one leg stayed thinner than the other. Some children teased her. Her papa, a photographer, helped her get strong. She swam, rode a bike, played football and even boxed, which most girls weren’t allowed to do back then!',
  'When Frida was a teenager, she was one of the few girls at a big school and wanted to be a doctor. But she was badly hurt in a bus accident. She had to stay in bed for months and months, and she felt very bored and stuck.',
  'So her mother had a special easel made that fit over the bed, and put a mirror in the canopy above it. Frida looked up at the mirror, picked up her father’s box of paints, and started to paint the person she saw looking back: herself!',
  'Frida painted many pictures of herself, called self-portraits. She once said she painted herself because she was so often alone, and because she was the subject she knew best. She painted flowers in her hair, long, bright dresses and her big, proud eyebrows, exactly as she was.',
  'Frida had lots of pets in the Blue House: spider monkeys, parrots, an eagle, a little deer called Granizo and hairless Mexican dogs called Xoloitzcuintli. They often went into her paintings, sitting on her shoulders or peeking over them!',
  'Frida was proud of Mexico. She wore long dresses from the Tehuantepec region, braided ribbons into her hair, and painted with the bright colours of Mexican folk art: pink, yellow, green and blue, with fruit, flowers and leaves everywhere.',
  'Frida married a famous painter named Diego Rivera, who made huge murals on walls. Her own paintings became famous too. In 1939, the Louvre museum in Paris bought her painting The Frame, the first painting by a Mexican artist it ever owned!',
  'Frida found her own way to paint, even lying in bed, and she painted who she really was. I find my own way to read, slowly and with my finger. Different ways still get there. Let’s look in a mirror and paint a picture of you, {name}!',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'Hi, {name}. I’m Braille the axolotl. Reading is hard for me. The letters wiggle about on the page, so I go slowly, trace them with my finger and find my own way. Some days that makes me feel cross, or like everyone else is faster. Today, let’s meet an artist who found her own way too, and turned it into something amazing: Frida Kahlo!',
  'Frida was born in 1907 in Coyoacán, part of Mexico City, in a house with bright cobalt-blue walls and a courtyard garden full of plants. Everyone called it the Blue House, La Casa Azul. She lived there for most of her life, and today it’s a museum all about her, full of her paints, dresses and things she loved.',
  'When Frida was six, she got a sickness called polio, and one leg stayed thinner than the other. Some children teased her. Her papa, a photographer, helped her get strong. She swam, rode a bike, played football and even boxed, which most girls weren’t allowed to do back then! She learned early that she didn’t have to do things the expected way.',
  'When Frida was a teenager, she was one of only a few girls at a big school in Mexico City and wanted to be a doctor. But she was badly hurt in a bus accident. She had to stay in bed for months and months, and she felt very bored and stuck. Her body would hurt for the rest of her life.',
  'So her mother had a special easel made that fit over the bed, and put a mirror in the canopy above it. Frida looked up at the mirror, picked up her father’s box of paints, and started to paint the person she saw looking back: herself! Painting became the way she said what she felt.',
  'Frida painted many pictures of herself, called self-portraits, about a third of all her paintings. She once said she painted herself because she was so often alone, and because she was the subject she knew best. She painted flowers in her hair, long, bright dresses and her big, proud eyebrows, exactly as she was, not trying to look like anyone else.',
  'Frida had lots of pets in the Blue House: spider monkeys, parrots, an eagle, a little deer called Granizo and hairless Mexican dogs called Xoloitzcuintli, an ancient breed. They often went into her paintings, sitting on her shoulders or peeking over them, like a family portrait!',
  'Frida was proud of Mexico and its history. She wore long dresses from the Tehuantepec region, braided ribbons into her hair, and painted with the bright colours of Mexican folk art: pink, yellow, green and blue, with fruit, flowers, leaves and little painted frames.',
  'Frida married a famous painter named Diego Rivera, who made huge murals on walls about Mexico’s people. Her own paintings became famous too. In 1939, the Louvre museum in Paris bought her painting The Frame, the first painting by a Mexican artist it ever owned! Now she’s one of the most famous artists in the world.',
  'Frida found her own way to paint, even lying in bed, and she painted who she really was. I find my own way to read, slowly and with my finger. Different ways still get there, and sometimes they make something nobody else could. Let’s look in a mirror and paint a picture of you, {name}!',
];

export default {
  id: 'frida-kahlo-paints-herself',
  title: 'Frida Kahlo Paints Herself',
  mood: 'daytime',
  genre: 'learnArtists',
  blurb:
    'Braille the axolotl finds reading hard and does it her own way, so she and {name} meet Frida Kahlo, who found her own way to paint: the bright Blue House in Mexico, a mirror above her bed, self-portraits with flowers in her hair, monkeys and parrots, and a painting that went all the way to Paris.',
  lesson:
    'True facts: Frida Kahlo was born in 1907 in Coyoacán, Mexico City, in the Blue House (La Casa Azul), now the Frida Kahlo Museum; polio as a child left one leg thinner, and her father encouraged sports; after a bus accident as a teenager she spent months in bed, and her mother arranged an easel and a mirror above the bed so she could paint; about a third of her paintings are self-portraits, and she said she painted herself because she was often alone and was the subject she knew best; she wore Tehuana dresses and flowers in her hair; she kept monkeys, parrots, a deer named Granizo and Xoloitzcuintli dogs and painted them; she loved Mexican folk art; she married muralist Diego Rivera; in 1939 the Louvre acquired The Frame, its first work by a Mexican artist. Also: there is more than one way to do things.',
  artStyle:
    'Bright, folk-art-inspired picture-book art in watercolour and ink with a gentle nod to Mexican folk painting (never copying Frida’s paintings exactly), in the Lullumi Storybook Galaxy look (Day mode), with a Blue House palette: cobalt blue, bougainvillea pink, marigold orange, cactus green and sunshine yellow, with a little border of painted flowers and leaves. Braille is a pink axolotl with feathery pink gills, a shy smile and a little book she traces with one finger. Frida is shown with warmth and dignity: dark hair braided with flowers and ribbons, bold eyebrows, long colourful dresses. The accident is never shown; only a cosy canopy bed with a mirror and an easel. The pages show the Blue House with its garden, young Frida swimming and cycling, Frida resting in bed, painting in the mirror, self-portraits with flowers, her monkeys, parrots and little deer, Mexican folk colours, a painting arriving at a grand museum in Paris, and Braille and the child painting self-portraits in a mirror.',
  scenes: [
    'Braille the axolotl tracing the letters of a book slowly with one finger; the child sitting beside her, smiling.',
    'The bright cobalt-blue Blue House in Mexico City, with a courtyard garden full of plants and flowers.',
    'Young Frida swimming in a pool and riding a bicycle, strong and smiling, her papa cheering.',
    'Teenage Frida resting in a cosy canopy bed, looking bored, books and pillows around her.',
    'Frida lying in bed painting on a special easel, looking up at a mirror in the canopy above her.',
    'Frida painting a self-portrait with flowers in her braided hair and her bold eyebrows, a bright dress.',
    'Frida in the garden with a spider monkey on her shoulder, a parrot, a little deer and a hairless dog.',
    'Bright Mexican folk colours: painted frames, papel-picado-style banners, fruit, flowers and leaves.',
    'One of Frida’s paintings being proudly hung in a grand museum in Paris, people admiring it.',
    'Braille and the child sitting in front of a mirror, each painting a self-portrait full of flowers.',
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
      ask: 'Frida paints in the mirror. What should {name} paint first: a big smile, or a crown of flowers?',
      options: [
        {
          icon: '😊',
          label: 'A big smile',
          line: '{name} paints a big smile in the mirror picture. Frida laughs and paints her own face, just as it is.',
        },
        {
          icon: '🌺',
          label: 'Flower crown',
          line: '{name} paints a crown of flowers. Frida tucks a real flower into her hair and paints her own face, just as it is.',
        },
      ],
    },
    {
      afterPage: 7,
      ask: 'Which of Frida’s pets should {name} paint into the picture: a chatty parrot, or a cheeky monkey?',
      options: [
        {
          icon: '🦜',
          label: 'Chatty parrot',
          line: '{name} paints a chatty green parrot. Now it needs more colour, lots more colour!',
        },
        {
          icon: '🐒',
          label: 'Cheeky monkey',
          line: '{name} paints a cheeky monkey peeking over a shoulder. Now it needs more colour, lots more colour!',
        },
      ],
    },
  ],
  voice: 'wry-first-person',
  touches: ['draw-your-way', 'you-can-be', 'talks-to-reader'],
} satisfies StarterStory;
