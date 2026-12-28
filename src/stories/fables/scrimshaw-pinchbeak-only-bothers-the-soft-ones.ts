import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Fluffy Fluffernella, {name}!',
  'Crow, crow, who? Sheep!',
  'Comfy nest. Ahh!',
  'Crow, crow, who? Tortoise!',
  'Crow, crow, who? Ducklings!',
  'Big dog? Oh, NO!',
  'Soft ones only.',
  'Pardon me…',
  'Crow, crow, who? DOG!',
  'Just the roof.',
  'Spin, spin, spin!',
  'Whoops! Down…',
  'FLUMPH! Safe!',
  'Who is bravest? Her.',
  'Sorry! Please?',
  'Fluff for the nest!',
  'Crow, crow, who? Nobody!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  '{name} is on a farm. There’s a big, fluffy sheep. Her name is Fluffernella. {name} brushes her wool.',
  'A crow lands on her back. Crow, crow, who will you bother? “The sheep! She won’t stop me!”',
  'His name is Scrimshaw. He pulls out some of her wool, and he takes it to his nest. “Now it’s soft!” he says.',
  'Crow, crow, who will you bother? “The tortoise! He’s too slow to stop me!” He takes the fluffy ball off his hat.',
  'Crow, crow, who will you bother? “The ducklings! They’re too small to stop me!” He takes their fluff too.',
  'Here comes Lambert. He’s a very big dog. Crow, crow, will you bother him? “Oh no! Hello, sir!”',
  '“Lambert has lots of fluff too,” says {name}. “But you don’t take his. You only bother the ones who can’t stop you!”',
  '“That’s right!” says Scrimshaw. He pulls out some more wool. Poor Fluffernella! She’s so nice that she never gets mad.',
  'Scrimshaw flies up on the roof. Crow, crow, who will you bother? “The dog! You can’t get me up HERE!”',
  '“You’re not brave,” says Lambert. “You’re just up on a roof.”',
  'Scrimshaw is mad. He stamps his foot on the tin rooster. It starts to spin! Around and around he goes!',
  'Now he’s so dizzy that he can’t fly. Whoops! He falls off the roof. Down, down, down!',
  'FLUMPH! He lands on something soft. It’s Fluffernella! Her thick wool is called a fleece. It saved him! “Are you all right?” she asks.',
  '“Who’s the bravest one here?” asks {name}. Scrimshaw looks at the sheep. “She is,” he says. “She’s kind to everyone. Even me.”',
  'He says sorry to them all. “If you want some fluff, just ask!” says {name}. So now Scrimshaw says, “Please?”',
  'They all give him some fluff. Then they go to the fair. Fluffernella wins the prize for the best wool!',
  'Crow, crow, who will you bother? “Nobody!” says Scrimshaw. “Now I say please!”',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'On Starsail Farm, {name} is brushing Fluffernella Puffleby, the fluffiest sheep of all, for the Fluffiest Fleece Fair.',
  'A scruffy crow in a red bow tie lands on her back. Crow, crow, who will you bother? “The sheep! She won’t bother back!”',
  'Scrimshaw Pinchbeak stuffs the wool into his nest in the barn, with a sock and a mitten. “Ahh. Comfier!”',
  'Next day. Crow, crow, who will you bother? “Old Toddle the tortoise! He’s too slow to bother back!” Snip goes his hat bobble.',
  'Next day. Crow, crow, who will you bother? “The ducklings! They’re too small to bother back!” Pop goes their float’s pom-pom.',
  'Then Lambert, the huge shaggy sheepdog, comes by. Crow, crow, who will you bother? “HIM? Oh no! Lovely fur, sir!”',
  '“Scrimshaw,” says {name}, “Lambert has lots of fur. Why not take his?” “He’s BIG! Bother the soft, bow to the big!”',
  '“If you did that to Lambert, you’d be sorry,” says Fluffernella. “Exactly,” says Scrimshaw. He tugs again. “Pardon me,” she sighs.',
  'Scrimshaw flies to the top of the barn roof. Crow, crow, who will you bother? “LAMBERT! Mop-dog! You can’t reach me!”',
  'Lambert yawns and does his crossword. “Little crow, that isn’t you being brave. That’s just the roof being tall.”',
  'Scrimshaw stamps on the weathervane. “Mop-dog! Mop-dog!” Creak… the tin rooster spins round and round and ROUND.',
  'Dizzy, dizzy, whoops! Scrimshaw tumbles off the roof, tail over beak. Down, down, down he goes…',
  '…FLUMPH! Right into Fluffernella’s big, soft fleece, up to his bow tie. Safe. “Pardon me,” says Fluffernella. “Are you all right?”',
  '“Scrimshaw,” asks {name}, “who is the bravest on this farm?” He looks at Fluffernella. “The one who’s kind to everybody. Her.”',
  'Scrimshaw says sorry to everyone. “If you want fluff,” says {name}, “just ask!” So he asks, politely, big ones AND small.',
  'Fluffernella, Lambert and Toddle share their spare fluff. At the Fair, Fluffernella wins the blue rosette, and Scrimshaw pins it on.',
  'Crow, crow, who will you bother? “Nobody!” says Scrimshaw, snug in his nest. “I’ll say please to everybody!”',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'On Starsail Farm, where the windmill has star-shaped sails, {name} is brushing Fluffernella Puffleby, the fluffiest sheep in the valley. Fluffernella says “pardon me” to everybody.',
  'Flap, plonk! A scruffy crow with a bent tail and a red bow tie lands on Fluffernella’s back. Crow, crow, who will you bother? “The sheep! She never bothers back!”',
  'This is Scrimshaw Pinchbeak. He is building the World’s Comfiest Nest in the barn, out of a sock, a mitten and now a puff of Fluffernella’s wool. “Ahh. Comfier already.”',
  'Next morning. Crow, crow, who will you bother? “Old Toddle the tortoise! He’s too slow to bother back!” Snip! He steals the bobble off Toddle’s woolly hat.',
  'Next morning. Crow, crow, who will you bother? “The ducklings! They’re too small to bother back!” Pop! He pinches the fluffy pom-pom off their swimming float.',
  'Then round the corner comes Lambert Mopsworth, an enormous shaggy sheepdog with a crossword. Crow, crow, who will you bother? Scrimshaw straightens his bow tie. “HIM? Oh no! Lovely fur, sir.”',
  '“Scrimshaw,” says {name}, “Lambert has the fluffiest fur on the farm. Why not take his?” “Because he’s BIG,” whispers Scrimshaw. “Bother the soft, bow to the big. That’s clever!”',
  '“If you did that to Lambert,” says Fluffernella softly, “you’d be very sorry.” “Exactly. That’s why I don’t.” He tugs another tuft. “Pardon me,” sighs Fluffernella. Her fleece is getting lumpy.',
  'Then Scrimshaw flaps up to the tin weathervane on top of the barn. Up there, he feels HUGE. Crow, crow, who will you bother? “LAMBERT! Mop-dog! You can’t reach me up here!”',
  'Lambert looks up, yawns and fills in his crossword. “Little crow,” he says, “that isn’t you being brave. That’s just the roof being tall.”',
  'Scrimshaw puffs up even more. “Mop-dog! Mop-dog!” He hops and stamps on the weathervane. Creak… The tin rooster starts to spin. Round and round. Round and ROUND.',
  'Dizzy, dizzy, whoops! Scrimshaw tumbles off the roof, flapping the wrong way, tail over beak. Everybody gasps. Down, down, down he goes…',
  '…FLUMPH! Right into the middle of Fluffernella’s big, soft fleece. He sinks in up to his bow tie. Safe and sound. “Pardon me,” says Fluffernella. “Are you all right?”',
  'Scrimshaw can’t say a word. The one he bothered most has caught him. “Scrimshaw,” asks {name}, “who is the bravest on this farm?” He looks at Fluffernella. “The one who’s kind to everybody. Her.”',
  '“Sorry, Fluffernella. Sorry, Toddle. Sorry, ducklings.” Then {name} has an idea. “If you want fluff, why not just ask?” So Scrimshaw asks, with a polite bow to everybody, big AND small.',
  'Fluffernella shakes out her spare wool. Lambert gives fur from his comb. Toddle gets his bobble back. At the Fair, Fluffernella wins the blue rosette, crow-shaped dent and all, and Scrimshaw pins it on.',
  'Crow, crow, who will you bother? “Nobody!” says Scrimshaw, snug in his nest of kindly given fluff. “I’ll say please to the soft ones AND the big ones.” Even his bow tie looks happier.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'On Starsail Farm, where the windmill has star-shaped sails, {name} is brushing Fluffernella Puffleby, the fluffiest sheep in the valley, for the Fluffiest Fleece Fair. Fluffernella says “pardon me” to everybody.',
  'Flap, flap, plonk! A scruffy crow with a bent tail feather and a tiny red bow tie lands on Fluffernella’s back. Crow, crow, who will you bother? “The sheep!” he caws. “She never bothers back!”',
  'This is Scrimshaw Pinchbeak, and he is building the World’s Comfiest Nest up in the barn, out of a sock, a mitten, a sofa tassel and now a big puff of Fluffernella’s wool. “Ahh. Comfier already.”',
  'Next morning. Crow, crow, who will you bother? “Old Toddle the tortoise! He’s much too slow to bother back!” Snip! He steals the bobble off Toddle’s woolly hat, before Toddle can even say “Oi.”',
  'Next morning. Crow, crow, who will you bother? “The ducklings! They’re much too small to bother back!” Pop! He pinches the fluffy pom-pom off their swimming float, and off they wobble, quacking.',
  'Then round the corner comes Lambert Mopsworth, an enormous shaggy sheepdog with a crossword in his mouth. Crow, crow, who will you bother? Scrimshaw straightens his bow tie. “HIM? Oh no! Good morning, sir. Lovely fur today.”',
  '“Scrimshaw,” says {name}, “Lambert has the fluffiest fur on the whole farm. Why don’t you take his?” “Because he’s BIG,” whispers Scrimshaw. “Bother the soft ones, bow to the big ones. That’s clever!”',
  '“If you did that to Lambert,” says Fluffernella softly, “you’d be very sorry.” “Exactly,” says Scrimshaw. “That’s why I don’t.” He tugs another tuft. “Pardon me,” sighs Fluffernella. Her fleece is getting lumpy for the Fair.',
  'Then Scrimshaw flaps up to the tin weathervane at the very top of the barn roof. Up there, he feels ENORMOUS. Crow, crow, who will you bother? “LAMBERT!” he caws. “Mop-dog! You can’t reach me up HERE!”',
  'Lambert looks up, yawns, and fills in seven letters of his crossword. “Little crow,” he says kindly, “that isn’t you being brave. That’s just the roof being tall.”',
  'Scrimshaw puffs out his chest even more. “Mop-dog! Mop-dog!” He hops and stamps on the weathervane. Creak… The tin rooster begins to spin. Round and round. Round and round. Round and ROUND.',
  'Dizzy, dizzy, whoops! Scrimshaw tumbles off the roof, flapping all the wrong way, tail over beak. Everybody on the farm gasps. Down, down, down he goes…',
  '…FLUMPH! Right into the middle of Fluffernella’s big, soft, bouncy fleece. He sinks in up to his bow tie. Safe and sound. “Pardon me,” says Fluffernella, peering round. “Are you all right?”',
  'Scrimshaw can’t say a single word. The one he bothered most has caught him. “Scrimshaw,” asks {name}, “who is the bravest on this farm?” He looks at Fluffernella for a long time. “The one who’s kind to everybody. Her.”',
  '“Sorry, Fluffernella. Sorry, Toddle. Sorry, ducklings,” he mumbles. Then {name} has an idea. “If you want fluff, why not just ask?” So Scrimshaw asks, very politely, with a little bow to everybody, big AND small.',
  'Fluffernella shakes out her spare wool. Lambert gives a pawful from his comb. Toddle gets his bobble back. And at the Fair, Fluffernella wins the blue rosette, crow-shaped dent and all. Scrimshaw pins it on, very carefully.',
  'Crow, crow, who will you bother? “Nobody!” says Scrimshaw, snug in his nest of kindly given fluff. “From now on, I’ll say please to the soft ones AND the big ones.” Even his bow tie looks happier.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'On Starsail Farm, where the windmill has star-shaped sails, {name} is brushing Fluffernella Puffleby, the fluffiest sheep in the whole valley, for the Fluffiest Fleece Fair. Fluffernella is so gentle that she says “pardon me” to everybody, even the fence.',
  'Flap, flap, plonk! A scruffy crow with a bent tail feather and a tiny red bow tie lands right on Fluffernella’s back. Crow, crow, who will you bother? “The sheep!” he caws, tugging a tuft. “She never bothers back!” “Pardon me,” says Fluffernella.',
  'This is Scrimshaw Pinchbeak, and he is building the World’s Comfiest Nest high in the barn rafters. It is stuffed with a stolen sock, a mitten, a sofa tassel and now a big puff of Fluffernella’s best wool. He flops in. “Ahh. Comfier already.”',
  'Next morning. Crow, crow, who will you bother? “Old Toddle the tortoise! He’s much too slow to bother back!” Snip! He steals the woolly bobble off Toddle’s winter hat, and he is home again before Toddle has even finished saying “Oi.”',
  'Next morning. Crow, crow, who will you bother? “The ducklings! They’re much too small to bother back!” Pop! He pinches the fluffy pom-pom off their swimming float, and the ducklings wobble off across the pond, quacking crossly.',
  'Then round the corner comes Lambert Mopsworth, an enormous shaggy sheepdog with fur like a giant grey mop and a crossword in his mouth. Crow, crow, who will you bother? Scrimshaw quickly straightens his bow tie. “HIM? Oh no! Good morning, sir. Lovely fur today.”',
  '“Scrimshaw,” says {name}, “Lambert has the fluffiest fur on the whole farm. Why don’t you take any of his?” “Because he’s BIG,” whispers Scrimshaw. “Bother the soft ones, bow to the big ones. That’s how a clever crow gets by.”',
  '“If you did that to Lambert,” says Fluffernella softly, “you would be very sorry.” “Exactly,” says Scrimshaw. “That’s why I don’t.” He hops on her back and tugs another tuft. “Pardon me,” sighs Fluffernella. Her fleece is getting rather lumpy for the Fair.',
  'Then Scrimshaw flaps all the way up to the tin weathervane on the very top of the barn roof. Up there, he feels ENORMOUS. Crow, crow, who will you bother? “LAMBERT!” he caws. “Mop-dog, mop-dog! You can’t reach me up HERE!”',
  'Lambert looks up, yawns a long, slow yawn, and fills in seven letters of his crossword. “Little crow,” he says kindly, “that isn’t you being brave. That’s just the roof being tall.” Then he goes back to his crossword.',
  'Scrimshaw puffs out his chest even further. “Mop-dog! Mop-dog!” He hops and stamps on the weathervane. Creak, creak… The tin rooster begins to spin. Round and round. Round and round. Round and ROUND, faster and faster.',
  'Dizzy, dizzy, whoops! Scrimshaw tumbles off the roof, flapping all the wrong way, tail over beak, bow tie flying. Everybody on the farm gasps, even Lambert. Down, down, down he goes…',
  '…FLUMPH! Right into the middle of Fluffernella’s big, soft, bouncy fleece. He sinks in up to his bow tie, with only his beak and two blinking eyes poking out. Safe and sound. “Pardon me,” says Fluffernella, peering round. “Are you all right?”',
  'Scrimshaw can’t say a single word. The one he bothered most has just caught him. “Scrimshaw,” asks {name}, “who do you think is the bravest on this farm?” He looks at Fluffernella for a long, long time. “The one who’s kind to everybody,” he mumbles. “Her.”',
  '“Sorry, Fluffernella. Sorry, Toddle. Sorry, ducklings,” he mumbles. Then {name} has an idea. “If you want fluff for your nest, why not just ask?” So Scrimshaw asks, very politely, with a little bow to everybody on the farm, big AND small.',
  'Fluffernella shakes out the spare wool from her brushing. Lambert gives a pawful of fur from his comb. Toddle gets his bobble back. And at the Fair, Fluffernella wins the blue rosette for Fluffiest Fleece, crow-shaped dent and all. Scrimshaw pins it on, very carefully.',
  'Crow, crow, who will you bother? “Nobody!” says Scrimshaw, snug in his nest of kindly given fluff. “From now on, I’ll say please to the soft ones AND the big ones.” He wriggles down until only his bow tie shows. Even the bow tie looks happier.',
];

