import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Ding-a-ling! Hello, Mallow.',
  'Up, up! Hi, {name}!',
  'KA-CHUNK! SOCKS.',
  'Breathe… one, two, three.',
  'SHEEP? Munch, munch.',
  'Hello, dear.',
  'Plop! One, two, three.',
  '{name} sees Willa!',
  'That’s my mum!',
  'Who cuddles you.',
  'A hen? Really?',
  'One, two, three.',
  'Big hug! FAMILY.',
  'Cuddled, cosy me!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Mallow is a little lamb. She lives with Willa. Willa is a goat with a bell. Ding-a-ling!',
  'Willa takes care of Mallow. She teaches her to climb on roofs, just like a goat! {name} waves at them.',
  'Dorian is a sheepdog. He puts everything in the right pile. KA-CHUNK! He sticks a label on it.',
  'Dorian sees Mallow with a goat. “You’re in the wrong pile!” he says. Mallow feels mixed up. “Mixed-up me, breathe and count to three,” she sings.',
  'KA-CHUNK! Dorian sticks a label on her. It says SHEEP. Mallow eats the label! But Dorian takes her to the sheep.',
  'Mrs Woolhaven is a nice sheep with four little lambs. “Hello, dear,” she says. “Don’t you live with Willa?”',
  'Mallow tries to be like the other sheep. But she likes to climb! Up on the gate she goes. Plop! She falls. “Mixed-up me…”',
  '{name} sees Willa on the hill. Willa is ringing her bell and looking for Mallow.',
  '“That’s my mum!” says Mallow. “But she’s a GOAT!” says Dorian. “She hugs me when there’s thunder,” says Mallow.',
  '“Your mum is the one who takes care of you,” says Mallow. “She doesn’t have to look like you.”',
  '“Dorian, who took care of YOU?” asks {name}. Dorian looks down at his feet. “A hen did,” he says. He’s a dog, and his mum is a hen!',
  'Now Dorian feels mixed up too. So they sing it together. “Mixed-up me, breathe and count to three.”',
  'Mallow runs to Willa and gets a big hug. Dorian makes a new label for them. It says FAMILY.',
  'Dorian picks some flowers for his hen mum. {name} hears Mallow sing a new song. “Cuddled, cosy, lucky me!”',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'On Skippertop Farm, a little lamb named Mallow lives with Willa, a goat with a tinkly bell and a crumby beard.',
  'Willa has looked after Mallow since Mallow was tiny. She taught her to climb roofs and nibble paper. {name} waves. Mallow and Willa wave back, upside down.',
  'Dorian the sheepdog sorts everything into piles. KA-CHUNK! goes his label-maker. APPLES. SOCKS. Then he spots Mallow.',
  '“Wrong pile!” says Dorian. “Your mother is in the sheep field.” Mallow sings: “Mixed-up, muddled, wibbly me, breathe in slow and count to three.”',
  'KA-CHUNK! Dorian sticks SHEEP on Mallow and takes her to the sheep. Mallow eats the label.',
  'Mrs Woolhaven, round as a cloud, minds four little lambs. “Hello, dear,” she says. “Aren’t you Willa’s girl?”',
  'Mallow tries to be a sheep. But she climbs the gate and the trough. Plop! “Mixed-up, muddled, wibbly me…”',
  'Then {name} spots Willa on the hill. Willa is ringing her bell and carrying Mallow’s blanket. Willa is worried.',
  '“That’s my mum,” says Mallow. “But she’s a GOAT!” says Dorian. “She cuddles me when it thunders,” says Mallow.',
  '“The one who looks after you every day is your mum,” says Mallow. “Not the one who looks like you.”',
  '{name} asks, “Dorian, who looked after you?” Dorian goes pink. “A hen,” Dorian mumbles. “I still sleep in a nest.”',
  'Now Dorian feels mixed-up too. So Mallow and Dorian sing: “Mixed-up, muddled, wibbly me, breathe in slow and count to three.”',
  'Mallow races up to Willa for a big, beardy hug. Ding-a-ling! Dorian makes a new label for the gate: FAMILY.',
  'It says: WHOEVER LOOKS AFTER YOU. Dorian takes daisies to Mrs Pecksworth, and {name} hears a new song: “Cuddled, cosy, lucky me!”',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'On Skippertop Farm, under two suns, a little lamb named Mallow lives with a goat: Willa Cliffhop, who has a tinkly bell and a beard full of breakfast.',
  'Willa taught Mallow goat things: climbing the shed roof, leaping rock to rock, nibbling paper. {name} waves. Mallow and Willa wave back, upside down.',
  'Along comes Dorian Sortington, a sheepdog who sorts everything into piles. KA-CHUNK! goes his label-maker. APPLES. BUCKETS. SOCKS. He spots Mallow on the roof. His ears shoot up.',
  '“A lamb with GOATS?” says Dorian. “Wrong pile! Your real mother is in the sheep field.” Mallow feels mixed-up, so she sings: “Mixed-up, muddled, wibbly me, breathe in slow and count to three.”',
  'KA-CHUNK! Dorian sticks a SHEEP label on Mallow and trots her to the sheep field. Mallow nibbles the label off and eats it. Dorian makes another.',
  'The sheep stand in a tidy row. Mrs Woolhaven, round as a cloud, is minding four little lambs. “Hello, dear,” she says. “Aren’t you Willa’s girl?”',
  'Mallow tries to be a sheep. She stands in the row. She munches quietly. Then she climbs onto the gate, onto the trough. Plop. “Mixed-up, muddled, wibbly me…”',
  'Then {name} spots Willa up on the hill. Willa is leaping rock to rock, ringing her bell, with Mallow’s stripy blanket in her teeth. She is calling. She is worried.',
  '“That’s my mum,” says Mallow. “But she’s a GOAT,” says Dorian. Mallow stamps. “She cuddles me when it thunders. She taught me to climb.”',
  '“Mrs Woolhaven is kind,” says Mallow. “But the one who looks after you every day is your mum. Not the one who looks like you.” Mrs Woolhaven nods.',
  'Then {name} asks, “Dorian, who looked after you when you were little?” Dorian’s ears go pink. “A hen,” Dorian mumbles. “Mrs Pecksworth. I still sleep in a nest.”',
  'Dorian sits down hard. Now he feels mixed-up too. So Mallow and Dorian sing together: “Mixed-up, muddled, wibbly me, breathe in slow and count to three.”',
  'Mallow races up the hill, and Willa catches her in a big, beardy hug. Ding-a-ling! Dorian peels off every label and makes a new one for the gate: FAMILY.',
  'Underneath it says: WHOEVER LOOKS AFTER YOU. Mallow doesn’t eat that one. Dorian trots off with daisies for Mrs Pecksworth, and {name} hears a new song: “Cuddled, cosy, lucky me!”',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'On Skippertop Farm, under two suns, a little white lamb named Mallow lives with a goat: Willa Cliffhop, who has a tinkly bell and a long beard full of breakfast.',
  'Willa taught Mallow everything goats know: how to climb the shed roof, how to leap from rock to rock, and how to nibble paper. {name} waves. Mallow and Willa wave back, upside down.',
  'Along comes Dorian Sortington, a sheepdog who sorts everything into neat piles. KA-CHUNK! goes his label-maker. APPLES. BUCKETS. SOCKS, LEFT. He spots Mallow on the roof, and his ears shoot up.',
  '“A lamb with GOATS?” says Dorian. “Wrong pile! Your real mother is in the sheep field.” Mallow feels mixed-up inside, so she sings: “Mixed-up, muddled, wibbly me, breathe in slow and count to three.”',
  'KA-CHUNK! Dorian sticks a SHEEP label on Mallow and trots her down to the sheep field. Mallow nibbles the label off and eats it. Dorian pretends not to notice. He makes another.',
  'In the sheep field, the sheep stand in a tidy row. Mrs Woolhaven, round as a cloud, is minding four little lambs at once. “Oh, hello, dear,” she says. “Aren’t you Willa’s girl?”',
  'Mallow tries to be a sheep. She stands in the row. She munches grass quietly. Then she climbs onto Mrs Woolhaven, onto the gate, onto the water trough. Plop. “Mixed-up, muddled, wibbly me…”',
  'Then {name} spots something on the hill. It is Willa, leaping from rock to rock, ringing her bell, with Mallow’s stripy blanket in her teeth. Willa is calling and calling. Willa is worried.',
  '“That’s my mum,” says Mallow. “But she’s a GOAT,” says Dorian. Mallow stamps her hoof. “She cuddles me when it thunders. She taught me to climb. She gave me her blanket.”',
  '“Mrs Woolhaven is very kind,” says Mallow. “But the one who looks after you every day, that’s your mum. Not the one who looks like you.” Mrs Woolhaven nods until her wool wobbles.',
  'Dorian’s label-maker droops. Then {name} asks a very good question: “Dorian, who looked after you when you were little?” Dorian’s ears go pink. “A hen,” Dorian mumbles. “Mrs Pecksworth. I still sleep in a nest.”',
  'Dorian sits down hard. Now he feels mixed-up too. So Mallow teaches him the song, and they sing it together: “Mixed-up, muddled, wibbly me, breathe in slow and count to three.”',
  'Mallow races up the hill, rock to rock, and Willa catches her in the biggest, beardiest hug. Ding-a-ling! Dorian peels off every label, KA-CHUNKS a new one, and sticks it on the gate: FAMILY.',
  'Underneath, it says: WHOEVER LOOKS AFTER YOU. Mallow doesn’t eat that one. Then Dorian trots off with daisies for Mrs Pecksworth, and {name} hears a new song: “Cuddled, cosy, lucky me!”',
];

