import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Bakery open!',
  'The most perfect pie!',
  'Too wet! Sploosh.',
  'Pat, pat… crack!',
  'GRRR! So mad!',
  '“Walk with me?”',
  'Step, step, breathe.',
  'Smaller now.',
  'Look! A pattern!',
  'Acorn caps! Pop!',
  '“Magnificent!”',
  'Pat, pat. Ha, {name}!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  '{name} plays bakery in the garden. “My bakery is open!” says {name}. Dad comes to buy a pie. Wilbur, the littlest one, comes too.',
  '“I’ll make you a perfect pie out of mud,” says {name}. “It will be so smooth and round!”',
  '{name} puts in too much water. The pie is so wet that it runs over the side. “It’s mud soup,” says Dad.',
  'So {name} puts in more dirt. Now the pie stands up! But Wilbur pats it hard. Pat, pat! It cracks!',
  '{name} is SO mad. Stomp, stomp! “Wilbur! You ruined it! Now it’s NOT perfect!”',
  '“You are very mad,” says Dad. “That’s okay. Do you want to take a walk with me?”',
  'They walk around the garden. They take ten slow steps. Dad picks up acorn caps, the little hats that acorns wear. He puts them in his pocket.',
  '{name} breathes in and out. The mad feeling gets smaller. Now it’s very small.',
  '{name} looks at the pie from far away. The cracks look like the lines on a real pie!',
  '“Dad, can I have the acorn caps?” {name} puts them on the pie, and Wilbur pats them in. Now he’s helping!',
  '“Wow!” says Dad. “It’s not perfect. It’s even better!”',
  'Then Wilbur pats Dad on the head. Pat, pat! {name} laughs. It’s the best bakery ever!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  '“The Mud and Crumbs Bakery is open!” shouts {name} from behind the garden wall. Dad puts on a posh voice. “One pie, please.”',
  '“I’ll make you the most perfect mud pie in the whole world,” says {name}. “Smooth and round and tall. Just wait.”',
  'First try. Too much water! The pie slumps and slops over the side. “Ah,” says Dad. “Mud soup. Delightful.”',
  'Second try. Lots more dirt. It stands up tall! Then Wilbur pats it, because Wilbur pats everything. Crack! Crack! Crack!',
  '{name} goes hot all over. Stomp, stomp! “Wilbur! You ruined it! It’s NOT perfect, and it’s never going to be!”',
  'Dad takes off his monocle, which means the game is paused. “That’s a big feeling,” he says. “Want to walk it off with me?”',
  'Round the garden they go. One step, two steps, three. Dad keeps stopping to pick things up: an acorn cap, a feather, another acorn cap.',
  'By the tenth step and the tenth breath, the hot feeling has shrunk. It’s pebble-sized now, not mountain-sized.',
  'From across the garden, the cracked pie looks different. Wilbur’s pats made crisscross lines, just like a real pie crust!',
  '“Dad, your pockets!” Out come the acorn caps. {name} pops one into every square. Wilbur pats each one in, very gently.',
  'Dad puts his monocle back on. The game is on! He gasps. “My word. It’s not perfect. It’s MAGNIFICENT!”',
  '“Can I order another for Thursday?” asks Dad. “Sorry,” says {name}. “Closed on Thursdays.” Wilbur pats Dad’s head. Pat, pat.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  '“The Mud and Crumbs Bakery is open!” shouts {name} from behind the garden wall. Dad puts on a very posh voice and a bottle-cap monocle. “Good morning. One pie, please.”',
  '“Coming right up,” says {name}. “The most perfect mud pie in the whole world. Smooth and round and tall.” {name} gets the old pie tin, a spoon and a bucket of mud.',
  'First try. Too much water! The pie slumps and slides and slops over the edge of the tin. “Ah,” says Dad, peering through his monocle. “Mud soup. How delightful.” “It’s not SOUP,” says {name}.',
  'Second try. Lots more dirt this time. It stands up nice and tall! Then Wilbur toddles over and pats it, because Wilbur pats everything. Pat, pat, pat. Crack! Crack! Crack!',
  '{name} goes hot all over, from tummy to ears. Stomp, stomp, STOMP! “Wilbur! You ruined it! It’s cracked and it’s lumpy and it’s NOT perfect, and it never, ever will be!”',
  'Dad takes off his monocle, which means the game is on pause. He crouches down. “That’s a really big feeling,” he says. “I get those too. Want to walk it off with me? Ten big steps?”',
  'Round the garden they go. One big step, two big steps, three. Dad keeps stopping to pick things up, the way he always does: an acorn cap, an empty snail shell, a feather, another acorn cap.',
  'By the tenth step and the tenth breath, the hot, stompy feeling has shrunk. It isn’t gone. But now it’s pebble-sized, not mountain-sized. {name} can carry a pebble. “Ready to go back?” asks Dad.',
  'From across the garden, the cracked pie looks different. All of Wilbur’s pats made crisscross lines across the top, neat as a checkerboard, just like the crust on Grandma’s apple pie.',
  '“Dad, your pockets!” says {name}. Out come the acorn caps, the feather, the snail shell. {name} pops an acorn cap into every square, and Wilbur pats each one in, very, very gently. Pat.',
  'Dad puts his monocle back on, so the game is on again. He leans in. He gasps. “My word,” he says in his poshest voice. “This pie isn’t perfect. It’s something better. It’s MAGNIFICENT!”',
  'Dad pretends to take a bite. “Crunchy,” he says. “Can I order another for Thursday?” “Sorry, sir,” says {name}. “We’re closed on Thursdays. For mud reasons.” And Wilbur pats Dad’s bald spot.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  '“The Mud and Crumbs Bakery is open!” shouts {name} from behind the garden wall. Dad puts on a very posh voice and a bottle-cap monocle. “Good morning. I should like one pie, please.” Little Wilbur pats the wall.',
  '“Coming right up, sir,” says {name}. “The most perfect mud pie in the whole world. Smooth and round and tall, with no bumps.” {name} gets the old pie tin, a wooden spoon and a bucket of mud.',
  'First try. Too much water! The pie slumps and slides and slops over the edge of the tin. “Ah,” says Dad, peering through his monocle. “Mud soup. How delightful.” “It’s not SOUP,” says {name}. Wilbur pats it. Splat.',
  'Second try. Lots more dirt this time. It stands up nice and tall! Then Wilbur toddles over and pats it, because Wilbur pats everything: dogs, doors, Dad’s head. Pat, pat, pat. Crack! Crack! Crack!',
  '{name} goes hot all over, from tummy to ears, like a kettle about to whistle. Stomp, stomp, STOMP! “Wilbur! You ruined it! It’s cracked and it’s lumpy and it’s NOT perfect, and it never, ever will be!”',
  'Dad takes off his bottle-cap monocle, which means the game is on pause. He crouches down. “That’s a really big feeling,” he says. “I get those too, mostly in traffic. Want to walk it off with me? Ten big steps?”',
  'Round the garden they go. One big step, two big steps, three. Dad keeps stopping to pick things up, the way he always does, until his pockets clink: an acorn cap, an empty snail shell, a blue feather, five more acorn caps.',
  'By the tenth step and the tenth slow breath, the hot, stompy feeling has shrunk. It isn’t gone. But now it’s pebble-sized, not mountain-sized, and {name} can carry a pebble. “Ready to go back?” asks Dad. {name} nods.',
  'From all the way across the garden, the cracked pie looks completely different. All of Wilbur’s pats made crisscross lines across the top, as neat as a checkerboard, just like the crust on Grandma’s apple pie.',
  '“Dad, empty your pockets!” says {name}. Out come the acorn caps, the blue feather, the snail shell. {name} pops an acorn cap into every square and the feather on top, and Wilbur pats each one in, very, very gently.',
  'Dad puts his bottle-cap monocle back on, so the game is on again. He leans in very close. He gasps. “My word,” he says in his poshest voice. “This pie isn’t perfect. It’s something even better. It’s MAGNIFICENT!”',
  'Dad pretends to take one teeny bite. “Mmm. Crunchy,” he says. “Can I order another for Thursday?” “Sorry, sir,” says {name}, wiping both hands on both knees. “We’re closed on Thursdays. For mud reasons.” And Wilbur pats Dad’s bald spot.',
];

