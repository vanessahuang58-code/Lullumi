import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'So hot!',
  'Open the fridge!',
  'Snow!',
  'A kitchen snowman!',
  'Snow on the street!',
  'Wheee! Sled!',
  'Brrr, flowers!',
  'Too much snow!',
  'Look! A cloud!',
  'A lost cloud.',
  'Home you go!',
  'A snowflake, {name}!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'It’s a very hot summer day. {name}, Lumi and Dream are so hot!',
  '{name} opens the fridge to get a cold drink. Snow comes out!',
  'It snows and snows, all over the kitchen!',
  'The friends make a snowman. It sits at the kitchen table!',
  'The snow blows out the door. Now it’s snowing on the street!',
  'Everyone goes sledding in their swimsuits! Wheee!',
  'But it’s too cold for the flowers. They shiver. The bees can’t fly.',
  'The snow gets higher and higher. Now it’s up to the windows!',
  '{name} looks in the fridge. A little cloud is sitting in there! It’s making the snow!',
  'The cloud is lost. It lives up on the mountain, where it’s cold. But it got too hot, so it hid in the fridge!',
  'The friends carry it all the way back home to the mountain.',
  'The snow melts. But each day, there’s one snowflake on the butter!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'It’s so hot that even the ice cream is sweating. {name}, Lumi and Dream feel melty.',
  '{name} opens the fridge for lemonade. A snowflake floats out. Then another!',
  'Soon it’s snowing all over the kitchen! Icicles hang from the tap.',
  'They build a snowman at the kitchen table. Lumi gives it a carrot nose.',
  'The snow blows out the door. Neighbors in swimsuits make snow angels!',
  'The whole street is white. Everyone sleds down the garden slide. Wheee!',
  'But the flowers shiver. The bees can’t fly. The ice cream van is frozen solid!',
  'The snow is piling up to the windows! The fridge door won’t even shut!',
  '{name} looks inside. On the freezer shelf sits a little cloud with a sniffly face!',
  'The cloud got blown off the mountain in the heat. It hid in the coldest place!',
  'They carry it back up the mountain, where it joins the other clouds. Hooray!',
  'The snow melts into splashy puddles. And every morning, a snowflake sits on the butter.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'It’s the hottest day of the summer. It’s so hot that even the ice cream is sweating. {name}, Lumi the fox and Dream the bunny lie on the kitchen floor, feeling melty.',
  '{name} opens the fridge to get some cold lemonade. And a single snowflake drifts out. Then another. Then a whole flurry of them, twirling in the air.',
  'Soon it’s snowing all over the kitchen! Snow covers the table, the chairs and the cat. Icicles hang from the tap like silver fingers.',
  'They build a snowman right there at the kitchen table. Lumi gives it a carrot nose, and Dream gives it a tea towel for a scarf.',
  'Then the snow blows out of the back door and into the street. The neighbors come out in their swimsuits and sunglasses and make snow angels on the hot pavement.',
  'Soon the whole street is white. Everyone sleds down the garden slide on trays. The mail carrier throws snowballs. It’s the strangest summer day ever.',
  'But then things go wrong. The flowers shiver in their beds. The bees can’t fly in the cold. And the ice cream van is frozen solid, its music going very slow.',
  'The snow piles up higher and higher, right up to the windows! They try to shut the fridge door, but the snow just pushes it open again. Whoosh!',
  'Then {name} notices where the snow is coming from. On the freezer shelf, next to the peas, sits a small fluffy cloud with a sniffly little face, snowing as it cries.',
  '“I got blown off my mountain by the hot wind,” sniffs the cloud. “I was melting, so I hid in the coldest place I could find. Now I can’t find my way home.”',
  'So they put the little cloud in a cool box with ice packs and carry it all the way up the mountain. It floats up to join its cloud family and snows a sparkly thank-you.',
  'Back home, the snow melts into cool, splashy puddles, and the whole street has a water fight. The fridge is normal again. But every morning, there’s one perfect snowflake on the butter.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'It’s the hottest day of the whole summer. It’s so hot that even the ice cream is sweating and the dog is lying in the paddling pool. {name}, Lumi the fox and Dream the bunny lie on the cool kitchen floor, feeling melty.',
  '{name} opens the fridge to get some cold lemonade. And a single snowflake drifts out. Then another. Then a whole flurry of them, twirling and sparkling in the hot kitchen air.',
  'Soon it’s snowing all over the kitchen! Snow covers the table, the chairs, the fruit bowl and the very surprised cat. Icicles hang from the tap like long silver fingers.',
  'They build a snowman right there at the kitchen table, with a saucepan for a hat. Lumi gives it a carrot nose, and Dream gives it a stripy tea towel for a scarf.',
  'Then the snow blows out of the back door and into the street. The neighbors come out in their swimsuits and sunglasses and make snow angels on the hot pavement, laughing.',
  'Soon the whole street is white. Everyone sleds down the garden slide on trays and lids. The mail carrier starts a snowball fight. It’s the strangest summer day anybody can remember.',
  'But then things start to go wrong. The flowers shiver in their beds. The bees can’t fly in the cold air. And the ice cream van is frozen solid, its jingly music going very, very slowly.',
  'The snow piles up higher and higher, right up to the windowsills! They push and push to shut the fridge door, but the snow just pushes it open again. Whoosh! More snowflakes pour out.',
  'Then {name} notices exactly where the snow is coming from. On the freezer shelf, tucked next to the frozen peas, sits a small fluffy cloud with a sniffly little face. Every time it sniffs, it snows.',
  '“I got blown off my mountain by the hot wind,” sniffs the little cloud. “I was starting to melt, so I hid in the coldest place I could find. And now I don’t know how to get home.”',
  'So they put the little cloud in a cool box with ice packs and carry it all the way up the tall mountain at the edge of town. At the top, it floats up to join its cloud family and snows a sparkly thank-you.',
  'Back home, all the snow melts into cool, splashy puddles, and the whole street has a giant water fight. The fridge is perfectly normal again. But every morning, there’s one perfect snowflake on the butter.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'It’s the hottest day of the whole summer, the kind of day when the pavement shimmers. It’s so hot that even the ice cream is sweating and the dog is lying in the paddling pool with a sigh. {name}, Lumi the fox and Dream the bunny lie on the cool kitchen floor, feeling completely melty.',
  '{name} opens the fridge to get some cold lemonade. And a single snowflake drifts out, slowly, perfectly. Then another. Then a whole flurry of them, twirling and sparkling in the hot kitchen air like glitter in a snow globe.',
  'Soon it’s properly snowing all over the kitchen! Snow covers the table, the chairs, the fruit bowl and the very surprised cat, who sneezes. Icicles hang from the tap like long silver fingers, and the windows frost over in curly patterns.',
  'They build a snowman right there at the kitchen table, with a saucepan for a hat and two blueberries for eyes. Lumi gives it a carrot nose, and Dream gives it a stripy tea towel for a scarf. It looks very pleased with itself.',
  'Then the snow blows out of the back door and into the street. The neighbors come out in their swimsuits, flip-flops and sunglasses, blinking in amazement, and lie down to make snow angels on the hot pavement, laughing their heads off.',
  'Soon the whole street is white. Everyone sleds down the garden slide on trays and saucepan lids. The mail carrier starts an enormous snowball fight. It is, without doubt, the strangest summer day anybody in town can remember.',
  'But then things start to go wrong. The flowers shiver in their beds and fold up their petals. The bees can’t fly in the cold air and huddle together. And the ice cream van is frozen solid, its jingly music going very, very slowly.',
  'The snow piles up higher and higher, right up to the windowsills! They push and push with all their might to shut the fridge door, but the snow just shoves it open again. Whoosh! More snowflakes pour out, faster than ever.',
  'Then {name} notices exactly where the snow is coming from. On the freezer shelf, tucked in next to the frozen peas, sits a small fluffy cloud with a sniffly little face and teary eyes. Every time it sniffs, it snows.',
  '“I got blown off my mountain by the hot wind,” sniffs the little cloud in a soft, chilly voice. “I was starting to melt, so I hid in the coldest place I could find. And now I don’t know how to get back home.”',
  'So they gently put the little cloud in a cool box full of ice packs and carry it all the way up the tall mountain at the edge of town, taking turns. At the very top, it floats up to join its cloud family and snows a sparkly thank-you over everyone.',
  'Back home, all the snow melts into cool, splashy puddles, and the whole street has a giant water fight to celebrate. The fridge is perfectly normal again. But every single morning, there’s one perfect snowflake sitting on the butter.',
];

