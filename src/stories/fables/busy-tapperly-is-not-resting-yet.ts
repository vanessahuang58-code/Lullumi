import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Tap, tap! Not yet!',
  'Hop, {name}! Hop!',
  'Twist. Soft bow.',
  'Resting yet? Not yet!',
  'Tip! Oops. Jam!',
  'Puff! Bun cloud!',
  '{name} sees droopy eyes.',
  'Shoo! Not… yet…',
  'Tight, tighter… PING!',
  'Rest makes it sweet.',
  'Not a fiddle! YAWN.',
  'A tiny pillow!',
  'Hush, Fuzzlings.',
  'Resting yet? Yes.',
  'Tip… zzz. Goodnight.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Tapperly is a woodpecker. He works all day long. Tap, tap, tap! Are you resting yet, Tapperly? “Not yet!”',
  'The Professor is a very smart walrus. But today he’s playing! He plays hopscotch with {name} and three little Fuzzlings.',
  'Then he plays his fiddle with a bow. When he’s done, he makes the bow loose. “Why do I do that? Tell me by the morning!”',
  '“Is it so the bow won’t be bored?” asks Tapperly. “No!” says the Professor. Are you resting yet, Tapperly? “Not yet!”',
  'Tapperly is so tired that he can’t tap the right way. Oops! He taps a hole in his own lunchbox!',
  '“Is it so the bow will be small?” “No!” Tap, oops! Now there’s a hole in the baker’s roof, and dough comes out!',
  '{name} looks at Tapperly. His eyes are almost shut. His belt is much too tight. He needs a rest!',
  'The Fuzzlings want to play. “Go away! I’m busy!” says Tapperly. Then he feels bad. Are you resting yet? “Not… yet…”',
  'Tapperly takes the fiddle. He makes the strings tight, and then tighter, and then… PING! A string breaks!',
  '“That’s the answer!” says the Professor. “If something is tight all the time, it breaks. So I let my bow rest.”',
  '“You’re just like the bow!” says {name}. “You never rest!” “I am NOT!” says Tapperly. Then he yawns a very big yawn.',
  '{name} helps him take off the tight belt. There’s a tiny pillow in it! It’s from his granny. He never, ever used it.',
  'The Professor plays a slow, soft song. Tapperly tells the Fuzzlings that he’s sorry. They all snuggle up together.',
  'Are you resting yet, Tapperly? “Yes,” he says. “Now I’m resting.”',
  'Tap… zzz. Goodnight, Tapperly. Goodnight, {name}. Goodnight, little moon.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'In Lanternmoss on the little moon, Tapperly the woodpecker taps all day. Busy Tapperly, are you resting yet? “Not yet! Not yet!”',
  'Down on the green, Professor Tusksworth, the wisest walrus on the moon, plays hopscotch with {name} and the three Fuzzlings.',
  '“Wise? Playing games?” sniffs Tapperly. The Professor plays a tune, then loosens his fiddle bow. “Why do I do that? Guess by morning.”',
  '“Easy,” says Tapperly, still tapping. “So it doesn’t get bored?” “No.” Busy Tapperly, are you resting yet? “Not yet! Not yet!”',
  'He is so tired his pecks go wonky. Tap, tap, TIP! He pecks a hole in his own lunchbox. Jam everywhere. Grr.',
  '“To make it fit in the cupboard?” “No.” TIP! He pecks a star-shaped hole in the bakery roof. Bun dough puffs out.',
  '{name} notices droopy eyes, feathers sticking up, and a tool belt buckled so tight it squeaks.',
  'The Fuzzlings ask Tapperly to play. “Shoo! Busy!” he snaps. Then he feels a wobble of sorry. Are you resting yet? “Not… yet…”',
  'To win, Tapperly tightens the Professor’s fiddle so it will be ready for morning. Tight, tighter, tightest… PING! A string snaps!',
  '“There’s your answer,” says the Professor kindly. “Kept tight all day and night, a bow loses its spring. Rest makes it play sweetly.”',
  '{name} looks at the bow, then at Tapperly. “Just like you!” “I am NOT a fiddle,” says Tapperly. Then he yawns the biggest yawn.',
  '{name} helps undo the tight tool belt. In the tiniest pocket is a little pillow stitched “For Resting. Love, Granny.” Never used!',
  'The Professor fits a new string and plays a slow, soft song. Tapperly says sorry to the Fuzzlings, and they curl up close.',
  'Tapperly hangs his tool belt, nice and loose, beside the resting bow. Sleepy Tapperly, are you resting yet? “Yes… at last.”',
  'The lanterns dim. The Fuzzlings snore. Goodnight, Professor. Goodnight, {name}. And from the knothole, one tiny sleepy tap. Tip… zzz.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'On the little moon of Puddlemoon, in the village of Lanternmoss, Tapperly the woodpecker taps all day with seventeen tools on his belt. Busy Tapperly, are you resting yet? “Not yet! Job ninety-two!”',
  'Down on the village green, Professor Tusksworth, the wisest walrus on the moon, is playing hopscotch with {name} and the three fluffy Fuzzlings. His long white moustache bounces with every hop.',
  '“The wisest walrus, playing games?” sniffs Tapperly. The Professor smiles, plays a tune on his fiddle, then turns a tiny screw until the bow goes soft. “Why do I do that? Guess by morning.”',
  '“Easy,” says Tapperly, who never stops to think, only to tap. “So it doesn’t get bored?” “No,” says the Professor. Busy Tapperly, are you resting yet? “Not yet! Job ninety-three!”',
  'But Tapperly is so tired that his pecks go wonky. Tap, tap, TIP! He pecks a hole right through his own lunchbox. Jam drips onto his tools. Now he is tired AND sticky.',
  '“To make it fit in the cupboard?” he guesses. “No.” Grumpier now, he fixes the bakery roof. TIP! He pecks a star-shaped hole, and bun dough puffs up through it.',
  '{name} notices things. Droopy eyes. Feathers sticking up like a dandelion. A tool belt buckled so tight it squeaks. All that tightness looks very familiar somehow.',
  'The Fuzzlings ask Tapperly to come and hop. “Shoo! Busy!” he snaps, and their ears droop. Tapperly feels a small wobble of sorry. Busy Tapperly, are you resting yet? “Not… yet…”',
  'To win the riddle, Tapperly decides to help. He tightens the Professor’s bow and strings, ready for morning. Tight… tighter… tightest… PING! A string snaps, and the bow hairs flop.',
  '“And there is your answer,” says the Professor kindly. “A bow kept tight all day and all night loses its spring, and snaps. Loosen it to rest, and tomorrow it plays sweetly.”',
  '{name} looks at the bow, then at Tapperly. “It’s just like you!” “I am NOT a fiddle,” says Tapperly firmly. Then he yawns so wide a moth flies in and out again.',
  '{name} helps unbuckle the squeaky tool belt. In the tiniest pocket, behind the tiniest hammer, is a little pillow stitched “For Resting. Love, Granny.” It has never been used.',
  'The Professor fits a new string and plays a slow, soft lullaby. Tapperly says sorry to the Fuzzlings and hops one hopscotch square with them. Then they all curl up close.',
  'Tapperly hangs his tool belt on a hook, nice and loose, beside the resting bow. He tucks Granny’s pillow under his head. Sleepy Tapperly, are you resting yet? “Yes… at… last.”',
  'The lanterns of Lanternmoss dim. The Fuzzlings snore tiny snores. Goodnight, Professor. Goodnight, {name}. And from the knothole comes one sleepy little tap. Tip… zzz.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'On the little moon of Puddlemoon, in the village of Lanternmoss, Tapperly the woodpecker taps all day and all night, with seventeen tools jangling on his belt. Busy Tapperly, are you resting yet? “Not yet! Not yet! Job ninety-two!”',
  'Down on the village green, Professor Tusksworth, the wisest walrus on the whole moon, is playing hopscotch with {name} and the three fluffy Fuzzlings. His long white moustache, with three blue beads in it, bounces with every hop.',
  '“The wisest walrus, playing silly games?” sniffs Tapperly. The Professor just smiles, plays a twirly tune on his fiddle, then turns a tiny screw until the bow goes soft and loose. “Why do I do that? Tell me by morning.”',
  '“Easy-peasy,” says Tapperly, who never stops to think, only to tap. “So it doesn’t get bored?” “No,” says the Professor, wiggling his moustache. Busy Tapperly, are you resting yet? “Not yet! Not yet! Job ninety-three!”',
  'But Tapperly is so tired that his pecks go wonky. Tap, tap, TIP! He pecks a hole right through his own lunchbox. Strawberry jam drips all over his tools. Now he is tired, sticky AND grumpy.',
  '“To make it fit in the cupboard?” he guesses. “No.” Grumpier than ever, he fixes the bakery roof. TIP! He pecks a star-shaped hole by mistake, and a fat cloud of bun dough puffs up through it.',
  '{name} notices things, the way good noticers do. Droopy eyes. Feathers sticking up like a dandelion clock. A tool belt buckled so tight it squeaks. Something about all that tightness looks very, very familiar.',
  'The Fuzzlings ask Tapperly to come and play hopscotch. “Shoo! Busy!” he snaps, and their ears droop like wet socks. Tapperly feels a small wobble of sorry. Busy Tapperly, are you resting yet? “Not… yet…”',
  'To win the riddle, Tapperly decides to be helpful. He tightens the Professor’s bow and fiddle strings, all ready for morning. Tight… tighter… the tightest ever… PING! A string snaps, and the bow hairs flop like noodles.',
  '“And there is your answer,” says the Professor kindly, not cross at all. “A bow kept tight all day and all night loses its spring, and snaps. Loosen it to rest, and tomorrow it plays sweetly again.”',
  '{name} looks at the floppy bow, then at Tapperly. “It’s just like you!” “I am NOT a fiddle,” says Tapperly very firmly. Then he yawns a yawn so enormous that a moth flies in, looks around, and flies out again.',
  '{name} helps unbuckle the squeaky tool belt. In the tiniest pocket, behind the tiniest hammer, is a little pillow stitched with “For Resting. Love, Granny.” It has been there for years. It has never been used. Not once.',
  'The Professor fits a brand-new string and plays a slow, soft lullaby. Tapperly says sorry to the Fuzzlings and hops one wobbly hopscotch square with them. Then everyone curls up close on the warm, mossy green.',
  'Tapperly hangs his tool belt on a hook, nice and loose, right beside the resting bow. He tucks Granny’s pillow under his head. It is exactly the right size. Sleepy Tapperly, are you resting yet? “Yes… at… last.”',
  'The lanterns of Lanternmoss dim one by one. The Fuzzlings snore tiny snores. Goodnight, Professor. Goodnight, {name}. Tomorrow Tapperly will tap his very best taps. But now, from the knothole, comes one sleepy little tap. Tip… zzz.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'Far away, on the little moon of Puddlemoon, in the lantern-lit village of Lanternmoss, Tapperly the woodpecker taps all day and all night, with seventeen tools jangling on his belt and a list of jobs as long as his tail. Busy Tapperly, are you resting yet? “Not yet! Not yet! Job ninety-two!”',
  'Down on the village green, Professor Tusksworth, the wisest walrus on the whole moon, is playing hopscotch with {name} and the three fluffy Fuzzlings. His long white moustache, with three blue beads braided into it, bounces with every enormous, floppy hop.',
  '“The wisest walrus in the world, playing silly games?” sniffs Tapperly from the top of a lamppost. The Professor just smiles, plays a twirly tune on his fiddle, then turns a tiny screw until the bow goes soft and loose. “Why do I do that? Tell me by morning.”',
  '“Easy-peasy,” says Tapperly, who never stops to think, only to tap. “So it doesn’t get bored?” “No,” says the Professor, wiggling his moustache so the beads clink. Busy Tapperly, are you resting yet? “Not yet! Not yet! Job ninety-three!”',
  'But Tapperly is so tired that his pecks start to go wonky. Tap, tap, TIP! He pecks a hole right through the bottom of his own lunchbox. Strawberry jam drips all over his seventeen tools. Now he is tired, sticky AND extremely grumpy.',
  '“To make it fit in the cupboard?” he guesses. “No,” says the Professor. Grumpier than ever, Tapperly fixes the bakery roof. TIP! He pecks a star-shaped hole by mistake, and a fat cloud of bun dough puffs up through it like a pillow escaping.',
  '{name} notices things, the way good noticers always do. Droopy eyes. Feathers sticking up like a dandelion clock. A tool belt buckled so tight it squeaks with every step. Something about all that tightness looks very, very familiar, though it is hard to say why.',
  'The Fuzzlings tug at Tapperly’s wing and ask him to come and play hopscotch. “Shoo! Busy!” he snaps, and their little ears droop like wet socks. Tapperly feels a small, uncomfortable wobble of sorry. Busy Tapperly, are you resting yet? “Not… yet…”',
  'To win the riddle, Tapperly decides to be extra helpful. He tightens the Professor’s bow and all the fiddle strings, so everything is ready for morning. Tight… tighter… the tightest a fiddle has ever been… PING! A string snaps, and the bow hairs flop like cooked noodles.',
  '“And there is your answer,” says the Professor kindly, not cross at all. “A bow kept tight all day and all night loses its spring, and sooner or later it snaps. Loosen it to rest, and tomorrow it plays more sweetly than ever.”',
  '{name} looks at the floppy bow, then at Tapperly, with the squeaky belt and droopy eyes. “It’s just like you!” “I am NOT a fiddle,” says Tapperly very firmly. Then he yawns a yawn so enormous that a moth flies in, looks around, and politely flies out again.',
  '{name} helps unbuckle the squeaky tool belt, one notch at a time. In the tiniest pocket, behind the tiniest hammer, is a little pillow stitched with “For Resting. Love, Granny.” It has been tucked in there for years and years. It has never been used. Not even once.',
  'The Professor fits a brand-new string and plays a slow, soft, swaying lullaby. Tapperly says sorry to the Fuzzlings and hops one very wobbly hopscotch square with them, which is harder than it looks. Then everyone curls up close on the warm, mossy green.',
  'Tapperly hangs his tool belt on a hook, nice and loose, right beside the Professor’s resting bow. He tucks Granny’s pillow under his head. It is exactly the right size, as if it had been waiting all along. Sleepy Tapperly, are you resting yet? “Yes… at… last.”',
  'The lanterns of Lanternmoss dim, one by one by one. The Fuzzlings snore tiny whistly snores. Goodnight, Professor. Goodnight, {name}. Tomorrow Tapperly will tap his very best taps ever. But for now, from the knothole, comes one last sleepy little tap. Tip… zzz.',
];

