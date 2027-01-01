import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Good morning, zoo!',
  'Music on! Dance!',
  'Wiggle, jiggle, jump!',
  'FREEZE! A giraffe knot!',
  'FREEZE! One leg!',
  'FREEZE! Splash!',
  'Bongo can’t freeze.',
  '“My wiggles!”',
  '{name} holds a banana. Still…',
  'FREEZE! Bongo did it!',
  'Everybody… FREEZE!',
  'Shh. Tortoise is still frozen.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Keeper Fenna takes care of the animals at the zoo. Today she has something new for them. It’s a little red radio!',
  'Click! She turns it on. Music plays, and all the animals start to dance!',
  '{name} dances too. Wiggle, jiggle, jump! “Here’s the game,” says Fenna. “When the music stops, you have to FREEZE!”',
  'The music stops. FREEZE! The giraffe was twisting. Now her long neck is in a knot!',
  'The music plays, and then it stops. FREEZE! The flamingo is on one leg. The penguin stops in the middle of the slide!',
  'Dance, dance! FREEZE! The elephant stops with her trunk up. But water is still coming out! Splash! Everyone gets wet!',
  'But Bongo the monkey can’t freeze. His tail wiggles and wiggles. It bumps the radio. Click! The music starts again!',
  '“I can’t make my wiggles stop,” says Bongo. He’s sad. He goes and sits on a rock.',
  'Then {name} sees a banana. Monkeys love bananas! {name} holds it up and keeps it very, very still.',
  'Bongo looks at the banana. He looks and looks. He forgets to wiggle! The music stops. FREEZE! Bongo is frozen!',
  'One last song! Everybody dances. Everybody freezes. Even Bongo! Ta-da!',
  '“The winner is… the tortoise!” says Fenna. The tortoise hasn’t moved since the very first song!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Every morning, Keeper Fenna rolls her squeaky wheelbarrow through Tangerine Street Zoo. Today there’s something new on top: a little red radio!',
  'Click! The music starts. Boom-chicka-boom! The lions bob. The zebras bounce. Every animal in the whole zoo starts to dance!',
  '{name} dances too. Wiggle, wiggle, jiggle, jump! “Here’s the rule,” says Keeper Fenna. “When the music stops, everybody shouts FREEZE!”',
  'The music stops. “FREEZE!” The giraffe’s long neck ties itself in a loopy knot! Keeper Fenna writes on her clipboard: “Giraffe, nine points.”',
  'Music again, then stop. “FREEZE!” The flamingo stands on one leg. Easy! The penguin freezes halfway down the ice slide.',
  'Music, then stop. “FREEZE!” The elephant freezes with her trunk up high, still spraying water. Splish! Everybody gets a shower.',
  'But Bongo the monkey can’t freeze. His ears wiggle. His eyebrows wiggle. His tail wiggles so much it bumps the radio. Click! Music again! Everyone unfreezes. “Bongo!”',
  '“I try and try,” says Bongo, “but my wiggles just won’t stop!” He wiggles off to sit on a rock by himself.',
  'Then {name} spots a yellow banana in the wheelbarrow. {name} holds it up high and stays very, very, very still.',
  'Bongo stares at the banana. He doesn’t even blink. The music stops. “FREEZE!” Bongo is frozen like a statue!',
  'One last song! Everybody dances, and when it stops, the whole zoo freezes in one big, wobbly picture. “Best freeze ever!” says Keeper Fenna.',
  'Bongo munches his banana. Keeper Fenna writes one last score: “Tortoise, one hundred points.” The old tortoise by the gate has been frozen since the very first song.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Every morning, Keeper Fenna rolls her squeaky wheelbarrow through Tangerine Street Zoo. Keeper Fenna loves rules, straight lines and her clipboard. But today there’s something new on top of the buckets: a little red radio!',
  'Click! The music starts. Boom-chicka-boom! The lions bob their fuzzy heads. The zebras bounce on stripy legs. Every animal in the whole zoo starts to dance!',
  '{name} dances too. Wiggle, wiggle, jiggle, jump! “Okay, everybody, here’s the rule,” calls Keeper Fenna. “When the music stops, you shout FREEZE and don’t move!”',
  'The music stops. “FREEZE!” The giraffe freezes so fast that her long neck ties itself into a loopy knot. Keeper Fenna writes on her clipboard: “Giraffe, nine points. Extra point for the knot.”',
  'Music again, then stop. “FREEZE!” The flamingo stands on one pink leg. Easy, she does that all day! The penguin freezes halfway down the ice slide.',
  'Music, then stop. “FREEZE!” The elephant freezes with her trunk up high, still spraying water like a fountain. Splish, splash! Everybody gets a shower.',
  'But Bongo the monkey can’t freeze. His ears wiggle. His eyebrows wiggle. His tail wiggles so much that it bumps the radio. Click! The music starts again in the middle of the freeze! “Bongo!” sighs everyone.',
  '“I try and try,” says Bongo, “but my wiggles just won’t stop!” He wiggles off to sit on a rock all by himself, wiggling sadly.',
  'Then {name} spots a big yellow banana in the wheelbarrow. {name} holds it up high and stays very, very, very still. Not a wiggle.',
  'Bongo stares at the banana. He doesn’t even blink. The music stops. “FREEZE!” Bongo is frozen like a statue! Every animal cheers.',
  'One last song! Everybody dances their best dance, and when it stops, the whole zoo freezes in one big, wobbly picture. “Best freeze ever!” says Keeper Fenna.',
  'Bongo munches his banana, very slowly. Keeper Fenna writes one last score: “Tortoise, one hundred points.” The old tortoise by the gate has been frozen since the very first song. Nobody tells her.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Every morning, Keeper Fenna rolls her squeaky wheelbarrow through Tangerine Street Zoo. Keeper Fenna loves rules, straight lines and her clipboard, and she owns one rubber boot that nobody can explain. But today there’s something new on top: a little red radio!',
  'Click! The music starts. Boom-chicka-boom! The lions bob their fuzzy heads. The zebras bounce on stripy legs. The hippos sway in the mud. Every animal in the zoo starts to dance!',
  '{name} dances too. Wiggle, wiggle, jiggle, jump! “Okay, everybody, here’s the rule,” calls Keeper Fenna. “When the music stops, you shout FREEZE and don’t move a whisker!”',
  'The music stops. “FREEZE!” The giraffe freezes so fast that her long, long neck ties itself into a loopy knot, like a scarf. Keeper Fenna writes on her clipboard: “Giraffe, nine points. Extra point for the knot.”',
  'Music again, then stop. “FREEZE!” The flamingo stands on one pink leg. Easy, she does that all day long! The penguin freezes halfway down the ice slide, belly first.',
  'Music, then stop. “FREEZE!” The elephant freezes with her trunk up high, still spraying water like a fountain. Splish, splash, drip! Everybody gets a surprise shower.',
  'But Bongo the monkey can’t freeze. Not one tiny bit. His ears wiggle. His eyebrows wiggle. His tail wiggles so much that it bumps the radio. Click! The music starts again in the middle of the freeze! “Bongo!” sighs the whole zoo.',
  '“Freeze means freeze,” says Keeper Fenna, tapping her clipboard. “Not one whisker.” “I try and try,” says Bongo, “but my wiggles just won’t stop!” He wiggles off to sit on a rock all by himself.',
  'Then {name} spots a big yellow banana in the wheelbarrow, between the hay and the boot. {name} holds it up high and stays very, very, very still. Not one wiggle.',
  'Bongo stares at the banana. He doesn’t even blink. The music stops. “FREEZE!” Bongo is frozen like a statue in the park! Every animal in the zoo cheers.',
  'One last song! Everybody dances their very best dance, and when it stops, the whole zoo freezes together in one big, wobbly, wonderful picture. “Best freeze ever!” says Keeper Fenna.',
  'Bongo munches his banana, very, very slowly. Keeper Fenna writes one last score: “Tortoise, one hundred points.” The old tortoise by the gate has been frozen since the very first song. Nobody has the heart to tell her it’s over.',
];

