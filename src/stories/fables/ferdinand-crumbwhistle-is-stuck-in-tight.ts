import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Sniff, sniff! Hi, {name}.',
  'Squeeze in thin!',
  'One more bite!',
  'Stuck in tight!',
  'Pull! Push! Stuck.',
  'Our feast! Oh no!',
  '“Wait,” says Granny.',
  '“Sorry, squirrels.”',
  'Snuggle, {name}. Hum…',
  'Smaller… smaller…',
  'POP! Out!',
  'Night-night. Shh.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Sniff, sniff! Here’s Ferdinand, a fox with a nose that smells yummy food. {name} goes where he goes.',
  'There’s food in a tree! There’s a hole to go in. He squeezes inside, for his tummy is thin.',
  'It’s the squirrels’ big feast! There are buns, cake and pie! He eats, and he eats, till he’s ready to cry!',
  'Now his tummy’s so big, and it’s round, and it’s tight. He can’t get back out! He is stuck in there, tight!',
  '{name} pulls on his paw. Then {name} pushes him too. But he won’t budge at all. Now what can they do?',
  'The squirrels come home. “Oh, our food! And our door!” The fox blocks the way. They can’t go in anymore!',
  '“Just wait,” says a hedgehog. She’s old, and she’s wise. “Your tummy will go back to its own little size.”',
  '“I’m sorry,” says Ferdinand. “That was so bad. I ate every bite of the food that you had.”',
  'It’s cold, so they snuggle up under his scarf. {name} hums them a song, very soft, in the dark.',
  'The moon moves along. It’s a long, quiet night. And his tummy gets smaller. It isn’t so tight.',
  'POP! He slides out! He is skinny and thin. Now the door isn’t blocked, and the squirrels go in.',
  'No more big bites now. We’ll turn off the light. Goodnight, dear Ferdinand. And {name}, goodnight.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Sniff! goes the nose of Ferdinand Fox, as he tiptoes past all of the moon-silver rocks. And {name} tiptoes too, in two stripy socks.',
  'A smell from a hole in the old oak tree! He hasn’t had supper, he’s hungry, you see. In squeezes the fox, thin as thin can be.',
  'Buns and cake and a honey pie, the squirrels’ Moonfeast! “Oh my, oh my!” One more nibble, one more bite!',
  'He gobbles it all, and when he turns round, his head pokes out, but his tummy is round! Stuck in tight!',
  '{name} pulls a paw. The fox gives a shove. Not even a wiggle. He fits like a glove. His tummy’s too full of the things that foxes love.',
  'Home come the squirrels with lanterns aglow. “Our feast! And our door!” “Um… hello,” says the fox.',
  'Then Granny Nettlebun, prickly and wise, says, “Wait till your tummy goes back to its size. Just rest, and don’t eat. No more buns, no more pies.”',
  '“I’m sorry,” he sniffs. “My nose said one bite, but my tummy said more. Now I’m stuck in tight.”',
  'Under Ferdinand’s scarf, all cosy and long, the squirrels snuggle, and {name} hums a song.',
  'The moon tiptoes over. The owls say “hoo.” The tummy grows smaller, the way tummies do.',
  'Then, just before moonset, POP! Out he slides, thin as a ribbon, and the squirrels go inside.',
  'No more nibbles, no more bites. Goodnight, little squirrels. Goodnight, {name}. Sleep tight.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Under the moon, with a sniff and a twitch, goes Ferdinand Crumbwhistle, thin as a stitch. That nose knows snacks from a mile away, and {name} tags along, out to play.',
  'Sniff! A smell from the old oak tree, through a hole as small as can be. He wriggles and squiggles, and in he goes, thin as a ribbon, led by his nose.',
  'Honey cake! Buns! A blueberry pie! The squirrels’ Moonfeast, stacked up high! “Just one,” says Ferdinand, licking his lips. Then… one more nibble, one more bite!',
  'He gobbles the lot, every crumb that he found. His head pops out, but his tummy is round! Now I’m stuck, and stuck in tight!',
  'Ferdinand pushes. {name} tugs a paw. He wiggles. He scrabbles a claw. Not a budge, not a creak. “I might be stuck,” says the fox, “for a week!”',
  'Home come the squirrels with lanterns aglow. “Our Moonfeast is gone! And our door! Oh no!” Ferdinand blushes from ear to ear. “Um… hello. I’m a bit stuck here.”',
  'Then Granny Nettlebun shuffles out, in her nightcap, with lantern and prickly snout. “You went in thin, and thin you’ll go. Just wait for the moon. Nice and slow.”',
  '“I’m sorry,” says Ferdinand, ears drooping low. “My nose said one bite, and I didn’t say no. One more nibble, one more bite… and now I’m stuck in tight.”',
  'But the squirrels can’t get to their beds tonight. So {name} has an idea, cosy and bright. Under Ferdinand’s scarf, all patchy and long, everyone snuggles, and {name} hums a song.',
  'The moon tiptoes over. The owls say “hoo.” The tummy grows smaller, the way tummies do. Gurgle… and grumble… and nearly… yes!',
  'Then just before moonset, a wiggle, a squeeze… POP! Out tumbles Ferdinand onto the leaves, thin as before, and the squirrels skip in through their own front door.',
  '“Tomorrow my nose will sniff out a feast, the best one for you, and for me, just one piece.” No more nibbles, no more bites. Goodnight, {name}. Sleep tight.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Under the moon, with a sniff and a twitch, goes Ferdinand Crumbwhistle, thin as a stitch. That nose knows snacks from a mile away, and {name} tags along, out to play.',
  'Sniff! A smell from the old oak tree, through a knot-hole as small as a hole can be. He wriggles and squiggles, and in he goes, thin as a ribbon, led by his nose.',
  'Honey cake! Buns! A blueberry pie! The squirrels’ Moonfeast, stacked up high! “Just one,” says Ferdinand, licking his lips. “Just one, then I’ll stop.” Then… one more nibble, one more bite!',
  'He gobbles the lot, every crumb that he found. His head pops out, but his tummy is round, as round as a pumpkin! One more nibble, one more bite, now I’m stuck, and stuck in tight!',
  'Ferdinand pushes. {name} tugs a paw. He wiggles his whiskers, he scrabbles a claw. Not even a budge, not even a creak. “I might,” says the fox, “be stuck here a week!”',
  'Home come the squirrels with lanterns aglow. “Our Moonfeast is gone! And our door! Oh no!” Ferdinand blushes from ear to ear. “Um… hello. I’m a bit stuck here.”',
  'Then Granny Nettlebun shuffles out, with her nightcap, her lantern and prickly snout. “You went in thin, and thin you’ll go. Just wait for the moon to cross. Nice and slow.”',
  '“I’m sorry,” says Ferdinand, ears drooping low. “My nose said one bite, and I didn’t say no. I should have stopped when I’d had enough. Now I’m stuck, and stuck in tight.”',
  'But the squirrels can’t get to their beds tonight. So {name} has an idea, cosy and bright. Under Ferdinand’s scarf, all patchy and long, everyone snuggles, and {name} hums a song.',
  'The moon tiptoes over. The owls say “hoo.” The tummy grows smaller, the way tummies do. Gurgle… and grumble… a little bit less. The squirrels are snoring. Smaller and smaller, and nearly… yes!',
  'Then just before moonset, a wiggle, a squeeze… POP! Out tumbles Ferdinand onto the leaves. Thin as before, with a bow on the floor, he lets the squirrels in through their own front door.',
  '“Tomorrow my nose will sniff out a feast, the best one for you, and for me, just one piece.” No more nibbles, no more bites. Goodnight, Ferdinand. Goodnight, {name}. Sleep tight.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'Under the moon, with a sniff and a twitch, goes Ferdinand Crumbwhistle, thin as a stitch, in a patchy green scarf that trails on the ground. That nose knows snacks from a mile around, and {name} tags along without a sound.',
  'Sniff! A smell from the old oak tree, through a knot-hole as small as a hole can be. He wriggles and squiggles, and in he goes, thin as a ribbon, led by his nose. Sniff, sniff!',
  'Honey cake! Buns! A blueberry pie! The squirrels’ Moonfeast, stacked up high, saved for tonight on a little tin plate. “Just one,” says Ferdinand. “Then I’ll wait.” One more nibble, one more bite!',
  'He gobbles the lot, every crumb that he found. His head pops out, but his tummy is round, as round as a pumpkin, as round as a drum! One more nibble, one more bite, now I’m stuck, and stuck in tight!',
  'Ferdinand pushes. {name} tugs a paw. He wiggles his whiskers, he scrabbles a claw. He huffs and he puffs till his ears go pink. Not even a budge. “Oh dear, I think I might be stuck here a week!”',
  'Home come the squirrels with lanterns aglow, three in a line, and one walking slow. “Our Moonfeast is gone! And our door! Oh no!” Ferdinand blushes from ear to ear. “Um… hello. I’m a bit stuck here.”',
  'Then Granny Nettlebun shuffles out, with her nightcap, her lantern and prickly snout. She looks at the fox. She looks at the tree. “You went in thin, and thin you’ll go. Just wait for the moon to cross. Nice and slow.”',
  '“I’m sorry,” says Ferdinand, ears drooping low. “My nose said one bite, and I didn’t say no. I should have stopped when I’d had enough. One more nibble, one more bite… that’s how I got stuck, and stuck in tight.”',
  'But the squirrels can’t get to their beds tonight. So {name} has an idea, cosy and bright. Under Ferdinand’s scarf, all patchy and long, everyone snuggles, and {name} hums a soft little song.',
  'The moon tiptoes over. The owls say “hoo.” The tummy grows smaller, the way tummies do. Gurgle… and grumble… a little bit less. The squirrels are snoring. Smaller and smaller, and nearly… yes!',
  'Then just before moonset, a wiggle, a squeeze… POP! Out tumbles Ferdinand onto the leaves. And thin as before, with a bow on the floor, he lets the sleepy squirrels in through their own front door.',
  '“Tomorrow my nose will sniff out a feast, the best one for you, and for me, just one piece.” No more nibbles, no more bites. The old oak sighs. Goodnight, Ferdinand. Goodnight, {name}. Sleep tight.',
];

