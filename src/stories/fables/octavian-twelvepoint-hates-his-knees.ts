import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  '“Look at me, {name}!”',
  '“Twelve points!” “Twig legs.”',
  'Munch. “MY STRIPES!”',
  '“I’ll get you back!”',
  '“Wear my harness!”',
  '“Deal!” “Small print?”',
  'Giddy-up! Run!',
  '“Fast, fast legs!”',
  'Snag! “My antlers!”',
  '“Forever?”',
  '“Stuck.” “Stuck.”',
  '“Trim, Dinsdale!”',
  'Nibble. Free! Click!',
  'Grumble, grumble.',
  'Tip, tap. New stripes.',
  '“Sorry.” “Sorry.”',
  'Twelve hundred stars.',
  'Goodnight, legs. Goodnight, {name}.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Octavian is a deer. He loves to look at himself in the water. “Look at me, {name}! Look at my big antlers!”',
  '“They look like a crown! But look at my legs. They’re as thin as sticks. Ugh!” “They look fast to me,” says {name}.',
  'He eats some grass. He doesn’t look at what he’s doing. “MY STRIPES!” shouts Dinsdale the pony. He made neat stripes in that grass!',
  '“You ate my stripes! You made a mess!” says Dinsdale. “I didn’t see. I was looking at me,” says Octavian. “Hmph! I’ll get you for that!”',
  'Here comes Mr Haybarrow. He’s a raccoon with a cart. “I can help you get him,” he says. “Just put on this harness and pull my cart.”',
  '“Yes!” says Dinsdale. “Wait,” says {name}. “Look, his paper has small print!” “I don’t read tiny words,” says Dinsdale.',
  '“Go!” shouts Mr Haybarrow. Dinsdale runs after Octavian, and the cart goes bump, bump, bump. Run, Octavian!',
  '“Look at my thin legs go!” says Octavian. “They’re so FAST!” Dinsdale can’t keep up. He has to pull a cart!',
  'Then SNAG! Octavian runs under a willow tree. His antlers get stuck in the branches. He can’t get out!',
  '“I got you!” says Dinsdale. “Good,” says Mr Haybarrow. “Now read the tiny words. You have to pull my cart forever!” Oh no!',
  '“I’m stuck because of my big antlers,” says Octavian. “I’m stuck because I was so mad,” says Dinsdale.',
  '{name} has an idea. “Dinsdale, you’re good at making things neat. Can you nibble those branches off him?” “Yes, I can!”',
  'Nibble, nibble. Octavian is free! Then {name} finds how to open the harness. Click! Now Dinsdale is free too!',
  'So Mr Haybarrow has to pull his own cart home. “Hmph!”',
  'Octavian wants to fix the grass. Tip, tap! He runs up and down on his thin legs. Now there are neat new stripes!',
  '“I’m sorry I messed them up,” he says. “I’m sorry I ran after you,” says Dinsdale. “It wasn’t worth it.”',
  'Now it’s night. Octavian doesn’t look down at himself. He looks up! “Look at all those stars!” he says.',
  '“Goodnight, legs,” he whispers. “You’re thin, but you’re so fast.” Goodnight, Octavian. Goodnight, Dinsdale. Goodnight, {name}.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'At Mirrormere Pool, as the sun goes down, Octavian Twelvepoint the stag gazes at the water. “Look at me, {name}! Just look!”',
  '“Twelve antler points! Like a crown!” Then he frowns. “But my legs. Ugh. Four knobbly twigs.” “They look fast,” says {name}.',
  'Munch, munch. Octavian nibbles without looking. “MY STRIPES!” shouts Dinsdale Neatstripe, the pony next door, with forty tidy plaits in his mane.',
  '“Forty perfect stripes! You munched a wiggle right through them!” “I was busy looking at me.” “Hmph. I’ll get you back!”',
  'Creak, creak. Mr Haybarrow the raccoon rolls up with his hay cart. “Want to chase that stag away? Wear my harness. I’ll steer!”',
  '“Deal!” says Dinsdale. “Wait,” says {name}. “What does the small print say?” “I don’t read small print. It’s untidy.”',
  'Click goes the harness. “Giddy-up!” shouts Mr Haybarrow. Dinsdale gallops, the cart rattles, and Octavian runs for the willows.',
  '“Whoa! My twiggy legs are so FAST!” shouts Octavian, zooming over the hill. “Not… fair!” puffs Dinsdale, with a cart behind him.',
  'Then SNAG! Octavian’s big antlers catch in the willow branches. He tugs and tugs. “My best bit! It’s stuck!”',
  '“Got you!” says Dinsdale. “Lovely,” says Mr Haybarrow. “Now the small print. You pull my hay rides. Every night. Forever.” “Forever?”',
  '“My antlers got me stuck,” says Octavian. “My getting-even got me stuck,” says Dinsdale. They look at each other. “…”',
  '{name} has an idea. “Dinsdale, who is the neatest trimmer on the whole hill?” “Me,” says Dinsdale. “Obviously.” “Then trim!”',
  'Nibble, nibble, neat as a ruler. The willow lets go, and Octavian is free. Then {name} finds the one plain buckle. Click!',
  'Mr Haybarrow has to pull his own cart home. “Grumble, grumble,” he says. “Should have read my own small print.”',
  '“Sorry about your stripes,” says Octavian. Tip, tap. His quick legs press neat new stripes into the lawn.',
  '“I nearly gave away every night forever, just to get you back,” says Dinsdale. “Not worth it.” “And these legs saved me.”',
  'At the pool, the moon shines in the water. Octavian looks up, not down. “Twelve points? There are twelve hundred stars.”',
  'Dinsdale counts his stripes and falls asleep at seven. Octavian folds his quick legs. “Goodnight, legs. Goodnight, {name}.”',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'At Mirrormere Pool, as the sun goes down pink and gold, Octavian Twelvepoint the stag gazes at his reflection. “Look at me, {name}! Just look! Have you ever seen anything so handsome?”',
  '“Twelve antler points! Like a crown! Like a chandelier!” Then he frowns at the water. “But my legs. Ugh. Four knobbly twigs.” “They look fast,” says {name}. “Fast isn’t handsome.”',
  'Munch, munch. Octavian nibbles the grass without looking down once. “MY STRIPES!” shouts Dinsdale Neatstripe, the pony next door, who has forty tidy plaits in his mane.',
  '“Forty perfect stripes, each one a hoof wide! And you munched a wiggle right through them!” “I was busy looking at me,” says Octavian. “Hmph. I’ll get you back!”',
  'Creak, creak. Mr Haybarrow the raccoon rolls up with his rickety hay cart. “Want to chase that stag right off the hill? Just wear my harness. I’ll do the steering!”',
  '“Deal!” says Dinsdale, stamping. “Wait,” says {name}. “What does the small print say?” Dinsdale sniffs. “I don’t read small print. Small print is untidy.”',
  'Click goes the harness. “Giddy-up!” shouts Mr Haybarrow, waving his hat. Dinsdale gallops, the cart rattles, the hay flies, and Octavian runs for the Willowdark trees.',
  '“Whoa! My twiggy legs are so FAST!” shouts Octavian, zooming over the hill like the wind. “Not… fair!” puffs Dinsdale, with a cart and a raccoon bouncing behind him.',
  'Then SNAG! Octavian’s big, beautiful antlers catch in the willow branches. He tugs and tugs and tugs. “Oh no. My best bit! My best bit is stuck!”',
  '“Got you!” says Dinsdale. “Lovely,” says Mr Haybarrow. “Now for the small print. You pull my moonlit hay rides. Every night. Forever.” Dinsdale blinks. “Forever?”',
  '“My antlers got me stuck,” says Octavian quietly. “My getting-even got ME stuck,” says Dinsdale. They look at each other for a long time. “…” “…”',
  '{name} has an idea. “Dinsdale, who is the neatest trimmer on the whole hill?” “Me,” says Dinsdale. “Obviously.” “Then trim Octavian free!”',
  'Nibble, nibble, nibble, neat as a ruler. The willow lets go, and Octavian is free. Then {name} looks closely at the harness. Just one plain buckle. Click!',
  'So Mr Haybarrow has to pull his own hay cart home, all the way, in his own harness. “Grumble, grumble,” he says. “Should have read my own small print.”',
  '“I’m sorry about your stripes,” says Octavian. Tip, tap, tip, tap. His quick legs trot up and down the lawn, pressing neat new stripes, each one a hoof wide.',
  '“I nearly gave away every night forever, just to get you back,” says Dinsdale. “Not worth it.” “And the legs I hated saved me,” says Octavian. “Not the antlers.”',
  'At the pool, the moon shines in the still water. Octavian looks up, not down. “Twelve points? Pff. There are twelve hundred stars up there.” He yawns hugely.',
  'Dinsdale counts his stripes and falls asleep at seven. Octavian folds his quick legs underneath him, one, two, three, four. “Goodnight, legs. Goodnight, {name}.”',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'At Mirrormere Pool, as the sun goes down pink and gold, Octavian Twelvepoint the stag gazes at his reflection. “Look at me, {name}! Just look! Have you ever seen anything so handsome in all your life?”',
  '“Twelve antler points! Like a crown! Like a chandelier!” Then he frowns at the water. “But my legs. Ugh. Four knobbly twigs with knees.” “They look fast,” says {name}. “Fast isn’t handsome.”',
  'Munch, munch, munch. Octavian nibbles the grass without looking down once. “MY STRIPES!” shouts Dinsdale Neatstripe, the pony next door, who has exactly forty tidy plaits in his mane.',
  '“Forty perfect stripes, each one a hoof wide! And you munched a great big wiggle right through them!” “I was busy looking at me,” says Octavian. “Hmph,” says Dinsdale. “I’ll get you back!”',
  'Creak, creak, creak. Mr Haybarrow the raccoon rolls up with his rickety hay cart. “Want to chase that stag right off the hill? Easy. Just wear my harness. I’ll do the steering!”',
  '“Deal!” says Dinsdale, stamping a hoof. “Wait,” says {name}. “What does the small print say?” Dinsdale sniffs. “I never read small print. Small print is untidy, and it squiggles.”',
  'Click goes the harness. “Giddy-up!” shouts Mr Haybarrow, waving his hat. Dinsdale gallops, the cart rattles, the hay flies everywhere, and Octavian runs for the Willowdark trees.',
  '“Whoa! My twiggy legs are so FAST!” shouts Octavian, zooming over the hill like the wind. “Not… fair!” puffs Dinsdale, with a rattling cart and a bouncing raccoon behind him.',
  'Then SNAG! Octavian’s big, beautiful antlers catch in the drooping willow branches. He tugs and tugs and tugs. “Oh no. My best bit! My very best bit is stuck!”',
  '“Got you!” says Dinsdale. “Lovely,” says Mr Haybarrow. “Now for the small print. You pull my moonlit hay rides. Every night. Forever. Starting now.” Dinsdale blinks. “Forever?”',
  '“My antlers got me stuck,” says Octavian quietly. “My getting-even got ME stuck,” says Dinsdale. They look at each other for a long, long time. “…” “…”',
  '{name} has an idea. “Dinsdale, who is the neatest trimmer on the whole hill?” “Me,” says Dinsdale, lifting his chin. “Obviously.” “Then trim Octavian free!”',
  'Nibble, nibble, nibble, neat as a ruler. The willow lets go, and Octavian is free. Then {name} looks closely at the harness. Just one plain buckle, nothing tricky. Click!',
  'So Mr Haybarrow has to pull his own hay cart home, all the way down the hill, in his own harness. “Grumble, grumble,” he says. “Should have read my own small print.”',
  '“I’m truly sorry about your stripes,” says Octavian. Tip, tap, tip, tap. His quick legs trot up and down the lawn, pressing neat new stripes, each one exactly a hoof wide.',
  '“I nearly gave away every night forever, just to get you back,” says Dinsdale. “Not worth it.” “And the legs I hated saved me,” says Octavian softly. “Not the antlers.”',
  'At the pool, the moon shines in the still, dark water. Octavian looks up, not down. “Twelve points? Pff. There are twelve hundred stars up there.” He yawns a huge stag yawn.',
  'Dinsdale counts his stripes and falls asleep at number seven. Octavian folds his quick legs underneath him, one, two, three, four. “Goodnight, legs. Thank you, legs. Goodnight, {name}.”',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'At Mirrormere Pool, as the sun goes down pink and gold, Octavian Twelvepoint the stag gazes at his reflection, turning his head this way and that. “Look at me, {name}! Just look! Have you ever seen anything so handsome in all your life?”',
  '“Twelve antler points! Like a crown! Like a chandelier in a palace!” Then he frowns at the water. “But my legs. Ugh. Four knobbly twigs with knees.” “They look fast,” says {name}. “Fast,” sniffs Octavian, “isn’t handsome.”',
  'Munch, munch, munch. Octavian nibbles the grass without looking down even once. “MY STRIPES!” shouts Dinsdale Neatstripe, the very tidy pony next door, who has exactly forty plaits in his mane, one for every stripe.',
  '“Forty perfect stripes, each one a hoof wide! And you munched a great big wiggle right through them!” “I was busy looking at me,” says Octavian, as if that explains everything. “Hmph,” says Dinsdale. “I’ll get you back!”',
  'Creak, creak, creak. Mr Haybarrow the raccoon rolls up with his rickety hay cart and a smile that is slightly too wide. “Want to chase that stag right off the hill? Easy. Just wear my harness. I’ll do the steering!”',
  '“Deal!” says Dinsdale, stamping a hoof. “Wait,” says {name}. “What does the small print say?” Dinsdale sniffs. “I never read small print. Small print is untidy. It squiggles.” Mr Haybarrow quietly folds the paper away.',
  'Click goes the harness. “Giddy-up!” shouts Mr Haybarrow, waving his hat. Dinsdale gallops, the cart rattles, hay flies in every direction, and Octavian runs for the drooping trees of Willowdark.',
  '“Whoa! My twiggy legs are so FAST!” shouts Octavian, zooming over the hill like a gust of wind. “Not… fair!” puffs Dinsdale, with a rattling cart and a bouncing, hat-clutching raccoon behind him.',
  'Then SNAG! Octavian’s big, beautiful antlers catch in the drooping willow branches. He tugs, and tugs, and tugs again. The willow does not let go. “Oh no. My best bit! My very best bit is stuck!”',
  '“Got you!” says Dinsdale. “Lovely,” says Mr Haybarrow, unfolding his paper. “Now for the small print. You pull my moonlit hay rides. Every night. Forever. Starting now.” Dinsdale blinks very slowly. “Forever?”',
  '“My antlers got me stuck,” says Octavian quietly, from inside the willow. “My getting-even got ME stuck,” says Dinsdale, from inside the harness. They look at each other for a long, long time. “…” “…”',
  '{name} has an idea. “Dinsdale, who is the neatest trimmer on the whole hill?” “Me,” says Dinsdale, lifting his chin. “Obviously. Forty stripes.” “Then trim Octavian free!”',
  'Nibble, nibble, nibble, as neat as a ruler. The willow lets go, and Octavian is free at last. Then {name} looks closely at the harness. Just one plain buckle, nothing tricky at all. Click!',
  'So Mr Haybarrow has to pull his own hay cart home, all the way down the hill, wearing his own harness. “Grumble, grumble,” he says, to nobody. “Should have read my own small print.”',
  '“I’m truly sorry about your stripes,” says Octavian. Tip, tap, tip, tap. His quick legs trot up and down the moonlit lawn, pressing neat new stripes, each one exactly a hoof wide. Dinsdale checks. Perfect.',
  '“I nearly gave away every night forever, just to get you back,” says Dinsdale. “It wasn’t worth it.” “And the legs I hated saved me,” says Octavian softly. “The antlers I loved just got me stuck.”',
  'At the pool, the moon shines in the still, dark water. Octavian looks up, not down, for once. “Twelve points? Pff. There are twelve hundred stars up there, and they don’t even show off.” He yawns a huge stag yawn.',
  'Dinsdale counts his stripes and falls asleep at number seven. Octavian folds his quick legs underneath him, one, two, three, four. “Goodnight, legs. Thank you, legs,” he whispers. Goodnight, Dinsdale. Goodnight, {name}.',
];

