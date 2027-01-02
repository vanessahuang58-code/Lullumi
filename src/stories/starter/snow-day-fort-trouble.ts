import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Snow day, {name}!',
  'Hi, Odette! Hi, Ruben!',
  'Build a fort!',
  'Mine is best! No, mine!',
  'Snowballs up…',
  'Wait. Where is Mo?',
  '{name} digs. Dig, dig!',
  'Poof! Ruben is snowy.',
  'Pat, pat. Strong!',
  'One big snow kingdom!',
  'Cocoa for all!',
  'More? Me too!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'It snowed all night! There’s no school today! {name} puts on boots and mittens and goes out to play.',
  'The kids next door are out too. They are Odette, Ruben and little Mo. All day long, Mo says just one thing. “Me too!”',
  'They each make a fort out of snow. Odette gives hers a very fancy name. It’s Castle Frostington the Third!',
  '“Mine is the best,” says Ruben. “No, mine is the best!” says Odette. “Me too!” says Mo.',
  'Ruben is mad. He picks up a snowball. Then everyone picks up a snowball! Uh-oh…',
  'But {name} sees a little bump in the snow. It’s moving! It goes from one fort to the next. Up pops Mo!',
  'Mo made a tunnel under the snow! “I have an idea!” says {name}. “Let’s make tunnels to all the forts! Then we can share them!” Dig, dig!',
  'Poof! The snow falls down on Ruben! Now he looks like a snowman. Everyone laughs. Even Ruben!',
  '“The snow is too dry,” says Ruben. “Wet snow sticks better.” He’s right! They pat it with wet snow. Now the tunnel is strong!',
  'Now all the forts go together. It’s one giant snow castle, and it belongs to everybody!',
  'Nana brings hot cocoa for all of them. Nobody is mad now. Not even Ruben.',
  '“Who wants some more?” asks Nana. “Me too!” says Mo. This time, it’s just the right thing to say!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Snow day! The school is closed, and the whole world is white. {name} pulls on boots, a hat and two mittens. Nana says, “Scarf!”',
  'Next door, Odette, Ruben and little Mo are already outside. Mo says only two words today: “Me too!”',
  'Everyone builds a fort. Odette names hers Castle Frostington the Third. Ruben’s has a window. {name}’s has a lookout tower.',
  '“Actually,” says Ruben, who knows a lot of things, “mine is the best.” “No, mine is!” says Odette. “Me too!” says Mo.',
  'Ruben picks up a snowball. Odette picks up a snowball. Everyone picks up a snowball. Everyone looks at everyone…',
  'But wait. {name} sees a little bump in the snow, crawling between the forts like a mole. It pops up. It’s Mo!',
  'Mo has made a tiny tunnel. “What if,” says {name}, “we join ALL the forts?” Snowballs down. Mittens out. Dig, dig, dig!',
  'Poof! The tunnel roof falls in, right on Ruben. He is a snowman now. Everyone laughs, even Ruben.',
  '“Actually,” says snowy Ruben, “wet snow sticks better.” And he’s right! Pat, pat, pat. Now the tunnel is strong.',
  'Three forts, one long tunnel, and one giant snow kingdom. Odette names it the Great Snow Kingdom of Everybody.',
  'Nana brings out hot cocoa for all, with marshmallows. “Actually,” says Ruben, “this is the best cocoa.” Nobody argues.',
  '“Who wants more?” asks Nana. “Me too!” says Mo. {name} grins. For the first time all day, that is exactly the right answer.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Snow day! The school is closed, and the whole world outside is white and quiet. {name} pulls on boots, a hat and two mittens. Nana calls from the kitchen, “Scarf!” And then, “The other scarf!”',
  'Next door, Odette, Ruben and little Mo are already outside, making snow angels. Mo is three, and today Mo says only two words, to everything: “Me too!”',
  'Everyone builds a fort. Odette names hers Castle Frostington the Third. (There was never a first or second.) Ruben’s has a window. {name}’s has a lookout tower.',
  '“Actually,” says Ruben, who knows a lot of things and says actually a lot, “mine is the best.” “No, mine is!” says Odette. “Me too!” says Mo, helpfully.',
  'Ruben picks up a snowball. Odette picks up a snowball. Everyone picks up a snowball. Everyone looks at everyone. Nobody moves. It is very, very quiet…',
  'But wait. {name} sees a little bump in the snow, crawling between the forts like a mole. It wiggles. It stops. It pops up, right inside {name}’s fort. It’s Mo!',
  'Mo has made a tiny tunnel all the way across. “What if,” says {name}, “we join ALL the forts together?” Snowballs down. Mittens out. Dig, dig, dig!',
  'Poof! The tunnel roof falls in, right on top of Ruben. Now he is a snowman with glasses. Everyone laughs, and after a second, Ruben laughs the loudest.',
  '“Actually,” says snowy Ruben, “wet snow sticks better than fluffy snow.” And for once, actually is a very useful word. Pat, pat, pat. Now the tunnel is strong.',
  'Three forts, one long tunnel, and one giant snow kingdom. Odette names it the Great Snow Kingdom of Everybody. Even Mo gets a tower.',
  'Nana brings out hot cocoa for everyone, with marshmallows bobbing on top. “Actually,” says Ruben, “this is the best cocoa.” And nobody argues at all.',
  '“Who wants more?” asks Nana. “Me too!” says Mo. And for the very first time all day, {name} notices, that is exactly the right answer.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Snow day! The school is closed, and the whole world outside is white and quiet and new. {name} pulls on boots, a hat and two mittens. Nana calls from the kitchen, “Scarf!” And then, “The other scarf! The warm one!”',
  'Next door, Odette, Ruben and little Mo are already outside, flapping out snow angels. Mo is three, and today Mo says only two words, to absolutely everything: “Me too!”',
  'Everyone builds a fort. Odette names hers Castle Frostington the Third. (There was never a first or a second.) Ruben’s has a square window. {name}’s has a lookout tower with an icicle flag.',
  '“Actually,” says Ruben, who knows a lot of things and says actually a lot, “mine is the best fort.” “No, mine is!” says Odette, hands on hips. “Me too!” says Mo, very helpfully.',
  'Ruben picks up a snowball. Odette picks up a snowball. Everyone picks up a snowball. Everyone looks at everyone. Nobody moves. It is very, very quiet, except for a crow on the fence…',
  'But wait. {name} sees a little bump in the snow, crawling between the forts like a mole under a blanket. It wiggles. It stops. It pops up, right inside {name}’s fort. It’s Mo, with a snowy nose!',
  'Mo has made a tiny tunnel, all the way across the yard. “What if,” says {name} slowly, “we join ALL the forts together?” Snowballs drop. Mittens come out. Dig, dig, dig!',
  'Poof! The tunnel roof falls in, right on top of Ruben. Now he is a snowman with glasses and a very surprised face. Everyone laughs, and after a second, Ruben laughs the loudest of all.',
  '“Actually,” says snowy Ruben, wiping his glasses, “wet snow sticks better than fluffy snow.” And for once, actually is a very useful word. Pat, pat, pat. Now the tunnel is strong.',
  'Three forts, one long, twisty tunnel, and one giant snow kingdom. Odette names it the Great Snow Kingdom of Everybody. Even Mo gets his own tower, which is mostly a lump.',
  'Nana brings out hot cocoa for everyone, with marshmallows bobbing on top like little boats. “Actually,” says Ruben, “this is the best cocoa in the world.” And nobody argues with that at all.',
  '“Who wants more?” asks Nana, holding up the pot. “Me too!” says Mo. And for the very first time all day, {name} notices, that is exactly the right answer. Everyone has more.',
];

