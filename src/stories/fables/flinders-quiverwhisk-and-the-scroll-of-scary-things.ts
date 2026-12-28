import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Hello, {name}! Hares!',
  'Crinkle! RUN!',
  'Crinkle! Plonk! RUN!',
  'Crinkle! Plonk! Honk-hic! RUN!',
  'Crinkle! Plonk! Honk-hic! Rustle! RUN!',
  'Bye-bye, meadow!',
  'Big deer. Knit, knit.',
  '“Why run, Mama?”',
  'YIP! Deer runs!',
  '“My legs just go.”',
  'All together now.',
  'Plop! Plop! Plop!',
  'Scared of US?',
  'Shh, {name}. Wait.',
  'Peek. Peek. Hello!',
  'Crinkle, plonk, honk, rustle, yip, plop! Ha!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  '{name} meets eleven hares. They look like rabbits with long legs. They’re scared of everything!',
  'Flinders has a long, long list of scary things. A leaf goes CRINKLE! He writes it down. Then they run, run, RUN!',
  'A nut falls. PLONK! He writes it down. CRINKLE went the leaf, and PLONK went the nut. Run, run, RUN!',
  'A goose has the hiccups. HONK-hic! He writes it down. CRINKLE, PLONK, HONK-hic! Run, run, RUN!',
  'Then something goes RUSTLE behind them! What is it? {name} looks back. It’s just Flinders’s own long list, dragging on the grass!',
  '“Nobody is as scared as we are,” says Flinders. “Let’s go and live at Big Pond. It’s quiet there.”',
  'They meet a very tall deer. She’s making a scarf out of yarn as she walks. “You don’t have to be so scared, dears,” she says.',
  'The deer has a little girl named Fernella. “Mama,” she asks, “you’re so big. Why do YOU run away from dogs?”',
  'YIP! Out jumps a tiny puppy. And Mama runs up the hill! Her yarn goes all over the place.',
  '“I know he’s tiny,” says Mama. “But when I hear a dog, my legs just run.” So big animals get scared too!',
  'Now they all walk to the pond together. There are eleven hares, two deer and one puppy.',
  'Some frogs are sitting on a log. They see everyone coming. PLOP, PLOP, PLOP! They jump in the water to hide!',
  '“They’re scared of US?” says Flinders. An old frog looks out. He has a list of scary things too! The first one is HARES.',
  '“Let’s sit very still,” whispers {name}. “Then they’ll see that we’re nice.” So they all sit and wait.',
  'One by one, the frogs come out. They read their list. It’s just like Flinders’s list! They’re scared of the same things!',
  'CRINKLE! PLONK! HONK-hic! RUSTLE! YIP! PLOP! They all jump at the same time. They land in a big heap, and they laugh and laugh.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'On Clover Bump, under a peach-colored moon, {name} meets the eleven Quiverwhisk hares. They are scared of absolutely everything.',
  'Their leader, Flinders, keeps a Scroll of Scary Things. A leaf goes CRINKLE. Flinders writes it down. Then: run, run, RUN!',
  'An acorn drops: PLONK! Flinders writes it down. CRINKLE went the leaf, and PLONK went the acorn. Run, run, RUN!',
  'CRINKLE went the leaf, PLONK went the acorn, and HONK-hic went the goose with hiccups. Run, run, RUN!',
  'CRINKLE, PLONK, HONK-hic, and RUSTLE went… something behind them! {name} looks back. It is Flinders’ own long scroll, dragging in the grass.',
  '“We are the most scared animals in the world,” says Flinders. “Let’s move to the far side of Big Pond, where nothing goes plonk.”',
  'Under a birch they meet Mrs. Longleggity, the tallest deer around, knitting as she walks. “Scared? Pish. Just be sensible, dears.”',
  'Her little fawn, Fernella, asks, “Mama, you’re bigger than a dog and faster than a dog. So why do you run when one barks?”',
  'YIP! Out pops Biscobble, a puppy the size of a teapot. Mrs. Longleggity is up the hill in two leaps, wool flying everywhere.',
  '“I know he’s tiny,” she sighs from behind a rock. “My head knows. My legs don’t listen.” Biscobble just wags, tangled in wool.',
  'So off they all go to Big Pond: eleven hares, two deer, one puppy and a very, very long trail of wool.',
  'A row of frogs on a log sees them coming. PLOP! PLOP! PLOP! Every single frog dives into the pond.',
  '“They ran from… US?” gasps Flinders. Old Grandpa Plopworthy peeks up with a soggy list. At the top it says: 1. HARES.',
  'Flinders wants to shout, “Don’t be scared!” But Fernella shakes her head. So {name} whispers, “Let’s sit very still, and just wait.”',
  'Slowly, one by one, the frogs peek out. Grandpa reads his list. Flinders reads his. They are scared of all the same things!',
  'Then the goose honks. CRINKLE, PLONK, HONK-hic, RUSTLE, YIP, PLOP! Everyone jumps at once, lands in one big heap, and laughs and laughs.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'On Clover Bump, under a peach-colored moon, {name} is having a picnic. Nearby live the eleven Quiverwhisk hares, with long ears and longer whiskers. They are scared of absolutely everything.',
  'Their leader, Flinders, has a pencil behind one ear and a Scroll of Scary Things under his arm. A dry leaf goes CRINKLE. Flinders writes it down. Then: run, run, RUN!',
  'Back they creep. An acorn drops: PLONK! Flinders writes it down. CRINKLE went the leaf, and PLONK went the acorn. Run, run, RUN! The scroll is getting rather long.',
  'Back they creep again. A goose with hiccups waddles past: HONK-hic! CRINKLE went the leaf, PLONK went the acorn, and HONK-hic went the goose. Run, run, RUN!',
  'Now something follows them: RUSTLE, RUSTLE! {name} turns around and spots it. It is Flinders’ own scroll, so long now that it drags through the grass. CRINKLE, PLONK, HONK-hic, RUSTLE! Run, RUN!',
  '“That’s it,” puffs Flinders. “We are the most scared animals in the whole wide world. We’re moving to the far side of Big Pond, where nothing EVER goes plonk.”',
  'Under a silver birch they meet Mrs. Rosamund Longleggity, the tallest deer on Clover Bump, knitting a scarf as she walks. “Scared? Pish,” she says. “Just be sensible, dears.”',
  'Her fawn, Fernella, has freckly spots and a hundred questions. “Mama, you’re bigger than a dog, and faster than a dog. So why do you run when a dog barks?” “Run? Me? Never.”',
  'YIP! Out of a bush pops Biscobble, a puppy the size of a teapot. Mrs. Longleggity is up the hill in two huge leaps, her knitting unravelling behind her. YIP went the puppy!',
  'She peeks out from behind a rock, covered in wool. “I know he’s tiny,” she sighs. “My head knows. But when I hear a yip, my legs just go.” Biscobble wags, tangled up like a parcel.',
  'So off they go to Big Pond together: eleven hares, two deer, one wiggly puppy and a long, long trail of wool. CRINKLE, PLONK, HONK-hic, RUSTLE, YIP! Nobody runs. They just stay close.',
  'At the edge of Big Pond sits a row of green frogs on a log. They see the crowd coming. PLOP! PLOP! PLOP! Every single frog dives under the water and hides.',
  '“They ran away from… US?” gasps Flinders. Old Grandpa Plopworthy peeks up, holding a soggy piece of paper. It says: Things That Are Scary. Number one: HARES.',
  'Flinders takes a big breath to shout, “Don’t be scared!” But Fernella tugs his ear. “Saying it doesn’t work,” she whispers. So {name} has an idea. “Let’s sit very still, and just wait.”',
  'Slowly, one by one, the frogs peek out. Grandpa reads his list. Flinders reads his. Crinkly leaves, plonking acorns, honking geese… They are scared of all the same things!',
  'Then the goose hiccups. CRINKLE, PLONK, HONK-hic, RUSTLE, YIP, PLOP! Everyone jumps at once and lands in one big heap of ears and legs and wool. And everyone laughs.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'On Clover Bump, under a peach-colored moon, {name} is having a picnic. Nearby live the eleven Quiverwhisk hares, with long ears, longer whiskers and very jumpy feet. They are scared of absolutely everything.',
  'Their leader, Flinders, keeps a pencil behind one ear and a Scroll of Scary Things under his arm. A dry leaf drifts down: CRINKLE! Flinders writes it down very neatly. Then: run, run, RUN!',
  'Back the hares creep, one nose at a time. An acorn drops from the oak: PLONK! Flinders writes it down. CRINKLE went the leaf, and PLONK went the acorn. Run, run, RUN!',
  'Back they creep again. A goose with the hiccups waddles past the picnic: HONK-hic! Flinders scribbles. CRINKLE went the leaf, PLONK went the acorn, and HONK-hic went the goose. Run, run, RUN!',
  'Now something is chasing them: RUSTLE, RUSTLE, RUSTLE! {name} turns around and spots it. It is Flinders’ own scroll, so long now that it drags through the grass behind him. CRINKLE, PLONK, HONK-hic, RUSTLE! Run, RUN!',
  '“That’s it,” puffs Flinders, very out of breath. “We are the most scared animals in the whole wide world. We’re moving to the far side of Big Pond, where nothing, NOTHING, ever goes plonk.”',
  'Under a silver birch they meet Mrs. Rosamund Longleggity, the tallest deer on Clover Bump, knitting a stripy scarf as she walks. The hares hide behind {name}. “Scared? Pish,” says the deer. “Just be sensible, dears.”',
  'Her fawn, Fernella, has freckly spots and a hundred questions a day. “Mama, you’re bigger than a dog, and faster than a dog, and your legs are longer. So why do you run when a dog barks?” “Run? Me? Never.”',
  'YIP! Out of a bush tumbles Biscobble, a puppy the size of a teapot. Mrs. Longleggity is up the hill in two enormous leaps, her knitting unravelling behind her like a kite string. YIP went the puppy!',
  'She peeks out from behind a rock, draped in wool. “I know he’s tiny,” she sighs. “My head knows. But when I hear a yip, my legs just go.” Biscobble only wanted to play. He wags, tangled up like a parcel.',
  'So off they all go to Big Pond together: eleven hares, two deer, one wiggly puppy and a very long trail of wool. CRINKLE, PLONK, HONK-hic, RUSTLE, YIP! Everybody jumps, but nobody runs away. They just stay close.',
  'At the edge of Big Pond, a row of green frogs is sunning on a log. They see the big crowd coming over the hill. PLOP! PLOP! PLOP! Every single frog dives under the water and hides.',
  '“They ran away from… US?” gasps Flinders. Nobody has ever run away from a hare before. Old Grandpa Plopworthy peeks up, holding a soggy piece of paper. It says: Things That Are Scary. Number one: HARES.',
  'Flinders takes a huge breath to shout, “Don’t be scared!” But Fernella tugs his ear. “Saying it doesn’t work,” she whispers. “Ask Mama.” So {name} has a better idea. “Let’s sit very still, and just wait.”',
  'Slowly, one by one, the frogs peek out. Grandpa reads his list. Flinders reads his. Crinkly leaves, plonking acorns, honking geese, yipping puppies… The hares and the frogs are scared of exactly the same things!',
  'Then the goose hiccups. CRINKLE, PLONK, HONK-hic, RUSTLE, YIP, PLOP! Everyone jumps at once and lands in one big heap of ears and legs and wool. The scroll floats off as a raft, full of frogs. And everyone laughs.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'On Clover Bump, a round green hill under a peach-colored moon, {name} is having a picnic. Nearby live the eleven Quiverwhisk hares, with long ears, longer whiskers and very jumpy feet. They are scared of absolutely everything. Yes, everything.',
  'Their leader, Flinders Quiverwhisk, keeps a pencil behind one ear and a Scroll of Scary Things tucked under his arm, just in case. A dry leaf drifts down: CRINKLE! Flinders writes it down very neatly. Then: run, run, RUN!',
  'Back the hares creep, one twitchy nose at a time. An acorn drops from the old oak: PLONK! Flinders licks his pencil and writes it down. CRINKLE went the leaf, and PLONK went the acorn. Run, run, RUN!',
  'Back they creep again. A goose with a terrible case of hiccups waddles right past the picnic: HONK-hic! Flinders scribbles fast. CRINKLE went the leaf, PLONK went the acorn, and HONK-hic went the goose. Run, run, RUN!',
  'Now something is chasing them: RUSTLE, RUSTLE, RUSTLE! {name} turns around and spots it at once. It is Flinders’ own scroll, so long now that it trails through the grass behind him like a tail. CRINKLE, PLONK, HONK-hic, RUSTLE! Run, RUN!',
  '“That’s it,” puffs Flinders, very out of breath, with a dandelion stuck to his nose. “We are the most scared animals in the whole wide world. We’re moving to the far side of Big Pond, where nothing, NOTHING, ever goes plonk.”',
  'Under a silver birch they meet Mrs. Rosamund Longleggity, the tallest deer on Clover Bump, knitting a stripy scarf as she walks. All eleven hares hide behind {name}. “Scared? Pish,” says the deer, clicking her needles. “Just be sensible, dears.”',
  'Her fawn, Fernella, has freckly spots and about a hundred questions a day. “Mama, you’re bigger than a dog, and faster than a dog, and your legs are much longer. So why do you run when a dog barks?” “Run? Me? Never, darling.”',
  'YIP! Out of a bush tumbles Biscobble, a round brown puppy the size of a teapot. Mrs. Longleggity is up the hill in two enormous leaps, her knitting unravelling behind her like a kite string. YIP went the puppy! Clink went the needles.',
  'She peeks out from behind a rock, draped in stripy wool. “I know he’s tiny,” she sighs. “My head knows it perfectly well. But when I hear a yip, my legs just go.” Biscobble only wanted to play. He wags, wrapped up like a birthday parcel.',
  'So off they all go to Big Pond together: eleven hares, two deer, one wiggly puppy and a very long trail of wool. CRINKLE, PLONK, HONK-hic, RUSTLE, YIP! Everybody jumps at every sound, but nobody runs away. They just stay close together.',
  'At the edge of Big Pond, a row of green frogs is sunning on a mossy log. They see the big, bumpy crowd coming over the hill. PLOP! PLOP! PLOP! Every single frog dives under the water, and the lily pads wobble.',
  '“They ran away from… US?” gasps Flinders. Nobody, in the whole history of hares, has ever run away from a hare. Old Grandpa Plopworthy peeks up, holding a soggy piece of paper. It says: Things That Are Scary. Number one: HARES.',
  'Flinders takes a huge breath to shout, “Don’t be scared!” But Fernella tugs his ear. “Saying it doesn’t work,” she whispers. “Just ask Mama’s legs.” So {name} has a better idea. “Let’s all sit very still and quiet, and just wait.”',
  'Slowly, one by one, the frogs peek out. Grandpa reads his soggy list. Flinders reads his long one. Crinkly leaves, plonking acorns, honking geese, yipping puppies… The hares and the frogs are scared of exactly the same things! Nobody is the only one.',
  'Then the goose hiccups. CRINKLE, PLONK, HONK-hic, RUSTLE, YIP, PLOP! Everyone jumps at once and lands in one big, wobbly heap of ears and legs and wool. The scroll floats away as a raft full of frogs, and Flinders starts a brand-new list: Friends.',
];