export default {
  id: 'fridge-that-snowed',
  title: 'The Fridge That Snowed',
  mood: 'daytime',
  genre: 'funny',
  blurb:
    'On the hottest day of summer, you open the fridge for lemonade and out comes snow! Soon the kitchen, the street and the whole town are white, and the snow just won’t stop.',
  lesson:
    'When something strange keeps happening, look for who might need help: even a snowstorm can be a little lost cloud.',
  artStyle:
    'Topsy-turvy, fever-dream comic picture-book art with impossible contrasts and rich frosty textures: a sweltering summer kitchen with sweating ice cream, snow swirling out of an open fridge, icicles on the tap and frosted windows, a snowman at the kitchen table with a saucepan hat, neighbors in swimsuits and sunglasses making snow angels on a sunny street, sledding down a garden slide on trays, shivering flowers, huddled bees and a frozen ice cream van, a small fluffy sniffly cloud on the freezer shelf next to frozen peas, a mountain top with a cloud family, a summer water fight. Hot oranges and yellows clashing with icy blues and whites. Lumi is a small orange fox with a softly glowing tail, Dream a white bunny. Surprising, funny and clear.',
  scenes: [
    'A sweltering kitchen: the child, Lumi the orange fox and Dream the white bunny lying on the cool floor; sweating ice cream; the dog in a paddling pool outside.',
    'The child opening the fridge; snowflakes drifting out.',
    'Snow falling all over the kitchen, covering a surprised cat; icicles on the tap.',
    'A snowman at the kitchen table with a saucepan hat, carrot nose and tea-towel scarf.',
    'Neighbors in swimsuits and sunglasses making snow angels on a snowy summer street.',
    'Everyone sledding down a garden slide on trays; the mail carrier throwing snowballs.',
    'Shivering flowers, huddled bees and a frozen ice cream van.',
    'Snow piled to the windowsills; the friends pushing the fridge door that won’t shut.',
    'A small fluffy cloud with a sniffly face sitting on the freezer shelf next to frozen peas.',
    'The little cloud explaining, teary-eyed, as the friends listen.',
    'The friends carrying a cool box up a mountain; the little cloud floating up to its cloud family.',
    'A street water fight in the sunshine; one perfect snowflake on the butter.',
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
      ask: 'What should {name} give the kitchen snowman: sunglasses for summer, or a pair of oven mitts for hands?',
      options: [
        {
          icon: '🕶️',
          label: 'Sunglasses',
          line: '{name} puts sunglasses on the snowman. Now it looks like the coolest snowman ever.',
        },
        {
          icon: '🧤',
          label: 'Oven mitts',
          line: '{name} gives it oven mitts for hands. The snowman seems ready to bake a snow cake.',
        },
      ],
    },
    {
      afterPage: 10,
      ask: 'How should {name} keep the little cloud cool on the way to the mountain: fan it with a big leaf, or sing a chilly song?',
      options: [
        {
          icon: '🍃',
          label: 'Fan with a leaf',
          line: '{name} fans the cloud with a big leaf all the way up. It sighs happily: “Ahhh, breezy!”',
        },
        {
          icon: '🎵',
          label: 'A chilly song',
          line: '{name} sings a song about icebergs and snowflakes. The little cloud hums along, puffing tiny flakes.',
        },
      ],
    },
  ],
} satisfies StarterStory;
