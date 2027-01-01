import type { PageTexts, StarterStory } from '../types';

// Told by a calm narrator who keeps saying everything is going perfectly while
// the pictures show it falling apart, until it really is perfect.

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Lumi has a picnic plan!',
  'Basket, cake, banner. Wobble!',
  '“Help?” asks {name}.',
  '“No thanks!” Oops, cake!',
  'Whoosh! Blanket burrito!',
  'Splash! Lemonade boot!',
  'Squish! Squashed sandwiches.',
  '“One, two, eleven…”',
  'Up the tree goes Lumi.',
  'Whoops! Upside down!',
  '“{name}, can you help me?”',
  'Friends help. Down! Safe!',
  'Everyone helps!',
  'Lumi’s tail glows!',
  'Picnic time. Yay!',
  '“Help me yawn?” Ha ha!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'This is Lumi the fox. Lumi is making a picnic for all the friends. “I can do it all by myself!” says Lumi.',
  'Lumi picks up the basket, the blanket, the lemonade, the cake and the big sign. That’s a lot to carry! Wobble, wobble.',
  '{name} walks by and sees Lumi. “That looks very heavy,” says {name}. “Can I help you?”',
  '“No, thanks! I can do it all by myself!” says Lumi. But then the cake falls. Plop! It lands on Lumi’s head.',
  'Lumi puts the blanket down on the grass. Whoosh! The wind blows it up, and it wraps all around Lumi!',
  'Next, Lumi pours the lemonade. It doesn’t go in the cups. It goes in Lumi’s boot! Now Lumi’s foot is all wet.',
  'Nova the cat comes over. “Can I help you?” “No!” says Lumi. Lumi makes the sandwiches too fast, and they all get squished.',
  '“I can count the cups,” says Luna the wolf pup. “I’ll do it myself!” says Lumi. “One, two, eleven…” Oh no! That’s not right!',
  'Now there’s just one more thing to do. Lumi climbs up a very tall tree to hang up the sign. It says WELCOME.',
  'Whoosh! The wind blows the sign, and it wraps around Lumi. Now Lumi is stuck in the tree, upside down!',
  'Everyone looks up at Lumi. Then Lumi says in a very small voice, “{name}? Can you help me?”',
  'Luna holds the tree so it doesn’t shake. Nova climbs up and pulls off the sign. Then Lumi jumps down to {name}. Lumi is safe!',
  'Now everyone helps to make the picnic. Luna counts the cups. Dream the bunny fixes the cake. It doesn’t take long at all!',
  'Then Lumi sees something. When friends help each other, the light in Lumi’s tail gets brighter and brighter!',
  'They eat and laugh in the sun. It’s more fun when everyone helps! Then Lumi lies down for a happy nap.',
  'Now Lumi asks for help all the time. “Can you help me eat this cupcake? Can you help me yawn?” {name} laughs.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'This is Lumi. Today Lumi is making a welcome picnic for all the friends in Lantern Meadow. “I can do it all by myself!” Everything is going perfectly.',
  'Lumi carries the basket, the blanket, the lemonade, the cake and the WELCOME banner, all at once. Wobble, wobble. Everything is going perfectly.',
  'Just then, {name} comes skipping along the path. “That looks heavy, Lumi,” says {name}. “Can I help?”',
  '“No thanks! I can do it all by myself!” says Lumi, spinning around. The cake slides off the pile and lands, plop, on Lumi’s head. Everything is going perfectly.',
  'Lumi spreads the blanket. Whoosh! The wind grabs it, and Lumi chases it all over the meadow until Lumi is rolled up inside like a burrito. “Mmmf. Perfectly.”',
  'Lumi pours the lemonade. It misses the cups and fills Lumi’s boot instead. Dream hops over. “Need a paw?” “Nope!” says Lumi. Squelch, squelch.',
  'Nova comes along. “Want me to…” “NOPE!” Lumi makes forty sandwiches very fast. They are all a bit squished. Everything is going mostly perfectly. Nova raises one eyebrow. “Mm-hm,” she says.',
  '“I could count the cups,” says Luna. “I’ll count them myself!” says Lumi. “One, two, eleven, purple…” Everything is going… well.',
  'Last, the WELCOME banner. Lumi climbs the tallest tree in the meadow to hang it. Up, up, up. Higher than anyone has ever hung a banner.',
  'Whoosh! A gust of wind. The banner flaps and wraps around Lumi, and Lumi is left hanging upside down from the branch. Everything is not going perfectly.',
  'Everyone looks up. Lumi looks down. Nobody says anything. Then, in a very small voice, Lumi says, “{name}? Can you help me?”',
  'Luna holds the tree steady. Nova tiptoes along the branch and untangles the banner. And Lumi drops down, safe and sound, right where {name} is waiting. Lumi’s tail glows brighter than ever.',
  'Then everyone helps with the picnic. Luna counts the cups: five. Dream fixes the cake. Nova smooths the blanket. {name} hangs the banner. It takes one minute. Then Luna counts the friends: five. Then the cups again, just to be sure. Luna always counts twice.',
  'Lumi notices something. Every time a friend helps, the light in Lumi’s tail glows a little brighter, like it’s saying “warmer, warmer.”',
  'They eat and laugh in the sunshine. Lumi curls that big bushy tail around like a blanket for a nap. Now everything really is going perfectly.',
  'From then on, Lumi asks for help a lot. “Can you help me eat this cupcake? Can you help me yawn?” {name} laughs. Everything is going perfectly.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'This is Lumi. Today Lumi is making a welcome picnic for all the friends in Lantern Meadow, and Lumi has a plan. “I can do it all by myself!” says Lumi. Everything is going perfectly.',
  'Lumi carries the picnic basket, the blanket, the jug of lemonade, the big strawberry cake and the long WELCOME banner, all at the same time. Wobble, wobble, wobble. Everything is going perfectly.',
  'Just then, {name} comes skipping along the path to the meadow. “That looks really heavy, Lumi,” says {name}. “Can I help?”',
  '“No thanks! I can do it all by myself!” says Lumi, spinning around a little too fast. The cake slides off the top of the pile and lands, plop, right on Lumi’s head. Everything is going perfectly.',
  'Lumi spreads out the picnic blanket. Whoosh! The wind grabs it, and Lumi chases it round and round the meadow, until Lumi is rolled up inside it like a burrito. “Mmmf,” says the burrito. “Perfectly.”',
  'Lumi pours the lemonade. It misses every single cup and fills Lumi’s boot instead. Dream the bunny hops over. “Need a paw?” “Nope!” says Lumi, and walks away. Squelch, squelch, squelch.',
  'Nova the cat strolls up. “Do you want me to…” “NOPE!” Lumi makes forty sandwiches as fast as possible. Every one of them is a little bit squished. Everything is going mostly perfectly. Nova raises one eyebrow. “Mm-hm,” she says.',
  '“I could count the cups for you,” says Luna the wolf pup. “I’ll count them myself!” says Lumi. “One, two, eleven, purple, a hundred…” Everything is going… fine. Probably.',
  'Last of all, the WELCOME banner. Lumi climbs the tallest tree in the whole meadow to hang it up. Up, up, up. Higher than anybody in the history of picnics has ever hung a banner.',
  'Then, whoosh! A big gust of wind. The banner flaps and twists and wraps itself around Lumi, and Lumi is left hanging upside down from the branch like a wrapped-up present. Everything is not going perfectly.',
  'Everyone looks up. Lumi looks down. For a long moment, nobody says anything at all. Then, in a very, very small voice, Lumi says, “{name}? Can you… help me?”',
  'Luna holds the tree trunk steady. Nova tiptoes out along the thin branch, the way only a cat can, and untangles the banner. And Lumi drops down, safe and sound, right where {name} is waiting. Lumi’s tail glows brighter than ever before.',
  'Then everyone helps with the picnic. Luna counts the cups: five, exactly right. Dream fixes the squished cake. Nova smooths the blanket. {name} hangs the banner on a low branch. The whole thing takes about one minute. Then Luna counts the friends: five. Then the cups again, just to be sure. Luna always counts twice.',
  'Lumi notices something surprising. Every time a friend helps, the little light in the tip of Lumi’s tail glows a bit brighter, as if it’s playing “warmer, warmer.”',
  'They eat and laugh in the sunshine. Afterwards, Lumi curls that big bushy tail around like a blanket for a nap, the way foxes do. And now everything really, truly is going perfectly.',
  'From that day on, Lumi asks for help a lot. A LOT. “Can you help me eat this cupcake? Can you help me hold this leaf? Can you help me yawn?” {name} laughs and laughs. Everything is going perfectly.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'This is Lumi. Today Lumi is making a welcome picnic for all the friends in Lantern Meadow, and Lumi has a very good plan. “I can do it all by myself!” says Lumi, tail held high. Everything is going perfectly.',
  'Lumi carries the picnic basket, the checked blanket, the jug of lemonade, the big strawberry cake and the long WELCOME banner, all at exactly the same time. Wobble, wobble, wobble. Everything is going perfectly.',
  'Just then, {name} comes skipping along the path to the meadow, swinging a stick. “That looks really heavy, Lumi,” says {name}. “Can I help you carry something?”',
  '“No thanks! I can do it all by myself!” says Lumi, spinning around a little bit too fast. The cake slides off the top of the pile and lands, plop, right on top of Lumi’s head, like a very sticky hat. Everything is going perfectly.',
  'Lumi spreads out the picnic blanket. Whoosh! The wind grabs it, and Lumi chases it round and round and round the meadow, until Lumi is rolled up tight inside it like a burrito. “Mmmf,” says the burrito. “Perfectly.”',
  'Lumi pours the lemonade. It misses every single cup and fills up Lumi’s boot instead. Dream the bunny hops over. “Need a paw?” “Nope!” says Lumi brightly, and marches away. Squelch, squelch, squelch.',
  'Nova the cat strolls up, tail curled like a question mark. “Do you want me to…” “NOPE!” Lumi makes forty sandwiches as fast as a fox possibly can. Every single one of them is a little bit squished. Everything is going mostly perfectly. Nova raises one eyebrow. “Mm-hm,” she says.',
  '“I could count the cups for you,” offers Luna the wolf pup. “I’ll count them myself!” says Lumi. “One, two, eleven, purple, a hundred, banana…” Everything is going… fine. Probably. Possibly.',
  'Last of all, the WELCOME banner. Lumi climbs the tallest tree in the whole meadow to hang it up. Up, up, up. Higher than the swallows. Higher than anybody in the entire history of picnics has ever hung a banner.',
  'Then, whoosh! A big gust of wind. The banner flaps and twists and wraps itself around and around Lumi, and Lumi is left dangling upside down from the branch like a wrapped-up birthday present. Everything is not going perfectly.',
  'Everyone looks up. Lumi looks down. For a long, long moment, nobody says anything at all. The little light in Lumi’s tail flickers. Then, in a very, very small voice, Lumi says, “{name}? Can you… help me?”',
  'Luna holds the tree trunk steady with both paws. Nova tiptoes out along the thin branch, the way only a cat can, and untangles the banner. And Lumi drops down, safe and sound, right where {name} is waiting. Lumi’s tail glows brighter than ever before.',
  'Then everyone helps with the picnic. Luna counts the cups: five, exactly right. Dream fixes the squished cake with extra strawberries. Nova smooths the blanket flat. {name} hangs the banner on a nice low branch. The whole thing takes about one minute. Then Luna counts the friends: five. Then the cups again, just to be sure. Luna always counts twice.',
  'Lumi notices something surprising. Every single time a friend helps, the little light in the tip of Lumi’s tail glows a bit brighter and warmer, as if it’s playing a game of “warmer, warmer, hot!”',
  'They eat and laugh in the sunshine until the cake is gone. Afterwards, Lumi curls that big bushy tail around like a blanket for a nap, the way foxes do. And now everything really, truly is going perfectly.',
  'From that day on, Lumi asks for help a lot. A LOT. “Can you help me eat this cupcake? Can you help me hold this leaf? Can you help me yawn?” {name} laughs and laughs. Everything is going perfectly.',
];

