import type { PageTexts, StarterStory } from '../types';

// A Learning Nook book about the electric light bulb, guided by Lulu the
// firefly, who glows only a little and is scared of the dark: before bulbs,
// people used fires, candles, oil and gas lamps; electricity flows through
// wires; early bulbs burned out fast; Joseph Swan's house in England was one
// of the first lit by electric bulbs; Thomas Edison's team tested thousands of
// materials, including bamboo, and made a long-lasting bulb in 1879; Lewis
// Latimer invented a better way to make carbon filaments, so bulbs lasted
// longer and cost less, and wrote one of the first books about electric
// lighting; Edison's Pearl Street Station lit part of New York in 1882;
// today's LED bulbs use much less energy.
//
// Facts checked against: Smithsonian National Museum of American History,
// "Lighting a Revolution"; U.S. Department of Energy, "The History of the
// Light Bulb"; Science Museum Group, "Joseph Swan"; National Inventors Hall of
// Fame, "Lewis Latimer"; Britannica, "Thomas Edison" and "incandescent lamp."

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Hi, {name}. I’m Lulu. Dark is scary!',
  'Candles! Flicker!',
  'Zap! Electricity!',
  'Pop! Too fast!',
  'A house all lit up!',
  'Try, try, try again!',
  'Longer! Brighter!',
  'A whole street glows!',
  'Little night lights!',
  'I glow too, {name}!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Hi, {name}. I’m Lulu the firefly. I’m scared of the dark. How did people light up the night?',
  'Long ago, people used fires, candles and oil lamps. Flicker, flicker!',
  'Then people learned to send electricity through wires. Zap!',
  'Inventors put a thin glowing thread inside a glass bulb. But it burned out fast!',
  'In England, Joseph Swan lit up his whole house with light bulbs!',
  'In America, Thomas Edison’s team tried thousands of things to make bulbs last longer.',
  'Lewis Latimer made better glowing threads, so bulbs lasted even longer!',
  'Soon, power stations lit up whole streets of homes.',
  'Today’s bulbs use very little energy. Some are little night lights for kids!',
  'A little light makes the dark cosy. My glow is a night light too, {name}!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Hi, {name}. I’m Lulu the firefly. I’m very small, I glow just a little, and I’m scared of the dark. When I see a lamp, I feel brave. Who invented light bulbs? Let’s find out!',
  'Long ago, people lit the night with fires, candles and oil lamps. Later, some streets had gas lamps. But flames were smoky and could be dangerous.',
  'Then scientists learned how to send electricity through wires. Electricity is a kind of energy that can make things move, heat up and glow!',
  'Inventors tried putting a thin thread, called a filament, inside a glass bulb. When electricity ran through, it glowed! But it burned out very fast. Pop!',
  'In England, an inventor named Joseph Swan made bulbs that glowed, and his house was one of the first in the world lit by electric light!',
  'In America, Thomas Edison and his team tried thousands of materials, even bamboo! In 1879, they made a bulb that glowed for many hours.',
  'An inventor named Lewis Latimer found a better way to make the glowing threads. His bulbs lasted longer and cost less, so more families could have them.',
  'In 1882, a power station in New York sent electricity to a whole neighbourhood. Click! Homes and offices lit up.',
  'Today, LED bulbs use very little energy and last for years. Some are cosy night lights for kids’ bedrooms!',
  'A little light makes the dark feel safe and cosy. And guess what, {name}? My glow is a night light too. I’m glowing bravely!',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Hi, {name}. I’m Lulu the firefly. I’m very small, I glow just a little, and I’m scared of the dark. When night comes, I look for a lamp, and then I feel braver. But who invented light bulbs? Let’s fly back in time and find out!',
  'For thousands of years, people lit the night with fires, candles and oil lamps. Later, some city streets had gas lamps, lit one by one by lamplighters every evening. But flames were smoky, smelly, flickery and could start fires.',
  'Then scientists learned how to make electricity and send it through metal wires. Electricity is a kind of energy, a bit like tiny lightning, that can make things move, heat up and glow!',
  'Inventors tried putting a very thin thread, called a filament, inside a glass bulb with the air taken out. When electricity ran through it, the thread got so hot that it glowed! But it burned out very fast. Pop! Too bad.',
  'In England, an inventor named Joseph Swan worked for years on glowing bulbs. By 1880, his house was one of the first in the world lit by electric light bulbs, and soon a whole theatre was too!',
  'In America, Thomas Edison and his team tested thousands of materials for the thread, from cotton to fishing line to beard hair! In 1879, they made a bulb that glowed for many hours. Later, a thread of bamboo glowed for more than a thousand hours!',
  'An inventor named Lewis Latimer, who was also a brilliant drawer, invented a better way to make the carbon threads. His bulbs lasted longer and cost less, so many more families could have them. He even wrote a book to teach others about electric light.',
  'Light bulbs need electricity. In 1882, Edison’s power station on Pearl Street in New York sent electricity through wires to a whole neighbourhood. Click! Homes and offices lit up, without a single flame.',
  'Today, most new bulbs are LEDs. They use much less energy, stay cool and last for years. Some are tiny lights in phones, and some are cosy night lights in kids’ bedrooms, shaped like stars and moons!',
  'A little light makes the dark feel safe and cosy. It took lots of people and lots of tries. And guess what, {name}? My little glow is a night light too. I’m glowing bravely, and the dark doesn’t feel so dark anymore.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Hi, {name}. I’m Lulu the firefly. I’m very small, I glow just a little, and I’m scared of the dark. When night comes, I look for a lamp, a porch light or a lit-up window, and then I feel braver. But who invented light bulbs? Let’s fly back in time and find out!',
  'For thousands of years, people lit the night with fires, candles and oil lamps. Later, some city streets had gas lamps, lit one by one by lamplighters every evening with a long pole. But flames were smoky, smelly and flickery, they made rooms hot, and they could easily start fires.',
  'Then scientists learned how to make electricity with batteries and spinning machines, and send it through metal wires. Electricity is a kind of energy, a bit like tiny, tamed lightning, that can make things move, heat up and glow!',
  'Inventors tried putting a very thin thread, called a filament, inside a glass bulb with the air pumped out, so the thread couldn’t catch fire. When electricity ran through it, the thread got so hot that it glowed! But early threads broke or burned out very fast. Pop! Back to work.',
  'In England, an inventor named Joseph Swan worked for years on glowing bulbs. By 1880, his house was one of the first in the world lit by electric light bulbs, and the next year a whole London theatre was lit by them, which was much safer than gas!',
  'In America, Thomas Edison and his team tested thousands of materials for the thread, from cotton and fishing line to coconut hair and even beard hair! In 1879, they made a bulb with a carbon thread that glowed for many hours. Later, a thread of Japanese bamboo glowed for more than a thousand hours! Edison is often quoted as saying he hadn’t failed, he’d just found lots of ways that didn’t work.',
  'An inventor named Lewis Latimer, who taught himself to draw and became a brilliant engineer, invented a better way to make the carbon threads, so they didn’t break. His bulbs lasted longer and cost less, so many more families could have them. He even wrote one of the first books to teach others about electric light.',
  'Light bulbs need electricity flowing to them. In 1882, Edison’s power station on Pearl Street in New York sent electricity under the streets through wires to a whole neighbourhood. Click! Homes and offices lit up, without a single flame or puff of smoke.',
  'Today, most new bulbs are LEDs, light-emitting diodes. They use much less energy than old bulbs, stay cool to touch and last for years and years. Some are tiny lights in phones and toys, and some are cosy night lights in kids’ bedrooms, shaped like stars and moons!',
  'A little light makes the dark feel safe and cosy. It took lots of people, lots of tries and lots of good ideas shared around. And guess what, {name}? My little glow is a night light too. I’m glowing bravely, and the dark doesn’t feel so dark anymore.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'Hi, {name}. I’m Lulu the firefly. I’m very small, I glow just a little, and I’m scared of the dark. When night comes, I look for a lamp, a porch light or a lit-up window, and then I feel braver. Fireflies have been glowing for millions of years, but people only got electric light quite recently. Who invented light bulbs? Let’s fly back in time and find out!',
  'For thousands of years, people lit the night with fires, candles and oil lamps, some burning whale oil. Later, some city streets had gas lamps, lit one by one by lamplighters every evening with a long pole. But flames were smoky, smelly and flickery, they made rooms hot and stuffy, and they could easily start fires.',
  'Then scientists learned how to make electricity with batteries and spinning machines called dynamos, and send it through metal wires. Electricity is a kind of energy, a bit like tiny, tamed lightning, that can make things move, heat up and glow! Early electric lights were bright sparking arcs, far too dazzling for a living room.',
  'So inventors in many countries tried putting a very thin thread, called a filament, inside a glass bulb with the air pumped out, so the thread couldn’t catch fire. When electricity ran through it, the thread got so hot that it glowed! But early threads broke or burned out very fast. Pop! Back to the workshop.',
  'In England, an inventor named Joseph Swan worked for years on glowing bulbs. By 1880, his house in Gateshead was one of the first in the world lit by electric light bulbs, and the next year the Savoy Theatre in London was lit by them, which was much safer than gas. Swan and Edison later even teamed up in a company together.',
  'In America, Thomas Edison and his team at Menlo Park tested thousands of materials for the thread, from cotton and fishing line to coconut hair and even beard hair! In 1879, they made a bulb with a carbon thread that glowed for many hours. Later, a thread of Japanese bamboo glowed for more than a thousand hours! Edison is often quoted as saying he hadn’t failed, he’d just found lots of ways that didn’t work.',
  'An inventor named Lewis Latimer, who taught himself to draw and became a brilliant engineer, invented a better way to make the carbon threads, so they didn’t crack. His bulbs lasted longer and cost less, so many more families could have them. He helped light up cities like New York and London, and wrote one of the first books to teach others about electric light.',
  'Light bulbs need electricity flowing to them, so someone had to build the whole system. In 1882, Edison’s power station on Pearl Street in New York sent electricity under the streets through wires to a whole neighbourhood. Click! Homes and offices lit up, without a single flame or puff of smoke. Soon, cities everywhere wanted it.',
  'Today, most new bulbs are LEDs, light-emitting diodes. They use much less energy than old bulbs, stay cool to touch and last for years and years. Some are tiny lights in phones and toys, some light up giant screens, and some are cosy night lights in kids’ bedrooms, shaped like stars and moons!',
  'A little light makes the dark feel safe and cosy. It took lots of people, lots of tries and lots of good ideas shared around, not just one genius. And guess what, {name}? My little glow is a night light too. I’m glowing bravely, and the dark doesn’t feel so dark anymore. Maybe I’ll invent something next.',
];

