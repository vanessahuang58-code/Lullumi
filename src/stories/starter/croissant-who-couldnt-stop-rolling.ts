import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Bonjour, bakery!',
  'Oops, Bijou! Roll!',
  'Roll, roll… a beret!',
  'Roll, roll… a paintbrush!',
  'Roll, roll… a poodle!',
  'Roll, roll… a balloon!',
  'Roll, roll… a pigeon!',
  'Roll, roll… a baguette!',
  'Faster! Faster!',
  'BUMP! Down they go!',
  '{name} looks. Flakes!',
  'Breakfast for all!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  '“Bonjour!” says {name}. That means hello in French. {name} is in a little bakery in Paris. It’s at the very top of a hill.',
  'Bijou is a croissant. That’s a curly roll that drops crumbs all over. She’s in the window. Bump! She falls and rolls right out the door!',
  'Down the steps she rolls! She rolls under a hat, and it lands on her head. It’s called a beret. A croissant in a beret!',
  'She rolls past a painter who is painting a picture. A paintbrush sticks to her! Paintbrush, beret, croissant! Down, down the hill they go!',
  'Here’s a poodle named Pompom. He doesn’t like to walk. “Carry me!” he says, and he jumps on. Poodle, paintbrush, beret, croissant!',
  'A yellow balloon gets stuck on them too. Its string wraps around and around. Balloon, poodle, paintbrush, beret, croissant!',
  'A pigeon wants to eat Bijou’s crumbs, so it hops on! Pigeon, balloon, poodle, paintbrush, beret, croissant!',
  'A long loaf of bread falls out of a basket. It’s called a baguette. Baguette, pigeon, balloon, poodle, paintbrush, beret, croissant!',
  'They roll faster and faster! They can’t stop! They roll all the way to the Eiffel Tower. It’s the tallest tower in Paris!',
  'BUMP! They hit the bottom of the tower and fall down in a big pile. “Oh dear,” says Bijou. “Look at my mess. I drop crumbs everywhere I go.”',
  'But {name} looks back. Bijou’s crumbs made a long line, all down the hill! Everyone followed the crumbs to get here. The painter, the baker and Pompom’s owner all come!',
  '“We’re all here, so let’s have breakfast!” says {name}. They sit on the grass and eat together. And Bijou gets the best seat of all!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  '“Bonjour!” says {name}, stepping into a little bakery at the top of Montmartre, the hill in Paris with all the stairs. In Paris, you always say hello when you come in.',
  'In the window sits Bijou, a curly croissant who is VERY fussy. “Pardon me, I am flaking,” she sighs. Then, bump! She rolls right out the door.',
  'Down the long stone steps she rolls, bumpity-bump, and a beret falls right on top. A croissant in a beret, rolling down the hill!',
  'Through the square where painters paint, a paintbrush sticks on. A paintbrush, a beret and a croissant, rolling down the hill!',
  'A fluffy poodle who never likes to walk hops on. “Carry me!” A poodle, a paintbrush, a beret and a croissant, rolling down the hill!',
  'A yellow balloon string wraps around them all. A balloon, a poodle, a paintbrush, a beret and a croissant, rolling down the hill!',
  'A pigeon, chasing Bijou’s flakes, flaps on. A pigeon, a balloon, a poodle, a paintbrush, a beret and a croissant, rolling, rolling!',
  'A long baguette tumbles from a basket. A baguette, a pigeon, a balloon, a poodle, a paintbrush, a beret and a croissant!',
  'Faster and faster, along the river, under the bridges, all the way to the Eiffel Tower, tall and lacy and brown!',
  'BUMP! They hit the bottom of the tower and topple into a heap. “Oh dear,” sighs Bijou. “I am a mess. I always leave flakes everywhere.”',
  'But {name} looks back and sees a long, golden trail of flakes. And following the flakes come the painter, the poodle’s owner and the baker!',
  'So everyone has breakfast together on the grass under the tower. Bijou, the guest of honor, sits on a cushion. The pigeon tidies up her flakes.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  '“Bonjour!” says {name}, stepping into a little bakery at the top of Montmartre, the hill in Paris with all the stairs. In Paris, you always say hello to the baker when you come in, and Monsieur Mouton says it back.',
  'In the window sits Bijou, a curly croissant who is VERY fussy about being neat. “Pardon me, I am flaking,” she sighs, brushing at her crumbs. A delivery boy bumps the tray, and Bijou rolls right out the door!',
  'Down the long stone steps she rolls, bumpity-bump, and a beret blows off a gentleman’s head and lands right on top. A croissant in a beret, rolling down the hill!',
  'Through the square where painters sit at their easels, a paintbrush sticks to her, dripping blue. A paintbrush, a beret and a croissant, rolling down the hill! The painter shouts, “My brush!”',
  'A fluffy white poodle named Pompom, who never, ever likes to walk, hops on for a free ride. “Carry me!” A poodle, a paintbrush, a beret and a croissant, rolling down the hill!',
  'A yellow balloon string wraps around and around them all. A balloon, a poodle, a paintbrush, a beret and a croissant, rolling down the hill! The paintbrush paints Pompom’s tail blue.',
  'A pigeon, who has been following Bijou’s flakes all morning, flaps on to keep eating. A pigeon, a balloon, a poodle, a paintbrush, a beret and a croissant, rolling, rolling, rolling!',
  'A long baguette tumbles out of a shopping basket and joins in. A baguette, a pigeon, a balloon, a poodle, a paintbrush, a beret and a croissant, rolling, rolling, ROLLING!',
  'Faster and faster they go, along the river, under the bridges, past the boats, all the way to the Eiffel Tower, tall and lacy and brown! {name} runs behind, puffing.',
  'BUMP! They hit the bottom of the tower and topple into a heap. Beret, brush, poodle, balloon, pigeon, baguette, everywhere! “Oh dear,” sighs Bijou. “I am a mess. I always leave flakes everywhere.”',
  'But {name} looks back and laughs. Bijou’s flakes have left a long, golden trail all the way across Paris. And following the trail come the gentleman, the painter, the baker and Pompom’s owner!',
  'So everyone has breakfast together on the grass under the tower. Bijou, the guest of honor, sits on a cushion and is not eaten. The pigeon tidies her flakes. Pompom refuses to walk home.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  '“Bonjour!” says {name}, stepping into a little bakery at the top of Montmartre, the hill in Paris with all the stairs. In Paris, you always say hello to the baker when you come into a shop, and Monsieur Mouton says it right back, with flour on his mustache.',
  'In the window sits Bijou, a curly croissant who is VERY fussy about being neat. “Pardon me, I am flaking,” she sighs, brushing at her crumbs, which only makes more crumbs. A delivery boy bumps the tray, and Bijou rolls right out the door!',
  'Down the long stone steps she rolls, bumpity-bump, bumpity-bump, and a beret blows off a gentleman’s head and lands right on top. A croissant in a beret, rolling down the hill!',
  'Through the square where painters sit at their easels, a paintbrush sticks to her, dripping blue. A paintbrush, a beret and a croissant, rolling down the hill! The painter jumps up and shouts, “My brush! My best brush!”',
  'A fluffy white poodle named Pompom, who never, ever likes to walk anywhere, hops on for a free ride. “Carry me!” A poodle, a paintbrush, a beret and a croissant, rolling down the hill!',
  'A yellow balloon string wraps around and around them all, tight as a bow. A balloon, a poodle, a paintbrush, a beret and a croissant, rolling down the hill! And the dripping paintbrush paints Pompom’s tail blue.',
  'A pigeon, who has been following Bijou’s flakes all morning, flaps on so it can keep eating. A pigeon, a balloon, a poodle, a paintbrush, a beret and a croissant, rolling, rolling, rolling!',
  'A long baguette tumbles out of a shopping basket and joins in, poking out like a flagpole. A baguette, a pigeon, a balloon, a poodle, a paintbrush, a beret and a croissant, rolling, rolling, ROLLING!',
  'Faster and faster they go, along the river, under the stone bridges, past the boats, all the way to the Eiffel Tower, tall and lacy and brown! {name} runs behind, puffing and calling, “Wait for me!”',
  'BUMP! They hit the bottom of the tower and topple into a heap. Beret, brush, poodle, balloon, pigeon and baguette, everywhere! “Oh dear,” sighs Bijou, very dramatically. “I am a mess. I always leave flakes everywhere I go.”',
  'But {name} looks back and laughs. Bijou’s flakes have left a long, golden trail all the way across Paris. And following the trail, one by one, come the gentleman, the painter, the baker and Pompom’s very tired owner!',
  'So everyone has breakfast together on the grass under the tower, with the baguette, jam and hot chocolate. Bijou, the guest of honor, sits on a cushion and is not eaten. The pigeon tidies her flakes. Pompom refuses to walk home.',
];

