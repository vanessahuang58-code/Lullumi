import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'I am a meatball.',
  'Spaghetti again. Sigh.',
  'So I rolled. Plop!',
  'No cars. Just water.',
  'Hhhhh! Zoom!',
  'Row, row, whee!',
  'Music in the square.',
  'Round glass! Like me!',
  'Slow… quiet…',
  '{name} found me.',
  'Captain Polpetto!',
  'Bye, spaghetti.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'I’m Polpetto. I’m a meatball. I live on a plate of spaghetti in Venice. That’s a city in Italy that’s built on the water.',
  'I sit on spaghetti every day. Forks go twirl, twirl. Sauce gets in my ears. I’m so tired of it. I sighed. Hhhhh.',
  'So I rolled right off my plate! Plop! I fell in some bread that was shaped like a boat. It slid out of the window and into the water.',
  'Venice doesn’t have cars. Its streets are made of water! So {name} came after me in a boat. Nova the cat came too. Nova hates water.',
  'I sighed a very big sigh. Hhhhh! And my bread boat zoomed away! My sigh was like the wind. It pushed me!',
  'I went past a man in a stripy shirt. He was singing in his boat. He was loud. He was not good at it.',
  'Then I came to a big square full of people. There was music, and somebody clapped. Was that for me? Maybe not.',
  'Next, I went by an island where people make things out of glass. They made pretty glass balls. They were round and shiny. Round, like me!',
  'I didn’t want to sigh anymore. So my boat went slowly. I just looked at everything. It was nice. I wasn’t tired now.',
  '{name} came up next to me. “You don’t have to sit on spaghetti,” said {name}. “In Italy, people eat meatballs without it!” Really? I didn’t know that.',
  'So I went back home, and I got a new job! I’m the captain of the bread boat. I bring the bread every morning. I sigh, and the boat goes!',
  'I’m still friends with spaghetti. But now I say hello from far away. I wave, and it wiggles.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'I’m Polpetto. I’m a meatball. I live on a plate of spaghetti at a little restaurant beside a canal in Venice, Italy.',
  'Spaghetti every day. Forks go twirl, twirl, twirl. Sauce gets in my ears. Nobody ever asks the meatball. I was so tired of it. I sighed a long sigh. Hhhhh.',
  'So I rolled. Off the plate, across the table and plop, into some crusty bread shaped like a boat. It slid out of the window and into the canal.',
  'Venice has no cars. The streets are water. So the chase was by boat, with a cat named Nova, who does not like water.',
  'I sighed again, a big one. Hhhhh! My bread boat zoomed forward. Huh. My sighs work like wind in a sail! I zipped under bridge after bridge.',
  'A boatman in a striped shirt and straw hat was singing. Loudly. Not well. I sighed at him and zoomed right past.',
  'In the big square of Venice, little orchestras played outside the cafés. As I floated by, somebody clapped. For me? It was probably for the violin.',
  'Then I drifted to an island where people blow glass. They made round, glowing glass balls. “Beautiful,” they said. About round things.',
  'I stopped sighing, so my boat slowed down. I just looked at things: washing lines, old walls turning gold, water slapping softly. I wasn’t tired anymore.',
  '{name} rowed up beside me. Nova was dripping and very cross. “You don’t have to sit on spaghetti,” said {name}. “In Italy, people eat meatballs without it.” Really?',
  'Back at the restaurant, Signora Benedetta made me captain of the bread boat. Every morning I bring the fresh rolls. I sigh, and off we go.',
  'Spaghetti and I are still friends. From a distance. I wave. It wiggles. Nova still hasn’t forgiven anybody.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'I’m Polpetto. I’m a meatball. I live on a plate of spaghetti at Trattoria Benedetta, a little restaurant beside a canal in Venice, Italy. Let me tell you something. I am tired.',
  'Spaghetti every day. Twirl, twirl, twirl. Sauce in my ears. Forks, everywhere. Nobody ever asks the meatball what the meatball wants. I sighed my longest sigh. Hhhhhhh.',
  'So I rolled. Off the plate, across the checkered tablecloth and plop, into a crusty bread boat on the windowsill. It slid down, slow as a snail, right into the canal.',
  'Venice has no cars. None. The streets are water, so the chase was by boat, with a cat named Nova, who does not like water. Nova made that very, very clear.',
  'I sighed again, a big one. Hhhhh! My bread boat zoomed forward. Huh. My sighs work like wind in a sail. I zipped under bridge after bridge. Venice has hundreds of them. I didn’t count.',
  'A boatman in a long black boat, wearing a striped shirt and a straw hat, was singing. Loudly. Not well. I sighed at him so hard that I zoomed right past his nose.',
  'In the big square of Venice, little orchestras were playing outside the cafés. As I floated by on the water, somebody clapped. For me? Probably for the violin. Still. I bowed.',
  'Then I drifted out to an island where people blow glass in hot, glowing ovens. They made round, shiny glass balls, red and blue and gold. “Beautiful,” they said. About round things. Hmm.',
  'I stopped sighing. I just floated, slowly, looking: washing lines between windows, old walls turning gold, water slapping softly on stone steps. For once, I wasn’t tired. I was noticing.',
  '{name} rowed up beside me. Nova was dripping and very cross. “Polpetto,” said {name}, “in Italy, meatballs don’t even usually go on spaghetti. They get their own little plate.” Wait. Really?',
  'Back at the trattoria, Signora Benedetta made me captain of the bread boat. Every morning I sail the fresh rolls to the tables by the canal. I steer by sighing. I’m very good at it.',
  'Spaghetti and I are still friends. From a distance. I wave. It wiggles. Everybody’s happy. Except Nova, who still hasn’t forgiven anybody for the water. Sigh.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'I’m Polpetto. I’m a meatball. I live on a plate of spaghetti at Trattoria Benedetta, a little restaurant beside a green canal in Venice, Italy. Let me tell you something. I am tired. Very tired.',
  'Spaghetti every day. Twirl, twirl, twirl. Sauce in my ears. Forks, everywhere. Cheese on my head, like a hat I didn’t ask for. Nobody ever asks the meatball what the meatball wants. I sighed my longest sigh. Hhhhhhh.',
  'So I rolled. Off the plate, across the checkered tablecloth and plop, into a crusty bread boat on the windowsill. It slid down the wall, slow as a snail, right into the canal. Bye.',
  'Venice has no cars. None. Not one. The streets are water, so the chase was by boat, with a cat named Nova, who does not like water. Nova made that very, very, very clear.',
  'I sighed again, a big one. Hhhhh! My bread boat zoomed forward. Huh. My sighs work like wind in a sail. I zipped under bridge after bridge. Venice has hundreds of them. I didn’t count. I was busy.',
  'A boatman in a long black boat, wearing a striped shirt and a straw hat, was singing to his passengers. Loudly. Not well. I sighed at him so hard that I zoomed right past his nose.',
  'In the big square of Venice, little orchestras were playing outside the cafés, violins and a piano. As I floated by on the water, somebody clapped. For me? Probably for the violin. Still. I bowed.',
  'Then I drifted out to an island where people blow glass in hot, glowing ovens. They made round, shiny glass balls, red and blue and gold. “Beautiful,” they said. About round things. Round things like me. Hmm.',
  'I stopped sighing. I just floated, slowly, looking: washing lines strung between windows, old walls turning gold in the sun, water slapping softly on stone steps. For once, I wasn’t tired. I was noticing.',
  '{name} rowed up beside me. Nova was dripping and very cross. “Polpetto,” said {name}, “in Italy, meatballs don’t even usually go on spaghetti. They get their own little plate.” Wait. Really? All this time?',
  'Back at the trattoria, Signora Benedetta made me captain of the bread boat. Every morning I sail the fresh rolls along the windowsill to the tables by the canal. I steer by sighing. I’m extremely good at it.',
  'Spaghetti and I are still friends. From a distance. I wave. It wiggles. Everybody’s happy. Except Nova, who still hasn’t forgiven anybody for the water, and probably never will. Sigh.',
];