/** Ages 8-9 challenging. */
const step6: PageTexts = [
  'On Skippertop Farm, under two suns, one big and one small, a little white lamb named Mallow lives with a goat. A goat called Willa Cliffhop, who has a tinkly bell and a long beard full of breakfast.',
  'Willa taught Mallow everything a goat knows: how to climb the shed roof, how to leap from rock to rock, and how to nibble the corner of anything paper. {name} waves up at them. Mallow and Willa wave back, upside down.',
  'Then along comes Dorian Sortington, a sheepdog who sorts everything into neat piles. KA-CHUNK! goes his label-maker. APPLES. BUCKETS. SOCKS, LEFT. SOCKS, RIGHT. He spots Mallow on the roof, and his ears shoot straight up.',
  '“A lamb with GOATS?” says Dorian. “Wrong pile! Your real mother is down in the sheep field.” Mallow feels wibbly and mixed-up inside, so she sings her little song: “Mixed-up, muddled, wibbly me, breathe in slow and count to three.”',
  'KA-CHUNK! Dorian sticks a label on Mallow that says SHEEP, and trots her down to the sheep field. Mallow nibbles the label off her back and eats it. Dorian pretends not to notice. He makes another one.',
  'In the sheep field there are woolly sheep everywhere, all in a very tidy row. Mrs Woolhaven, round as a cloud, is minding four little lambs at once. “Oh, hello, dear,” she says. “Aren’t you Willa’s girl?”',
  'Mallow tries to be a sheep. She stands in the row. She munches the grass, quietly. Then she climbs onto Mrs Woolhaven’s back, and onto the gate, and onto the water trough. Plop. “Mixed-up, muddled, wibbly me…”',
  'Then {name} spots something up on the hill. It is Willa, leaping from rock to rock, ringing her bell, carrying Mallow’s little stripy blanket in her teeth. Willa is calling and calling. Willa is worried.',
  '“That’s my mum,” says Mallow. “But she’s a GOAT,” says Dorian. “Goats go in the goat pile.” Mallow stamps her small hoof. “She cuddles me when it thunders. She taught me to climb. She gave me her blanket.”',
  '“Mrs Woolhaven is very kind,” says Mallow. “But the one who looks after you every single day, that’s your mum. Not the one who looks like you.” Mrs Woolhaven nods so hard that her wool wobbles.',
  'Dorian frowns. His label-maker droops. Then {name} asks a very good question: “Dorian, who looked after you when you were little?” Dorian’s ears go pink. “Well,” Dorian mumbles, “a hen. Mrs Pecksworth. I still sleep in a nest.”',
  'Dorian sits down hard. Now he feels wibbly and mixed-up inside too. So Mallow teaches him the song, and they sing it together: “Mixed-up, muddled, wibbly me, breathe in slow and count to three.” One, two, three.',
  'Mallow races up the hill, hopping from rock to rock, and Willa catches her in the biggest, beardiest hug. Ding-a-ling goes the bell. Dorian peels off every label, KA-CHUNKS a brand new one, and sticks it on the gate: FAMILY.',
  'Underneath, in smaller letters, it says: WHOEVER LOOKS AFTER YOU. Mallow doesn’t eat that one. Then Dorian trots off to the henhouse with daisies for Mrs Pecksworth, and {name} hears a new song: “Cuddled, cosy, lucky me!”',
];