/** Ages 8-9 challenging. */
const step6: PageTexts = [
  'This is Lumi. Today Lumi is making a welcome picnic for all the friends in Lantern Meadow, and Lumi has a very good plan, written on a leaf, with arrows. “I can do it all by myself!” says Lumi, tail held high. Everything is going perfectly.',
  'Lumi carries the picnic basket, the red checked blanket, the jug of lemonade, the big three-layer strawberry cake and the long WELCOME banner, all at exactly the same time. Wobble, wobble, wobble. Everything is going perfectly.',
  'Just then, {name} comes skipping along the path to the meadow, swinging a stick and humming. “That looks really heavy, Lumi,” says {name}. “Can I help you carry something?”',
  '“No thanks! I can do it all by myself!” says Lumi, spinning around a little bit too fast to prove it. The cake slides off the top of the pile and lands, plop, right on top of Lumi’s head, like a very sticky, very pink hat. Everything is going perfectly.',
  'Lumi spreads out the picnic blanket. Whoosh! The wind grabs it, and Lumi chases it round and round and round the meadow, leaping and snapping, until Lumi is rolled up tight inside it like a burrito. “Mmmf,” says the burrito. “Perfectly.”',
  'Lumi pours the lemonade. Somehow it misses every single cup and fills up Lumi’s boot instead, right to the top. Dream the bunny hops over, ears up. “Need a paw?” “Nope!” says Lumi brightly, and marches away. Squelch, squelch, squelch.',
  'Nova the cat strolls up, tail curled like a question mark. “Do you want me to…” “NOPE!” Lumi makes forty sandwiches as fast as a fox can possibly make sandwiches. Every single one of them is a little bit squished, and one is mostly just jam. Everything is going mostly perfectly. Nova raises one eyebrow. “Mm-hm,” she says.',
  '“I could count the cups for you,” offers Luna the wolf pup, who is very good at counting. “I’ll count them myself!” says Lumi. “One, two, eleven, purple, a hundred, banana…” Everything is going… fine. Probably. Possibly. Maybe.',
  'Last of all, the WELCOME banner. Lumi climbs the tallest tree in the whole meadow to hang it up where everyone can see it. Up, up, up. Higher than the swallows. Higher than anybody in the entire history of picnics has ever hung a banner.',
  'Then, whoosh! A big gust of wind. The banner flaps and twists and wraps itself around and around and around Lumi, and Lumi is left dangling upside down from the branch like a wrapped-up birthday present that nobody ordered. Everything is not going perfectly.',
  'Everyone looks up. Lumi looks down. For a long, long moment, nobody says anything at all. The little light in Lumi’s tail flickers, small and dim. Then, in a very, very small voice, Lumi says the hardest words of the whole day: “{name}? Can you… help me?”',
  'Luna holds the tree trunk steady with both strong paws. Nova tiptoes out along the thin branch, the way only a cat can, and carefully untangles the banner, knot by knot. And Lumi drops down, safe and sound, right where {name} is waiting. Lumi’s tail glows brighter than ever before.',
  'Then everyone helps with the picnic. Luna counts the cups: five, exactly right. Dream fixes the squished cake with extra strawberries, so the fox-shaped dent looks like a decoration. Nova smooths the blanket flat. {name} hangs the banner on a nice low branch. The whole thing takes about one minute. Then Luna counts the friends: five. Then the cups again, just to be sure. Luna always counts twice.',
  'Lumi notices something surprising. Every single time a friend helps, the little light in the tip of Lumi’s tail glows a bit brighter and warmer, as if it’s playing a game of “warmer, warmer, hot!” Maybe, Lumi thinks, asking for help isn’t small at all. Maybe it’s brave.',
  'They eat and laugh in the sunshine until the very last crumb of cake is gone. Afterwards, Lumi curls that big bushy tail around like a blanket for a nap, the way foxes do in the wild. And now everything really, truly is going perfectly.',
  'From that day on, Lumi asks for help a lot. A LOT. “Can you help me eat this cupcake? Can you help me hold this leaf? Can you help me yawn? I think it needs two people.” {name} laughs and laughs. Everything is going perfectly.',
];

