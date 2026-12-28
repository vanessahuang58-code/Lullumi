import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Sniff and Shift, {name}!',
  'Sniff! Lift! ACHOO!',
  'Monday: three and one.',
  'Tuesday: six and two!',
  'Wednesday: count, count!',
  'Thursday: I can lift!',
  'Wobble… flop!',
  'Friday: shh!',
  'Saturday: the Grandmelon!',
  'Stuck! Help!',
  '{name} runs!',
  'AAH-HUMPH-CHOO!',
  'A secret jar?',
  'Sunday: surprise boots!',
  'Sniff and Shift!',
  'Monday: CHOO! Bye, board!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  '{name} helps two friends who sell melons. Quentin is a small fox. Marlowe is a big lion. He sneezes a lot!',
  'Quentin sniffs to find a good melon. Then Marlowe lifts it. AAH-HUMPH-CHOO! The sneeze blows Quentin over!',
  'It’s Monday. They sell a melon. Marlowe gets three pennies. Quentin just gets one. “Hmm,” he says.',
  'It’s Tuesday. Marlowe gets six pennies. Quentin gets two. “That’s not fair!” he thinks. He writes it down.',
  'It’s Wednesday. Quentin counts all of Marlowe’s pennies. But Marlowe puts them in a secret jar. Why?',
  'It’s Thursday. Quentin has an idea. “I can sniff AND lift! Then I’ll get ALL the pennies!”',
  'So he tries it. He can lift a pea. He can lift a plum. He tries a melon. FLOP! It falls on him.',
  'It’s Friday. “You can stay home tomorrow, Marlowe,” says Quentin. “Why?” asks Marlowe. Quentin won’t say.',
  'It’s Saturday. Quentin goes out all alone. He finds the biggest melon ever! There’s a sticky net on it.',
  'He pushes and pushes. The melon rolls back on his tail! Now he’s stuck in the sticky net.',
  '{name} finds Quentin there. He can’t get out! “Um,” says Quentin. “Can you help me, please?”',
  'Here comes Marlowe. The flowers tickle his nose. AAH-HUMPH-CHOO! His sneeze blows the net away!',
  '“I’m sorry,” says Quentin. “I wanted more pennies than you.” Marlowe gets out his secret jar.',
  'It’s Sunday, and it’s Quentin’s birthday! Marlowe used his pennies to buy him a present. It’s big, heavy boots!',
  '“Now I can’t blow you over!” says Marlowe. “I sniff, and you lift,” says Quentin. “We need both of us!”',
  'It’s Monday. CHOO! Quentin doesn’t fall over! But the list of pennies blows away. “Good,” he says.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'In the Hollowmoon Melon Patch work Quentin, a counting fox, and Marlowe, a big sneezy lion. {name} pushes the cart!',
  'Quentin sniffs out the ripest moon-melons. Marlowe lifts them. Then Marlowe sneezes. AAH-HUMPH-CHOO! Quentin tumbles over. Again.',
  'On Monday they sell one melon. Marlowe gets three pennies. Quentin gets one. Quentin chalks it on his tally board.',
  'On Tuesday they sell two melons. Marlowe gets six pennies! Quentin gets two. Quentin chalks it very, very hard.',
  'On Wednesday Quentin counts everything: Marlowe’s pennies, sneezes, even footsteps. Marlowe just drops his pennies into a secret jar.',
  'On Thursday Quentin has a big idea. “If I sniff AND lift, every penny will be mine!”',
  'He practises. He lifts a pea. He lifts a plum. He lifts a tiny melon… and it squashes him flat.',
  'On Friday Quentin says, “Take tomorrow off, Marlowe.” Marlowe squints. “Mmph. You are up to something.”',
  'On Saturday Quentin sneaks out alone. He sniffs out the Grandmelon, the biggest melon ever, under a sticky net.',
  'He pushes. He heaves. The Grandmelon rolls back, and Quentin is stuck in the sticky net with a melon on his tail.',
  '{name} comes by with the cart and finds a very sticky fox. “Um,” says Quentin. “Help, please?”',
  'Marlowe stomps over. The melon flowers tickle his nose. AAH-HUMPH-CHOO! The sticky net flies off, high over the scarecrow!',
  '“I wanted the bigger share,” Quentin mumbles. “I counted every penny.” Marlowe opens his secret jar. “Not these ones.”',
  'On Sunday it is Quentin’s birthday! Marlowe’s jar of pennies bought a present: big, heavy boots filled with sand.',
  '“So sneezes can’t blow you over,” says Marlowe. Quentin sniffs. “My nose finds them. Your paws lift them. We need both.”',
  'On Monday: sniff, point, lift, CHOO! Quentin stays put. But his tally board sails over the hill. “Good. I’m done counting.”',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'In the Hollowmoon Melon Patch works a team called Sniff and Shift: Quentin Tallyworth, a freckly fox who counts everything, and Marlowe Muckleroar, a huge, sneezy lion. {name} pushes the cart.',
  'Quentin sniffs out the ripest moon-melons and points: “There!” Marlowe lifts them with one paw. Then the flowers tickle his nose. AAH-HUMPH-CHOO! Quentin tumbles head over tail. Again.',
  'On Monday they sell one melon at the Moon Market. Mrs. Gandersnap the goose pays Marlowe three pennies and Quentin one. Quentin takes the chalk from behind his ear and writes it down.',
  'On Tuesday they sell two melons. Marlowe gets six pennies! Quentin gets two. Quentin chalks it on his tally board so hard that the chalk snaps in half.',
  'On Wednesday Quentin counts everything: Marlowe’s pennies, sneezes, even footsteps. “Why do YOU get more?” “Mmph,” says Marlowe. “Big paws. Big lifting.” He drops his pennies into a jar.',
  'On Thursday Quentin has a big idea. “If I do the sniffing AND the lifting,” he whispers, “then every single penny will be mine!” He rubs his paws together.',
  'So he practises. He lifts a pea. Easy! He lifts a plum. Fine! He lifts the smallest moon-melon… and it rolls on top of him. “I meant to do that,” says a squashed voice.',
  'On Friday Quentin says sweetly, “Marlowe, old friend, take tomorrow off.” Marlowe narrows his eyes. “Mmph. You are up to something.” Quentin chalks: SATURDAY: ALL MINE.',
  'On Saturday, before sunrise, Quentin sneaks out alone. Sniff, sniff… there it is: the Grandmelon, the biggest melon in the patch, under Mrs. Gandersnap’s sticky beetle net.',
  'He pushes. He heaves. He grunts. The Grandmelon rolls one way, then back the other, and Quentin ends up stuck in the sticky net with a melon on his tail.',
  '{name} comes by early with the cart and finds a fox stuck to a net like a stamp on a letter. “Um,” says Quentin, very small. “Help, please?”',
  'Marlowe stomps over, grumbling. The net is too sticky to tug. Then the melon flowers tickle his nose. AAH-HUMPH-CHOO! The net shoots into the sky and lands on the scarecrow.',
  'Quentin picks seeds out of his ears. “I wanted the bigger share,” he mumbles. “I counted every penny.” Marlowe holds up his jar. “Mmph. You didn’t count these.”',
  'On Sunday it is Quentin’s birthday, and the jar has become a present: big, heavy boots filled with sand. “So my sneezes can’t blow you over,” says Marlowe, going pink.',
  'Quentin hugs Marlowe’s leg. “My nose finds the melons. Your paws lift them. Without me, no melons. Without you… a squashed fox.” He wipes his tally board clean.',
  'On Monday: sniff, point, lift, AAH-HUMPH-CHOO! Quentin stays put in his heavy boots. But his tally board sails away over the hill. “Good,” says Quentin. “I’m done counting.”',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'In the Hollowmoon Melon Patch works a team called Sniff and Shift: Quentin Tallyworth, a freckly fox with a twelve-pocket waistcoat who counts everything, and Marlowe Muckleroar, a huge, sneezy lion in a flowery apron. {name} pushes the melon cart.',
  'Quentin sniffs out the ripest moon-melons and points with his whole nose: “There!” Marlowe scoops them up with one paw. Then the melon flowers tickle his nose. AAH-HUMPH-CHOO! And Quentin tumbles head over tail into the leaves. Again.',
  'On Monday they sell one melon at the Moon Market. Mrs. Gandersnap the goose counts out the pay: three pennies for Marlowe, one penny for Quentin. Quentin pulls the chalk from behind his ear and writes it down. Neatly.',
  'On Tuesday they sell two melons. Marlowe gets six pennies! Quentin gets two. Quentin chalks it on his tally board so hard that the chalk snaps in half and pings off a passing beetle.',
  'On Wednesday Quentin counts absolutely everything: Marlowe’s pennies, Marlowe’s sneezes, even Marlowe’s footsteps. “Why do YOU get more?” he demands. “Mmph,” says Marlowe. “Big paws. Big lifting.” Then he plops his pennies into a jar.',
  'On Thursday Quentin has an enormous idea. “If I do the sniffing AND the lifting,” Quentin whispers to {name}, “then every single penny will be mine!” He rubs his paws together like a very small villain.',
  'So he practises. He lifts a pea. Easy! He lifts a plum. Fine! He lifts the smallest moon-melon in the whole patch… and it rolls gently on top of him. “I meant to do that,” says a squashed voice from underneath.',
  'On Friday Quentin says, extra sweetly, “Marlowe, old friend, you work so hard. Take tomorrow off.” Marlowe narrows his eyes. “Mmph. You are up to something.” Quentin chalks a new line on his board: SATURDAY: ALL MINE.',
  'On Saturday, before the sun is even up, Quentin tiptoes out alone. Sniff, sniff… there it is: the Grandmelon, the biggest melon the patch has ever grown, under Mrs. Gandersnap’s sticky beetle net.',
  'He pushes. He heaves. He grunts like a teapot. The Grandmelon rolls one way, then rolls back the other, and Quentin ends up stuck flat in the sticky net with a melon sitting on his tail.',
  '{name} comes by early with the cart and finds a fox stuck to a net like a stamp on a letter. “Um,” says Quentin, in a very small voice. “This is going exactly as planned. Help, please?”',
  'Marlowe stomps over, grumbling. He tugs at the net. It is far too sticky. Then the melon flowers tickle his enormous nose. AAH-HUMPH-CHOO! The sticky net shoots off, high into the sky, and lands right on the scarecrow.',
  'Quentin picks melon seeds out of his ears. “I wanted the bigger share,” he mumbles. “I counted every penny, every day.” Marlowe holds up his jar and gives it a rattle. “Mmph. You didn’t count these.”',
  'On Sunday it is Quentin’s birthday, and the jar of pennies has become a present: a pair of big, heavy boots, filled with sand. “So my sneezes can’t blow you over,” says Marlowe, going very pink under his mane.',
  'Quentin hugs Marlowe’s leg, which is as far up as he can reach. “My nose finds the melons. Your paws lift them. Without me, no melons. Without you… one very squashed fox.” He wipes his tally board clean.',
  'On Monday: sniff, point, lift, AAH-HUMPH-CHOO! Quentin stays put in his heavy boots. But his tally board sails away over the hill and out of sight. “Good,” says Quentin, dusting his paws. “I’m done counting.”',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'In the Hollowmoon Melon Patch, under a big round moon, works a team called Sniff and Shift: Quentin Tallyworth, a freckly fox with a twelve-pocket waistcoat who counts absolutely everything, and Marlowe Muckleroar, a huge, sneezy lion in a flowery apron. {name} pushes their squeaky melon cart.',
  'Quentin sniffs out the ripest moon-melons and points with his whole quivering nose: “There!” Marlowe scoops them up with one paw. But melon flowers always tickle his nose. AAH-HUMPH-CHOO! And Quentin tumbles head over tail into the leaves. Again. That makes forty-one times.',
  'On Monday they sell one melon at the Moon Market. Mrs. Gandersnap the goose counts out the pay: three pennies for Marlowe, one penny for Quentin. Quentin pulls the stubby chalk from behind his ear and writes it on his tally board. Neatly. Suspiciously.',
  'On Tuesday they sell two melons. Marlowe gets six whole pennies! Quentin gets two. Quentin chalks it on his tally board so hard that the chalk snaps in half and pings off a passing beetle, who tuts very loudly for such a small beetle.',
  'On Wednesday Quentin counts absolutely everything: Marlowe’s pennies, Marlowe’s sneezes, even Marlowe’s footsteps. “Why do YOU always get more?” he demands. “Mmph,” says Marlowe, not looking up. “Big paws. Big lifting.” Then he plops his pennies into a jar marked SECRET.',
  'On Thursday Quentin has an enormous, glittering idea. “If I do the sniffing AND the lifting,” Quentin whispers to {name}, “then every single penny will be mine, mine, mine!” He rubs his paws together like a very small, very fluffy villain.',
  'So he practises behind the compost heap. He lifts a pea. Easy! He lifts a plum. Fine! He lifts the smallest moon-melon in the whole patch… and it rolls gently on top of him. “I meant to do that,” says a squashed voice from somewhere underneath.',
  'On Friday Quentin says, extra sweetly, “Marlowe, old friend, you work so hard. Take tomorrow off. Have a nap.” Marlowe narrows his eyes. “Mmph. You are up to something.” Quentin chalks a new line on his board in big letters: SATURDAY: ALL MINE.',
  'On Saturday, before the sun is even up, Quentin tiptoes out alone. Sniff, sniff… there it is: the Grandmelon, the biggest, roundest melon the patch has ever grown, tucked under Mrs. Gandersnap’s sticky beetle net. It is bigger than a wheelbarrow.',
  'He pushes. He heaves. He grunts like a boiling teapot. The Grandmelon rolls one way, then rolls back the other, and Quentin ends up stuck flat in the sticky net, all four paws in the air, with a melon sitting on his tail.',
  '{name} comes by early with the cart and finds a fox stuck to a net like a stamp on a letter. “Um,” says Quentin, in a very small voice. “This is going exactly as planned. Absolutely. Totally. Help, please?”',
  'Marlowe stomps over, grumbling about his day off. He tugs at the net. It is far too sticky. Then the melon flowers tickle his enormous nose. Ah… ah… AAH-HUMPH-CHOO! The sticky net shoots off, high into the sky, and lands right on the scarecrow’s head.',
  'Quentin picks melon seeds out of his ears. “I wanted the bigger share,” he mumbles. “I counted every penny, every single day. It wasn’t fair.” Marlowe holds up his SECRET jar and gives it a rattle. “Mmph. You didn’t count these.”',
  'On Sunday it is Quentin’s birthday, and the secret jar of pennies has become a present: a pair of big, heavy boots, filled right up with sand. “So my sneezes can’t blow you over anymore,” says Marlowe, going very pink under his mane.',
  'Quentin hugs Marlowe’s leg, which is as far up as he can reach. “My nose finds the melons. Your paws lift them. Without me, no melons. Without you… one very squashed fox. We need both.” And he wipes his tally board clean.',
  'On Monday: sniff, point, lift, AAH-HUMPH-CHOO! Quentin stays put in his heavy boots, proud as a post. But his tally board sails away over the hill and out of sight. “Good,” says Quentin, dusting his paws. “I’m done counting. Mostly.”',
];