export default {
  id: 'the-light-bulb-and-the-long-glow',
  title: 'The Light Bulb and the Long Glow',
  mood: 'daytime',
  genre: 'learnInventions',
  blurb:
    'Lulu the firefly is scared of the dark, so she and {name} fly back in time to see how people lit the night: from candles and gas lamps to glowing bulbs that popped too fast, Joseph Swan’s lit-up house, Thomas Edison’s thousands of tries, Lewis Latimer’s longer-lasting bulbs, and today’s cosy night lights.',
  lesson:
    'True facts: before electric light people used fire, candles, oil and gas lamps; electric bulbs glow when current heats a filament in a bulb with the air removed; early filaments burned out fast; Joseph Swan’s house was among the first lit by bulbs (about 1880) and the Savoy Theatre followed; Edison’s team tested thousands of materials and made a long-lasting carbon bulb in 1879, later using bamboo; Lewis Latimer improved carbon filaments and wrote an early book on electric lighting; Pearl Street Station lit part of New York in 1882; LEDs use much less energy.',
  artStyle:
    'Warm, glowing history-of-inventions picture-book art in watercolour and ink, in the Lullumi Storybook Galaxy look (Day mode, ending at a cosy bedtime), with a lamplight palette: candle gold, bulb amber, night blue, brass and soft cream, with a little filament-swirl border. Lulu is a tiny round firefly with big shy eyes and a small golden glow in her tail that gets brighter when she is brave. The pages show Lulu hiding from the dark, candles, oil lamps and a lamplighter lighting gas lamps, a spark of electricity running along a wire, a glass bulb with a glowing thread popping out, Joseph Swan’s house glowing in England, Thomas Edison’s workshop full of materials to test, Lewis Latimer drawing at his desk with better bulbs, a New York street lighting up, LED night lights shaped like stars and moons, and Lulu glowing beside the child’s night light. Peaceful.',
  scenes: [
    'Lulu the firefly hiding behind a curtain as night comes, looking at a lit window; the child holding a little lamp.',
    'Long ago: a family by candlelight and an oil lamp, and a lamplighter with a long pole lighting a gas lamp on a street.',
    'A spark of electricity running along a wire like tiny tamed lightning, from a battery to a bell; Lulu’s eyes wide.',
    'A glass bulb with a thin thread glowing, then going pop; an inventor sighing and trying again.',
    'Joseph Swan’s tall house in England glowing with electric lights at night, neighbours pointing.',
    'Thomas Edison’s workshop full of jars and materials to test, a team working, a strip of bamboo glowing in a bulb.',
    'Lewis Latimer at his drawing desk making careful drawings, a row of long-lasting bulbs glowing beside him.',
    'A New York street long ago lighting up building by building as electricity arrives; people cheering.',
    'Cosy LED night lights shaped like stars and moons in a child’s bedroom.',
    'Lulu glowing brightly beside the child’s star-shaped night light at bedtime, both smiling, the dark soft and cosy.',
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
      ask: 'Edison’s team lets {name} test a glowing thread. Which should {name} try: a cotton thread, or a strip of bamboo?',
      options: [
        {
          icon: '🧵',
          label: 'Cotton thread',
          line: '{name} tries a cotton thread. It glows... and pops! Time to try again.',
        },
        {
          icon: '🎋',
          label: 'Bamboo strip',
          line: '{name} tries bamboo. It glows, and glows, and keeps on glowing!',
        },
      ],
    },
    {
      afterPage: 9,
      ask: 'Which night light should {name} pick for bedtime: a little star, or a little moon?',
      options: [
        {
          icon: '⭐',
          label: 'A star',
          line: '{name} picks a little star night light. Click! A soft golden glow.',
        },
        {
          icon: '🌙',
          label: 'A moon',
          line: '{name} picks a little moon night light. Click! A soft silver glow.',
        },
      ],
    },
  ],
  voice: 'tender-lyrical',
  touches: ['talks-to-reader', 'feelings-strategy', 'oops-to-wow'],
} satisfies StarterStory;
