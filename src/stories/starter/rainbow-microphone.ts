import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'A microphone! Tap, tap.',
  'Sad song. Blue!',
  'Happy song. Yellow!',
  'A letter! From a princess!',
  'Up, up goes {name}.',
  '“Fine, thank you.” Grey.',
  'Grey, grey, drizzle.',
  '“How do you REALLY feel?”',
  'Red! Orange! Purple!',
  'A rainbow bridge!',
  'Mr. Pennyfeather’s umbrella.',
  '{name} hiccups. Green bubble!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  '{name} finds a silver microphone in a puddle. “Hello?” says {name}. Pop! A tiny rainbow comes out! It’s magic. It turns songs into colors!',
  '{name} sings a sad song about a lost sock. Blue waves come out! Blue is the color of sad.',
  'Then {name} sings a happy song about pancakes. Yellow sunshine comes out! Yellow is the color of happy.',
  'Then a letter falls from a cloud. It’s from Princess Ottilie, who lives in the sky. “Please come! We need a rainbow bridge for our parade!”',
  'There are stairs up to the cloud. {name} climbs them. A goose with an umbrella opens the door. He works for the princess.',
  '“How are you?” asks {name}. “I’m fine, thank you,” says the princess. She always says that. But she doesn’t look fine.',
  'The princess sings into the microphone. “Fine, fine, fine.” But no colors come out. It’s just grey rain. Drip, drip.',
  '“How do you really feel?” asks {name}. The princess thinks about it. “I’m a little mad. I’m a little worried. And I’m sad, because I lost my kite.”',
  'So she sings about how she really feels. She sings a mad song. Red! She sings a worried song. Purple! She sings a happy song. Yellow!',
  'Now all the colors come out! They make a big rainbow. It’s a bridge from the sky down to the town!',
  'The parade can walk down the rainbow now! The goose still holds up his umbrella, just in case it rains.',
  '“How are you now?” asks {name}. “I’m happy! And I’m hungry!” says the princess. Then {name} hiccups into the microphone. Hic! Out comes a green bubble!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'After the rain, {name} finds a silver microphone in a puddle on Puddle Lane. “Testing, one, two.” Pop! A tiny rainbow puffs out. It’s magic: it turns songs into colors!',
  '{name} sings a sad song about a lost sock. Sing it blue! (Blue!) Blue is the color of sad. Soft blue waves roll out and splash the pavement.',
  'Then {name} sings a happy song about pancakes. Sing it yellow! (Yellow!) Yellow is the color of happy. Warm sunbeams pour out like honey.',
  'A letter floats down from a cloud. “Our Sky Parade needs a rainbow bridge, and I can’t find my song. Please come. Princess Ottilie.”',
  '{name} climbs the cloud stairs to Cloudcastle. A very serious goose with an umbrella opens the door. “Mr. Pennyfeather. Butler.”',
  '“How are you?” asks {name}. “Fine, thank you,” says Princess Ottilie. She says that to everything, even when she drops her crown.',
  'She sings into the microphone: “Fine, fine, fine.” But it isn’t true, so no colors come out. Just grey drizzle. Drip, drip. The parade below waits and waits.',
  '“How do you really feel?” asks {name}. The princess thinks. “A bit cross. A bit worried. And sad my kite blew away.”',
  'So she sings it all! Sing it red! (Red!) Sing it purple! (Purple!) Sing it yellow! (Yellow!) Sing what’s true!',
  'Out comes a full rainbow, every single color. It arches all the way down to town and makes a bridge!',
  'The Sky Parade marches across. Drums, ponies, balloons. Mr. Pennyfeather keeps his umbrella up. “Just in case.”',
  '“How are you now?” asks {name}. “Happy and hungry!” says the princess. Then {name} hiccups into the microphone. Hic! A green bubble!',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'After the rain, {name} finds something shiny in a puddle on Puddle Lane: a silver microphone with a striped ribbon. “Testing, one, two.” Pop! A tiny rainbow puffs out like a sneeze.',
  '{name} sings a sad little song about a lost sock. Sing it blue! (Blue!) Soft blue waves roll out of the microphone and splash gently across the pavement. Sad songs are blue.',
  'Then {name} sings a happy song about pancakes with extra syrup. Sing it yellow! (Yellow!) Warm sunbeams pour out like honey, and a cat in a window starts to purr.',
  'A letter floats down from a cloud. It says, “Our Sky Parade needs a rainbow bridge, but I can’t find my song. Please come. Fine, thank you, Princess Ottilie of Cloudcastle.”',
  '{name} climbs the cloud stairs, bouncy as marshmallows, to Cloudcastle. A very serious goose opens the door. He is holding an umbrella, indoors. “Mr. Pennyfeather. Butler. One can never be too careful.”',
  '“How are you?” asks {name}. “Fine, thank you,” says Princess Ottilie. She says that to everything. She stubs her toe: “Fine, thank you.” Her crown falls off: “Fine, thank you.”',
  'She sings into the microphone: “I’m fine, fine, fine.” Out comes grey drizzle. Drip, drip, drip. Far below, the parade waits by the river. The microphone sputters. Freeze! Not a color anywhere.',
  '{name} asks a different question. “How do you REALLY feel?” The princess thinks for a long time. “A bit cross. A bit worried. A bit sad, because my kite blew away. And a bit excited.”',
  'So she sings it all, every bit. Sing it red! (Red!) Sing it purple! (Purple!) Sing it blue! (Blue!) Sing it yellow! (Yellow!) Sing what’s true, and the colors come through!',
  'Out comes a full rainbow, every single color side by side. It arches out of the castle window, all the way down to the town square, and makes a bridge as wide as a road!',
  'The Sky Parade marches across: drums, ponies, balloons and a brass band. Mr. Pennyfeather marches too, with his umbrella up. The sun is shining. “Just in case,” he says.',
  '“So, how are you now?” asks {name}. “Honestly? Happy, tired and very hungry,” says the princess. Then {name} hiccups into the microphone. Hic! Out floats one wobbly green bubble.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'After the rain, {name} finds something shiny in a puddle on Puddle Lane: a silver microphone tied with a striped ribbon. “Testing, one, two.” Pop! A tiny rainbow puffs out of it like a sneeze and floats away.',
  '{name} sings a sad little song about a lost sock. Sing it blue! (Blue!) Soft blue waves roll out of the microphone and splash gently across the pavement. So that’s it: sad songs come out blue.',
  'Then {name} sings a happy song about pancakes with extra syrup. Sing it yellow! (Yellow!) Warm sunbeams pour out like honey, and a ginger cat in a window rolls over and starts to purr.',
  'A letter floats down from a cloud and lands on {name}’s nose. It says, “Our Sky Parade needs a rainbow bridge, but I can’t find my song. Please come. Fine, thank you, Princess Ottilie of Cloudcastle.”',
  '{name} climbs the cloud stairs, bouncy as marshmallows, all the way up to Cloudcastle. A very serious goose opens the door. He is holding an umbrella, indoors. “Mr. Pennyfeather. Butler. One can never be too careful.”',
  '“How are you?” asks {name}. “Fine, thank you,” says Princess Ottilie. She says that to absolutely everything. She stubs her toe: “Fine, thank you.” Her crown falls into the soup: “Fine, thank you.”',
  'She sings into the microphone: “I’m fine, fine, fine.” Out comes grey drizzle. Drip, drip, drip. Far below, the whole parade waits by the river. The microphone sputters and goes quiet. Freeze! Not a color anywhere.',
  '{name} asks a different question. “How do you REALLY feel?” The princess thinks for a long, long time. “A bit cross. A bit worried. A bit sad, because my kite blew away. And, um, a bit excited.”',
  'So she sings it all, every single bit. Sing it red! (Red!) Sing it purple! (Purple!) Sing it blue! (Blue!) Sing it yellow! (Yellow!) Sing what’s true, and the colors come through! Sing it with her!',
  'Out comes a full rainbow, every single color side by side. It arches out of the castle window, over the rooftops, all the way down to the town square, and makes a bridge as wide as a road!',
  'The Sky Parade marches across: drums, ponies, balloons and a brass band with shiny tubas. Mr. Pennyfeather marches too, with his umbrella up, although the sun is shining brightly. “Just in case,” he says.',
  '“So, how are you now?” asks {name}. “Honestly? Happy, tired and very, very hungry,” says the princess. Then {name} hiccups right into the microphone. Hic! Out floats one wobbly green bubble. Nobody knows what that feeling is.',
];

