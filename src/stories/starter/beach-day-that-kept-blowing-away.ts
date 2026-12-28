import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Beach day! Ta-da!',
  'Whoo! Bye, umbrella!',
  'Plop. A castle roof.',
  'Flap! Bye, towel!',
  'Spin! Bye, hat!',
  'Bye-bye, sandwich!',
  'All gone. Oh, Dad.',
  '{name} finds a kite.',
  'The wind wants to play!',
  'Up, up, up!',
  'Everybody looks up.',
  'The seal keeps the towel.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  '{name} and Dad go to the beach. Dad puts out an umbrella, a towel and lunch. He has a big hat on. “Now everything is perfect!”',
  'Whoo! The wind blows hard. It takes the umbrella and rolls it down the beach! “Come back!” shouts Dad.',
  'Plop! The umbrella lands on top of a sandcastle. “Our castle has a roof!” say the two girls who made it. They love it!',
  'Whoo! Now the wind takes the towel. It lands on a sleepy seal! It looks like the seal is wearing a cape.',
  'Whoo! Now the wind takes Dad’s hat. It lands on top of the ice cream truck!',
  'Whoo! Now the wind takes Dad’s sandwich! A bird catches it and flies away.',
  '“The umbrella, the towel, the hat and my sandwich!” says Dad. “They’re all gone! What a bad day.”',
  '{name} looks in Dad’s big bag. Dad always brings too many things. There’s something at the bottom. It’s a kite!',
  '“Dad, the wind isn’t being bad,” says {name}. “It just wants to play! And kites love the wind!”',
  'Dad holds the string. {name} holds up the kite and lets go. The wind blows, and up, up, up it goes!',
  'Everyone comes to look at the kite. The girls give back the umbrella. The ice cream man gives back the hat.',
  'But the seal wants to keep the towel. “That’s okay,” says Dad. “It looks good on him!”',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Dad always packs for every kind of weather. At Saltwhistle Cove, he sets out the stripy umbrella, the big towel, his floppy hat and lunch. “Right. Nothing can go wrong.”',
  'Whoooo! The wind grabs the umbrella and cartwheels it down the sand. “Umbrella!” shouts Dad. “Come back! We’re not finished with you!”',
  'Plop! It lands right on top of a sandcastle. The two girls who built it clap. “Our castle has a roof!”',
  'Then the towel lifts up, flap, flap, and drops on a sleepy seal on a rock. Now the seal has a cape.',
  'Dad’s floppy hat spins off his head like a wheel and lands right on the roof of the ice cream van.',
  'Then Dad’s cheese sandwich flaps open like a little bird. A gull swoops down and flies away with it.',
  '“We’ve lost the umbrella, the towel, the hat AND my sandwich,” says Dad, flopping down. “This beach day is blowing away.”',
  '{name} digs in Dad’s huge bag: rain boots, a woolly hat, three spare socks… and right at the bottom, a kite. Dad packs it every time, just in case.',
  '“Dad,” says {name}, “the wind isn’t being naughty. It just wants to play with us!” Dad sits up. “Play? Wait. I packed a kite?”',
  'Dad holds the string. {name} holds the kite up high and lets go. The wind catches it, and up, up, up it climbs!',
  'Everyone stops to look up. The castle girls bring back the umbrella. The ice cream man brings back the hat, with two cones.',
  'And the towel? The seal keeps it. “Fair enough,” says Dad. “It suits him. Best beach day ever, don’t you think?”',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Dad always packs for every kind of weather. At Saltwhistle Cove, he sets out the stripy umbrella, the big blue towel, his floppy sun hat and the lunch. Hands on hips. “Right. Perfect beach day. Nothing can possibly go wrong.”',
  'Whoooo! A gust grabs the umbrella and cartwheels it down the sand. “Umbrella!” shouts Dad, flapping after it in his flip-flops. “Come back! We’re not finished with you!”',
  'Plop! It lands right on top of a sandcastle. The two girls who built it clap their sandy hands. “Look! Our castle has a roof now! Thank you, wind!”',
  'Back at their spot, the towel lifts up, flap, flap, flap, and floats over to a sleepy seal on a rock. It drops on his back. Now the seal has a cape.',
  'Then Dad’s floppy hat spins off his head like a wheel. It rolls up the beach, bounces twice and lands right on the roof of the ice cream van.',
  'Dad holds up his cheese sandwich to keep it safe. But the bread flaps open like two little wings, and a gull swoops down and flies off with the whole thing.',
  '“Let’s count,” says Dad, flopping onto the sand. “Umbrella, towel, hat AND my sandwich. This beach day is blowing away, one thing at a time.”',
  '{name} digs in Dad’s enormous bag for a snack: rain boots, a woolly hat, three spare socks… and right at the bottom, folded up small, a kite. Dad packs it every single time, just in case.',
  '“Dad,” says {name}, holding it up, “the wind isn’t being naughty. It just wants to play with us!” Dad sits up, sand on his nose. “Play? Hmm. Wait, I packed a KITE?”',
  'Dad holds the string. {name} runs, holds the kite up high and lets go. The wind catches it straight away, and up, up, up it climbs into the bright sky!',
  'All along the beach, everyone stops to look up. The castle girls bring back the umbrella. The ice cream man brings back the hat, with two cones on top.',
  'And the towel? The seal keeps it, all curled up for a nap. “Fair enough,” says Dad. “It suits him.” He hands {name} the string. “Best beach day ever?”',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Dad always packs for every kind of weather, just in case. At Saltwhistle Cove, he sets out the stripy umbrella, the big blue towel, his floppy sun hat and the lunch bag, all in a neat row. Hands on hips. “Right. Perfect beach day. Nothing can possibly go wrong.”',
  'Whoooo! A gust grabs the umbrella and cartwheels it down the sand, spin, bump, spin. “Umbrella!” shouts Dad, flapping after it in his flip-flops. “Come back! We’re not finished with you!”',
  'Plop! It lands right on top of a sandcastle, as neat as you like. The two girls who built it clap their sandy hands. “Look! Our castle has a roof now! Thank you, wind!”',
  'Back at their spot, the towel lifts up, flap, flap, flap, and floats over to a sleepy seal on a rock. It drops on his back. Now the seal has a cape, and he looks very proud.',
  'Then Dad’s floppy hat spins off his head like a wheel. It rolls all the way up the beach, bounces twice off a bucket and lands right on the roof of the ice cream van.',
  'Dad holds his cheese and pickle sandwich up high to keep it safe. But the bread flaps open like two little wings, and a gull swoops down and flies off with the whole thing.',
  '“Let’s count,” says Dad, flopping onto the sand. “One umbrella, one towel, one hat AND one sandwich. Our beach day is blowing away, one thing at a time. What’s next? My eyebrows?”',
  '{name} digs in Dad’s enormous bag for a snack: rain boots, a woolly hat, an umbrella for the umbrella, three spare socks… and right at the bottom, folded up small, a kite. Dad packs it every single time, just in case.',
  '“Dad,” says {name}, holding it up, “the wind isn’t being naughty. It just wants to play with us!” Dad sits up, sand on his nose, and thinks about it. “Play? Hmm. Wait, I packed a KITE?”',
  'Dad holds the string. {name} runs along the wet sand, holds the kite up high and lets go. The wind catches it straight away, and up, up, up it climbs into the bright blue sky!',
  'All along the beach, everyone stops to look up and point. The castle girls bring back the umbrella. The ice cream man brings back the floppy hat, with two cones balanced on top.',
  'And the towel? The seal keeps it, all curled up for a nap. “Fair enough,” says Dad. “It suits him better than me.” He hands {name} the string. “Best beach day ever? I think so.”',
];

