import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Shh, {name}. Rattle, clink!',
  'Pocket? A bell!',
  'Pocket? A ladle!',
  'Pocket? A slipper!',
  'Grumpy Rollo.',
  'Gold in the well!',
  'Too heavy! Coat off.',
  'Quick, {name}! Lift!',
  'Pocket? Nothing. Shh.',
  'Splish! The moon!',
  'Sorry, everyone.',
  'Doors open!',
  'Pocket? A bun! Goodnight.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'On the Little Moon, {name} and Dilly hear: rattle, clink, jingle!',
  '“Rollo, what’s in your pocket?” “The baker’s bell. Finders keepers!”',
  '“Rollo, what’s in your pocket?” “Granny Mole’s ladle. Finders keepers!”',
  '“What’s in your pocket?” “A goose’s slipper!” Dilly counts: forty-five things!',
  'Rollo sits by the well. “Nobody ever waves at me.”',
  '{name} sees something round and gold, down in the well.',
  '“Finders keepers!” But the coat is too heavy. Off it comes!',
  'Down goes Rollo. {name} and Dilly lift the jangly coat.',
  'Bell, ladle, slipper… everything goes home. The coat is quiet.',
  'Splish! At the bottom, Rollo finds… just the moon.',
  '“I tricked them, and they tricked me,” Rollo sniffs. “Sorry.”',
  'Now Rollo is quiet. Doors open. “Come for breakfast!”',
  'What’s in his pocket? A warm bun. Goodnight, {name}.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'It is night on the Little Moon. {name} and Dilly the dormouse are counting stars when they hear: rattle, clink, jingle!',
  'Here comes Rollo the raccoon in his coat of pockets. “Rollo, what’s in your pocket?” “The baker’s bell! Finders keepers!”',
  '“Rollo, Rollo, what’s in your pocket?” “Granny Mole’s soup ladle! Finders keepers!” But it wasn’t lost. It was on her windowsill.',
  '“Rollo, Rollo, what’s in your pocket?” “A goose’s left slipper!” Dilly counts every clink. “That’s forty-five things that aren’t yours!”',
  'They follow him to the old wishing well. Rollo sits down with a grumpy clank. “Everyone hears me coming and shuts their doors.”',
  '{name} peeks over the edge. Down in the dark water, something round and golden glows. “Rollo,” calls Dilly, “there’s something golden down there!”',
  '“Finders keepers!” But Rollo’s coat is so heavy the bucket groans. “What’s in your pocket?” “Too much!” He hangs it up and climbs in.',
  'Squeak, squeak, down goes the bucket. Quick as mice, {name} and Dilly lift the heavy, jangly coat off its hook.',
  'Bell to the bakery. Ladle to Granny Mole. Slipper to the goose. “Coat, what’s in your pocket?” Nothing. Not even a clink.',
  'Splish! At the bottom, Rollo grabs the golden thing. It wobbles into ripples. It is only the moon, shining in the water!',
  'Rollo climbs up, dripping. “I tricked everybody, and then I got tricked,” he sniffs. {name} asks, “Want to say sorry?” Rollo nods.',
  'Without the rattle, Rollo tiptoes to each door and knocks. “Sorry.” And the doors stay open! “Come to breakfast,” says Granny Mole.',
  '“Rollo, what’s in your pocket?” “One warm bun.” Rollo yawns. Dilly counts sleepy stars: one, two… Goodnight, {name}.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'It is bedtime on the Little Moon, along Lanternwell Lane. {name} and Dilly Thimblenose, a tiny dormouse who counts everything, are counting stars. Then they hear it: rattle, clink, jingle!',
  'Here comes Rollo Snitchpocket, a round raccoon in a long coat with pockets all over. “Rollo, Rollo, what’s in your pocket?” “The baker’s bell! Finders keepers!” But it was never lost.',
  '“Rollo, Rollo, what’s in your pocket?” “Granny Mole’s soup ladle! Finders keepers!” Rollo hums as he sneaks, which is not very sneaky. The ladle was only cooling on her windowsill.',
  '“Rollo, Rollo, what’s in your pocket?” “A goose’s left slipper!” Behind him, a goose hops crossly on one foot. Dilly counts every clink. “Forty-five things, and not one of them is yours!”',
  '{name} and Dilly follow Rollo to the old wishing well at the end of the lane. Rollo flops down with a clank. “Everyone hears me rattle and shuts their doors. So I keep things.”',
  '{name} peeks over the edge of the well. Down in the dark water, something round and golden is glowing. {name} whispers to Dilly, and Dilly calls, “Rollo! There’s something golden down there!”',
  '“Golden? Finders keepers!” Rollo jumps into the bucket, but his coat is so heavy the rope groans. “Rollo, what’s in your pocket?” “Too much!” He hangs the coat on the hook and down he goes.',
  'Squeak, squeak, goes the rope, lower and lower. Quick and quiet, {name} and Dilly lift the jangling coat off its hook. Dilly counts the pockets: forty-four, plus one sewn inside the collar.',
  'Bell back on the bakery door. Ladle back on the windowsill. Slipper back on the goose, who sighs happily. “Coat, coat, what’s in your pocket?” Nothing at all. Not one clink.',
  'Splish! At the bottom of the well, Rollo reaches for the golden thing. It wobbles into ripples and slides through his paws. It is only the moon, shining in the water!',
  'Rollo climbs up the rope, dripping and sniffy. “I tricked the whole lane, and the lane tricked me right back,” he grumbles. Then, smaller: “I didn’t like how that felt.” {name} asks, “Want to say sorry?”',
  'In his empty coat, Rollo makes no sound at all. He knocks at every door. “Sorry.” For the first time, nobody shuts one. “Come to breakfast tomorrow,” says Granny Mole, and tucks something in his pocket.',
  '“Rollo, Rollo, what’s in your pocket?” “One warm bun, and it’s mine.” He curls up in his tree. Dilly counts sleepy stars: one, two, thr… and snores. Goodnight, {name}.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'It is bedtime on the Little Moon, along a crooked street called Lanternwell Lane. {name} and Dilly Thimblenose, a tiny dormouse who counts absolutely everything, are counting stars from Dilly’s doorstep. Then they hear it: rattle, clink, jingle!',
  'Here comes Rollo Snitchpocket, a round, pot-bellied raccoon in a long patchwork coat with pockets all over it. “Rollo, Rollo, what’s in your pocket?” “The baker’s bell! Finders keepers!” But that bell was never lost.',
  '“Rollo, Rollo, what’s in your pocket?” “Granny Mole’s soup ladle! Finders keepers!” Rollo hums while he sneaks, which is not a very sneaky thing to do. The ladle had only been cooling on her windowsill.',
  '“Rollo, Rollo, what’s in your pocket?” “A goose’s left slipper!” Behind him, a goose in one slipper hops crossly down the lane. Dilly counts every clink. “That’s forty-five things, and not one of them is yours!”',
  '{name} and Dilly follow Rollo to the old stone wishing well at the end of the lane. Rollo flops down with a grumpy clank. “Everybody hears me rattling and shuts their doors,” he mutters. “So I keep things instead.”',
  '{name} peeks over the edge of the well. Far down in the dark water, something round and golden is glowing. {name} whispers an idea to Dilly, and Dilly calls out, “Rollo! There’s something golden down there!”',
  '“Golden? Finders keepers!” Rollo leaps into the bucket, but his coat is so heavy that the rope groans and creaks. “Rollo, what’s in your pocket?” “Too much!” He hangs the coat on the hook, and down he goes.',
  'Squeak, squeak, goes the rope, lower and lower into the dark. Quick and quiet, {name} and Dilly lift the jangling coat off its hook. Dilly counts the pockets: forty-four on the outside, plus a secret one inside the collar.',
  'The bell goes back on the bakery door. The ladle goes back on the windowsill. The slipper goes back on the goose, who sighs with happiness. “Coat, coat, what’s in your pocket?” Nothing at all. Not one single clink.',
  'Splish! At the bottom of the well, Rollo reaches for the golden thing. It wobbles into ripples and slips right through his paws. It isn’t treasure at all. It is only the moon, shining in the water!',
  'Rollo climbs back up the rope, dripping and sniffy. “I tricked the whole lane, and the lane tricked me right back,” he grumbles. Then, in a smaller voice: “I didn’t like how that felt.” {name} asks, “Want to say sorry?”',
  'In his empty coat, Rollo makes no sound at all. He knocks softly at every door and says, “Sorry.” For the first time ever, nobody shuts one. “Come for breakfast tomorrow,” says Granny Mole, and she tucks something in his pocket.',
  '“Rollo, Rollo, what’s in your pocket?” “One warm bun, and this time it’s really mine.” He curls up in his tree. Dilly counts sleepy stars: one, two, thr… and she’s snoring. Goodnight, {name}.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'It is bedtime on the Little Moon, along a crooked, cobbly street called Lanternwell Lane, where every round door has a lantern. {name} and Dilly Thimblenose, a tiny dormouse who counts absolutely everything, are counting stars from Dilly’s doorstep. Then they hear it: rattle, clink, jingle!',
  'Here comes Rollo Snitchpocket, a round, pot-bellied raccoon in a long patchwork coat with pockets all over it, every one of them bulging. “Rollo, Rollo, what’s in your pocket?” “The baker’s bell! Finders keepers!” But that bell was never lost. It was hanging on the bakery door.',
  '“Rollo, Rollo, what’s in your pocket?” “Granny Mole’s soup ladle! Finders keepers!” Rollo hums a tune while he sneaks, which is not a very sneaky thing to do at all. The ladle had only been cooling on Granny Mole’s windowsill.',
  '“Rollo, Rollo, what’s in your pocket?” “A goose’s left slipper!” Behind him, a goose wearing only one slipper hops crossly down the lane, honking. Dilly counts every clink and jingle. “That’s forty-five things, and not one of them belongs to you!”',
  '{name} and Dilly tiptoe after Rollo to the old stone wishing well at the very end of the lane. Rollo flops down beside it with a grumpy clank. “Everybody hears me rattling and shuts their doors before I even say hello,” he mutters. “So I keep things instead.”',
  '{name} peeks over the mossy edge of the well. Far down in the dark water, something round and golden is glowing like a brand-new coin. {name} whispers an idea to Dilly, and Dilly calls out, perfectly truthfully, “Rollo! There’s something round and golden down there!”',
  '“Golden? Finders keepers!” Rollo leaps into the bucket, but his coat is so heavy that the rope groans and the wheel creaks. “Rollo, Rollo, what’s in your pocket?” “Far too much!” He hangs the clanking coat on the hook, and down he goes.',
  'Squeak, squeak, goes the rope, lower and lower into the cool dark. Quick and quiet as two shadows, {name} and Dilly lift the jangling coat off its hook. Dilly counts the pockets: forty-four on the outside, plus one secret pocket sewn inside the collar.',
  'The bell goes back on the bakery door. The ladle goes back on the windowsill. The slipper goes back on the goose, who sighs with enormous relief. Forty-two more things find their way home. “Coat, coat, what’s in your pocket?” Nothing at all. Not one single clink.',
  'Splish! At the bottom of the well, Rollo reaches for the golden thing with both greedy paws. It wobbles into ripples and slips straight through his fingers. It isn’t treasure at all. It is only the moon, shining in the water and smiling up at him.',
  'Rollo climbs back up the rope, dripping, sniffy and very cross. “I tricked the whole lane, and the lane tricked me right back,” he grumbles. Then, in a much smaller voice: “I didn’t like how that felt one bit.” {name} asks gently, “Do you want to say sorry?”',
  'In his empty coat, Rollo makes no sound at all, so this time nobody hears him coming. He knocks softly at every door and says, “Sorry.” For the first time ever, nobody shuts one. “Come for breakfast tomorrow,” says Granny Mole, and she tucks something warm into his pocket.',
  '“Rollo, Rollo, what’s in your pocket?” “One warm bun, and this time it’s really mine.” He hangs his quiet coat on a branch and curls up in his tree. Dilly counts sleepy stars: one, two, thr… and she’s snoring. Goodnight, {name}.',
];