export default {
  id: 'quentin-tallyworth-counts-every-penny',
  title: 'Quentin Tallyworth Counts Every Single Penny',
  mood: 'daytime',
  genre: 'fablesEnough',
  voice: 'counting-days',
  touches: ['counting-along', 'grumpy-heart'],
  source: {
    tale: 'The Lion and the Fox (the go-between)',
    origin: "Aesop's Fables (Townsend no. 275)",
  },
  blurb:
    'Quentin the fox sniffs out the melons, Marlowe the lion lifts them, and every day Marlowe gets more pennies. Quentin has counted. Quentin has a plan. Quentin is about to be stuck to a net, and {name} has to fetch the sneeziest lion in the patch.',
  lesson:
    'Be glad of your own job and your own share; grabbing for the bigger share can land you in a sticky mess.',
  artStyle:
    'Grainy risograph-style prints in three inks, moon-melon green, tangerine and plum, with slightly off-register overlaps and speckled texture; a night-blue sky with one huge moon over the Hollowmoon Melon Patch, curly vines, striped moon-melons, a wooden market stall and a patched scarecrow. Quentin Tallyworth is a small, freckly orange-red fox with a kinked tail tip, a mustard waistcoat with twelve little pockets, and a stubby white chalk always tucked behind one ear; he carries a slate tally board covered in chalk marks. Marlowe Muckleroar is an enormous, droopy-eyed lion with a shaggy mane full of melon leaves and seeds, a pink flowery apron, and a red, ticklish nose; his sneezes are drawn as huge plum-colored gusts. Mrs. Gandersnap is a brisk white goose in a green shawl with a coin purse. Each day’s page carries the day’s name in big tangerine letters and the penny count on the tally board.',
  scenes: [
    'The Hollowmoon Melon Patch under a huge moon: Quentin the freckly fox with his tally board, Marlowe the huge lion in a flowery apron, and the child pushing a squeaky melon cart; a sign reads SNIFF AND SHIFT.',
    'Quentin pointing with his nose at a melon; Marlowe lifting it one-pawed, mid-sneeze, and Quentin tumbling head over tail into the leaves; a chalk tally of tumbles on a post.',
    'Monday at the Moon Market: Mrs. Gandersnap the goose counting three pennies into Marlowe’s paw and one into Quentin’s; Quentin chalking 3 and 1.',
    'Tuesday: Marlowe with six pennies, Quentin with two, chalk snapping in half and pinging off a startled beetle.',
    'Wednesday: Quentin following Marlowe and chalking footsteps and sneezes; Marlowe dropping pennies into a jar with a SECRET label.',
    'Thursday: Quentin whispering his plan to the child, rubbing his paws like a tiny villain, a thought bubble full of pennies.',
    'Behind the compost heap: Quentin holding up a pea, then a plum, then flat under a small melon with only his kinked tail poking out.',
    'Friday: Quentin smiling far too sweetly at a squinting Marlowe; on the tally board, SATURDAY: ALL MINE.',
    'Saturday dawn: Quentin tiptoeing through vines to the Grandmelon, bigger than a wheelbarrow, under a shiny sticky net.',
    'Quentin stuck flat in the sticky net, four paws in the air, the Grandmelon resting on his tail.',
    'The child arriving with the cart and staring at the fox stuck to the net like a stamp on a letter.',
    'Marlowe mid-sneeze, a giant plum-colored gust; the sticky net flying through the sky and landing on the scarecrow’s head.',
    'Quentin picking seeds from his ears; Marlowe rattling the SECRET jar full of pennies.',
    'Sunday: a birthday banner over the patch; Quentin opening a box of huge, heavy sand-filled boots while Marlowe blushes pink under his mane.',
    'Quentin hugging Marlowe’s leg and wiping his tally board clean while the child cheers.',
    'Monday again: Marlowe sneezing, Quentin standing firm in the giant boots, the tally board sailing away over the hill; the child waving it goodbye.',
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
      ask: 'Quentin wants to do the sniffing AND the lifting. What should {name} say: “Go on, try!” or “Hmm, are you sure?”',
      options: [
        {
          icon: '💪',
          label: 'Go on, try!',
          line: '“Go on, try!” says {name}. Quentin grins.',
        },
        {
          icon: '🤔',
          label: 'Hmm, are you sure?',
          line: '“Hmm, are you sure?” asks {name}. Quentin is very, very sure.',
        },
      ],
    },
    {
      afterPage: 11,
      ask: 'How should {name} help the sticky fox: tug the net, or run and fetch Marlowe?',
      options: [
        {
          icon: '🪢',
          label: 'Tug the net',
          line: '{name} tugs and tugs, but the net is far too sticky. Time to fetch Marlowe!',
        },
        {
          icon: '🦁',
          label: 'Fetch Marlowe',
          line: '{name} runs all the way to Marlowe’s door. Bang, bang, bang!',
        },
      ],
    },
  ],
} satisfies StarterStory;