/** Ages 8-9 challenging. */
const step6: PageTexts = [
  'Dad always packs for every kind of weather, just in case: sun, rain, snow, possibly a volcano. At Saltwhistle Cove, he sets out the stripy umbrella, the big blue towel, his floppy sun hat and the lunch bag, all in a neat row. Hands on hips. “Right. Perfect beach day. Nothing can possibly go wrong.”',
  'Whoooo! A gust of wind grabs the umbrella and cartwheels it down the sand, spin, bump, spin. “Umbrella!” shouts Dad, flapping after it in his flip-flops. “Come back! We’re not finished with you! We haven’t even had lunch!”',
  'Plop! It lands right on top of a sandcastle, as neat as a lid on a jar. The two girls who built it clap their sandy hands. “Look! Our castle has a roof now! Thank you, wind!”',
  'Back at their spot, the towel lifts up, flap, flap, flap, and floats over to a sleepy seal on a rock. It drops on his back. Now the seal has a cape, and he lifts his whiskery chin, looking very proud indeed.',
  'Then Dad’s floppy hat spins off his head like a runaway wheel. It rolls all the way up the beach, bounces twice off a bucket, once off a dog, and lands right on the roof of the ice cream van.',
  'Dad holds his cheese and pickle sandwich up high to keep it safe from the wind. But the bread flaps open like two little wings, and a gull swoops down and flies off with the whole thing, pickle and all.',
  '“Let’s count,” says Dad, flopping onto the sand. “One umbrella, one towel, one hat AND one sandwich. Our beach day is blowing away, one thing at a time. What’s next? My eyebrows? My flip-flops? You?”',
  '{name} digs in Dad’s enormous bag for a snack: rain boots, a woolly hat, a tiny umbrella for the big umbrella, three spare socks… and right at the bottom, folded up small, a kite. Dad has packed it every single trip for years, just in case, and never once used it.',
  '“Dad,” says {name}, holding it up, “the wind isn’t being naughty. It just wants to play with us!” Dad sits up, sand on his nose, and really thinks about it. “Play? Hmm. You might be right. Hang on. I packed a KITE?”',
  'Dad holds the string. {name} runs along the wet, shiny sand, holds the kite up high and lets go. The wind catches it straight away, as if it has been waiting all day, and up, up, up it climbs into the bright blue sky!',
  'All along the beach, everyone stops to look up and point. The castle girls bring back the umbrella, a little sandy. The ice cream man brings back the floppy hat, with two cones balanced carefully on top.',
  'And the towel? The seal keeps it, all curled up for a nap. “Fair enough,” says Dad. “It suits him better than it ever suited me.” He hands {name} the string and licks his ice cream. “Best beach day ever? I think so.”',
];