/** Ages 8-9 challenging. */
const step6: PageTexts = [
  '“The Mud and Crumbs Bakery is open!” shouts {name} from behind the garden wall. Dad puts on a very posh voice and a bottle-cap monocle. “Good morning. I should like one pie, please. Your finest.” Little Wilbur, who pats everything, pats the wall. Pat, pat.',
  '“Coming right up, sir,” says {name}. “The most perfect mud pie in the whole entire world. Smooth and round and tall, with no bumps at all.” {name} fetches the dented old pie tin, a wooden spoon and a bucket of the best mud from under the garden tap.',
  'First try. Too much water! The pie slumps and slides and slops right over the edge of the tin. “Ah,” says Dad, peering through his monocle. “Mud soup. How delightful.” “It’s not SOUP,” says {name}. Wilbur pats it anyway. Splat, splat.',
  'Second try. Lots more dirt this time, and it stands up nice and tall, just right! Then Wilbur toddles over and pats it, because Wilbur pats everything: dogs, doors, puddles, Dad’s bald spot. Pat, pat, pat. Crack! Crack! Crack! Crisscross cracks all over.',
  '{name} goes hot all over, from tummy to ears, like a kettle about to whistle. Stomp, stomp, STOMP! “Wilbur! You ruined it! It’s cracked and it’s lumpy and it’s NOT perfect, and it never, ever will be!” Wilbur’s lip wobbles. He pats his own knee.',
  'Dad takes off his bottle-cap monocle, which means the game is officially on pause. He crouches down next to {name}. “That’s a really big feeling,” he says. “I get those too, mostly in traffic. Want to walk it off with me? Ten big steps, ten big breaths?”',
  'Round and round the garden they go. One big step, two big steps, three. Dad keeps stopping to pick things up, the way he always does, until his pockets bulge and clink: an acorn cap, an empty snail shell, a blue feather, five more acorn caps. “You never know,” says Dad.',
  'By the tenth step and the tenth slow breath, the hot, stompy feeling has shrunk. It isn’t all gone. But now it’s pebble-sized, not mountain-sized, and {name} can carry a pebble just fine. “Ready to go back?” asks Dad. {name} nods, and takes his hand.',
  'From all the way across the garden, the cracked pie looks completely different. All of Wilbur’s pat-pat-pats made crisscross lines across the top, as neat as a checkerboard, just like the golden crust on Grandma’s famous apple pie. {name} stops walking. “Dad. DAD. Look.”',
  '“Dad, empty your pockets!” says {name}. Out come the acorn caps, the blue feather and the snail shell with nobody home. {name} pops an acorn cap into every square and sticks the feather on top, and Wilbur pats each one in, very, very gently. “Thank you, Wilbur,” says {name}.',
  'Dad puts his bottle-cap monocle back on, so the game is on again. He leans in very, very close. He gasps so hard the monocle pops out. “My word,” he says in his poshest voice. “This pie isn’t perfect. It’s something even better. It’s MAGNIFICENT!”',
  'Dad pretends to take one teeny, tiny bite. “Mmm. Crunchy,” he says. “Can I order another for Thursday?” “Sorry, sir,” says {name}, wiping both muddy hands on both muddy knees. “We’re closed on Thursdays. For mud reasons.” And Wilbur reaches up and pats Dad’s bald spot. Pat, pat.',
];

