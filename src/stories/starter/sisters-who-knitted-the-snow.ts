import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Look, {name}! The windmill brushes fluff off a cloud.',
  'Two sisters knit the fluff into snow.',
  'Snow keeps the ground warm.',
  '“Too holey!” “Too slow!”',
  'Snip! Now they don’t share.',
  'Rilla’s snow is all tangles! Silly cow!',
  'Odile’s snow is hard. Tick, tick!',
  'Brrr! Poor little hedgehog.',
  'Back up! {name} finds a tin.',
  'One old snowflake. So pretty!',
  '“We made it together!”',
  'Holes and stitches make it warm!',
  '“Sorry.” “Sorry, too.”',
  'Now they knit together.',
  'Soft snow falls. Shhh.',
  'Tea for three!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  '{name} climbs a hill to a funny windmill. It has long arms with big brushes on them. When a cloud floats by, the brushes sweep off some soft, white fluff.',
  'Two sisters live in the windmill. They turn the cloud fluff into wool. Then they knit the wool into snowflakes! Rilla knits fast. Odile knits slowly.',
  'When the snowflakes are done, the sisters drop them out of the window. That is how it snows! “We need snow tonight,” says Odile. “It keeps the ground warm, like a blanket.”',
  'But today the sisters are cross. “Your snowflake has too many holes!” says Odile. “Well, you are too slow!” says Rilla.',
  '“Then I will make my own snow!” says Rilla. “So will I!” says Odile. Snip! They cut the wool in half, so they don’t have to share.',
  'Rilla knits so fast that her wool gets in a tangle. She drops it out of the window. It lands on a cow! Now the cow looks like she has a wig.',
  'Odile pulls her wool so tight that her snow is hard. It falls down in little squares and bounces off the roofs. Tick, tick, tick!',
  'Tangles and hard squares can’t keep the ground warm. A little hedgehog is cold. She shivers. {name} covers her with leaves to help.',
  'Then {name} goes back up to the sisters. “Let’s have some tea,” says {name}. Behind the kettle is a little tin. What is inside?',
  'It is an old snowflake! One half is neat, like Odile’s knitting. One half is full of holes, like Rilla’s knitting.',
  '“I made that!” says Rilla. “So did I!” says Odile. Then they remember. They made it together when they were little.',
  '{name} holds the snowflake, and it feels warm! “The holes keep warm air inside,” says {name}. “The neat part holds the holes together. Good snow needs you both!”',
  '“I’m sorry,” says Rilla. “I’m sorry, too,” says Odile. They tie the two bits of wool back together with a big knot.',
  'Now the sisters make each snowflake together. Odile knits the neat part. Rilla knits the part with holes. {name} helps with the wool.',
  'They drop the new snowflakes out of the window. Soft snow covers the ground like a blanket. Now the little hedgehog is warm, and she goes to sleep.',
  'The sisters and {name} sit down for hot tea. And what about the cow? She still has her wig on. She likes it!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'On top of a hill stands a very odd windmill. Its long arms have brushes on the ends. When a cloud floats by, the arms go round and brush off the soft white fluff. Today, {name} has come to help.',
  'Two sisters live inside. They twist the cloud fluff into wool, and they knit the wool into snowflakes. Rilla knits fast and leaves lots of holes. Odile knits slowly and very neatly.',
  'When the snowflakes are ready, the sisters drop them out of the window. That is how the valley gets its snow! “It must snow tonight,” says Odile. “Snow is like a blanket. It keeps the ground warm.”',
  'Rilla holds up a snowflake. “It’s full of holes!” says Odile. “Well, you’ve only made one all morning!” says Rilla. “You’re too slow!”',
  'Now both sisters are cross. Snip! They cut the wool in half, so each one can make snow alone. They tie a string across the room, too. “That’s your side,” says Odile, “and this is mine.”',
  'Rilla knits so fast that her snow gets tangled. She drops it out of the window. One long tangle lands on a cow. “Moo?” It looks just like a curly wig.',
  'Odile knits so tightly that her snow has no holes at all. It falls in hard little squares. Tick, tick, tick! They bounce off the roofs like buttons.',
  'Tangles and squares can’t cover the ground, so the valley is getting cold. A small hedgehog shivers in her nest. {name} tucks more leaves around her.',
  '{name} hurries back up the hill. “Let’s all have some tea,” says {name}. Behind the kettle sits a dusty little tin.',
  'Inside is one old snowflake with six points. Half of it is very neat. Half of it is full of holes. It is beautiful.',
  '“I made that!” say both sisters. Then they look at each other. “We made it when we were little,” says Odile.',
  '{name} holds the snowflake, and it feels warm! “I know why,” says {name}. “Warm air hides in Rilla’s holes. Odile’s neat stitches hold the holes in place. A snow blanket needs both!”',
  '“Sorry I said you were slow,” says Rilla. “Sorry I was rude about your holes,” says Odile. They tie the two halves of the wool back together with a big knot.',
  'Now they make each snowflake together. Odile knits a neat part, and Rilla knits a part with holes. {name} winds the wool into a ball for them. Knit, knit, knit!',
  'They drop the new snowflakes out of the window. Down they float, soft and light. They cover the seeds, the roofs and the sleepy hedgehog, like one big, warm blanket.',
  'The sisters take down the string, and there is tea for three. Outside, the cow is still wearing her wig. She likes it!',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'On top of the highest hill stands a crooked little windmill. Its long arms have brushes on the ends, like giant hairbrushes. When a cloud drifts past, the arms turn and brush off the loose white fluff. Today, {name} has climbed up to help.',
  'Two sisters live inside. They twist the cloud fluff into wool, and then they knit the wool into snowflakes. Rilla knits as fast as a rabbit and leaves holes everywhere. Odile knits as slowly as a snail and counts every stitch. “Forty-one,” she says. “Forty-two.”',
  'When the snowflakes are ready, the sisters shake them out of the window, and it snows in the valley below. “It has to be tonight,” says Odile. “A big cold is coming, and snow is a blanket. It keeps the seeds and the hedgehogs warm.”',
  'Rilla holds up a floppy snowflake. “Finished!” “It’s mostly holes,” says Odile. “Well, you’ve only made one since breakfast!” says Rilla. “Too many holes!” “Too slow!”',
  'Snip! They cut the cloud wool in half, so that each of them can make snow alone. They tie a string across the room to split that in half, too. Sadly, the kettle is right under the string. Now nobody can have tea.',
  'Rilla knits faster than ever. Her snow comes out in long, loopy tangles, and she throws them out of the window. One hangs from the church bell. One lands on a cow called Hildegard, who looks as if she is wearing a curly wig.',
  'Odile knits tighter than ever, with no holes at all. Her snow comes out in hard little squares. Tick, tick, tick! They bounce off the roofs like buttons. By lunch she has made eleven, and not one is soft.',
  'Tangles and hard squares can’t cover the ground, so down in the valley, the cold is creeping in. A small hedgehog shivers under her thin pile of leaves. “Hold on,” whispers {name}, tucking in some more. “A proper snow blanket is coming.”',
  '{name} hurries back up the hill. “Everybody needs tea,” says {name}, and ducks under the string to lift the kettle. Behind it sits a dusty little tin that nobody has opened for years.',
  'Inside, wrapped in a hanky, is one old snowflake with six points. Three of the points are perfectly neat. The other three are full of loopy holes. It is the prettiest snowflake {name} has ever seen.',
  '“I made that!” say both sisters at once. They stop. “We made it together,” says Odile slowly. “You were four. You knitted one half, and I knitted the other.” “And you held my wool,” says Rilla, “so it wouldn’t roll away.”',
  '{name} puts the old snowflake on one cold hand, and soon the hand feels warm. “It works like a woolly jumper!” says {name}. “Warm air gets caught in Rilla’s holes, and Odile’s stitches hold the holes in place. A snow blanket needs you both.”',
  'It is very quiet. “I’m sorry I said you were slow,” says Rilla. “I’m sorry I said yours was mostly holes,” says Odile. They tie the two halves of the wool back together with a big, lumpy knot.',
  'Now they make every snowflake together. Odile knits three neat stitches, “One, two, three,” and on four Rilla hops and leaves a hole. {name} winds the wool into balls to keep them going. Knit, knit, knit, HOP! Knit, knit, knit, HOP!',
  'They shake the new snowflakes out of the window. Down they float, soft and slow, each with six points and no two the same. They cover the roofs and the seeds. Under the snow, the hedgehog stops shivering and starts snoring.',
  'The string comes down and the kettle goes on, and there is tea for three. The sisters keep the lumpy knot in the tin, for next time. And Hildegard the cow keeps her wig. She likes it.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'On top of the highest hill stands a crooked little windmill. Most windmills grind wheat into flour, but this one has brushes on its long arms, like giant hairbrushes. When a cloud drifts past, the arms swing round and brush off the loose white fluff. Today, {name} has climbed all three hundred steps to help.',
  'Two sisters live inside. They twist the cloud fluff into wool, and they knit the wool into snowflakes. Rilla knits as fast as a rabbit, in odd socks, and leaves holes everywhere. Odile knits as slowly as a snail and counts every stitch out loud. “Forty-one,” she says. “Forty-two. Rilla, your elbow.”',
  'When the basket is full, the sisters shake it out of the window, and it snows in the valley below. “It has to be tonight,” says Odile, looking at her list. “A big cold is coming, and snow is the ground’s blanket. There are seeds down there, you know. There are hedgehogs.”',
  'Rilla waves a floppy snowflake. “Finished!” Odile looks at it through her round glasses. “It’s mostly holes,” she says. “You’ve only made one since breakfast,” says Rilla, “and then you undid it because one stitch was crooked!” “Too many holes!” “Too slow!”',
  'Snip! They cut the cloud wool right in half, so that each of them can make snow alone. Then they tie a string across the middle of the room, and nobody is allowed to cross it. Sadly, the kettle is exactly under the string. Now nobody can have tea.',
  'Rilla knits faster than ever, just to show Odile. Her snow comes out in long, loopy tangles, and she throws them out of the window anyway. One hangs from the church bell, which goes “dunf.” One lands on a cow called Hildegard, who seems to be wearing a curly wig.',
  'Odile knits tighter than ever, just to show Rilla, and leaves no holes at all. Her snow comes out in hard little squares that bounce off the roofs like buttons. Tick, tick, tick! By lunch she has made eleven. Every one is perfect, and not one is soft.',
  'Tangles and hard squares can’t cover the ground, and now the cold is creeping under the gates. In the valley, a small hedgehog shivers beneath her thin pile of leaves. “Hold on,” whispers {name}, tucking in another armful. “A proper snow blanket is coming. I just have to fix the people who make it.”',
  '{name} puffs back up all three hundred steps. The sisters are knitting with their backs to each other. “Everybody needs tea,” says {name}, and reaches for the kettle. Behind it sits a dusty little tin that nobody has opened for years.',
  'Inside, wrapped in a spotted hanky, is one old snowflake with six points. Three of the points are perfectly neat. The other three are full of loopy holes. {name} holds it up to the window, and it is the prettiest snowflake in the whole mill.',
  '“I made that!” say both sisters at once. Then they stop. “We made it together,” says Odile slowly. “You were four. You knitted one half, and I knitted the other.” “And you held my wool,” says Rilla, “so that it wouldn’t roll away. You held it all night.”',
  '{name} lays the old snowflake over one cold hand, and little by little the hand gets warm. “It works like a woolly jumper!” says {name}. “Warm air gets caught in Rilla’s holes, and Odile’s stitches hold the holes in place. A snow blanket can’t be all one or all the other!”',
  'For a moment there is only the creak of the windmill. “I’m sorry I said you were slow,” says Rilla. “I’m sorry I said yours was mostly holes,” says Odile. They tie the two halves of the wool back together with a big, lumpy knot.',
  'Now they make every snowflake together. Odile knits three neat stitches, “One, two, three,” and on every four Rilla leaps and leaves a hole. {name} winds the wool into balls, as fast as the windmill can brush it down. Knit, knit, knit, HOP! Even the teacups start to jiggle.',
  'When the basket is full, they shake it out of the window. The snowflakes float down, soft and slow, each with six points and no two quite the same. They cover the roofs, the church bell and the sleeping seeds. Under the snow, the hedgehog stops shivering and starts snoring.',
  'The string comes down, the kettle goes on, and there is tea for three with too much honey. The sisters put a bit of lumpy knot in the tin, in case they ever forget. And Hildegard the cow keeps her wig. It suits her.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'On top of the highest hill stands a crooked little windmill. Most windmills grind wheat into flour, but this one has brushes on the ends of its long arms, like giant hairbrushes. When a cloud drifts past, the arms swing round and brush off the loose white fluff, and it tumbles down a chute into the room below. Today, {name} has climbed all three hundred steps to help.',
  'Two sisters live inside. They twist the cloud fluff into wool, and they knit the wool into snowflakes. Rilla knits as fast as a rabbit, in odd socks, and leaves holes everywhere. Odile knits as slowly as a snail and counts every stitch out loud. “Forty-one,” she says. “Forty-two. Rilla, your elbow. Forty-two again.”',
  'When the basket is full, the sisters shake it out of the window, and it snows in the valley below. “It has to be tonight,” says Odile, tapping item one on her list. “A big cold is coming, and the ground needs its blanket. People think snow is only for sledding. But it keeps the seeds and the hedgehogs warm.”',
  'Rilla waves a floppy snowflake. “Finished!” Odile inspects it through her round glasses. “It’s mostly holes,” she says. “You’ve only made one since breakfast,” says Rilla, “and then you undid it because one stitch was crooked!” “Too many holes!” “Too slow!” The windmill gives an embarrassed creak.',
  'Snip! They cut the cloud wool right in half, so that each of them can make snow alone. Then they tie a string across the middle of the room, and nobody is allowed to cross it. Sadly, the kettle is sitting exactly under the string. Nobody can have tea, and nobody will be the first to mention it.',
  'Rilla knits faster than ever, just to show Odile. Her snow comes out in long, loopy tangles, and she throws them out of the window anyway. One wraps itself around the church bell, which goes “dunf” instead of “dong.” Another lands on a cow called Hildegard, who now appears to be wearing a curly wig.',
  'Odile knits tighter than ever, just to show Rilla, and leaves no holes at all. Her snow drops out in hard little squares that bounce off the roofs like buttons. Tick, tick, tick! By lunchtime she has made exactly eleven. Every one of them is perfect, and not one of them is soft.',
  'Tangles and hard squares can’t cover the ground, and now the cold is creeping under the gates. In the valley, a small hedgehog shivers beneath her thin pile of leaves. “Hold on,” whispers {name}, tucking in another crackly armful. “A proper snow blanket is coming. First I just have to mend the people who make it.”',
  '{name} puffs back up all three hundred steps. The sisters are knitting furiously with their backs to each other. “Everybody needs tea,” {name} announces, and reaches straight across the string for the kettle. Behind it sits a dusty little tin that nobody has opened for years.',
  'Inside, wrapped in a spotted hanky, is one old snowflake with six points. Three of the points are perfectly neat. The other three are full of wild, loopy holes. {name} holds it up to the window, and the light comes through it as if it were a tiny lantern. It is the prettiest snowflake in the mill.',
  '“I made that!” say both sisters at once. Then they stop. “We made it together,” says Odile slowly. “You were four. You knitted one half, and I knitted the other.” “And you held my wool,” says Rilla, “so that it wouldn’t roll away. You held it the whole night.”',
  '{name} lays the old snowflake over one cold hand, and little by little the hand grows warm. “It works like a woolly jumper!” says {name}. “Warm air gets caught in Rilla’s holes, and Odile’s stitches hold the holes in place. All holes is just a tangle. All stitches is just a button. A snow blanket needs you both!”',
  'For a moment there is only the creak of the windmill. “I’m sorry I said you were slow,” says Rilla. “You’re careful.” “I’m sorry I said yours was mostly holes,” says Odile. “They’re very good holes.” They tie the two halves of the wool back together with one big, lumpy knot.',
  'Now they make every snowflake together. Odile knits three neat stitches, “One, two, three,” and on every four Rilla leaps and leaves a hole. {name} winds the wool into balls, as fast as the windmill can brush it down. Knit, knit, knit, HOP! The teacups jiggle, the floorboards bounce, and somebody, possibly Odile, starts to dance.',
  'When the basket is full, they shake it out of the window. The snowflakes float down, soft and slow, each with six points and no two quite the same. They cover the roofs, the church bell and the sleeping seeds, with warm air tucked in every hole. Under the snow, the hedgehog stops shivering and starts, very quietly, to snore.',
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
    'A crooked wooden windmill with patchwork sails on top of a knitted green-brown hill; a big soft brush on the end of each arm brushes loose white fluff off a passing cloud, and the fluff drifts down into the mill; the child climbing the last of a long flight of steps toward the round door.',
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