export default {
  id: 'octavian-twelvepoint-hates-his-knees',
  title: 'Octavian Twelvepoint Hates His Knees (Click Goes the Harness)',
  mood: 'bedtime',
  genre: 'fablesYourself',
  voice: 'pals-dialogue',
  touches: ['opposite-pals', 'grumpy-heart', 'slow-down'],
  source: {
    tale: 'The Stag at the Pool + The Horse and the Stag',
    origin: 'Aesop’s Fables (two fables woven together)',
  },
  blurb:
    'Octavian the stag adores his antlers and hates his twiggy legs, and he is so busy admiring himself that he munches a wiggle through his neighbour’s forty perfect stripes. The tidy pony wants to get even so badly that he wears a raccoon’s harness without reading the small print. Only {name} asks about it.',
  lesson:
    'The plain parts of you may be the ones that save you, and getting even can cost far more than it’s worth.',
  artStyle:
    'Soft dusky watercolor with fine ink lines and a little white gouache for stars, in rose gold, sage, willow green and deep evening blue, fading to indigo and silver by the end. Mirrormere Pool is a round, glassy pond on a gentle hill, with a neatly striped lawn beside it (light and dark green bands, very straight), the drooping trees of Willowdark at the bottom, and a big low moon. Octavian Twelvepoint is a tall, glossy chestnut stag with enormous pale antlers (exactly twelve points), a proud chest, and long, thin, knobbly-kneed legs he keeps trying to hide behind reeds. Dinsdale Neatstripe is a short, sturdy grey pony with a black mane in exactly forty tiny plaits, each tied with a green thread, and a very serious face. Mr Haybarrow is a skinny raccoon in a patched apron and a squashed felt hat, with a rickety red hay cart and a folded paper of tiny squiggly writing. The child wears comfy evening clothes. Pictures can show what the pals do not say: Octavian’s legs doing all the work, the small print squiggling.',
  scenes: [
    'Sunset at Mirrormere Pool: Octavian admiring his reflection, head tilted, as the child watches from the reeds.',
    'Close-up of the reflection: magnificent antlers above, and below, four thin knobbly legs Octavian is trying to hide behind a reed.',
    'Octavian chewing absent-mindedly while staring at the water; behind him a wiggly bare path through the striped lawn; Dinsdale rearing in outrage.',
    'Dinsdale nose to nose with Octavian, plaits quivering, pointing at the ruined stripes.',
    'Mr Haybarrow rolling up with his rickety red hay cart, holding out a harness with a too-wide smile.',
    'The child pointing at the folded paper of squiggly small print; Dinsdale turning his nose up at it; Haybarrow tucking it away.',
    'The chase begins: Dinsdale galloping in harness, hay flying from the bouncing cart, Octavian bolting downhill toward the willows.',
    'Octavian zooming ahead on long blurred legs, amazed; Dinsdale far behind, puffing, raccoon clinging to his hat.',
    'SNAG: Octavian’s antlers tangled in the drooping willow branches, his legs scrabbling.',
    'Dinsdale arriving triumphant, then frozen as Haybarrow unrolls a very long list of small print.',
    'Two stuck friends side by side: Octavian in the willow, Dinsdale in the harness, both looking glum; the moon rising.',
    'The child talking to Dinsdale, pointing at the willow branches; Dinsdale lifting his chin proudly.',
    'Dinsdale neatly trimming the willow, Octavian free; the child unbuckling the harness with a click.',
    'Mr Haybarrow trudging downhill pulling his own cart in his own harness, reading his small print by moonlight.',
    'Octavian tiptoeing up and down the lawn, pressing perfect new stripes; Dinsdale checking them, pleased.',
    'The two pals sitting by the pool, sheepish and friendly, the child between them.',
    'The moon and stars reflected in Mirrormere; Octavian looking up at the sky instead of down at himself, mid-yawn.',
    'Night: Dinsdale asleep on his stripes, Octavian folded up by the pool, the child yawning; stars everywhere.',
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
      ask: 'What should {name} do about the small print: read it out loud, or ask Dinsdale to wait?',
      options: [
        {
          icon: '📜',
          label: 'Read it out loud',
          line: '{name} starts to read the squiggles, but too late.',
        },
        {
          icon: '✋',
          label: 'Ask him to wait',
          line: '“Wait!” calls {name}. But too late.',
        },
      ],
    },
    {
      afterPage: 13,
      ask: 'What should {name} do with the harness: hand it back politely, or hang it on the willow?',
      options: [
        {
          icon: '🤲',
          label: 'Hand it back',
          line: '“No, thank you,” says {name}, handing it back.',
        },
        {
          icon: '🌳',
          label: 'Hang it on the willow',
          line: '{name} hangs the harness on the willow.',
        },
      ],
    },
  ],
} satisfies StarterStory;