export default {
  id: 'flinders-quiverwhisk-and-the-scroll-of-scary-things',
  title: 'Flinders Quiverwhisk and the Scroll of Scary Things',
  mood: 'daytime',
  genre: 'fablesYourself',
  voice: 'cumulative',
  touches: ['pile-up', 'shout-along', 'feelings-strategy'],
  source: {
    tale: 'The Hares and the Frogs + The Fawn and His Mother',
    origin: "Aesop's Fables (two fables woven together)",
  },
  blurb:
    'Crinkle! Plonk! Honk-hic! Eleven very jumpy hares write down every scary thing, until their scroll is so long it starts chasing them. Then a huge, sensible deer meets a teapot-sized puppy, and a row of frogs turns out to have a list of its own. {name} knows what to do next: nothing at all, very quietly.',
  lesson:
    'Everybody gets scared sometimes, even the big ones. Sitting quietly with a scared friend helps more than saying “don’t be scared”.',
  artStyle:
    'Torn-paper collage with soft pencil lines and gentle risograph speckle, in clover green, peach, buttery cream, lily-pad teal and stripy berry-red wool. Clover Bump is a round green hill under a big peach-colored moon, with one old oak dropping acorns, a silver birch and, down the slope, Big Pond with lily pads and a mossy log. The eleven Quiverwhisk hares are sandy-brown with very long ears and extra-long whiskers, all slightly different sizes, always bunched together. Flinders, their leader, has a stubby pencil tucked behind his left ear and carries the Scroll of Scary Things, a cream paper roll that grows longer on every page until it trails behind him like a tail; each new scary word is written on it in his neat handwriting. The goose is plump and white with a hiccup bubble over her head. Mrs. Rosamund Longleggity is a very tall, elegant fawn-brown deer with long legs, holding two knitting needles and a stripy berry-and-cream scarf that unravels as the story goes. Her fawn Fernella is small, with white freckly spots and big curious eyes. Biscobble is a round brown puppy the size of a teapot, with one floppy ear. Grandpa Plopworthy is an old green frog with a white moustache and a soggy paper list. Sound words (CRINKLE, PLONK, HONK-hic, RUSTLE, YIP, PLOP) are big cut-paper letters that pile up across the pages.',
  scenes: [
    'Clover Bump under a peach moon: the child on a picnic blanket; eleven sandy hares peeking from the clover, Flinders with a pencil behind his ear holding a short scroll.',
    'A single dry leaf drifting down with a big CRINKLE; the hares bolting in all directions; Flinders writing “leaf” on the scroll mid-run.',
    'An acorn bouncing off the oak root with PLONK; hares fleeing again; the scroll now a bit longer.',
    'A plump white goose with a hiccup bubble waddling past the picnic: HONK-hic; hares leaping over the picnic basket.',
    'The hares running from a RUSTLE that turns out to be their own very long scroll trailing behind Flinders; the child pointing at it.',
    'Flinders, dandelion on his nose, waving the long scroll toward Big Pond on the horizon; the hares packing tiny bundles.',
    'Under a silver birch, very tall Mrs. Longleggity knitting a stripy scarf while walking; eleven hares hiding behind the child.',
    'Little freckly Fernella looking up at her towering mother with a question mark of fur; Mrs. Longleggity with her nose in the air.',
    'Biscobble, a teapot-sized puppy, tumbling out of a bush with YIP; Mrs. Longleggity mid-leap up the hill, wool unravelling behind her like a kite string.',
    'Mrs. Longleggity peeking sheepishly from behind a rock, draped in wool; Biscobble wagging, wrapped up like a parcel in stripy yarn.',
    'A long procession to Big Pond: eleven hares, two deer, the puppy, the child and a trail of wool and scroll; sound words floating above them.',
    'Big Pond: a row of frogs on a mossy log diving PLOP PLOP PLOP; the procession frozen at the top of the bank.',
    'Grandpa Plopworthy, a white-moustached frog, poking up from the water holding a soggy list reading “1. HARES”; Flinders gasping.',
    'Flinders mid-breath to shout; Fernella tugging his ear; the child with a finger to lips, sitting down in the grass.',
    'Frogs peeking up one by one beside the hares; Flinders and Grandpa comparing their lists side by side.',
    'Everyone leaping at a hiccuping honk and landing in one wobbly heap of ears, legs and wool; the scroll floating off as a raft of frogs; Flinders writing “Friends”.',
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
      ask: 'How should the hares sneak off to Big Pond, {name}: tiptoe in a long line, or hop in one fluffy bundle?',
      options: [
        {
          icon: '🐾',
          label: 'Tiptoe in a line',
          line: 'So the hares tiptoe away in a long, quiet line.',
        },
        {
          icon: '🐇',
          label: 'Hop in a bundle',
          line: 'So the hares hop away in one fluffy bundle.',
        },
      ],
    },
    {
      afterPage: 14,
      ask: 'How should everyone wait for the frogs, {name}: hum very softly, or count to ten in whispers?',
      options: [
        {
          icon: '🎵',
          label: 'Hum very softly',
          line: 'So everyone hums very, very softly.',
        },
        {
          icon: '🔟',
          label: 'Count in whispers',
          line: 'So everyone counts to ten in tiny whispers.',
        },
      ],
    },
  ],
} satisfies StarterStory;
