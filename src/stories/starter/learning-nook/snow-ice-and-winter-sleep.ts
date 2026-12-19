import type { PageTexts, StarterStory } from '../types';

// A Learning Nook book about snow, ice and how animals get through winter,
// guided by Barnaby the sleepy bear, who is always tired and grumpy in the
// mornings: snowflakes form high in cold clouds when water vapour freezes
// onto tiny specks of dust and grows into ice crystals; snowflakes have six
// sides or arms, and it's very unlikely to find two exactly alike; Wilson
// "Snowflake" Bentley of Vermont was the first to photograph a single
// snowflake, in 1885, and photographed more than 5,000; water freezes at 0°C
// (32°F); ice floats, so ponds freeze on top and fish swim slowly underneath;
// snow traps air and works like a blanket, and small animals such as voles
// tunnel underneath; some birds migrate, snowshoe hares turn white,
// squirrels store food; bears spend the winter in dens, living on fat stored
// in autumn, with slower heartbeats and breathing, often without eating or
// drinking for months; mother bears give birth to tiny cubs in the den in
// winter, and they come out in spring.
//
// Facts checked against: NOAA National Severe Storms Laboratory, "Winter
// Weather Basics"; Smithsonian Magazine and the Jericho Historical Society,
// "Wilson Bentley"; Caltech (Kenneth Libbrecht), SnowCrystals.com; U.S.
// National Park Service, "Bear Hibernation" (Yellowstone and Katmai); National
// Wildlife Federation, "How Animals Survive Winter."

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Yaaawn. Hi, {name}. I’m Barnaby.',
  'Cold clouds! Ice!',
  'Snowflakes! Six arms!',
  'Click! A snowflake picture!',
  'Ice! Slippy! Fish below!',
  'A snow blanket!',
  'Fly! Hop! Hide!',
  'Bears sleep all winter!',
  'Tiny baby bears!',
  'Wake me in spring, {name}. Zzz.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Yaaawn. Hi, {name}. I’m Barnaby the sleepy bear. Winter is my favourite. Do you know why? Let’s see the snow first.',
  'High up in cold clouds, tiny drops of water freeze into ice. That’s how snow starts!',
  'Every snowflake has six arms, and they’re all a little bit different.',
  'Long ago, a farmer named Wilson Bentley took pictures of snowflakes. Click!',
  'When water gets very cold, it turns into ice. Fish swim slowly under the ice.',
  'Snow is like a big fluffy blanket. Little mice make tunnels underneath!',
  'Some birds fly somewhere warm. Some rabbits turn white. Squirrels eat the nuts they hid.',
  'And bears like me sleep in a cosy den, all winter long!',
  'Mama bears have tiny cubs in the den. They snuggle until spring.',
  'Now you know why winter is my favourite. Wake me in spring, {name}. Zzz.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Yaaawn. Hi, {name}. I’m Barnaby the sleepy bear, and this is my nightcap. I’m always sleepy, and mornings make me grumpy. But winter is my favourite season. Do you know why? Let’s look at the snow first.',
  'High up in very cold clouds, tiny bits of water freeze onto specks of dust. They grow into tiny pieces of ice called ice crystals. That’s how snowflakes start!',
  'Every snowflake has six sides or six arms. Each one grows its own way as it falls, so it’s very, very hard to find two that are exactly the same.',
  'Long ago, a farmer named Wilson Bentley loved snowflakes. He caught them on a dark tray and took the first photo of a single snowflake. Click! He took more than five thousand!',
  'When water gets very cold, it freezes into ice. Ice floats! So ponds freeze on top, and the fish swim slowly in the water underneath.',
  'Snow is full of air, so it’s like a fluffy blanket. It keeps the ground cosy underneath, and little mice and voles make tunnels there!',
  'Animals have winter plans. Some birds fly somewhere warm. Snowshoe hares grow white fur to hide in the snow. Squirrels eat the nuts they hid in autumn.',
  'And bears like me have the best plan. We eat lots in autumn, then curl up in a den and sleep through the winter. We don’t even need to eat or drink!',
  'In the den, in the middle of winter, mama bears have tiny cubs. The cubs drink milk and snuggle, and come out with Mama in the spring.',
  'Now you know why winter is my favourite. It’s the sleepiest season! Wake me in spring, {name}. And please, not too early. Zzz.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Yaaawn. Hi, {name}. I’m Barnaby the sleepy bear, and this is my nightcap. I’m always sleepy, and mornings make me very grumpy. But winter is my favourite season of all. Do you know why? Let’s look at the snow first. Slowly.',
  'High up in very cold clouds, tiny bits of water vapour freeze onto specks of dust. They grow into tiny pieces of ice called ice crystals. As they get heavier, they fall, and that’s how snowflakes start!',
  'Every snowflake has six sides or six arms, because of the way water freezes. Each one grows its own way as it tumbles through the cloud, so it’s very, very unlikely to find two that are exactly the same.',
  'Long ago in Vermont, a farmer named Wilson Bentley loved snowflakes. He caught them on a dark tray, worked fast before they melted, and in 1885 took the first photo of a single snowflake. Click! He took more than five thousand. People called him Snowflake Bentley!',
  'When water gets colder than freezing, it turns into ice. Here’s a strange thing: ice floats! So ponds freeze on top, like a lid, and the fish swim slowly in the water underneath until spring.',
  'Snow is full of tiny pockets of air, so it works like a fluffy blanket. It keeps the ground underneath from getting too cold. Little mice and voles live in tunnels under the snow all winter!',
  'Animals have different winter plans. Some birds, like geese, fly somewhere warmer. Snowshoe hares grow white fur to hide in the snow. Squirrels eat the nuts they hid in autumn, if they can remember where!',
  'And bears like me have the best plan. We eat and eat in autumn to get fat. Then we curl up in a den and sleep through the winter. Our hearts beat slowly, and we don’t eat or drink for months!',
  'In the den, in the middle of winter, mama bears have tiny cubs, no bigger than a squirrel. The cubs drink milk, snuggle and grow, and come out with Mama when spring arrives.',
  'Now you know why winter is my favourite. It’s the sleepiest season! I’ve got my nightcap and my den. Wake me in spring, {name}. And please, not too early, or I’ll be grumpy. Zzz.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Yaaawn. Hi, {name}. I’m Barnaby the sleepy bear, and this is my nightcap. I’m always sleepy, and mornings make me very grumpy. But winter is my favourite season of all. Do you know why? Let’s look at the snow first. Slowly, please. No rushing.',
  'High up in very cold clouds, tiny bits of water vapour freeze onto specks of dust floating in the air. They grow into tiny pieces of ice called ice crystals. As they grow and get heavier, they fall, and that’s how snowflakes start!',
  'Every snowflake has six sides or six arms, because of the way water molecules fit together when they freeze. Each one grows its own way as it tumbles through cold and damp air, so it’s very, very unlikely to find two that are exactly the same.',
  'Long ago in Vermont, a farmer named Wilson Bentley loved snowflakes. He caught them on a cold, dark tray, worked fast before they melted, and in 1885 took the first photo of a single snowflake through a microscope. Click! He took more than five thousand. People called him Snowflake Bentley!',
  'When water gets colder than freezing, which is zero degrees Celsius, it turns into ice. Here’s a strange thing: ice floats! So ponds freeze on top, like a lid, and the fish swim slowly in the cold water underneath until spring.',
  'Snow is full of tiny pockets of air, so it works like a fluffy blanket. It keeps the ground underneath from getting too cold. Little mice and voles live in tunnels under the snow all winter, safe and snug!',
  'Animals have different winter plans. Some birds, like geese, fly far away somewhere warmer. Snowshoe hares and Arctic foxes grow white fur to hide in the snow. Squirrels eat the nuts they buried in autumn, if they can remember where!',
  'And bears like me have the best plan. We eat and eat in autumn to store fat. Then we curl up in a den and sleep through the winter. Our hearts beat slowly, our breathing slows down, and we don’t eat or drink for months. Our fat keeps us going!',
  'In the den, in the middle of winter, mama bears have tiny cubs, no bigger than a squirrel and with hardly any fur. The cubs drink milk, snuggle and grow, and come out with Mama when the snow melts in spring.',
  'Now you know why winter is my favourite. It’s the sleepiest season! I’ve got my nightcap, my den and a full tummy. Wake me in spring, {name}. And please, not too early, or I’ll be grumpy. Zzz.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'Yaaawn. Hi, {name}. I’m Barnaby the sleepy bear, and this is my nightcap. I’m always sleepy, and mornings make me very grumpy, so I try to be gentle with myself until I’ve woken up properly. But winter is my favourite season of all. Do you know why? Let’s look at the snow first. Slowly, please. No rushing.',
  'High up in very cold clouds, tiny bits of water vapour freeze onto specks of dust or pollen floating in the air. They grow into tiny pieces of ice called ice crystals. As they grow and get heavier, they fall, and that’s how snowflakes start! A single snowflake can be made of up to two hundred ice crystals.',
  'Every snowflake has six sides or six arms, because of the way water molecules fit together when they freeze. Each one grows its own way as it tumbles through colder and warmer, damper and drier air, so it’s very, very unlikely to find two that are exactly the same.',
  'Long ago in Vermont, a farmer named Wilson Bentley loved snowflakes. He caught them on a cold, dark tray, worked fast before they melted, and in 1885 took the first photo of a single snowflake through a microscope and camera. Click! He took more than five thousand. People called him Snowflake Bentley, and scientists still use his pictures!',
  'When water gets colder than freezing, which is zero degrees Celsius or thirty-two degrees Fahrenheit, it turns into ice. Here’s a strange thing: ice is lighter than water, so it floats! Ponds freeze on top, like a lid, and the fish swim slowly in the cold water underneath until spring.',
  'Snow is full of tiny pockets of air, so it works like a fluffy blanket. It keeps the ground underneath from getting too cold, even when the air above is freezing. Little mice and voles live in tunnels under the snow all winter, safe and snug, and even keep eating plants down there!',
  'Animals have different winter plans. Some birds, like geese, migrate far away somewhere warmer. Snowshoe hares and Arctic foxes grow white fur to hide in the snow. Squirrels eat the nuts they buried in autumn, if they can remember where. The ones they forget can grow into new trees!',
  'And bears like me have the best plan. We eat and eat in autumn to store fat. Then we curl up in a den and sleep through the winter. Our hearts beat slowly, our breathing slows down, and our bodies cool a little. We don’t eat, drink or even need to go to the toilet for months. Our stored fat keeps us going!',
  'In the den, in the middle of winter, mama bears have tiny cubs, no bigger than a squirrel and with hardly any fur. The cubs drink milk, snuggle against Mama’s warm tummy and grow, and come out with her when the snow melts in spring.',
  'Now you know why winter is my favourite. It’s the sleepiest season! I’ve got my nightcap, my den and a full tummy. Wake me in spring, {name}. And please, not too early, or I’ll be grumpy. Being grumpy when you’re tired is okay, but a gentle wake-up helps. Zzz.',
];

