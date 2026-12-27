import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Hello, windmill! Hello, {name}!',
  'Rilla knits fast. Odile knits slow.',
  'The valley needs snow.',
  '“Too holey!” “Too slow!”',
  'Snip! Two balls of wool.',
  'Tangly snow! Silly cow!',
  'Square snow. Tick, tick, tick.',
  'Brrr! Poor little hedgehog.',
  'Back up! {name} finds a tin.',
  'One old snowflake. So pretty!',
  '“We made it!”',
  'Holes and stitches. Both!',
  '“Sorry.” “Sorry, too.”',
  'Knit, knit, knit!',
  'Soft snow falls. Shhh.',
  'Tea for three!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  '{name} climbs up to the windmill. It combs clouds into wool!',
  'Two sisters live here. Rilla knits fast. Odile knits very slowly.',
  '“We must knit the first snow by tonight,” says Odile.',
  '“Your snow is too holey!” “Well, you are too slow!”',
  'Snip! They cut the wool in half. Now nobody shares.',
  'Rilla’s snow falls in big tangles. A cow gets a wig!',
  'Odile’s snow falls in hard little squares. Tick, tick, tick!',
  'It is getting cold. A hedgehog shivers. {name} brings more leaves.',
  '{name} goes back up. Behind the kettle is a little tin.',
  'Inside is one old snowflake. Half is neat. Half is holey.',
  '“I made that!” says Rilla. “So did I!” says Odile.',
  '“Snow needs holes and stitches,” says {name}. “It needs you both!”',
  '“Sorry,” says Rilla. “Sorry,” says Odile. They tie the wool together.',
  'Odile counts. Rilla hops. {name} winds the wool. Knit, knit, knit!',
  'Soft snow falls on the valley. The hedgehog is warm at last.',
  'The sisters and {name} drink tea. The cow keeps her wig.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'On top of a hill stands a crooked windmill. It combs the clouds into wool. Today, {name} has come to help.',
  'Two sisters live inside. Rilla knits fast and drops stitches everywhere. Odile knits slowly and counts every single one.',
  '“The first snow must be ready tonight,” says Odile. “The ground needs its blanket before the big cold comes.”',
  'Rilla holds up a snowflake. “Too holey!” says Odile. “You’ve only made one all morning!” says Rilla. “Too slow!”',
  'Snip! They cut the cloud wool in half. They put a string across the room, too. The kettle is stuck in the middle.',
  'Rilla knits so fast that her snow falls in tangles. One lands on a cow. “Moo?” It looks just like a curly wig.',
  'Odile’s snow is so tight that it falls in hard little squares. Tick, tick, tick! They bounce off the roofs like buttons.',
  'Down in the valley it is getting cold. A small hedgehog shivers in her nest. {name} tucks more leaves around her.',
  '{name} hurries back up the hill. “We all need some tea,” says {name}. Behind the kettle sits a dusty little tin.',
  'Inside is one old snowflake with six points. Half of it is very neat. Half of it is very holey. It is beautiful.',
  '“I made that!” say both sisters. Then they look at each other. “We made it when we were little,” says Odile.',
  '{name} holds the snowflake up. “The holes keep the warm in,” says {name}, “and the stitches keep the holes in! Snow needs both.”',
  '“Sorry I said you were slow,” says Rilla. “Sorry I said you were holey,” says Odile. They tie the wool in a big knot.',
  'Odile counts, “One, two, three!” Rilla knits a jumpy bit. {name} winds the wool. The windmill goes round and round.',
  'Out float the snowflakes, soft and light, with six points each. They cover the seeds, the roofs and the sleepy hedgehog.',
  'The sisters take down the string, and at last there is tea for three. Outside, the cow still has her wig on.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'On top of the highest hill stands a crooked little windmill. It doesn’t grind flour. It combs the clouds into wool! Today, {name} has climbed all the way up to help wind it.',
  'Two sisters live inside. Rilla knits as fast as a rabbit and drops stitches everywhere. Odile knits as slowly as a snail and counts every single one. “Forty-one,” she says. “Forty-two.”',
  '“The first snow has to be ready by tonight,” says Odile. “A big cold is coming, and the ground needs its blanket. There are seeds down there, you know, and hedgehogs.”',
  'Rilla holds up a floppy snowflake. “Finished!” “It’s mostly hole,” says Odile. “Well, you’ve only made one since breakfast!” says Rilla. “Too holey!” “Too slow!”',
  'Snip! They cut the cloud wool right in half. Then they tie a string across the middle of the room, so nobody can cross. Sadly, the kettle is on the string. Now nobody can have tea.',
  'Rilla knits faster than ever. Her snow comes out in long, loopy tangles. One hangs from the church bell. One lands on a cow called Hildegard, who looks as if she is wearing a curly wig.',
  'Odile knits tighter than ever. Her snow comes out in hard little squares. Tick, tick, tick! They bounce off the roofs like buttons. By lunch she has made eleven, and not one is soft.',
  'Down in the valley, the cold is creeping in. A small hedgehog shivers under her thin pile of leaves. “Hold on,” whispers {name}, tucking in some more. “A proper blanket is coming.”',
  '{name} hurries back up the hill. “Everybody needs tea,” says {name}, and ducks under the string to lift the kettle. Behind it sits a dusty little tin that nobody has opened for years.',
  'Inside, wrapped in a hanky, is one old snowflake with six points. Three of them are perfectly neat. Three of them are wonderfully holey. It is the prettiest snowflake {name} has ever seen.',
  '“I made that!” say both sisters at once. They stop. “You were four,” says Odile slowly. “We had one needle each.” “And you held my wool,” says Rilla, “so it wouldn’t run away.”',
  '{name} puts the snowflake on one cold hand. It feels warm! “The holes keep the warm air in,” says {name}, “and the stitches keep the holes in. A blanket needs both of you.”',
  'It is very quiet. “I’m sorry I said you were slow,” says Rilla. “I’m sorry I said you were mostly hole,” says Odile. They tie the two balls of wool together with a big, lumpy knot.',
  'Now Odile counts, “One, two, three,” and Rilla puts in a leap on every four. {name} winds the wool, and the windmill turns. Knit, knit, knit, HOP! Knit, knit, knit, HOP!',
  'Out of the window float the snowflakes, soft and slow, each with six points and no two the same. They settle on the roofs and the seeds. Under the snow, the hedgehog stops shivering and starts snoring.',
  'The string comes down and the kettle goes on, and there is tea for three. The sisters keep the lumpy knot in the tin, for next time. And Hildegard the cow keeps her wig. She likes it.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'On top of the highest hill stands a crooked little windmill that has never ground a single bag of flour. It combs passing clouds into wool instead. Today, {name} has climbed all three hundred steps to help wind it.',
  'Two sisters live inside. Rilla knits as fast as a rabbit, in odd socks, and drops stitches everywhere. Odile knits as slowly as a snail and counts every single one out loud. “Forty-one,” she says. “Forty-two. Rilla, your elbow.”',
  '“The first snow has to be ready by tonight,” says Odile, looking at her list. “A big cold is coming, and the ground needs its blanket. There are seeds down there, you know. There are hedgehogs.”',
  'Rilla waves a floppy snowflake. “Finished!” Odile looks at it through her round glasses. “It’s mostly hole,” she says. “You’ve only made one since breakfast,” says Rilla, “and you unpicked it!” “Too holey!” “Too slow!”',
  'Snip! They cut the cloud wool right in half. Then they tie a string across the middle of the room, and nobody is allowed to cross it. Sadly, the kettle is exactly on the string. Now nobody can have tea.',
  'Rilla knits faster than ever, just to show Odile. Her snow comes out in long, loopy tangles. One hangs from the church bell, which goes “dunf.” One lands on a cow called Hildegard, who seems to be wearing a curly wig.',
  'Odile knits tighter than ever, just to show Rilla. Her snow comes out in hard little squares that bounce off the roofs like buttons. Tick, tick, tick! By lunch she has made eleven. Every one is perfect, and not one is soft.',
  'Down in the valley, the cold is creeping under the gates. A small hedgehog shivers beneath her thin pile of leaves. “Hold on,” whispers {name}, tucking in another armful. “A proper blanket is coming. I just have to fix the people who make it.”',
  '{name} puffs back up all three hundred steps. The sisters are knitting with their backs to each other. “Everybody needs tea,” says {name}, and reaches for the kettle. Behind it sits a dusty little tin that nobody has opened for years.',
  'Inside, wrapped in a spotted hanky, is one old snowflake with six points. Three of them are perfectly neat. Three of them are wonderfully holey. {name} holds it up to the window, and it is the prettiest snowflake in the whole mill.',
  '“I made that!” say both sisters at once. Then they stop. “You were four,” says Odile slowly. “We only had one needle each.” “And you held my wool,” says Rilla, “so that it wouldn’t run away. You held it all night.”',
  '{name} lays the snowflake over one cold hand. Little by little, the hand gets warm. “Oh! The holes keep the warm air in,” says {name}, “and the stitches keep the holes in. A blanket can’t be all one or all the other!”',
  'For a moment there is only the creak of the windmill. “I’m sorry I said you were slow,” says Rilla. “I’m sorry I said you were mostly hole,” says Odile. They tie the two balls of wool together with a big, lumpy knot.',
  'Now Odile counts, “One, two, three,” and on every four Rilla puts in a leap. {name} winds the wool, and the great wooden sails swing round. Knit, knit, knit, HOP! Knit, knit, knit, HOP! Even the teacups start to jiggle.',
  'Out of the window float the snowflakes, soft and slow, each with six points and no two quite the same. They settle on the roofs, the church bell and the sleeping seeds. Under the snow, the hedgehog stops shivering and starts snoring.',
  'The string comes down, the kettle goes on, and there is tea for three with too much honey. The sisters put a bit of lumpy knot in the tin, in case they ever forget. And Hildegard the cow keeps her wig. It suits her.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'On top of the highest hill stands a crooked little windmill that has never ground a single bag of flour. It combs passing clouds into wool instead, the soft white sort and the grumbly grey sort. Today, {name} has climbed all three hundred steps to help wind it.',
  'Two sisters live inside. Rilla knits as fast as a rabbit, in odd socks, and drops stitches everywhere, even in the jam. Odile knits as slowly as a snail and counts every single one out loud. “Forty-one,” she says. “Forty-two. Rilla, your elbow. Forty-two again.”',
  '“The first snow has to be ready by tonight,” says Odile, tapping item one on her list. “A big cold is coming, and the ground needs its blanket. People think snow is only for sledding. But there are seeds down there, and there are hedgehogs.”',
  'Rilla waves a floppy snowflake. “Finished!” Odile inspects it through her round glasses. “It’s mostly hole,” she says. “You’ve only made one since breakfast,” says Rilla, “and then you unpicked it!” “Too holey!” “Too slow!” The windmill gives an embarrassed creak.',
  'Snip! They cut the cloud wool right in half. Then they tie a string across the middle of the room, and nobody is allowed to cross it. Sadly, the kettle is sitting exactly on the line. Nobody can have tea, and nobody will be the first to mention it.',
  'Rilla knits faster than ever, just to show Odile. Her snow tumbles out in long, loopy tangles. One wraps itself around the church bell, which goes “dunf” instead of “dong.” Another lands on a cow called Hildegard, who now appears to be wearing a curly wig.',
  'Odile knits tighter than ever, just to show Rilla. Her snow drops out in hard little squares that bounce off the roofs like buttons. Tick, tick, tick! By lunchtime she has made exactly eleven. Every one of them is perfect, and not one of them is soft.',
  'Down in the valley, the cold is creeping under the gates. A small hedgehog shivers beneath her thin pile of leaves. “Hold on,” whispers {name}, tucking in another crackly armful. “A proper blanket is coming. First I just have to mend the people who make it.”',
  '{name} puffs back up all three hundred steps. The sisters are knitting furiously with their backs to each other. “Everybody needs tea,” {name} announces, and reaches straight across the string for the kettle. Behind it sits a dusty little tin that nobody has opened for years.',
  'Inside, wrapped in a spotted hanky, is one old snowflake with six points. Three of them are perfectly neat. Three of them are wonderfully, hopelessly holey. {name} holds it up to the window, and the light comes through it like a tiny lantern. It is the prettiest snowflake in the mill.',
  '“I made that!” say both sisters at once. Then they stop. “You were four,” says Odile slowly. “It was so cold, and we only had one needle each.” “And you held my wool,” says Rilla, “so that it wouldn’t run away. You held it the whole night.”',
  '{name} lays the old snowflake over one cold hand. Little by little, the hand grows warm. “Oh! The holes keep the warm air in,” says {name}, “and the stitches keep the holes in. All holes is a tangle. All stitches is a button. A blanket needs both of you!”',
  'For a moment there is only the creak of the windmill. “I’m sorry I said you were slow,” says Rilla. “You’re careful.” “I’m sorry I said you were mostly hole,” says Odile. “You’re mostly air, and air is important.” They join their wool with one big, lumpy knot.',
  'Now Odile counts, “One, two, three,” and on every four Rilla throws in a leap. {name} winds the wool, and the great wooden sails go swinging round. Knit, knit, knit, HOP! Knit, knit, knit, HOP! The teacups jiggle, the floorboards bounce, and somebody, possibly Odile, starts to dance.',
  'Out of the window float the snowflakes, soft and slow, each with six points and no two quite the same. They settle on the roofs, the church bell and the sleeping seeds, with warm air tucked in every hole. Under the snow, the hedgehog stops shivering and starts, very quietly, to snore.',
  'The string comes down, the kettle goes on, and there is tea for three with far too much honey. The sisters save a bit of lumpy knot in the tin, in case they ever forget. And down in the white, white valley, Hildegard the cow refuses to give back her wig. It suits her.',
];