export default {
  id: 'busy-tapperly-is-not-resting-yet',
  title: 'Busy Tapperly Is Not Resting Yet',
  mood: 'bedtime',
  genre: 'fablesCareful',
  voice: 'repeat-predict',
  touches: ['grumpy-heart', 'shout-along', 'slow-down'],
  source: { tale: 'Aesop and the Unstrung Bow', origin: 'Phaedrus' },
  blurb:
    'Tapperly the woodpecker has seventeen tools, ninety-three jobs and absolutely no time to rest. So why does the wisest walrus on the moon keep loosening his fiddle bow? {name} spots the answer long before Tapperly does.',
  lesson: 'Everyone needs rest and play: a bow kept tight too long will snap.',
  artStyle:
    'Soft chalk pastel on deep blue-black paper, with warm smudgy lantern glows and lots of dusky space, getting darker and cosier page by page. Lanternmoss is a tiny village of round mossy houses and paper lanterns on stilts, on a small grey-green moon with a big ringed planet hanging low in the sky; the village green is chalked with a wobbly hopscotch grid. Tapperly is a small, wiry red-capped woodpecker with feathers that stick up more and more as he gets tired, wearing a brown tool belt with seventeen tiny tools (from page 5 smeared with strawberry jam) and a ticking pocket list; his eyes droop lower on every page until page 14. Professor Tusksworth is a huge, gentle, cinnamon-brown walrus with a long white droopy moustache with three blue beads braided into it, a patched green cardigan and a little fiddle and bow. The Fuzzlings are three round, silver-furred moon-otter kits the size of teacups. Palette: midnight blue, lantern amber, moss green, a pop of strawberry red. The pictures quietly contradict Tapperly: every time he says "Not yet!" he looks sleepier.',
  scenes: [
    'Dusk in Lanternmoss on a little moon: Tapperly hammering a lamppost, seventeen tools jangling on his belt, a long list unrolling behind him.',
    'The village green: the huge walrus Professor hopping on a chalk hopscotch grid with the child and three tiny moon-otter kits, moustache beads flying.',
    'Tapperly sniffing from a lamppost top while the Professor turns a tiny screw on his fiddle bow until its hairs go soft.',
    'Tapperly tapping a fence while calling out a guess; the Professor shaking his head, beads clinking.',
    'A wonky peck: Tapperly pecking straight through his own lunchbox, strawberry jam dripping over his tools.',
    'The bakery roof with a star-shaped hole and a fat cloud of bun dough puffing up through it; a startled baker mole below.',
    'Close-up from the child’s view: Tapperly’s droopy eyes, sticking-up feathers and a squeaking, too-tight tool belt.',
    'The three kits with drooping ears after Tapperly snaps “Shoo!”; Tapperly looking back, a little sorry.',
    'Tapperly twisting the fiddle pegs tighter and tighter, eyes squeezed shut, as a string snaps with a big PING and the bow hairs flop.',
    'The Professor, not cross, holding the floppy bow up beside a neatly loosened spare, explaining gently.',
    'The child pointing from the bow to Tapperly; Tapperly mid-yawn so wide a moth is flying out of his beak.',
    'The child helping unbuckle the tool belt; a tiny embroidered pillow peeking out of the smallest pocket.',
    'The Professor playing a slow lullaby on the green; Tapperly hopping one wobbly hopscotch square with the kits.',
    'A knothole bedroom: the tool belt hanging loose on a hook beside the resting bow; Tapperly asleep on Granny’s little pillow.',
    'The village from above, lanterns dimming, the kits snoring on the Professor’s tummy, one tiny “tip” floating from the knothole.',
  ],
  text: {
    '2-3': { simple: step1, harder: step2, challenging: step3 },
    '4-5': { simple: step2, harder: step3, challenging: step4 },
    '6-7': { simple: step3, harder: step4, challenging: step5 },
    '8-9': { simple: step4, harder: step5, challenging: step6 },
  },
  choices: [
    {
      afterPage: 7,
      ask: 'What should {name} offer tired Tapperly: a cup of warm moonmilk, or a little sit on the bench?',
      options: [
        {
          icon: '🥛',
          label: 'Warm moonmilk',
          line: '{name} offers a cup of warm moonmilk, but Tapperly flaps right past. “No time!”',
        },
        {
          icon: '🪑',
          label: 'A sit on the bench',
          line: '{name} pats the bench for a little sit, but Tapperly flaps right past. “No time!”',
        },
      ],
    },
    {
      afterPage: 12,
      ask: 'What should {name} say about Granny’s little pillow: “Try it!” or “Granny wants you to rest”?',
      options: [
        {
          icon: '🪶',
          label: 'Try it!',
          line: '“Try it!” says {name}. Tapperly holds the little pillow and, for once, says nothing at all.',
        },
        {
          icon: '💛',
          label: 'Granny wants you to rest',
          line: '“Granny wants you to rest,” says {name}. Tapperly holds the little pillow and, for once, says nothing at all.',
        },
      ],
    },
  ],
} satisfies StarterStory;
