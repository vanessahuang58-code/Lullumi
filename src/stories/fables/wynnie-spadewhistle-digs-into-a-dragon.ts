import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Dig-a-dabble-doo!',
  'Dig, {name}, dig!',
  'CLONK! Right through!',
  'Gold! Gobbledy loot!',
  'A grumpy dragon!',
  'Count, count, count.',
  'Dry crackers. Crunch.',
  'For… keeping?',
  '{name} finds a letter!',
  'He never went.',
  'PARP-a-FLUMPH!',
  'Party time!',
  'Stuck! Dig, dig!',
  'Twinkle, twinkle, tea!',
  'Dance, Oswin, dance!',
  'Snorgle-snore.',
  'CLONK! Again?',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Wynnie is a fox who loves to dig. She digs with a big spoon, and she sings. Dig-a-dabble-doo!',
  'Today {name} is helping. But when Wynnie sings, she can’t stop digging until the song is over!',
  'It’s a very long song, so they dig very far down. CLONK! They fall right through the floor!',
  'Now they’re in a cave. It’s full of gold! There’s a crown too, and a trumpet, and a teapot.',
  'A big purple dragon sits on top. He looks so tired. His name is Oswin. “It’s all MINE!” he says.',
  'Squeak! It’s just a mouse. But Oswin has to count all of his gold again. “One, two, three…”',
  '“Do you buy cake with it?” asks {name}. “No!” says Oswin. “I just eat dry crackers.”',
  '“So what’s it FOR?” asks Wynnie. “It’s for keeping,” he says. “So I can’t sleep. I have to watch it.”',
  '{name} finds an old letter under the gold. “Dear Oswin, come and dance at the Moon-Fair!”',
  '“I never went,” says Oswin. He’s so sad. “Who would watch my gold?” Poor Oswin! The gold keeps him here!',
  'He plays the trumpet. PARP-a-FLUMPH! He drinks tea from the teapot. GLUG! Now he smiles. “This is fun!”',
  '“You missed the Moon-Fair,” says Wynnie. “So let’s have a party now! We can use all of your things!”',
  'But Oswin is too big for the tunnel. He gets stuck! So Wynnie sings, and she digs it wider. Dig-a-dabble-doo!',
  'Now the party is up on the hill. Hedgehogs wear his jewels, and rabbits drink from his teapot!',
  'Oswin eats cake, and he dances! “It’s much more fun to share,” he says.',
  'Now he doesn’t have to watch his gold. So at last he can sleep, in the warm sun. Zzzz.',
  'Wynnie sings a new song, so she digs again. CLONK! “Hello?” says a voice. Uh-oh! Dig-a-dabble-doo!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'At the foot of Wobbleknock Hill lives Wynnie, a fox who can’t keep still. She digs with a ladle: dig-a-dabble-doo!',
  '{name} comes to help dig a burrow today. But once Wynnie starts a dig-song, she can’t stop halfway!',
  'Verse ten, verse forty, past a mole’s front door. Verse ninety-nine… CLONK! Right through the floor!',
  'They tumble into a cave full of gobbledy loot: gold pennies, a crown, a teapot, a trumpet, a flute!',
  'On top sits a dragon, plum-purple and grumpy, with droopy eye-bags, all saggy and lumpy. “It’s MINE!” he booms.',
  'A mouse squeaks. A drip drips. Oswin Glumscale counts it all over again. “One, two, a gazillion and ten!”',
  '“Do you buy cakes with it?” “No!” “Toot the trumpet?” “It might dent!” Oswin only eats dry crackers. Crunch.',
  '“So what do you get for guarding it?” asks Wynnie. “I get to keep it. For keeping. And no sleeping.”',
  'Under the gold, {name} spots a dusty letter: “Dear Oswin, come and dance at the Moon-Fair!” It was never opened.',
  '“I couldn’t go. Who would guard the gold?” “Oswin,” says Wynnie, “I think the treasure is guarding YOU!”',
  'PARP-a-FLUMPH goes the trumpet, GLUG-a-GLOO goes the tea. Oswin smiles for the first time in years. “Gloobity me!”',
  '“Let’s have your Moon-Fair, a hundred years late! Star-penny lanterns! The crown for a cake plate!”',
  'But Oswin gets stuck in the tunnel like a plum in a funnel. Wynnie sings a new song and digs it dragon-wide!',
  'Up on the hill come hedgehogs in diamonds, rabbits sipping tea from a gold spout, and star-pennies twinkling all about.',
  'Oswin eats cake, not crackers, and dances the dig-a-dabble. “Treasure is for sharing and using, not just keeping!”',
  'By teatime, Oswin keeps one penny, which is plenty. He curls up in the warm sun and snores. Snorgle-snorgle-snun!',
  'Wynnie starts a new song. “Where does THIS tunnel go?” asks {name}. CLONK! “Hello?” says a voice. Oh, dabble-doo!',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'At the foot of Wobbleknock Hill lives Wynnie Spadewhistle, a fox who can’t keep still. She has mud on her socks and a ladle for digging, and she sings as she scoops: dig-a-dabble-doo!',
  'Today Wynnie is digging a brand-new burrow, and {name} comes to help. But she has one muddly rule: once a dig-song starts, she can’t stop halfway. And this song has ninety-nine verses!',
  'Verse ten, down they go. Verse forty, past a mole’s front door. Verse ninety-eight, past roots and a boot. Verse ninety-nine… CLONK! The ladle goes right through the floor!',
  'Fox and {name} tumble into a cave in a shower of soil, and there it is: a heap of gobbledy loot! Gold star-pennies, a crown, a teapot, a trumpet, a flute!',
  'On top of the heap sits a dragon, plum-purple and grumpy, with eye-bags all saggy and lumpy. “I’m Oswin Glumscale,” he booms, “and it’s MINE! Not a penny, not a pebble!”',
  'A mouse squeaks. A drip drips. Oswin jumps and counts the whole heap again: “One, two, a gazillion and ten!” He yawns. “I haven’t slept for a hundred years.”',
  '“Do you buy cakes with it?” asks Wynnie. “NO.” “Toot the trumpet?” “It might dent.” “Pour the teapot?” “It might drip!” Oswin only eats dry crackers, because they’re cheap. Crunch.',
  '“So what do you get for all this guarding?” asks Wynnie. Oswin thinks till his eyebrows go squinny. “I get to keep it.” “For what?” “For keeping. And no sleeping.”',
  'Then {name} spots something under the gold: a dusty pink envelope, a hundred years old. “Dear Oswin, come and dance at the Moon-Fair! Bring nothing but you.” It was never opened.',
  '“I couldn’t go,” Oswin sniffs. “Who would guard the gold?” Wynnie scratches her ear with her ladle. “Oswin, it’s the other way round. The treasure is guarding YOU, down here underground!”',
  'Then Oswin tries the other one too. PARP-a-FLUMPH goes the trumpet, GLUG-a-GLOO goes the tea. Oswin’s droopy face twitches, wiggles and SMILES. “Oh,” he says. “Gloobity me!”',
  '“A party!” says Wynnie. “Your Moon-Fair, a hundred years late! Star-pennies for lanterns, the crown for a cake plate, jewels for the hill-folk!” “Today?” gulps Oswin. “Today!”',
  'But Oswin is too big for the tunnel. He squishes and squeezes and gets stuck like a plum in a funnel. “Good thing I can’t stop a song!” says Wynnie. Dig-a-dabble-doo, dragon-wide!',
  'Up on the hill the hill-folk come running: hedgehogs in diamonds, a badger in pearls, rabbits sipping tea from a gold teapot spout, and star-pennies twinkling on strings all about.',
  'Oswin eats cake instead of crackers. He toots and he twirls and does the dig-a-dabble with the squirrels. “So THIS is what treasure is for,” he says. “Sharing and using, not just keeping!”',
  'By teatime, Oswin’s heap is just one penny, which is plenty. He curls up on the hill in the warm afternoon sun, and for the first time in a hundred years, he snores. Snorgle-snorgle-snun!',
  'And Wynnie? She hums a new song as she wanders away. Dig-a-dabble… “Wynnie,” says {name}, “where does THIS tunnel go?” CLONK! “Hello?” booms a voice below. Oh, dabble-doo!',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'At the foot of Wobbleknock Hill lives Wynnie Spadewhistle, a fox who can’t keep still. She has mud on her stripy socks and a soup ladle for digging, and she sings as she scoops: dig-a-dabble-doo!',
  'Today Wynnie is digging a brand-new burrow, and {name} comes to help. But she has one muddly rule: once a dig-song starts, she can’t stop halfway. And today’s song has ninety-nine verses!',
  'Verse ten, down they go. Verse forty, past a mole’s front door. Verse ninety-eight, past roots and rocks and a lost boot or four. Verse ninety-nine… CLONK! The ladle goes right through the floor!',
  'Fox and {name} tumble into a cave in a shower of soil, and what do they see? A heap of gobbledy loot! Gold star-pennies, a crown, a teapot, a flute, jumbled jewels and a trumpet or three!',
  'On top of the heap sits a dragon, plum-purple and grumpy, with eye-bags all saggy and lumpy. “I’m Oswin Glumscale,” he booms, “and this is MY pile! Not a penny, not a pebble, not a crumb of a smile!”',
  'A mouse squeaks. A drip drips. Oswin jumps: “Someone’s stealing!” and counts the whole heap again: “One, two, a gazillion and ten!” Then a pebble goes plink, and he counts it once more. “I haven’t slept,” he yawns, “for a hundred years.”',
  '“Do you buy cakes with it?” asks Wynnie. “NO.” “Toot the trumpet?” “It might get a dent.” “Pour the teapot?” “It might drip!” “So what DO you eat?” “Dry crackers. They’re cheap.” Crunch, crunch.',
  '“And what do you get for all this guarding?” asks Wynnie. Oswin thinks and he thinks till his eyebrows go squinny. “I get to keep it.” “For what?” “For keeping.” “For keeping for what?” “For more keeping. And no sleeping.”',
  'Then {name} spots something poking out from under the gold: a dusty pink envelope, a hundred years old. “Dear Oswin, come and dance at the Moon-Fair on Wobbleknock Hill! Bring nothing but you.” It was never even opened.',
  '“I couldn’t go,” Oswin sniffs. “Who would guard the gold?” Wynnie scratches her ear with her ladle. “Oswin, I think it’s the other way round. You aren’t guarding the treasure. The treasure is guarding YOU, down here underground!”',
  'Then Oswin tries the other one too. PARP-a-FLUMPH goes the trumpet, GLUG-a-GLOO goes the tea. Oswin’s droopy face does something it hasn’t done in a century: it twitches, it wiggles, it SMILES. “Oh,” he says. “Gloobity me!”',
  '“A party!” says Wynnie. “Your Moon-Fair, a hundred years late! Star-pennies for lanterns, the crown for a cake plate, jewels for the hill-folk, the flute for a tune!” “Today?” gulps Oswin. “Today! This very afternoon!”',
  'But Oswin is much too big for a skinny fox tunnel. He pushes and squishes and gets stuck like a plum in a funnel. “Good thing I can’t stop a song once it’s begun!” says Wynnie. Ninety-nine verses later: dragon-wide. Done!',
  'Up on the hill the hill-folk come running: hedgehogs in diamonds, a badger in pearls looking stunning, rabbits sipping tea from a gold teapot spout, and star-pennies twinkling on strings all about.',
  'Oswin eats cake instead of crackers. He toots and he twirls and he does the dig-a-dabble with the hedgehogs and squirrels. “So THIS is what treasure is for,” he says with a grin. “For sharing and using, and letting fun in!”',
  'By teatime, Oswin’s great heap is just one shiny penny, which is plenty, he says, for a dragon who isn’t greedy. He curls up on the hill in the warm afternoon sun, and for the first time in a hundred years, he snores. Snorgle-snorgle-snun!',
  'And Wynnie? She hums a new song as she wanders away. Dig-a-dabble… “Wynnie,” says {name}, “where does THIS tunnel go?” CLONK! “Hello?” booms a deep voice. “Who’s knocking below?” Oh, dabble-doo. Here we go!',
];