/** Ages 8-9 challenging. */
const step6: PageTexts = [
  'Every morning, Keeper Fenna rolls her squeaky wheelbarrow through Tangerine Street Zoo. Keeper Fenna loves rules, straight lines and her clipboard, and she owns one rubber boot that nobody can explain. But today there’s something brand new balanced on top: a little red radio!',
  'Click! The music starts. Boom-chicka-boom, boom-chicka-boom! The lions bob their fuzzy heads. The zebras bounce on stripy legs. The hippos sway in the mud. Every animal in the whole zoo starts to dance!',
  '{name} dances too. Wiggle, wiggle, jiggle, jump! “Okay, everybody, here’s the rule,” calls Keeper Fenna, turning the volume down. “When the music stops, you shout FREEZE and you don’t move a whisker!”',
  'The music stops. “FREEZE!” The giraffe freezes so fast that her long, long neck ties itself into a loopy knot, like a scarf on a windy day. Keeper Fenna writes neatly on her clipboard: “Giraffe, nine points. Extra point for the knot.”',
  'Music again, then stop. “FREEZE!” The flamingo stands on one pink leg. Easy, she does that all day long anyway! The penguin freezes halfway down the ice slide, belly first, flippers out.',
  'Music, then stop. “FREEZE!” The elephant freezes with her trunk up high, still spraying water like a fountain in the town square. Splish, splash, drip! Everybody gets a surprise shower.',
  'But Bongo the monkey can’t freeze. Not one tiny bit. His ears wiggle. His eyebrows wiggle. His tail wiggles so much that it bumps the radio. Click! The music starts again right in the middle of the freeze, and every animal unfreezes. “Bongo!” sighs the whole zoo.',
  '“Freeze means freeze,” says Keeper Fenna, tapping her clipboard. “Not one whisker.” “I try and try,” says Bongo, “but my wiggles just won’t stop!” He wiggles off to sit on a rock all by himself, and his tail droops, which is the most still it has ever been.',
  'Then {name} spots a big yellow banana in the wheelbarrow, tucked between the hay and the mystery boot. {name} holds it up high, right where Bongo can see it, and stays very, very, very still. Not one wiggle.',
  'Bongo stares at the banana. He doesn’t even blink. His tail stops. His eyebrows stop. The music stops. “FREEZE!” Bongo is frozen like a statue in the park! Every animal in the zoo cheers.',
  'One last song! Everybody dances their very best dance, Bongo too, and when it stops, the whole zoo freezes together in one big, wobbly picture. Nothing is in a straight line. Keeper Fenna looks at it for a long time. “Best freeze ever,” she says, and wipes a happy tear.',
  'Bongo munches his banana, very slowly, to make it last. Keeper Fenna writes one last score: “Tortoise, one hundred points.” The old tortoise by the gate has been frozen since the very first song. Nobody has the heart to tell her it’s over.',
];