/** Ages 8-9 challenging. */
const step6: PageTexts = [
  'Snow day! The school is closed, and the whole world outside is white and quiet and brand-new. {name} pulls on boots, a hat and two mittens, the wrong way round. Nana calls from the kitchen, “Scarf!” And then, “The other scarf! The warm one!”',
  'Next door, Odette, Ruben and little Mo are already outside, flapping out snow angels in the front yard. Mo is three, and today Mo says only two words, to absolutely everything anyone says: “Me too!”',
  'Everyone builds a fort. Odette names hers Castle Frostington the Third. (There was never a first or a second. She just likes the sound of it.) Ruben’s has a square window. {name}’s has a lookout tower with an icicle flag.',
  '“Actually,” says Ruben, who knows a lot of things and says actually a lot, “mine is the best fort, because of the window.” “No, mine is!” says Odette, hands on hips. “Me too!” says Mo, very helpfully.',
  'Ruben picks up a snowball. Odette picks up a snowball. Everyone picks up a snowball. Everyone looks at everyone. Nobody moves. It is very, very quiet, except for one crow on the fence, who is clearly enjoying this…',
  'But wait. {name} sees a little bump in the snow, crawling between the forts like a mole under a blanket. It wiggles. It stops. It wiggles again. It pops up, right inside {name}’s fort. It’s Mo, with a snowy nose and a big grin!',
  'Mo has made a tiny tunnel, all the way across the yard. “What if,” says {name} slowly, “we join ALL the forts together, with tunnels?” Snowballs drop to the ground. Mittens come out. Dig, dig, dig!',
  'Poof! The tunnel roof falls in, right on top of Ruben. Now he is a snowman with glasses, a red hat and a very surprised face. Everyone laughs, and after a second, Ruben laughs the loudest of all, and sneezes.',
  '“Actually,” says snowy Ruben, wiping his glasses on his scarf, “wet snow sticks together better than fluffy snow.” And for once, actually is a very useful word. Pat, pat, pat. Now the tunnel roof is strong.',
  'Three forts, one long, twisty tunnel, and one giant snow kingdom stretching across two yards. Odette names it the Great Snow Kingdom of Everybody. Even Mo gets his very own tower, which is mostly a lump.',
  'Nana brings out hot cocoa for everyone, on a tray, with marshmallows bobbing on top like little boats. “Actually,” says Ruben, “this is the best cocoa in the whole world.” And nobody argues with that at all.',
  '“Who wants more?” asks Nana, holding up the pot. “Me too!” says Mo. And for the very first time all day, {name} notices, that is exactly the right answer. So everyone has more, and the crow gets a marshmallow.',
];

