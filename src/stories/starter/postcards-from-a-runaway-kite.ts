import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Snap! Bye, kite!',
  'Postcard! A long wall!',
  'A giraffe! Purple tongue!',
  'Pink dolphins!',
  'Brr! Penguins!',
  '“I miss you.”',
  'A map, {name}!',
  'Turn RIGHT!',
  'Whoo! Off it goes.',
  'Wait, wait.',
  'Kite! Home!',
  'Stamps! Hooray, {name}!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  '{name} and Lumi fly a red kite on a hill. The wind pulls hard. Snap! The string breaks, and the kite flies away!',
  'Then a card comes in the mail. It’s from the kite! “Hello from China! I can see a wall that goes on and on for miles! Love, Kite.”',
  'The next card says: “Hello from Africa! A giraffe licked me. Its tongue is purple!”',
  'The next card says: “There are pink dolphins in this river. Really! Which way is home?”',
  'The next card says: “It’s so cold here! I see penguins. The dads keep the eggs warm on their feet!”',
  '“I miss you. I want to come home. But the wind keeps blowing me the wrong way.”',
  '“The kite is lost,” says {name}. “It needs a map!” {name} gets a card and a pencil.',
  '{name} draws the way home. Then {name} writes in big letters: TURN RIGHT!',
  'How do you mail a card to a kite? {name} goes up the hill and holds it up. Whoosh! The wind takes it!',
  'Every day, {name} and Lumi look up at the sky. They wait and wait.',
  'Then they see a tiny red spot. It gets bigger and bigger. The kite is home!',
  'Its tail is full of stamps from all the places it went!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'On top of Gull Hill, the wind tugs and tugs. Snap! The string breaks, and {name}’s red kite sails away. Lumi chases it and tumbles.',
  'A week later, a postcard! Mrs. Adeyemi the mail carrier reads it out loud first. She always does. “Greetings from the Great Wall of China! It winds over mountains for miles and miles. Love, Kite.”',
  '“Greetings from Kenya! A giraffe licked me. Giraffe tongues are dark purple and almost as long as your arm! I think I turned left.”',
  '“Greetings from the Amazon! Pink dolphins live in this river. Really! Which way is home? Left again, I think.”',
  '“Greetings from Antarctica! Brrr! Penguin dads keep their eggs warm on their feet. My tail is an icicle.”',
  '“PS I miss you. The wind keeps blowing me the wrong way.” “Why does the wind blow?” asks {name}. “Warm air rises,” says Mrs. Adeyemi, “and cool air rushes in.”',
  '“The kite keeps turning left!” says {name}. “It needs a map!” So {name} gets a blank postcard and a pencil.',
  '{name} draws the way home: over the snow, the river, the grassland and the wall, to Gull Hill. In big letters: TURN RIGHT!',
  'On the front: “To Kite, care of the Wind.” From the top of Gull Hill, {name} holds it up, and a big gust takes it away.',
  'Every morning, {name} and Lumi watch the sky. Clouds. Birds. A plane. More clouds. Waiting is hard.',
  'Then, one windy afternoon, a little red speck. It grows bigger and bigger, and it’s turning RIGHT! The kite is home!',
  'Its tail is covered in stamps from all over the world. And Mrs. Adeyemi reads the stamps out loud, every single one.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'On top of Gull Hill, the wind tugs and tugs at {name}’s red kite with the long blue tail. Snap! The string breaks, and away it sails, over the trees and out to sea. Lumi chases it and tumbles.',
  'A week later, a postcard! Mrs. Adeyemi the mail carrier reads it out loud on the doorstep first. She always does. “Greetings from the Great Wall of China! It winds over mountains for thousands of miles. Love, Kite.”',
  '“Greetings from Kenya! A giraffe licked me on the nose. Giraffe tongues are dark purple and almost as long as your arm! I am basically famous here. I think I turned left.”',
  '“Greetings from the Amazon rainforest! Pink dolphins live in this river. Really pink! Really dolphins! It’s very steamy. Which way is home? Left again, I think.”',
  '“Greetings from Antarctica! Brrr! The penguin dads here keep their eggs warm on their feet all winter long. My tail is an icicle. I think I turned left. Again.”',
  '“PS I miss you. The wind keeps blowing me the wrong way.” “Why does the wind blow?” asks {name}. “When the sun warms air, it rises,” says Mrs. Adeyemi, “and cooler air rushes in.”',
  '{name} reads all the postcards again and spots something. “The kite keeps turning left! It’s bad at directions. It needs a map!” So {name} gets a blank postcard and a sharp pencil.',
  '{name} draws the whole way home: over the snow, along the river, across the grassland, past the wall, all the way to Gull Hill. And at the bottom, in big letters: TURN RIGHT!',
  'On the front, {name} writes: “To Kite, care of the Wind.” Mrs. Adeyemi nods. “Airmail.” From the top of Gull Hill, {name} holds it up high, and a big warm gust whisks it away.',
  'Every morning, {name} and Lumi sit on the hill and watch the sky. Clouds. Birds. A plane. More clouds. A cloud that looks like a sandwich. Waiting is hard.',
  'Then, one windy afternoon, a little red speck appears over the sea. It grows bigger and bigger, and it’s turning RIGHT! Lumi barks. The kite is home!',
  'Its long blue tail is covered in stamps from all over the world. {name} hangs the map on the wall. And Mrs. Adeyemi reads every stamp out loud, one at a time, with feeling.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'On top of Gull Hill, the wind tugs and tugs at {name}’s red kite with the long blue tail. Snap! The string breaks, and away it sails, over the trees, over the harbor and out to sea. Lumi chases it and tumbles head over tail.',
  'A week later, a postcard arrives! Mrs. Adeyemi the mail carrier reads it out loud on the doorstep first. She always does. “Greetings from the Great Wall of China! It winds over the mountains for thousands of miles. Love, Kite.”',
  '“Greetings from Kenya! A giraffe licked me right on the nose. Giraffe tongues are dark purple and almost as long as your arm! Everyone here knows me. I am basically famous. I think I turned left.”',
  '“Greetings from the Amazon rainforest! Pink dolphins live in this river. Really pink! Really dolphins! It is very steamy and very green. Which way is home? Left again, I think. Fairly sure.”',
  '“Greetings from Antarctica! Brrr! The penguin dads here keep their eggs warm on their feet all winter long, standing very still. My tail is an icicle. I think I turned left. Again.”',
  '“PS I miss you. The wind keeps blowing me the wrong way.” “Why does the wind blow at all?” asks {name}. “When the sun warms air, it rises,” says Mrs. Adeyemi, “and cooler air rushes in to fill the space. That rush is wind.”',
  '{name} spreads all the postcards on the floor and spots something. “The kite keeps turning left! It’s bad at directions. It needs a map!” So {name} gets a blank postcard and the sharpest pencil in the house.',
  '{name} draws the whole way home: over the snow, along the river, across the grassland, past the long wall, all the way to Gull Hill and the house with the blue door. And at the bottom, in huge letters: TURN RIGHT!',
  'On the front, {name} writes: “To Kite, care of the Wind.” Mrs. Adeyemi nods very seriously. “Airmail.” From the top of Gull Hill, {name} holds it up high, and a big warm gust whisks it out over the sea.',
  'Every morning, {name} and Lumi sit on the hill and watch the sky. Clouds. Birds. A plane. More clouds. A cloud that looks exactly like a sandwich. Waiting is hard, and Lumi gets hungry.',
  'Then, one windy afternoon, a little red speck appears over the sea. It grows bigger and bigger, and it’s turning RIGHT! Lumi barks and spins in circles. The kite is home!',
  'Its long blue tail is covered in stamps from all over the world. {name} ties it to a brand-new string with a double knot, and hangs the map on the wall. And Mrs. Adeyemi reads every stamp out loud, one at a time, with feeling.',
];