/** Ages 8-9 challenging. */
const step6: PageTexts = [
  'At the foot of Wobbleknock Hill lives Wynnie Spadewhistle, a fox who can’t keep still. She has mud on her stripy socks and a soup ladle for digging, and she sings while she scoops, all a-jiggle and jigging: dig-a-dabble-doo!',
  'Today Wynnie is digging a brand-new burrow, and {name} comes along to help. But she has one muddly rule: once a dig-song starts, she can’t stop until the very last verse. And today’s song has ninety-nine verses, every one of them long!',
  'Verse ten, down they go. Verse forty, past a mole’s front door. Verse ninety-eight, past roots and rocks and a lost boot or four. Verse ninety-nine… CLONK! The ladle goes right through the floor, and the floor goes right through some more!',
  'Fox and {name} tumble into a cave in a shower of soil, and what do they see? A heap of glimmerous, gobbledy loot! Gold star-pennies, a crown, a teapot, a flute, jumbled jewels by the bucket and a trumpet or three!',
  'On top of the heap sits a dragon, plum-purple and grumpy, with eye-bags like two droopy plums, all saggy and lumpy. “I’m Oswin Glumscale,” he booms, “and this is MY pile! Not a penny, not a pebble, not a crumb of a smile!”',
  'A mouse squeaks. A drip drips. Oswin jumps: “Someone’s stealing!” and counts the whole heap again: “One, two, a gazillion and ten!” Then a pebble goes plink, and he counts it once more, and again, and again. “I haven’t slept,” he yawns, “for a hundred years.”',
  '“Do you buy cakes with it?” asks Wynnie. “NO.” “Do you toot the trumpet?” “It might get a dent.” “Pour from the teapot?” “It might drip, and then it’s spent!” “So what DO you eat?” “Dry crackers. They’re cheap.” Crunch, crunch, crunch.',
  '“And what do you get for all this guarding?” asks Wynnie. Oswin thinks and he thinks till his eyebrows go squinny. “I get to keep it.” “For what?” “For keeping.” “For keeping for what?” Oswin frowns. “For more keeping. And no sleeping.”',
  'Then {name} spots something poking out from under the gold: a dusty pink envelope, a hundred years old. “Dear Oswin, come and dance at the Moon-Fair on Wobbleknock Hill! Bring nothing but you.” It was never even opened. The cave goes still.',
  '“I couldn’t go,” Oswin sniffs. “Who would guard the gold?” Wynnie scratches her ear with her ladle and thinks. “Oswin, I think it’s the other way round. You aren’t guarding the treasure. The treasure is guarding YOU, and it’s kept you down here underground!”',
  'Then Oswin tries the other one too. PARP-a-FLUMPH goes the trumpet, GLUG-a-GLOO goes the tea. And Oswin’s droopy old face does something it hasn’t done for a century: it twitches, it wiggles, it wobbles and it SMILES. “Oh,” he says. “Oh, gloobity me!”',
  '“A party!” says Wynnie. “Your Moon-Fair, a hundred years late! Star-pennies for lanterns, the crown for a cake plate, jewels for the hill-folk and the flute for a tune!” Oswin gulps. “Today?” “Today!” says {name}. “This very afternoon!”',
  'But Oswin is much too big for a skinny fox tunnel. He pushes and squishes and gets stuck like a plum in a funnel. “Good thing I can never stop a song once it’s begun!” says Wynnie. Dig-a-dabble, ninety-nine verses later: dragon-wide. Done!',
  'Up on the hill the hill-folk come running and gasping: hedgehogs in diamonds, a badger in pearls looking stunning, rabbits sipping tea from a gold teapot spout, a mole in the crown, and star-pennies twinkling on strings all about.',
  'Oswin eats cake instead of crackers, three slices with cream. He toots and he twirls and he does the dig-a-dabble with the hedgehogs and squirrels. “So THIS is what treasure is for,” he says with a grin. “For sharing and using, and letting fun in!”',
  'By teatime, Oswin’s great heap is just one shiny penny, which is plenty, he says, for a dragon who isn’t greedy. He curls up on the hill in the warm afternoon sun, and for the first time in a hundred long years, he snores. Snorgle-snorgle-snun!',
  'And Wynnie? She hums a new song as she wanders away, swinging her ladle. Dig-a-dabble… “Wynnie,” says {name}, “where does THIS tunnel go?” CLONK! “Hello?” booms a deep, sleepy voice. “Who’s that knocking below?” Oh, dabble-doo. Here we go!',
];