export default {
  id: 'snow-ice-and-winter-sleep',
  title: 'Snow, Ice and Winter Sleep',
  mood: 'daytime',
  genre: 'learnWeather',
  blurb:
    'Barnaby the sleepy bear says winter is his favourite season, and he and {name} find out why: six-armed snowflakes, Snowflake Bentley’s first snowflake photo, ice that floats, snow tunnels for mice, clever animal winter plans, and the long, cosy winter sleep of bears.',
  lesson:
    'True facts: snowflakes form when water vapour freezes onto dust in cold clouds and grows into ice crystals; snowflakes have six sides because of how water freezes, and two exactly alike are extremely unlikely; Wilson “Snowflake” Bentley of Vermont took the first photograph of a single snowflake in 1885 and photographed more than 5,000; water freezes at 0°C (32°F) and ice floats, so fish live under frozen ponds; snow traps air and insulates the ground, and voles and mice tunnel underneath; some birds migrate, snowshoe hares and Arctic foxes turn white, squirrels eat stored nuts; bears store fat and spend winter in dens with slowed heartbeat and breathing, without eating or drinking for months; mother bears give birth to tiny cubs in the den in winter.',
  artStyle:
    'Hushed, snowy winter picture-book art in watercolour and ink, in the Lullumi Storybook Galaxy look (Day mode, ending at a sleepy den), with a winter-hush palette: snow white, ice blue, pine green, bear brown and a little warm amber from lantern light, with a delicate snowflake border. Barnaby is a big, round, brown bear with drowsy half-closed eyes, wearing only a striped pajama nightcap with a pom-pom, often mid-yawn. The pages show Barnaby yawning in the snow, ice crystals forming on specks of dust in a cloud, a giant six-armed snowflake, Wilson Bentley at his camera catching flakes on a dark tray, a frozen pond with fish swimming slowly beneath, a cutaway of mice tunnels under the snow blanket, geese flying away, a white snowshoe hare and a squirrel digging, Barnaby curling up in a den, a mama bear with tiny cubs, and Barnaby asleep under the snow.',
  scenes: [
    'Barnaby the sleepy bear in a striped nightcap, mid-yawn in a snowy forest; the child in a warm hat and mittens beside him.',
    'High in a cold cloud: tiny water bits freezing onto specks of dust and growing into glittering ice crystals.',
    'A giant, sparkling six-armed snowflake drifting down, with a few different snowflakes around it.',
    'Wilson Bentley long ago at his big camera and microscope in a snowy farmyard, catching snowflakes on a dark tray.',
    'A frozen pond with a smooth icy lid on top, and fish swimming slowly in the water underneath.',
    'A cutaway of a snowy meadow: a fluffy snow blanket on top, and little mice and voles in cosy tunnels underneath.',
    'Geese flying away in a V, a white snowshoe hare hiding in the snow, and a squirrel digging up a buried nut.',
    'Barnaby carrying his pillow into a cosy den under big tree roots, ready for his long winter sleep.',
    'Inside a warm den, a mama bear curled around two tiny cubs drinking milk.',
    'Barnaby asleep in his den under a soft blanket of snow, a little "Zzz" drifting out; the child tiptoeing away with a wave.',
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
      ask: 'Which snowflake should {name} catch on a mitten: a sparkly star, or a lacy feather-fern?',
      options: [
        {
          icon: '⭐',
          label: 'Sparkly star',
          line: '{name} catches a sparkly star snowflake. So pretty! If only someone could take its picture...',
        },
        {
          icon: '❄️',
          label: 'Lacy fern',
          line: '{name} catches a lacy, feathery snowflake. So pretty! If only someone could take its picture...',
        },
      ],
    },
    {
      afterPage: 7,
      ask: 'Which winter plan would {name} pick: fly south with the geese, or grow a fluffy white coat?',
      options: [
        {
          icon: '🪿',
          label: 'Fly south',
          line: '{name} flaps along with the geese, off to somewhere warm. But Barnaby has the sleepiest plan of all.',
        },
        {
          icon: '🐇',
          label: 'White coat',
          line: '{name} hides in the snow in a fluffy white coat, like a snowshoe hare. But Barnaby has the sleepiest plan of all.',
        },
      ],
    },
  ],
  voice: 'deadpan',
  touches: ['slow-down', 'grumpy-heart', 'talks-to-reader'],
} satisfies StarterStory;