export default {
  id: 'sisters-who-knitted-the-snow',
  title: 'The Sisters Who Knitted the Snow',
  mood: 'daytime',
  genre: 'magic',
  voice: 'pals-dialogue',
  touches: ['opposite-pals', 'oops-to-wow'],
  blurb:
    'Rilla knits fast and holey, Odile knits slow and perfect, and the valley needs its first snow by tonight. When the sisters snip their wool in half, {name} has to find out what a snowflake is really made of.',
  lesson:
    'People who do things differently can make something better together, and “sorry” is a good knot to start with.',
  artStyle:
    'A world made of wool and felt, photographed like a tiny handmade stage: chunky knitted hills, felt cottages with stitched windows, a crooked wooden windmill with patchwork cloth sails, and clouds of fluffy raw wool. Warm mustard, brick red, moss green and oatmeal, with cool grey-blue only in the winter sky, and cozy lamplight indoors. Rilla is a small, round-faced girl with a short cloud of black curls, brown skin, a mustard jumper with a hole in one elbow and odd socks. Odile is a tall, thin girl with a straight black bob, brown skin, round glasses, a brick-red buttoned cardigan and a pencil behind one ear. Hildegard is a plump brown and white felt cow. The hedgehog is tiny, with a soft wool tummy. Everything looks touchable and a little bit wonky.',
  scenes: [
    'A crooked wooden windmill with patchwork sails on top of a knitted green-brown hill, combing a fluffy cloud into strands of wool; the child climbing the last of a long flight of steps toward the round door.',
    'Inside the round room: Rilla in a mustard jumper knitting in a blur with loops flying everywhere, Odile in round glasses knitting one careful stitch; baskets of cloud wool between them; the child holding a ball of wool.',
    'Odile pointing out of the window with her pencil at the bare brown valley far below, with little cottages and a cold grey-blue evening sky gathering at the edge; the child and Rilla looking out beside her.',
    'Rilla holding up a floppy snowflake full of big holes and Odile peering at it through her glasses, both cross; the child between them looking from one to the other.',
    'A string tied across the middle of the round room with a sister sulking on each side, each hugging half a ball of cut wool, and a copper kettle sitting exactly under the string.',
    'Long loopy tangles of white wool snow draped over the village; one tangle sitting on Hildegard the brown and white cow like a curly wig; the church bell wrapped in wool.',
    'Hard little white knitted squares bouncing off cottage roofs like buttons; Odile at the windmill window looking proud and a tiny bit worried.',
    'A bare hedge at the edge of the valley in chilly blue light; the child kneeling to tuck brown leaves around a tiny shivering hedgehog.',
    'The child back in the windmill, reaching across the string to lift the copper kettle; behind it a small dusty tin; the two sisters knitting back to back.',
    'Close up: the child holding an old six-pointed knitted snowflake up to the window light, three points neat and three points full of holes; the open tin and a spotted hanky below.',
    'A soft memory: the two sisters very small, sitting under one blanket by a candle in a lantern, with one knitting needle each, making a single snowflake together; the bigger one holding the little one’s wool.',
    'The child with the old snowflake spread over one hand, smiling with a big idea; Rilla and Odile leaning in from either side of the string to look.',
    'Rilla and Odile with their hands together, tying the two halves of the wool in one big lumpy knot; the string on the floor; the child beaming.',
    'All three making snow: Odile counting on her fingers, Rilla leaping in the air with her needles, the child turning a wooden wool-winder; the big patchwork sails turning outside; teacups jiggling on the shelf.',
    'A quiet evening valley under soft falling six-pointed snowflakes, every one different; snow on the roofs and the bell; a cutaway under the snow shows the hedgehog curled up asleep and little seeds tucked in the soil.',
    'The three of them drinking tea by a warm lamp, the tin open on the table with a lumpy knot of wool in it; through the window, Hildegard the cow standing proudly in the snow in her curly wig.',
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
      ask: 'How should {name} go down the hill to see how the valley is doing: on a red scooter, or hopping like a hare?',
      options: [
        {
          icon: '🛴',
          label: 'Red scooter',
          line: '{name} zooms down the hill on a red scooter. Ding ding!',
        },
        {
          icon: '🐇',
          label: 'Hop like a hare',
          line: '{name} hops down the hill like a hare. Boing, boing, boing!',
        },
      ],
    },
    {
      afterPage: 13,
      ask: 'What should {name} tuck into the wool for luck: a pinch of cinnamon, or a tiny bell?',
      options: [
        {
          icon: '🍪',
          label: 'Pinch of cinnamon',
          line: '{name} tucks in a pinch of cinnamon. Mmm! This snow will smell like cookies.',
        },
        {
          icon: '🔔',
          label: 'Tiny bell',
          line: '{name} tucks in a tiny bell. Ting! This snow will tinkle when it lands.',
        },
      ],
    },
  ],
} satisfies StarterStory;