export default {
  id: 'beach-day-that-kept-blowing-away',
  title: 'The Beach Day That Kept Blowing Away',
  mood: 'daytime',
  genre: 'funny',
  voice: 'family-talk',
  touches: ['pile-up', 'big-little-moments'],
  blurb:
    'Dad has packed for every weather and planned the perfect beach day, but the wind keeps stealing it: the umbrella, the towel, the hat, even his sandwich. Can {name} work out what the wind really wants?',
  lesson: 'When your plans blow away, sometimes the best thing is to play along.',
  artStyle:
    'Breezy, sun-bleached gouache with loose watercolor skies and lots of white paper showing through, like a seaside sketchbook: a wide pale beach under a huge blue sky with racing clouds, wind shown as soft curling cream lines, a red-and-white stripy umbrella, a big blue towel, Dad in shorts and flip-flops with a floppy straw-colored hat and a sandy nose, two little girls with buckets beside a sandcastle, a plump grey seal on a rock, a cheeky gull, a mint-green ice cream van, and a bright fish-or-dragon kite with a long ribbon tail. Palette of sky blue, sand gold, coral red and sea-glass green. Funny, warm and full of movement.',
  scenes: [
    'Dad setting out an umbrella, towel, hat and lunch bag in a neat row on the sand.',
    'The stripy umbrella cartwheeling down the beach with Dad chasing in flip-flops.',
    'The umbrella perched on a sandcastle like a roof; two girls clapping.',
    'The blue towel draped over a proud seal on a rock like a cape.',
    'Dad’s floppy hat bouncing onto the roof of an ice cream van.',
    'A gull flying off with a flapping sandwich.',
    'Dad flopped on the sand counting on his fingers.',
    'Dad’s overstuffed bag spilling rain boots, a woolly hat and socks, with a kite at the bottom.',
    'The child holding the kite up to Dad, who has sand on his nose.',
    'The kite climbing into the sky on a long string.',
    'The whole beach looking up; the umbrella and hat coming back.',
    'The seal asleep in the towel; Dad and the child with ice creams and the kite.',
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
      ask: 'Which way should {name} run after the umbrella: along the waves, or over the dunes?',
      options: [
        {
          icon: '🌊',
          label: 'Along the waves',
          line: '{name} runs along the splashy edge of the waves.',
        },
        {
          icon: '⛰️',
          label: 'Over the dunes',
          line: '{name} runs up and over the soft sand dunes.',
        },
      ],
    },
    {
      afterPage: 8,
      ask: 'What does the kite {name} finds look like: a red fish, or a green dragon?',
      options: [
        {
          icon: '🐟',
          label: 'A red fish',
          line: 'It’s a red fish kite with a long, wiggly tail.',
        },
        {
          icon: '🐉',
          label: 'A green dragon',
          line: 'It’s a green dragon kite with a long, wiggly tail.',
        },
      ],
    },
  ],
} satisfies StarterStory;