/** Ages 8-9 challenging. */
const step6: PageTexts = [
  'I’m Polpetto. I’m a meatball. I live on a plate of spaghetti at Trattoria Benedetta, a little restaurant beside a green canal in Venice, Italy, a city built on water. Let me tell you something. I am tired. Very, very tired.',
  'Spaghetti every day. Twirl, twirl, twirl. Sauce in my ears. Forks, everywhere. Cheese on my head, like a hat I didn’t ask for. Nobody ever asks the meatball what the meatball wants. I sighed my longest, saddest sigh. Hhhhhhh.',
  'So I rolled. Off the plate, across the checkered tablecloth and plop, into a crusty bread boat on the windowsill. It slid down the wall, slow as a snail, right into the canal. I did not look back. Okay, I looked back once.',
  'Venice has no cars. None. Not one. The streets are water, so the chase was by boat, with {name} at the oars and a cat named Nova, who does not like water. Nova made that very, very, very clear.',
  'I sighed again, a big one. Hhhhh! My bread boat zoomed forward. Huh. My sighs work like wind in a sail. I zipped under bridge after bridge. Venice has more than four hundred of them. I didn’t count. I was busy sighing.',
  'A boatman in a long black boat called a gondola, wearing a striped shirt and a straw hat, was singing to his passengers. Loudly. Not well. I sighed at him so hard that I zoomed right past his nose. He kept singing.',
  'In the big square of Venice, little orchestras were playing outside the cafés, violins and a piano under the arches. As I floated by on the water, somebody clapped. For me? Probably for the violin. Still. I bowed. It seemed polite.',
  'Then I drifted out to an island called Murano, where people blow glass in hot, glowing ovens. They made round, shiny glass balls, red and blue and gold. “Beautiful,” they said. About round things. Round things like me. Hmm. Interesting.',
  'I stopped sighing. I just floated, slowly, looking: washing lines strung between windows, old walls turning gold in the evening sun, water slapping softly on stone steps. For once in my life, I wasn’t tired. I was noticing. It was nice.',
  '{name} rowed up beside me. Nova was dripping and very cross. “Polpetto,” said {name}, “in Italy, meatballs don’t even usually go on spaghetti. They get their own little plate.” Wait. Really? All this time? Nobody told the meatball.',
  'Back at the trattoria, Signora Benedetta made me captain of the bread boat. Every morning I sail the fresh rolls along the windowsill to the tables by the canal. I steer by sighing. I’m extremely good at it. I wear a tiny straw hat.',
  'Spaghetti and I are still friends. From a distance. I wave. It wiggles. Everybody’s happy. Except Nova, who still hasn’t forgiven anybody for the water, and who I suspect never will. Sigh. A happy one, this time.',
];