export default {
  id: 'ferdinand-crumbwhistle-is-stuck-in-tight',
  title: 'Ferdinand Crumbwhistle Is Stuck in Tight',
  mood: 'bedtime',
  genre: 'fablesEnough',
  voice: 'rhyme-chant',
  touches: ['shout-along', 'silly-food'],
  source: { tale: 'The Swollen Fox', origin: "Aesop's Fables (Townsend no. 140)" },
  blurb:
    'Ferdinand the fox follows his nose into a hollow oak, eats the squirrels’ whole Moonfeast, and now his head is out, his tummy is in, and the squirrels can’t get home. One more nibble, one more bite! A bouncy bedtime rhyme where {name} helps everyone wait for moonset.',
  lesson: 'When you have had enough, stop. Gobbling too much can leave you stuck.',
  artStyle:
    'Soft pastel and gouache on dusky blue paper, round and cosy, with a big silver moon that moves a little further across the sky on each page. Hollowell Wood is a quiet wood of ferns, moss and moon-silver rocks, with one huge, friendly old oak whose round knot-hole is the squirrels’ tiny front door (a little brass knocker and a doormat show it). Ferdinand Crumbwhistle is a long, very skinny, rust-orange fox with a big twitchy black nose, a white-tipped tail and a patched green scarf that trails on the ground; once he has eaten, his tummy is perfectly round like a pumpkin and his head pokes out of the knot-hole while the scarf dangles. The Acornby squirrels are four small red squirrels with tiny paper lanterns, the littest one always last in line. Granny Nettlebun is a small, round hedgehog in a pink nightcap with a pom-pom, a lantern and a mug of cocoa. The Moonfeast is honey cake, buns and a blueberry pie on a little tin plate. Palette: night blue, moon silver, fox orange, moss green, lantern gold, getting softer and dimmer toward the end.',
  scenes: [
    'Moonlit Hollowell Wood: skinny Ferdinand in his green scarf sniffing the air, the child following with a lantern.',
    'The huge old oak with a tiny round door; Ferdinand squeezing in, flat as a ribbon, only his tail showing.',
    'Inside the hollow: the squirrels’ Moonfeast of honey cake, buns and blueberry pie; Ferdinand licking his lips.',
    'Ferdinand’s head poking out of the knot-hole, cheeks round, the oak bulging around his pumpkin-round tummy.',
    'The child tugging Ferdinand’s paw; Ferdinand pushing, ears pink, whiskers wiggling; not budging.',
    'Four little squirrels with paper lanterns arriving at their blocked door; Ferdinand blushing.',
    'Granny Nettlebun in her pink nightcap, sipping cocoa, looking calmly from the fox to the tree.',
    'Ferdinand saying sorry with his ears drooping; the squirrels listening, arms folded but softening.',
    'Everyone snuggled at the foot of the oak under Ferdinand’s long patched scarf; the child humming.',
    'The moon crossing the sky; owls hooting; the squirrels asleep in a furry heap; Ferdinand’s tummy a little smaller.',
    'POP! Ferdinand tumbling out onto the leaves, thin again, bowing; the squirrels yawning in through their door.',
    'The oak at moonset, lanterns dimming, squirrels tucked in behind their tiny door, Ferdinand curled up at the roots, the child waving goodnight.',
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
      ask: 'How should {name} try to help Ferdinand out: a gentle wiggle, or a nose tickle?',
      options: [
        {
          icon: '🤲',
          label: 'A gentle wiggle',
          line: 'Wiggle, wiggle… no, not a budge.',
        },
        {
          icon: '🪶',
          label: 'A nose tickle',
          line: 'Tickle, tickle… “Hee!” But no, not a budge.',
        },
      ],
    },
    {
      afterPage: 9,
      ask: 'What sleepy song should {name} hum: a low, slow one, or a soft, swishy one?',
      options: [
        {
          icon: '🎵',
          label: 'A low, slow one',
          line: '{name} hums a slow song, soft and low.',
        },
        {
          icon: '🌙',
          label: 'A soft, swishy one',
          line: '{name} hums a swishy song, soft as snow.',
        },
      ],
    },
  ],
} satisfies StarterStory;