export default {
  id: 'scrimshaw-pinchbeak-only-bothers-the-soft-ones',
  title: 'Scrimshaw Pinchbeak Only Bothers the Soft Ones (Not Dogs, Never Dogs)',
  mood: 'daytime',
  genre: 'fablesKindness',
  voice: 'repeat-predict',
  touches: ['shout-along', 'kind-heroes', 'grumpy-heart'],
  source: {
    tale: 'The Crow and the Sheep',
    origin: 'Aesop’s Fables (Townsend no. 286)',
  },
  blurb:
    'Crow, crow, who will you bother? Scrimshaw Pinchbeak pinches fluff from the gentle sheep, the slow tortoise and the tiny ducklings, but bows and scrapes to the big dog, until a spinning weathervane and a very soft landing show {name} who is really brave.',
  lesson:
    'Picking on someone gentle isn’t brave: be just as kind to the soft ones as to the big ones.',
  artStyle:
    'Bright two-color-feel risograph prints in coral pink, teal and sunflower yellow with grainy texture and slightly misaligned layers, on warm off-white paper: Starsail Farm is a hilly farm with a red barn topped by a tin rooster weathervane, a windmill with five-pointed star-shaped sails, a round duck pond and a pale moon visible in the daytime sky. Fluffernella Puffleby is a small black-faced sheep almost hidden inside a huge cloud of creamy curly fleece, with gentle half-closed eyes and tiny black hooves; her fleece gets lumpier where tufts are pulled and later shows a crow-shaped dent. Scrimshaw Pinchbeak is a scruffy blue-black crow with one bent tail feather sticking out sideways and a tiny red bow tie he straightens whenever he is nervous. Lambert Mopsworth is an enormous grey shaggy sheepdog with a coat like a giant mop, a big black nose and calm brown eyes, with a folded crossword and stubby pencil. Old Toddle is a wrinkly tortoise in a striped woolly hat with a bobble. The ducklings are four round yellow chicks with a ring-shaped swimming float with a pom-pom. Scrimshaw’s nest in the barn rafters is stuffed with a sock, a mitten, a sofa tassel and puffs of wool. Cheeky, bouncy and warm.',
  scenes: [
    'Starsail Farm with its star-sailed windmill; the child brushing Fluffernella, a huge cloud of creamy fleece with a small black face.',
    'Scrimshaw the scruffy crow in a red bow tie landing on Fluffernella’s back and tugging a tuft; Fluffernella politely blinking.',
    'Scrimshaw’s nest in the barn rafters stuffed with a sock, a mitten, a sofa tassel and wool; Scrimshaw flopping in.',
    'Scrimshaw snipping the bobble off Old Toddle’s striped woolly hat; Toddle mid-“Oi”.',
    'Scrimshaw pinching the pom-pom off the ducklings’ swimming float; the ducklings wobbling off, quacking.',
    'Huge shaggy Lambert with a crossword; Scrimshaw bowing low and straightening his bow tie.',
    'The child holding the brush and pointing at Lambert’s fur; Scrimshaw whispering behind a wing.',
    'Fluffernella sighing with a lumpy fleece; Scrimshaw tugging another tuft.',
    'Scrimshaw on the tin rooster weathervane on the barn roof, puffed up and cawing down at Lambert.',
    'Lambert yawning and filling in his crossword, not bothered at all.',
    'The weathervane spinning with Scrimshaw on it, swirling motion lines, his feathers in a blur.',
    'Scrimshaw tumbling tail over beak through the air, bow tie flying; the whole farm gasping.',
    'Scrimshaw sunk up to his bow tie in Fluffernella’s fleece, beak and blinking eyes poking out; Fluffernella peering round.',
    'The child kneeling beside Fluffernella; Scrimshaw looking up at Fluffernella, small and quiet.',
    'Scrimshaw bowing politely to Fluffernella, Toddle, the ducklings and Lambert in a row.',
    'The Fair: Fluffernella with a blue Fluffiest Fleece rosette and a crow-shaped dent; Scrimshaw pinning it on; friends giving fluff.',
    'Scrimshaw snug in his big nest of shared fluff, only his happy bow tie showing; the star-sailed windmill turning outside.',
  ],
  text: {
    '2-3': { simple: step1, harder: step2, challenging: step3 },
    '4-5': { simple: step2, harder: step3, challenging: step4 },
    '6-7': { simple: step3, harder: step4, challenging: step5 },
    '8-9': { simple: step4, harder: step5, challenging: step6 },
  },
  choices: [
    {
      afterPage: 5,
      ask: 'Scrimshaw keeps bothering the little ones. What should {name} do: tell Scrimshaw it isn’t kind, or cheer up the ducklings?',
      options: [
        {
          icon: '✋',
          label: 'That isn’t kind!',
          line: '“Scrimshaw, that isn’t kind!” calls {name}. But Scrimshaw just flaps off.',
        },
        {
          icon: '🐥',
          label: 'Cheer the ducklings',
          line: '{name} gives the ducklings a gentle wave, and they stop quacking crossly.',
        },
      ],
    },
    {
      afterPage: 13,
      ask: 'Scrimshaw is stuck in Fluffernella’s fleece. What should {name} do: help him wriggle out, or let him catch his breath?',
      options: [
        {
          icon: '🤲',
          label: 'Help him out',
          line: '{name} gently helps Scrimshaw wriggle out of the wool.',
        },
        {
          icon: '🌬️',
          label: 'Catch his breath',
          line: '{name} waits quietly while Scrimshaw catches his breath.',
        },
      ],
    },
  ],
} satisfies StarterStory;