export default {
  id: 'freeze-dance-at-the-zoo',
  title: 'Freeze Dance at the Zoo',
  mood: 'daytime',
  genre: 'funny',
  voice: 'sing-along',
  touches: ['dance-break', 'shout-along'],
  blurb:
    'Keeper Fenna brings a radio to the zoo, and every animal joins the freeze dance. Everyone can freeze except Bongo the monkey, until {name} has a very still idea.',
  lesson: 'Some friends just need a different way to find their calm.',
  artStyle:
    'Bouncy, high-energy picture-book art in thick wax crayon over bright flat poster paint, with loose motion lines and little music notes drifting everywhere: a sunny zoo with orange paths, a squeaky green wheelbarrow holding a little red radio, buckets of fish and one lonely rubber boot. Keeper Fenna is a tall woman with a ginger ponytail, round glasses, khaki overalls and a clipboard she is never without. Bongo is a small brown monkey with huge expressive eyebrows and a curly tail, drawn wobbly with wiggle lines. A spotted giraffe with her neck in a loop, a pink flamingo on one leg, a penguin on an ice slide, a grey elephant with a fountain trunk, and a very old tortoise by the gate who never moves. Joyful, silly, sun-warm palette of tangerine, lime and sky blue.',
  scenes: [
    'Keeper Fenna pushing a wheelbarrow with a red radio through the zoo gate.',
    'Lions, zebras and hippos all dancing to the music.',
    '{name} dancing with Keeper Fenna pointing up, explaining the rule.',
    'The giraffe frozen with her neck in a loopy knot.',
    'The flamingo on one leg and the penguin frozen mid-slide.',
    'The elephant frozen with water spraying over everyone.',
    'Bongo the monkey wiggling from ears to tail to eyebrows.',
    'Bongo sitting sadly alone on a rock, still wiggling.',
    '{name} holding a banana up high, perfectly still.',
    'Bongo frozen like a statue, staring at the banana.',
    'The whole zoo frozen together in one big pose.',
    'Bongo eating his banana; the tortoise still frozen by the gate.',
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
      ask: 'Show the zoo a dance move, {name}! A twirly spin, or a big stomp?',
      options: [
        {
          icon: '🌀',
          label: 'A twirly spin',
          line: '{name} spins round and round like a top. Wheee!',
        },
        {
          icon: '🐘',
          label: 'A big stomp',
          line: '{name} stomps like an elephant. Stomp, stomp, STOMP!',
        },
      ],
    },
    {
      afterPage: 8,
      ask: 'How can {name} help Bongo stop wiggling: a big slow breath, or counting to three?',
      options: [
        {
          icon: '🌬️',
          label: 'A big slow breath',
          line: '{name} and Bongo breathe in, and out. Bongo still wiggles.',
        },
        {
          icon: '3️⃣',
          label: 'Count to three',
          line: '“One, two, three!” counts {name}. Bongo still wiggles.',
        },
      ],
    },
  ],
} satisfies StarterStory;