/** Ages 8-9 challenging. */
const step6: PageTexts = [
  'After the rain, {name} finds something shiny in a puddle on Puddle Lane: a silver microphone tied with a striped ribbon, like a lost party guest. “Testing, one, two.” Pop! A tiny rainbow puffs out of it like a sneeze and floats away over the chimneys.',
  '{name} sings a sad little song about a lost sock that never came home from the washing machine. Sing it blue! (Blue!) Soft blue waves roll out of the microphone and splash gently across the pavement. So that’s the trick: sad songs come out blue.',
  'Then {name} sings a happy song about pancakes with extra syrup and one strawberry on top. Sing it yellow! (Yellow!) Warm sunbeams pour out like honey, and a ginger cat in a window rolls over and starts to purr like a tiny engine.',
  'A letter floats down from a cloud and lands right on {name}’s nose. It says, “Our Sky Parade needs a rainbow bridge, but I can’t find my song anywhere. Please come quickly. Fine, thank you, Princess Ottilie of Cloudcastle.” What a funny way to sign a letter.',
  '{name} climbs the cloud stairs, bouncy as marshmallows, all the way up to Cloudcastle. A very serious goose opens the enormous door. He is holding an umbrella, indoors. “Mr. Pennyfeather. Butler,” he says. “One can never be too careful.”',
  '“How are you?” asks {name}. “Fine, thank you,” says Princess Ottilie, with a perfect curtsy. She says that to absolutely everything. She stubs her toe on a cloud: “Fine, thank you.” Her crown falls into the soup: “Fine, thank you.”',
  'She sings into the microphone: “I’m fine, fine, perfectly fine.” Out comes grey drizzle. Drip, drip, drip, onto the royal carpet. Far below, the whole parade waits by the river, looking up. The microphone sputters and goes quiet. Freeze! Not a single color anywhere.',
  '{name} asks a different question. “How do you REALLY feel?” The princess thinks for a long, long time, twisting her sleeve. “A bit cross. A bit worried about the parade. A bit sad, because my kite blew away on Tuesday. And, um, a bit excited.”',
  'So she sings it all, every single bit, even the cross part. Sing it red! (Red!) Sing it purple! (Purple!) Sing it blue! (Blue!) Sing it yellow! (Yellow!) Sing what’s true, and the colors come through! Can you sing it with her, nice and loud?',
  'Out comes a full rainbow, every single color side by side, just like all her feelings at once. It arches out of the castle window, over the rooftops, all the way down to the town square, and makes a bridge as wide as a road!',
  'The Sky Parade marches across: drums, ponies, balloons and a brass band with shiny tubas. Mr. Pennyfeather marches too, very straight, with his umbrella up, although the sun is shining brightly on every color. “Just in case,” he says to nobody in particular.',
  '“So, how are you now?” asks {name}. “Honestly? Happy, tired and very, very hungry,” says the princess, and she laughs. Then {name} hiccups right into the microphone. Hic! Out floats one wobbly green bubble. Nobody knows what feeling that is, but everybody agrees it’s a good one.',
];