export default {
  id: 'wynnie-spadewhistle-digs-into-a-dragon',
  title: 'Wynnie Spadewhistle Digs Right Into a Dragon (Dig-a-Dabble-Doo!)',
  mood: 'daytime',
  genre: 'fablesEnough',
  voice: 'nonsense-bounce',
  touches: ['grumpy-heart', 'shout-along'],
  source: { tale: 'The Fox and the Dragon’s Treasure', origin: 'Phaedrus' },
  blurb:
    'Wynnie the fox can never stop a dig-song halfway, so {name} and Wynnie dig straight into the cave of a sleepless dragon who has guarded his gold for a hundred years and never once used a penny of it.',
  lesson: 'Treasure is for using and sharing, not just for keeping.',
  artStyle:
    'Bouncy risograph-style picture-book art in grainy layered inks: tangerine, plum purple, mustard gold and teal on warm cream paper, with slightly off-register edges and big swoopy rhythm lines that follow the galloping rhyme. Underground scenes are cross-sections, like an ant farm, with roots, a mole’s front door, a lost boot and the twisting tunnel; the cave is a deep teal glowing with gold. Wynnie Spadewhistle is a small, wiry rust-orange fox with a white-tipped tail, red-and-white stripy knee socks always caked in mud, and a big dented soup ladle she digs with; her mouth is usually open mid-song, with little floating musical notes. Oswin Glumscale is a huge, round, plum-purple dragon with a pale lilac belly, small useless-looking wings, enormous droopy grey eye-bags, a little curl of smoke from one nostril, and crumbs of dry cracker on his chin; once he smiles his eye-bags lift and he looks years younger. The treasure is always the same: gold star-pennies with a star stamped on them, a gold crown, a gold teapot, a gold trumpet, a flute and heaps of jewels. Silly, warm and cheerful, never scary.',
  scenes: [
    'A cross-section of Wobbleknock Hill: Wynnie in muddy stripy socks scooping soil with a soup ladle, musical notes floating out.',
    'Wynnie and {name} at the tunnel mouth; a song sheet on a stick reads “Verse 1 of 99”.',
    'A long cross-section: the tunnel passing a mole’s front door, roots and a lost boot, ending with the ladle bursting through a cave ceiling.',
    'Wynnie and {name} tumbling into a teal cave onto a mountain of gold pennies, a crown, teapot, trumpet, flute and jewels.',
    'Oswin, huge and plum-purple with saggy eye-bags, rearing up on the heap, a cracker in one claw.',
    'A tiny mouse squeaking in a corner; Oswin frantically counting coins with numbers swirling around his head.',
    'Wynnie pointing at the trumpet and teapot; Oswin crunching a dry cracker, a whole crate of crackers behind him.',
    'Oswin thinking hard, his eyebrows squished together, a question mark made of coins above him.',
    '{name} pulling a dusty pink envelope out from under the gold; the invitation shows a moon and dancing hill-folk.',
    'Oswin holding the invitation, a tiny tear; Wynnie pointing her ladle at him, with the gold heap looming over him like a guard.',
    'Oswin blowing the trumpet with cheeks puffed and pouring the teapot at the same time; his whole face lifting into a smile.',
    'Wynnie drawing a party plan on the cave wall with the ladle: lanterns, a cake on a crown, a flute.',
    'Oswin stuck halfway in the tunnel with his tail and back legs waving; Wynnie digging in a blur of soil and musical notes.',
    'The hilltop party: hedgehogs in diamond necklaces, a badger in pearls, rabbits with the gold teapot, a mole wearing the crown, star-penny lanterns on strings.',
    'Oswin dancing with squirrels and hedgehogs, cake in one claw, trumpet in the other; his eye-bags much smaller.',
    'Oswin asleep and smiling in the golden afternoon sun on the hilltop, one star-penny on a string round his neck.',
    'Wynnie digging a new tunnel; {name} holding the lantern as the ladle goes CLONK into something big, with a speech bubble saying “Hello?” from below.',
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
      ask: 'What should {name} carry down the tunnel: a lantern or a mud bucket?',
      options: [
        {
          icon: '🏮',
          label: 'A lantern',
          line: '{name} carries a bobbing lantern into the dark.',
        },
        {
          icon: '🪣',
          label: 'A mud bucket',
          line: '{name} carries a bucket for all the flying mud.',
        },
      ],
    },
    {
      afterPage: 10,
      ask: 'What should Oswin try first, {name}: the gold trumpet or the gold teapot?',
      options: [
        {
          icon: '🎺',
          label: 'The trumpet',
          line: 'Oswin picks up the gold trumpet with a trembly claw.',
        },
        {
          icon: '🫖',
          label: 'The teapot',
          line: 'Oswin picks up the gold teapot with a trembly claw.',
        },
      ],
    },
  ],
} satisfies StarterStory;