/** Ages 8-9 challenging. */
const step6: PageTexts = [
  'On top of Gull Hill, the wind tugs and tugs at {name}’s red kite with the long blue tail, as if it has somewhere important to be. Snap! The string breaks, and away it sails, over the trees, over the harbor and out to sea. Lumi chases it and tumbles head over tail.',
  'A week later, a postcard arrives, with its stamp stuck on upside down. Mrs. Adeyemi the mail carrier reads it out loud on the doorstep first. She always does. “Greetings from the Great Wall of China! It winds over the mountains for thousands of miles. Love, Kite.”',
  '“Greetings from Kenya! A giraffe licked me right on the nose. Giraffe tongues are dark purple and almost as long as your arm! Everyone on the grassland knows me now. I am basically famous. I think I turned left.”',
  '“Greetings from the Amazon rainforest! Pink dolphins live in this river. Really pink! Really dolphins! It is very steamy and very green, and something with a lot of legs said hello. Which way is home? Left again, I think. Fairly sure.”',
  '“Greetings from Antarctica! Brrr! The penguin dads here keep their eggs warm on their feet all winter long, standing very still and very patient. My tail is an icicle. I think I turned left. Again. Is that bad?”',
  '“PS I miss you. The wind keeps blowing me the wrong way.” “Why does the wind blow at all?” asks {name}. “When the sun warms the air, it rises,” says Mrs. Adeyemi, “and cooler air rushes in to fill the space. That rush is wind.”',
  '{name} spreads all the postcards out on the floor, like a detective, and spots something. “The kite keeps turning left! It’s just bad at directions. It needs a map!” So {name} gets a blank postcard and the sharpest pencil in the whole house.',
  '{name} draws the whole way home: over the snow, along the river, across the grassland, past the long wall, all the way to Gull Hill and the house with the blue door. And at the very bottom, in huge underlined letters: TURN RIGHT!',
  'On the front, {name} writes: “To Kite, care of the Wind.” Mrs. Adeyemi nods very seriously, as if this happens every day. “Airmail,” she says. From the top of Gull Hill, {name} holds it up high, and a big warm gust whisks it out over the sea.',
  'Every morning, {name} and Lumi sit on the hill and watch the sky. Clouds. Birds. A plane. More clouds. A cloud that looks exactly like a sandwich, which makes Lumi hungry. Waiting is hard, but they wait together.',
  'Then, one windy afternoon, a little red speck appears over the sea. It grows bigger and bigger and bigger, and, for the very first time, it’s turning RIGHT! Lumi barks and spins in circles. The kite is home!',
  'Its long blue tail is covered in stamps from all over the world. {name} ties it to a brand-new string with a double knot, just in case, and hangs the map on the wall. And Mrs. Adeyemi reads every single stamp out loud, one at a time, with feeling.',
];