/** Ages 8-9 challenging. */
const step6: PageTexts = [
  '“Bonjour!” says {name}, stepping into a little bakery at the top of Montmartre, the hill in Paris with all the stairs. In Paris, you always say hello to the baker when you come into a shop, and Monsieur Mouton says it right back, with flour on his mustache and a pencil behind his ear.',
  'In the window sits Bijou, a curly croissant who is VERY fussy about being neat. “Pardon me, I am flaking,” she sighs, brushing at her crumbs, which only makes more crumbs. Then a delivery boy bumps the tray with his elbow, and Bijou rolls right out the door!',
  'Down the long stone steps she rolls, bumpity-bump, bumpity-bump, past the lampposts and the sleepy cafés, and a beret blows off a gentleman’s head and lands right on top. A croissant in a beret, rolling down the hill!',
  'Through the square where painters sit at their easels, painting the rooftops, a paintbrush sticks to her, dripping blue. A paintbrush, a beret and a croissant, rolling down the hill! The painter jumps up and shouts, “My brush! My best brush! I was just doing the sky!”',
  'A fluffy white poodle named Pompom, who never, ever likes to walk anywhere if she can help it, hops on for a free ride. “Carry me!” A poodle, a paintbrush, a beret and a croissant, rolling down the hill!',
  'A yellow balloon string wraps around and around them all, as tight as a ribbon on a present. A balloon, a poodle, a paintbrush, a beret and a croissant, rolling down the hill! And the dripping paintbrush paints Pompom’s tail a very surprising blue.',
  'A pigeon, who has been following Bijou’s flakes all morning like a trail of breakfast, flaps on so it can keep eating. A pigeon, a balloon, a poodle, a paintbrush, a beret and a croissant, rolling, rolling, rolling!',
  'A long baguette tumbles out of a shopping basket and joins in, poking out of the bundle like a flagpole. A baguette, a pigeon, a balloon, a poodle, a paintbrush, a beret and a croissant, rolling, rolling, ROLLING!',
  'Faster and faster they go, along the river, under the old stone bridges, past the long, flat boats, all the way to the Eiffel Tower, tall and lacy and brown, like iron knitting. {name} runs behind, puffing and calling, “Wait for me!”',
  'BUMP! They hit the bottom of the tower and topple into a heap. Beret, brush, poodle, balloon, pigeon and baguette, everywhere! “Oh dear,” sighs Bijou, very dramatically, with one hand on her forehead. “I am a mess. I always leave flakes everywhere I go.”',
  'But {name} looks back and laughs. Bijou’s flakes have left a long, golden trail all the way across Paris, like crumbs in a fairy tale. And following the trail, one by one, come the gentleman, the painter, the baker and Pompom’s very tired owner!',
  'So everyone has breakfast together on the grass under the tower, with the baguette, apricot jam and hot chocolate. Bijou, the guest of honor, sits on a cushion and is not eaten. The pigeon tidies her flakes. And Pompom, with her new blue tail, refuses to walk home.',
];