export default {
  id: 'dorian-sortington-puts-everyone-in-the-right-pile',
  title: 'Dorian Sortington Puts Everyone in the Right Pile',
  mood: 'daytime',
  genre: 'fablesKindness',
  voice: 'feelings-song',
  touches: ['feelings-strategy', 'big-little-moments'],
  source: { tale: 'The Dog and the Lamb', origin: 'Phaedrus' },
  blurb:
    'Dorian Sortington labels everything, so a lamb raised by a goat is clearly in the WRONG PILE. Mallow eats the label, sings a little song for mixed-up feelings, and {name} asks Dorian the one question that unsorts everything.',
  lesson: 'Your family is whoever loves you and looks after you, not whoever looks like you.',
  artStyle:
    'Bright, chunky cut-paper collage with torn-paper edges and pencil-crayon details, on a sunny farm under two suns, one big orange and one small lemon yellow. Palette: grass green, sky blue, cream wool, barn red and a pop of sticker yellow for the labels. Skippertop Farm has a red shed with a sloping roof, a grey rocky hill, a wooden gate and a tin water trough. Mallow is a small, round white lamb with black knees and a black nose, always perched on something too high. Willa Cliffhop is a lanky brown-and-white goat with curly horns, a tinkly brass bell on a red ribbon and a long beard with toast crumbs and a bit of jam in it. Dorian Sortington is a black-and-white sheepdog with very upright ears and a chunky yellow label-maker on a strap, spitting out yellow labels (APPLES, BUCKETS, SOCKS, LEFT); a wisp of straw always sticks to his tail from his nest. Mrs Woolhaven is a very round, cloud-like sheep with four lambs tumbling around her. Mrs Pecksworth is a small speckled hen in a flowery apron. Each yellow label is shown clearly so it can be read. Warm and funny, nothing scary.',
  scenes: [
    'Skippertop Farm under two suns; Mallow and Willa Cliffhop on the shed roof, Willa’s beard full of breakfast crumbs.',
    'Mallow and Willa waving upside down from a rock; the child waving up at them.',
    'Dorian with his label-maker, labelling apples, buckets and socks in tidy rows; his ears shooting up as he spots Mallow on the roof.',
    'Dorian pointing down to the sheep field; Mallow looking mixed-up, eyes closed, breathing slowly with the child.',
    'Dorian sticking a SHEEP label on Mallow’s back; Mallow nibbling it off, a corner of yellow paper in her mouth.',
    'The tidy row of sheep; round Mrs Woolhaven with four lambs tumbling around her, smiling kindly at Mallow.',
    'Mallow standing on top of Mrs Woolhaven, then the gate, then the trough, then plopping into the water; the sheep row perfectly neat.',
    'Up on the rocky hill: Willa leaping and ringing her bell, a stripy blanket in her teeth; the child pointing.',
    'Mallow stamping a small hoof at Dorian; a thought bubble of Willa cuddling Mallow in a thunderstorm.',
    'Mallow explaining; Mrs Woolhaven nodding so hard her wool wobbles; Dorian thinking.',
    'Dorian with pink ears and a drooping label-maker; a thought bubble of a puppy Dorian asleep in a straw nest under a speckled hen.',
    'Dorian sitting on the grass with Mallow, both eyes closed, breathing slowly and singing; the child joining in.',
    'Mallow leaping up the rocks into Willa’s big, beardy hug; Dorian sticking a yellow FAMILY label on the gate, a pile of peeled labels beside him.',
    'The gate label close-up: FAMILY, WHOEVER LOOKS AFTER YOU; Dorian trotting to the henhouse with daisies; Mrs Pecksworth waiting in her apron.',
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
      ask: 'How should {name} help Mallow breathe slowly: blow like a dandelion, or sniff like a flower?',
      options: [
        {
          icon: '🌬️',
          label: 'Blow a dandelion',
          line: '{name} and Mallow blow out, slow and soft, like blowing a dandelion.',
        },
        {
          icon: '🌸',
          label: 'Sniff a flower',
          line: '{name} and Mallow breathe in, slow and deep, like sniffing a flower.',
        },
      ],
    },
    {
      afterPage: 8,
      ask: 'How should {name} tell Mallow that Willa is on the hill: point, or call out?',
      options: [
        {
          icon: '👉',
          label: 'Point up the hill',
          line: '{name} points up the hill, as high as can be.',
        },
        {
          icon: '📣',
          label: 'Call out',
          line: '{name} calls out, “Look, Mallow! Up there!”',
        },
      ],
    },
  ],
} satisfies StarterStory;