export default {
  id: 'postcards-from-a-runaway-kite',
  title: 'Postcards From a Runaway Kite',
  mood: 'daytime',
  genre: 'adventure',
  voice: 'letters',
  touches: ['ask-why'],
  blurb:
    '{name}’s red kite blows away and starts sending postcards: from the Great Wall of China, a Kenyan grassland, the Amazon and Antarctica. It’s having a wonderful time, but it keeps turning left, and it misses home.',
  lesson: 'Paying close attention can help a friend find their way home.',
  artStyle:
    'Sunny, travel-poster gouache with flat bold shapes and a gentle printed grain; every postcard is shown as a real-looking card with a picture on one side and the kite’s loopy handwriting, a postmark and an upside-down stamp on the other. Places drawn with care and no clichés: the Great Wall winding over misty green mountains, a golden Kenyan grassland with acacia trees and a giraffe, a steamy green Amazon river with pink dolphins, white Antarctic ice with emperor penguins. Home is a seaside town with gulls, a grassy hill and a house with a blue door. The kite is red with a long blue ribbon tail and a cheerful painted face; Mrs. Adeyemi the mail carrier wears a navy uniform, round glasses and a big mail bag. Lumi is a small orange fox with a white-tipped tail. Bright, warm and wide-skied.',
  scenes: [
    'The red kite breaking free over Gull Hill; Lumi tumbling after it.',
    'Mrs. Adeyemi reading a postcard of the Great Wall aloud on the doorstep.',
    'A postcard from Kenya: a giraffe licking the kite.',
    'A postcard from the Amazon: pink river dolphins.',
    'A postcard from Antarctica: penguin dads with eggs on their feet, the kite’s tail frozen.',
    'The child asking why the wind blows; a little diagram of warm air rising.',
    'All the postcards on the floor; the child spotting the kite always turns left.',
    'The child drawing a map home with TURN RIGHT in big letters.',
    'The child on Gull Hill letting the wind take the postcard.',
    'The child and Lumi watching the sky; a cloud shaped like a sandwich.',
    'A red speck turning right over the sea, coming home.',
    'The kite home with a tail full of stamps; Mrs. Adeyemi reading them aloud.',
  ],
  text: {
    '2-3': { simple: step1, harder: step2, challenging: step3 },
    '4-5': { simple: step2, harder: step3, challenging: step4 },
    '6-7': { simple: step3, harder: step4, challenging: step5 },
    '8-9': { simple: step4, harder: step5, challenging: step6 },
  },
  choices: [
    {
      afterPage: 1,
      ask: 'The kite is gone! What should {name} do every morning: watch the sky, or check the mailbox?',
      options: [
        {
          icon: '☁️',
          label: 'Watch the sky',
          line: '{name} watches the sky every morning. Then, one day, the mail comes.',
        },
        {
          icon: '📬',
          label: 'Check the mailbox',
          line: '{name} checks the mailbox every morning. Then, one day, there’s something in it.',
        },
      ],
    },
    {
      afterPage: 7,
      ask: 'How should {name} mark home on the map: with a big red X, or a drawing of the blue door?',
      options: [
        {
          icon: '❌',
          label: 'A big red X',
          line: '{name} marks home with a big red X.',
        },
        {
          icon: '🚪',
          label: 'The blue door',
          line: '{name} marks home with a little drawing of the blue door.',
        },
      ],
    },
  ],
} satisfies StarterStory;