export default {
  id: 'snow-day-fort-trouble',
  title: 'The Snow Day Fort Trouble',
  mood: 'daytime',
  genre: 'seasons',
  voice: 'family-talk',
  touches: ['big-little-moments', 'pretend-turns-real'],
  blurb:
    'On a snow day, {name} and the kids next door each build a fort and argue whose is best. Snowballs go up… until little Mo’s tiny tunnel gives {name} a much better idea.',
  lesson: 'Joining together can build something bigger and better than winning alone.',
  artStyle:
    'Crisp, wintry gouache with chalky white snow, flat shapes and fine pencil details, like a snow globe of two side-by-side backyards: three snow forts (a lumpy castle with turrets, one with a square window, one with a lookout tower and an icicle flag), a twisty snow tunnel, a wooden fence with a cheeky black crow, snow angels, and a kitchen window with Nana leaning out. Odette has red braids and a purple puffy coat; Ruben wears round glasses and a red bobble hat; little Mo is a tiny round bundle in a green snowsuit with a snowy nose. Nana carries a tray of cocoa mugs with marshmallows. Palette of snow white, ice blue, berry red and warm cocoa brown; bright, chatty and cozy.',
  scenes: [
    '{name} in boots and mittens at a snowy back door; Nana calling “Scarf!”',
    'Odette, Ruben and little Mo making snow angels next door.',
    'Three different snow forts going up side by side.',
    'Ruben and Odette arguing, hands on hips; Mo cheering “Me too!”',
    'Everyone holding a snowball, frozen still; a crow watching from the fence.',
    'A little bump in the snow popping up as Mo inside {name}’s fort.',
    'Everyone digging a tunnel between the forts with mittens.',
    'The tunnel roof collapsing on Ruben, now a snowman with glasses.',
    'Ruben patting wet snow to make the tunnel roof strong.',
    'One giant snow kingdom across two yards, with Mo’s lumpy tower.',
    'Nana bringing out a tray of hot cocoa with marshmallows.',
    'Mo holding up his mug for more; the crow with a marshmallow.',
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
      ask: 'What should {name} add to the fort: a snow flag, or a snow dog guard?',
      options: [
        {
          icon: '🚩',
          label: 'A snow flag',
          line: '{name} adds a flag made of a stick and an old scarf. There!',
        },
        {
          icon: '🐕',
          label: 'A snow dog guard',
          line: '{name} adds a lumpy snow dog to guard the door. There!',
        },
      ],
    },
    {
      afterPage: 7,
      ask: 'How should {name} help with the tunnel: dig with mittens, or with a sand spade?',
      options: [
        {
          icon: '🧤',
          label: 'Dig with mittens',
          line: '{name} digs with both mittens, fast as a puppy.',
        },
        {
          icon: '🪣',
          label: 'Use a sand spade',
          line: '{name} digs with an old red sand spade from summer.',
        },
      ],
    },
  ],
} satisfies StarterStory;