export default {
  id: 'lumi-can-do-it-all-by-myself',
  title: 'Lumi Can Do It All By Myself',
  mood: 'daytime',
  genre: 'friends',
  blurb:
    'Lumi is throwing a welcome picnic, all alone, and everything is going perfectly. Except the cake. And the blanket. And the lemonade. And the banner in the very tall tree…',
  lesson: 'Asking for help isn’t weak. It’s brave, and it makes the whole team stronger.',
  artStyle:
    'Bright, sunny, comic picture-book art in watercolour and ink, in the Lullumi Storybook Galaxy look (Day mode). The joke is that the calm words say “perfectly” while the pictures show chaos: a toppling pile, cake on the head, a blanket burrito, lemonade pouring into a boot, squished sandwiches. Lantern Meadow: rolling green hills, wildflowers, paper lanterns strung between trees, one very tall tree. Lumi is a small orange fox with a white-tipped tail whose tip glows warm gold (brighter as friends help). Dream is a white bunny with a pink nose; Nova is a sleek blue-gray cat; Luna is a small grey wolf pup with a glowing gold star on her head. Big expressive faces.',
  scenes: [
    'Lumi in Lantern Meadow holding a leaf with a plan on it, looking proud.',
    'Lumi wobbling under a giant pile: basket, blanket, lemonade jug, cake, banner.',
    'The child skipping up the path, offering to help.',
    'The cake sliding off the pile onto Lumi’s head.',
    'The blanket blowing away; Lumi rolled up inside it like a burrito.',
    'Lemonade pouring into Lumi’s boot; Dream offering a paw.',
    'Nova watching a tower of forty squished sandwiches.',
    'Luna offering to count while Lumi counts cups wrong.',
    'Lumi climbing the tallest tree with the WELCOME banner.',
    'Lumi upside down, wrapped in the banner, hanging from a branch.',
    'Everyone looking up; Lumi looking down, tail light flickering.',
    'Luna steadying the tree, Nova on the branch, Lumi dropping safely to the child.',
    'Everyone setting up the picnic together, fast and happy.',
    'Close-up of Lumi’s tail tip glowing brighter.',
    'A sunny picnic; Lumi napping wrapped in that bushy tail.',
    'Lumi asking the child for help with a cupcake; everyone laughing.',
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
      ask: 'What should {name} offer to carry: the wobbly cake, or the heavy basket?',
      options: [
        {
          icon: '🎂',
          label: 'The cake',
          line: '{name} reaches for the wobbly cake.',
        },
        {
          icon: '🧺',
          label: 'The basket',
          line: '{name} reaches for the heavy basket.',
        },
      ],
    },
    {
      afterPage: 11,
      ask: 'How should {name} help Lumi down: stand underneath to catch, or hold a big soft blanket?',
      options: [
        {
          icon: '🙌',
          label: 'Catch Lumi',
          line: '{name} stands right underneath, arms wide open.',
        },
        {
          icon: '🛏️',
          label: 'A soft blanket',
          line: '{name} and Dream stretch out the picnic blanket like a soft net.',
        },
      ],
    },
  ],
} satisfies StarterStory;