export default {
  id: 'croissant-who-couldnt-stop-rolling',
  title: 'The Croissant Who Couldn’t Stop Rolling',
  mood: 'daytime',
  genre: 'cultures',
  voice: 'cumulative',
  touches: ['silly-food', 'pile-up'],
  blurb:
    'Bijou the very fussy, very flaky croissant rolls out of a Paris bakery and down the hill, picking up a beret, a paintbrush, a lazy poodle and more, all the way to the Eiffel Tower. {name} follows, and Bijou’s messy flakes turn out to save the day.',
  lesson: 'The messy thing about you might be the trail that brings everyone together.',
  artStyle:
    'Airy, loose ink-and-watercolor art with lively scratchy lines and lots of white paper, in soft butter yellow, Paris gray-blue, rooftop zinc and pops of red: a corner bakery on a steep hill of stone steps and old lampposts, a square of painters at easels, the river with stone bridges and long flat boats, and the lacy brown Eiffel Tower above a wide green lawn. Bijou is a plump, curly golden croissant with a dramatic little face and flakes always drifting off her. Monsieur Mouton is a tall baker with a floury mustache; Pompom is a fluffy white poodle who later has a blue-painted tail; the pigeon is plump and gray with a purple shine. The rolling bundle grows bigger and sillier on every page. Elegant, funny and light, nothing scary.',
  scenes: [
    'A little bakery at the top of a steep Paris hill; {name} saying hello.',
    'Bijou sighing at her flakes, then rolling out the door.',
    'Bijou bouncing down the stone steps with a beret landing on top.',
    'The painters’ square; a blue paintbrush sticking on.',
    'Pompom the poodle hopping aboard for a ride.',
    'A yellow balloon wrapped around the bundle; Pompom’s tail turning blue.',
    'A pigeon flapping on to peck the flakes.',
    'A baguette poking out of the rolling bundle like a flagpole.',
    'The bundle racing along the river toward the Eiffel Tower, {name} behind.',
    'Everything toppled in a heap at the bottom of the tower.',
    '{name} pointing at a golden trail of flakes; everyone following it.',
    'Breakfast on the grass under the tower; Bijou on a cushion.',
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
      ask: 'How should {name} chase Bijou down the hill?',
      options: [
        {
          icon: '🏃',
          label: 'Run down the steps',
          line: '{name} runs down the steps, two at a time!',
        },
        {
          icon: '🛴',
          label: 'Ride a scooter',
          line: '{name} zooms after Bijou on a little scooter!',
        },
      ],
    },
    {
      afterPage: 10,
      ask: 'What should {name} do with the big tangled heap?',
      options: [
        {
          icon: '🎈',
          label: 'Untie the balloon',
          line: '{name} unties the balloon string, and the heap falls apart.',
        },
        {
          icon: '🐩',
          label: 'Lift off Pompom',
          line: '{name} lifts Pompom off the top, and the heap falls apart.',
        },
      ],
    },
  ],
} satisfies StarterStory;