export default {
  id: 'meatball-who-sailed-through-venice',
  title: 'The Meatball Who Sailed Through Venice',
  mood: 'daytime',
  genre: 'cultures',
  voice: 'wry-first-person',
  touches: ['silly-food', 'slow-down'],
  blurb:
    'Polpetto the meatball is TIRED of sitting on spaghetti, so he rolls into a bread boat and sighs his way through the canals of Venice, with {name} and a very damp Nova rowing after him.',
  lesson:
    'You don’t have to stay where everyone expects you to belong, and slowing down helps you find out who you are.',
  artStyle:
    'Sun-washed ink-and-watercolor picture-book art with loose, scratchy pen lines and warm, faded plaster colors, like a travel sketchbook left out in the sun. Narrow green canals, arched bridges, peeling pink and ochre walls with washing lines, a long black gondola with a boatman in a striped shirt and straw hat, a huge square with arches and little café orchestras, and an island of glassblowers with glowing ovens and colorful glass balls. Polpetto is a round brown meatball with heavy-lidded, unimpressed eyes, a little frown and a sprig of parsley on top like a cowlick; his sighs are drawn as curly wind lines pushing his crusty bread boat. Later he wears a tiny straw hat. Nova is a grey cat sitting very upright in a rowboat, paws tucked, utterly offended by every splash. Signora Benedetta is short and cheerful with a white apron. Palette: canal green, terracotta, ochre and sunset gold. Dry humor, gentle and warm.',
  scenes: [
    'Polpetto slumped on a plate of spaghetti at a canal-side table, looking tired.',
    'Polpetto with sauce in his ears and cheese on his head, sighing.',
    'Polpetto rolling into a crusty bread boat that slides into the canal.',
    'The child rowing after him; Nova in the rowboat, offended by the water.',
    'Polpetto’s big sigh blowing the bread boat under a stone bridge.',
    'A gondolier in a striped shirt singing loudly as the bread boat zooms past.',
    'The big square with arches and a café orchestra; Polpetto bowing.',
    'Glassblowers on an island holding up round glowing glass balls.',
    'Polpetto floating slowly past washing lines and golden walls.',
    'The child rowing beside him; Nova dripping and cross.',
    'Polpetto in a tiny straw hat, captain of the bread boat full of rolls.',
    'Polpetto waving to the spaghetti, which wiggles back; Nova scowling.',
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
      ask: 'How should {name} chase the runaway meatball?',
      options: [
        {
          icon: '🚣',
          label: 'In a rowboat',
          line: '{name} grabbed a little rowboat. I saw. I sighed.',
        },
        {
          icon: '🚤',
          label: 'On the water bus',
          line: '{name} hopped on the water bus, then into a rowboat. I saw. I sighed.',
        },
      ],
    },
    {
      afterPage: 9,
      ask: 'What should {name} call out to Polpetto?',
      options: [
        {
          icon: '🏠',
          label: 'Come home!',
          line: '“Polpetto!” called {name}. “Come home!”',
        },
        {
          icon: '🤝',
          label: 'You belong!',
          line: '“Polpetto!” called {name}. “You belong with us!”',
        },
      ],
    },
  ],
} satisfies StarterStory;