export default {
  id: 'rainbow-microphone',
  title: 'The Rainbow Microphone',
  mood: 'daytime',
  genre: 'sparkle',
  voice: 'sing-along',
  touches: ['star-on-stage', 'feelings-as-colors'],
  blurb:
    '{name} finds a microphone that turns feelings into colors: sad songs come out blue, happy ones yellow. But Princess Ottilie only ever says “Fine, thank you,” and her song comes out grey.',
  lesson: 'Your true feelings, all mixed together, make the brightest song.',
  artStyle:
    'Airy watercolor washes with crisp colored-pencil details and real rainbow gradients, light and dreamy like a sunlit songbook: a rain-washed street called Puddle Lane with round puddles, a silver microphone tied with a striped ribbon, blue waves and yellow sunbeams pouring from it, marshmallow-soft cloud stairs up to a white Cloudcastle with pastel turrets. Princess Ottilie is a small girl with a slightly crooked crown and a pale grey dress that blooms with color by the end. Mr. Pennyfeather is a tall, very serious white goose butler in a black waistcoat, always holding a black umbrella. A huge rainbow bridge over a little town, a parade with drums, ponies and tubas. Gentle, glowing and funny, never scary.',
  scenes: [
    'The child lifting a silver microphone out of a puddle; a tiny rainbow puffs out.',
    'Blue waves rolling out of the microphone as the child sings.',
    'Yellow sunbeams pouring out; a ginger cat purring in a window.',
    'A letter floating down from a cloud onto the child’s nose.',
    'The cloud stairs to Cloudcastle; Mr. Pennyfeather with his umbrella indoors.',
    'Princess Ottilie curtsying, her crown fallen in the soup.',
    'Grey drizzle from the microphone; the parade waiting far below.',
    'The princess thinking hard, twisting her sleeve.',
    'Red, purple, blue and yellow ribbons pouring out as she sings.',
    'A full rainbow arching from the castle down to the town square.',
    'The Sky Parade crossing the rainbow; the goose under his umbrella.',
    'The child hiccuping a wobbly green bubble; the princess laughing.',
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
      ask: 'What kind of song should {name} test next?',
      options: [
        {
          icon: '🤪',
          label: 'A silly song',
          line: '{name} sings a silly song about a hippo in a hat. Orange polka dots pop out!',
        },
        {
          icon: '😴',
          label: 'A sleepy song',
          line: '{name} sings a sleepy song. Soft lavender ribbons drift out!',
        },
      ],
    },
    {
      afterPage: 8,
      ask: 'How should {name} help the princess be brave enough to sing?',
      options: [
        {
          icon: '🤝',
          label: 'Hold her hand',
          line: '{name} holds the princess’s hand. “All of it,” says {name}. “Even the cross bit.”',
        },
        {
          icon: '🎤',
          label: 'Sing the first line',
          line: '{name} sings the first line with her. “All of it,” says {name}. “Even the cross bit.”',
        },
      ],
    },
  ],
} satisfies StarterStory;