export default {
  id: 'rollo-snitchpocket-whats-in-your-pocket',
  title: 'Rollo Snitchpocket, What’s in Your Pocket?',
  mood: 'bedtime',
  genre: 'fablesClever',
  voice: 'repeat-predict',
  touches: ['shout-along', 'grumpy-heart', 'counting-along'],
  source: { tale: 'The Boy and the Thief at the Well', origin: 'Avianus' },
  blurb:
    'Rollo Snitchpocket rattles down Lanternwell Lane in a coat with forty-five pockets, all full of things that were never lost. Then {name} spots something round and golden at the bottom of the wishing well…',
  lesson:
    'If you grab and trick, you can end up tricked yourself, and grabbing never brings you friends.',
  artStyle:
    'Soft ink and watercolor wash on warm paper, a deep indigo and plum night lit by honey-gold lanterns, with the next “pocket” item always peeking out of the coat on the page before so children can guess it. Lanternwell Lane on the Little Moon is a crooked cobbled street of round green doors, each with a small lantern, a bakery with a brass bell over its door, and at the end an old mossy stone well with a wooden wheel, a rope and a bucket, the moon reflected gold in its water. Rollo Snitchpocket is a round, pot-bellied raccoon with a masked face, a ringed tail and a long patchwork coat of rust, mustard and teal squares with forty-four bulging pockets (a ladle handle, a bell, a pink slipper poking out) and one secret pocket inside the collar; small motion marks show him rattling; when the coat is empty it hangs flat and he looks smaller and softer. Dilly Thimblenose is a tiny honey-brown dormouse with a fluffy tail curled like a question mark, in blue striped pyjamas, holding up her paw fingers to count. Granny Mole is velvety grey with a flowered apron; the goose is white with one pink slipper and hops in the background of early pages. Quiet, cosy and gently funny.',
  scenes: [
    'Night on Lanternwell Lane: the child and Dilly the dormouse counting stars on a doorstep; rattle marks coming round the corner.',
    'Rollo the raccoon in his huge pocketed coat, holding up the baker’s bell, the empty hook on the bakery door behind him.',
    'Rollo humming with music notes as he lifts a ladle off Granny Mole’s windowsill; a slipper toe peeks from a pocket.',
    'A white goose in one pink slipper hopping crossly behind Rollo; Dilly counting on her fingers, “45” in little dots.',
    'The old stone wishing well; Rollo slumped beside it, round doors closing along the lane behind him.',
    'The child peering down the well at the gold moon reflection, whispering to Dilly, who calls out with paws cupped.',
    'Rollo in the bucket, the rope straining and creaking; the heavy coat hung on the well’s hook.',
    'The bucket sinking out of sight; the child and Dilly heaving the jangling coat off the hook.',
    'The pair returning things in the dark: bell back on the bakery door, ladle on the sill, the goose happily in two slippers; the coat flat and empty.',
    'Down the well: Rollo grabbing at the moon’s reflection, the gold breaking into ripples between his paws.',
    'Rollo climbing out dripping, ears drooping; the child asking a gentle question.',
    'Rollo knocking quietly at a round door; Granny Mole opening it wide and tucking a warm bun into his pocket.',
    'Rollo asleep in his tree with the empty coat on a branch; Dilly asleep mid-count; the moon over the lane.',
  ],
  text: {
    '2-3': { simple: step1, harder: step2, challenging: step3 },
    '4-5': { simple: step2, harder: step3, challenging: step4 },
    '6-7': { simple: step3, harder: step4, challenging: step5 },
    '8-9': { simple: step4, harder: step5, challenging: step6 },
  },
  choices: [
    {
      afterPage: 4,
      ask: 'How should {name} and Dilly follow the rattling raccoon: on tiptoe, or hopping from shadow to shadow?',
      options: [
        {
          icon: '🦶',
          label: 'On tiptoe',
          line: 'On tiptoe, {name} and Dilly follow the rattle down the lane.',
        },
        {
          icon: '🌑',
          label: 'Shadow to shadow',
          line: 'Hop, hop, from shadow to shadow, {name} and Dilly follow the rattle.',
        },
      ],
    },
    {
      afterPage: 8,
      ask: 'How should {name} and Dilly carry the heavy coat home: roll it up like a rug, or pull it in a little wagon?',
      options: [
        {
          icon: '🌀',
          label: 'Roll it like a rug',
          line: 'Roll, roll! {name} and Dilly roll the coat up like a rug, very quietly.',
        },
        {
          icon: '🛒',
          label: 'Pull a wagon',
          line: 'Bump, bump! {name} and Dilly pull the coat along in a little wagon, very quietly.',
        },
      ],
    },
  ],
} satisfies StarterStory;