export default {
  id: 'most-perfect-mud-pie',
  title: 'The Most Perfect Mud Pie',
  mood: 'daytime',
  genre: 'feelings',
  voice: 'family-talk',
  touches: ['oops-to-wow', 'feelings-strategy'],
  blurb:
    'At the Mud and Crumbs Bakery, {name} wants to make Dad the most perfect mud pie. Then little Wilbur, who pats everything, pats it to pieces, and a walk round the garden changes how it looks.',
  lesson: 'When a big mad feeling comes, walk it off and breathe; then look again.',
  artStyle:
    'Sunny, scruffy watercolor and colored-pencil picture-book art with loose, lively outlines and lots of real backyard texture: a low brick garden wall used as a shop counter with a hand-lettered cardboard sign reading MUD AND CRUMBS BAKERY, a dripping garden tap, a dented pie tin, a bucket of glossy brown mud, a wooden spoon, mint and daisies along the path, acorn caps and a blue feather. Dad is tall and lanky with a bald spot, rolled-up sleeves and a bottle cap held to one eye as a monocle; little Wilbur is round, in a striped T-shirt and wellies, always reaching out to pat something. Warm greens, earthy browns and summer-sky blue; funny, tender, real family moments.',
  scenes: [
    '{name} behind the garden-wall bakery counter; Dad with a bottle-cap monocle; Wilbur patting the wall.',
    '{name} with a pie tin, wooden spoon and bucket of mud by the garden tap.',
    'A sloppy mud pie sliding over the edge of the tin; Dad peering through his monocle.',
    'Wilbur patting a tall mud pie; cracks spreading.',
    '{name} stomping, hot-faced and furious; Wilbur’s lip wobbling.',
    'Dad crouching beside {name}, monocle off, offering a hand.',
    '{name} and Dad walking big steps round the garden; Dad picking up acorn caps.',
    '{name} breathing slowly by the mint patch, calmer, holding Dad’s hand.',
    'The cracked pie seen from across the garden: a neat crisscross crust pattern.',
    '{name} pressing acorn caps into each square; Wilbur gently patting them in.',
    'Dad gasping so hard his monocle pops out: “Magnificent!”',
    'Dad pretending to take a bite; Wilbur patting Dad’s bald spot; {name} laughing.',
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
      ask: 'What should {name} stir into the mud pie: daisy petals, or crunchy leaves?',
      options: [
        {
          icon: '🌼',
          label: 'Daisy petals',
          line: '{name} stirs in some daisy petals. Very fancy.',
        },
        {
          icon: '🍂',
          label: 'Crunchy leaves',
          line: '{name} stirs in some crunchy brown leaves. Very fancy.',
        },
      ],
    },
    {
      afterPage: 7,
      ask: 'How should {name} breathe: like smelling a flower, or blowing out a candle?',
      options: [
        {
          icon: '🌸',
          label: 'Smell a flower',
          line: '{name} sniffs a pretend flower. Mmmm. Slow and deep.',
        },
        {
          icon: '🕯️',
          label: 'Blow a candle',
          line: '{name} blows out a pretend candle. Whoooo. Slow and long.',
        },
      ],
    },
  ],
} satisfies StarterStory;
