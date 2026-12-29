import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  '{name} climbs a hill to see two sisters.',
  'Rilla and Odile have magic hands. They make snow!',
  'Snow keeps the ground warm, like a blanket.',
  'Uh-oh. “Too messy!” “Too slow!”',
  'The sisters are cross. Now they don’t share.',
  'Rilla’s snow is all tangles! It lands on a cow!',
  'Odile’s snow is hard. Tick, tick, tick!',
  'Brrr! A little hedgehog is cold.',
  '{name} climbs back up the hill and finds a tin.',
  'A snowflake! It glows like gold.',
  '“We made it together!” say the sisters.',
  'The snowflake is warm! “Make snow together,” says {name}.',
  '“Sorry.” “Sorry, too.” Look, gold light!',
  'Now they make snow together. Magic hands!',
  'Soft, warm snow falls. Goodnight, hedgehog.',
  'Hot tea for {name} and the sisters!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  '{name} climbs a hill to a funny windmill. Two old sisters live here, with silver hair and big cardigans, and they have a secret. They have snow magic in their hands!',
  '“Watch!” says Rilla. She holds up her hands, and they glow silver. Soft, white fluff floats down from a cloud. It follows her fingers and turns into a snowflake! The sisters call it snow knitting.',
  'The sisters send their snowflakes out of the window. That is how it snows! “We need snow tonight,” says Odile. “It keeps the ground warm, like a blanket.”',
  'Rilla’s magic is fast and wild. Odile’s magic is slow and neat. “You are too messy!” says Odile. “Well, you are too slow!” says Rilla.',
  '“Then I will make my own snow!” says Rilla. “So will I!” says Odile. They pull the cloud fluff in half, so they don’t have to share.',
  'Rilla spins too fast, and her magic gets in a tangle. The tangle flies out of the window and lands on a cow! Now the cow looks like she has a wig.',
  'Odile squeezes her magic too tight, and her snow gets hard. It falls down in little squares and bounces off the roofs. Tick, tick, tick!',
  'Tangles and hard squares can’t keep the ground warm. A little hedgehog is cold. She shivers. {name} covers her with leaves to help.',
  'Then {name} goes back up to the sisters. “Let’s have some tea,” says {name}. Behind the kettle is a little tin. Light is coming out of it!',
  'Inside is an old snowflake, and it glows like gold. One half is neat, like Odile’s magic. One half is wild, like Rilla’s magic.',
  '“I made that!” says Rilla. “So did I!” says Odile. Then they remember. They made it together when they were little.',
  '{name} holds the snowflake, and it feels warm! “Your snow is cold when you make it alone,” says {name}. “It is warm when you make it together!”',
  '“I’m sorry,” says Rilla. “I’m sorry, too,” says Odile. They hold hands. Their magic mixes together, and it turns from silver to gold.',
  'Now they make each snowflake together. Odile’s fingers draw the neat part. Rilla’s fingers spin the wild part. Then {name} blows on it, and it wakes up and dances!',
  'The golden snowflakes dance out of the window. They cover the ground like a soft, warm blanket. Now the little hedgehog is warm, and she goes to sleep.',
  'The sisters and {name} sit down for hot tea. One little snowflake dances around the cups. And what about the cow? She still has her wig on. She likes it!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'On top of a hill stands a very odd windmill. Its long arms reach right up into the clouds. Two old sisters live inside, with silver hair and big cardigans, and they have a secret. They have snow magic in their hands! Today, {name} has come to help.',
  '“Watch this!” says Rilla. She lifts her hands, and they glow silver, like the moon. Soft white fluff floats down from a cloud. It follows her fingers round and round until, pop, it turns into a snowflake. The sisters call it snow knitting, but they don’t need any needles.',
  'When the snowflakes are ready, the sisters wave them out of the window. That is how the valley gets its snow! “It must snow tonight,” says Odile. “Snow is like a blanket. It keeps the ground warm.”',
  'The sisters do their magic in different ways. Rilla spins and leaps, and her snow is wild. Odile moves one finger at a time, and her snow is neat. “You’re too messy!” says Odile. “You’re too slow!” says Rilla.',
  'Now both sisters are cross. They pull the cloud fluff in half, so each one can make snow alone. They put a string across the room, too. “That’s your side,” says Odile, “and this is mine.”',
  'Rilla spins so fast that her magic gets in a knot. Whoosh! Out of the window flies a big tangle of snow, and it lands on a cow. “Moo?” It looks just like a curly wig.',
  'Odile squeezes her magic so tightly that her snow goes hard. It falls down in little squares. Tick, tick, tick! They bounce off the roofs like buttons.',
  'Tangles and squares can’t cover the ground, so the valley is getting cold. A small hedgehog shivers in her nest. {name} tucks more leaves around her.',
  '{name} hurries back up the hill. “Let’s all have some tea,” says {name}. Behind the kettle sits a dusty little tin. That’s odd! A golden light is shining out from under the lid.',
  'Inside is one old snowflake, and it is still glowing. Half of it is very neat. Half of it is very wild. It is the most beautiful snowflake of all.',
  '“I made that!” say both sisters. Then they look at each other. “We made it when we were little,” says Odile. “It was our very first magic.”',
  '{name} holds the snowflake, and it feels warm! “I know why,” says {name}. “You made this one together. Your magic is only silver when you’re alone. When you share it, it turns gold and warm!”',
  '“Sorry I said you were slow,” says Rilla. “Sorry I said you were messy,” says Odile. They hold hands. The silver light in their fingers mixes together and turns to gold.',
  'Now they make each snowflake together. Odile draws the neat points in the air. Rilla spins the wild, curly parts. Then {name} blows on it softly, and the snowflake wakes up and dances!',
  'Hundreds of golden snowflakes dance out of the window. Down they float, soft and light. They cover the fields, the roofs and the sleepy hedgehog, like one big, warm blanket.',
  'The sisters put away the string, and there is tea for three. A snowflake stirs the honey all by itself. Outside, the cow is still wearing her wig. She likes it!',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'On top of the highest hill stands a crooked little windmill. Its long arms reach right up into the clouds and pull them close. Two old sisters live inside, with silver hair and big cardigans, and they have a secret. They have snow magic in their hands! Today, {name} has climbed all the way up to help.',
  '“Watch this!” says Rilla. She lifts her hands, and her fingers glow silver, like moonlight. Soft white fluff comes drifting down from the nearest cloud. Wherever her fingers go, the fluff follows, looping and twirling in the air until, pop, it turns into a snowflake. The sisters call it snow knitting, but they don’t need any needles.',
  'When there are enough, the sisters wave their hands, and the snowflakes fly out of the window to the valley below. “It has to snow tonight,” says Odile. “A big cold is coming, and snow is a blanket. It keeps the seeds and the hedgehogs warm.”',
  'Rilla makes magic with her whole body. She spins, she leaps, and her snow comes out wild and curly. Odile moves one finger at a time and counts, “Forty-one, forty-two.” Her snow comes out perfectly neat. “Too messy!” says Odile. “Too slow!” says Rilla.',
  'Rrrip! They pull the cloud fluff in half, so that each of them can make snow alone. They tie a string across the room to split that in half, too. Sadly, the kettle is right under the string. Now nobody can have tea.',
  'Rilla spins faster than ever, and her magic ties itself in knots. Out of the window fly long, loopy tangles of snow. One hangs from the church bell. One lands on a cow called Hildegard, who looks as if she is wearing a curly wig.',
  'Odile squeezes her magic tighter than ever, and her snow freezes hard. Down it falls in little squares. Tick, tick, tick! They bounce off the roofs like buttons. By lunch she has made fourteen, and not one is soft.',
  'Tangles and hard squares can’t cover the ground, so down in the valley, the cold is creeping in. A small hedgehog shivers under her thin pile of leaves. “Hold on,” whispers {name}, tucking in some more. “A proper snow blanket is coming.”',
  '{name} hurries back up the hill. “Everybody needs tea,” says {name}, and steps over the string to lift the kettle. Behind it sits a dusty little tin that nobody has opened for years. A thin golden light is shining out from under the lid.',
  'Inside, wrapped in a hanky, is one old snowflake, still glowing. Five of its points are perfectly neat. The other five are wild and curly. It floats up out of the tin and turns slowly in the air, like a tiny golden star.',
  '“I made that!” say both sisters at once. They stop. “We made it together,” says Odile slowly. “It was our very first magic. You were four, and now you’re seventy-four.” “You held my hand,” says Rilla, “because I was scared of the sparks.”',
  'The old snowflake lands on {name}’s cold hand, and soon the hand feels warm. “Your magic is silver when you’re on your own,” says {name}, “but this one is gold. It’s warm because you made it together! A snow blanket needs you both.”',
  'It is very quiet. “I’m sorry I said you were slow,” says Rilla. “I’m sorry I said you were messy,” says Odile. They hold hands across the string. The silver light in Rilla’s fingers runs into the silver light in Odile’s, and it all turns gold.',
  'Now they make every snowflake together. Odile draws the neat points in the air, “One, two, three,” and on four Rilla leaps and spins the curly ones. Then {name} blows on it gently, and the snowflake shivers, wakes up, and begins to dance.',
  'Soon the whole mill is full of dancing gold. The sisters wave their arms, and out of the window it goes. Down float the snowflakes, soft and slow, no two the same. They cover the roofs and the seeds, and the hedgehog stops shivering and starts snoring.',
  'The string gets put away and the kettle goes on, and there is tea for three. One snowflake stays behind to stir the honey. The old one goes back in its tin, to light up the shelf. And Hildegard the cow keeps her wig. She likes it.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'On top of the highest hill stands a crooked little windmill. Its long arms reach right up into the clouds and pull them close, the way you might pull a blanket off a high shelf. Two old sisters live inside, with silver hair and big cardigans, and they have a secret. They have snow magic in their hands! Today, {name} has climbed all three hundred steps to help.',
  '“Watch this!” says Rilla. She lifts her hands, and her fingers glow silver, like moonlight. Soft white fluff comes drifting down from the nearest cloud and in through the roof. Wherever her fingers go, the fluff follows, looping and twirling in the air until, pop, it turns into a snowflake. The sisters call it snow knitting. It is just like ordinary knitting, except that there are no needles.',
  'When there are enough, the sisters wave their hands, and the snowflakes fly out of the window to the valley below. “It has to snow tonight,” says Odile, looking at her list. “A big cold is coming, and snow is the ground’s blanket. There are seeds down there, you know. There are hedgehogs.”',
  'Rilla makes magic with her whole body, in odd socks. She spins, she leaps, and her snow comes out wild and curly. Odile moves one finger at a time and counts under her breath, “Forty-one, forty-two.” Her snow comes out perfectly neat. “Too messy!” says Odile. “Too slow!” says Rilla. Tiny cross sparks fly off them both.',
  'Rrrip! They pull the cloud fluff right in half, so that each of them can make snow alone. Then they tie a string across the middle of the room, and nobody is allowed to cross it. Sadly, the kettle is exactly under the string. Now nobody can have tea.',
  'Rilla spins faster than ever, just to show Odile, and her magic ties itself in knots. Out of the window fly long, loopy tangles of snow. One hangs from the church bell, which goes “dunf.” One lands on a cow called Hildegard, who seems to be wearing a curly wig.',
  'Odile squeezes her magic tighter than ever, just to show Rilla, and her snow freezes hard. Down it falls in little squares that bounce off the roofs like buttons. Tick, tick, tick! By lunch she has made fourteen. Every one is perfect, and not one is soft.',
  'Tangles and hard squares can’t cover the ground, and now the cold is creeping under the gates. In the valley, a small hedgehog shivers beneath her thin pile of leaves. “Hold on,” whispers {name}, tucking in another armful. “A proper snow blanket is coming. I just have to help two sisters say sorry.”',
  '{name} puffs back up all three hundred steps. The sisters are making magic with their backs to each other. “Everybody needs tea,” says {name}, and reaches for the kettle. Behind it sits a dusty little tin that nobody has opened for years. A thin golden light is shining out from under the lid.',
  'Inside, wrapped in a spotted hanky, is one old snowflake, still glowing. Five of its points are perfectly neat. The other five are wild and curly. It floats up out of the tin and turns slowly in the air, like a tiny golden star, and its light slides over the walls.',
  '“I made that!” say both sisters at once. Then they stop. “We made it together,” says Odile slowly. “It was our very first magic. You were four, and now you’re seventy-four.” “You held my hand,” says Rilla, “because I was scared of the sparks. You held it all night, and you didn’t even count.”',
  'The old snowflake lands on {name}’s cold hand, and little by little the hand gets warm. “When you’re on your own, your magic is silver,” says {name}. “This one is gold, because it has both of you in it. That’s what makes it warm! A snow blanket can’t be all one or all the other.”',
  'For a moment there is only the creak of the windmill. “I’m sorry I said you were slow,” says Rilla. “I’m sorry I said you were messy,” says Odile. They reach across the string and hold hands. The silver light in Rilla’s fingers runs into the silver light in Odile’s, and it all turns gold.',
  'Now they make every snowflake together. Odile draws the neat points in the air, “One, two, three,” and on every four Rilla leaps and spins the curly ones. Then it is {name}’s turn. One gentle puff of breath, and the snowflake shivers, wakes up, and begins to dance. Even the teacups start to jiggle.',
  'Soon the whole mill is full of dancing gold. The sisters sweep up their arms, and out of the window it goes, right across the evening sky. Down float the snowflakes, soft and slow, no two quite the same. They cover the roofs, the church bell and the sleeping seeds, and the hedgehog stops shivering and starts snoring.',
  'The string gets put away, the kettle goes on, and there is tea for three with too much honey. One snowflake stays behind to do the stirring. The old one goes back in its tin, with the lid left open, so that nobody forgets. And Hildegard the cow keeps her wig. It suits her.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'On top of the highest hill stands a crooked little windmill. Its long arms reach right up into the clouds and pull them close, the way you might pull a blanket off a high shelf. Two old sisters live inside, with silver hair and big cardigans, and they have a secret, though it is not a very quiet one. They have snow magic in their hands! Today, {name} has climbed all three hundred steps to help.',
  '“Watch this!” says Rilla. She lifts her hands, and her fingers glow silver, like moonlight. Soft white fluff comes drifting down from the nearest cloud and in through a hole in the roof. Wherever her fingers go, the fluff follows, looping and twirling in the air until, pop, it turns into a snowflake and lands on {name}’s nose. The sisters call it snow knitting. It is just like ordinary knitting, except that there are no needles.',
  'When there are enough, the sisters wave their hands, and the snowflakes fly out of the window to the valley below. “It has to snow tonight,” says Odile, tapping item one on her list. “A big cold is coming, and the ground needs its blanket. People think snow is only for sledding. But it keeps the seeds and the hedgehogs warm.”',
  'Rilla makes magic with her whole body, in odd socks. She spins, she leaps, and her snow comes out wild and curly. Odile moves one finger at a time and counts under her breath, “Forty-one, forty-two. Rilla, your elbow.” Her snow comes out perfectly neat. “Too messy!” says Odile. “Too slow!” says Rilla. Tiny cross sparks fly off them both and fizzle on the rug.',
  'Rrrip! They pull the cloud fluff right in half, so that each of them can make snow alone. Then they tie a string across the middle of the room, and nobody is allowed to cross it. Sadly, the kettle is sitting exactly under the string. Nobody can have tea, and nobody will be the first to mention it.',
  'Rilla spins faster than ever, just to show Odile, and her magic ties itself in knots. Out of the window fly long, loopy tangles of snow. One wraps itself around the church bell, which goes “dunf” instead of “dong.” Another lands on a cow called Hildegard, who now appears to be wearing a curly wig.',
  'Odile squeezes her magic tighter than ever, just to show Rilla, and her snow freezes hard. Down it falls in little squares that bounce off the roofs like buttons. Tick, tick, tick! By lunchtime she has made exactly fourteen. Every one of them is perfect, and not one of them is soft.',
  'Tangles and hard squares can’t cover the ground, and now the cold is creeping under the gates. In the valley, a small hedgehog shivers beneath her thin pile of leaves. “Hold on,” whispers {name}, tucking in another crackly armful. “A proper snow blanket is coming. First I just have to mend the people who make it.”',
  '{name} puffs back up all three hundred steps. The sisters are making magic furiously, with their backs to each other. “Everybody needs tea,” {name} announces, and reaches straight across the string for the kettle. Behind it sits a dusty little tin that nobody has opened for years. A thin golden light is shining out from under the lid.',
  'Inside, wrapped in a spotted hanky, is one old snowflake, still glowing. Five of its points are perfectly neat. The other five are wild and curly, like hair after a nap. It floats up out of the tin and turns slowly in the air, a tiny golden star, and its light slides over the walls and over two very surprised faces.',
  '“I made that!” say both sisters at once. Then they stop. “We made it together,” says Odile slowly. “It was our very first magic. You were four, and now you’re seventy-four.” “You held my hand,” says Rilla, “because I was scared of the sparks. You held it the whole night, and you didn’t even count.”',
  'The old snowflake lands on {name}’s cold hand, and little by little the hand grows warm. “When you’re on your own, your magic is silver,” says {name}. “This one is gold, because it has both of you in it. That’s what makes it warm! All wild is just a tangle. All neat is just a button. A snow blanket needs you both.”',
  'For a moment there is only the creak of the windmill. “I’m sorry I said you were slow,” says Rilla. “You’re careful.” “I’m sorry I said you were messy,” says Odile. “You’re brave.” They reach across the string and hold hands. The silver light in Rilla’s fingers runs into the silver light in Odile’s, and it all turns gold.',
  'Now they make every snowflake together. Odile draws the neat points in the air, “One, two, three,” and on every four Rilla leaps and spins the curly ones. Then it is {name}’s turn. One gentle puff of breath, and the snowflake shivers, wakes up, and begins to dance. The teacups jiggle, the floorboards bounce, and somebody, possibly Odile, starts to dance, too.',
  'Soon the whole mill is full of dancing gold. The sisters sweep up their arms, and out of the window it goes, right across the evening sky, like a river of tiny lights. Down float the snowflakes, soft and slow, no two quite the same. They cover the roofs, the church bell and the sleeping seeds, and the hedgehog stops shivering and starts, very quietly, to snore.',
  'The string gets put away, the kettle goes on, and there is tea for three with far too much honey. One snowflake stays behind to do the stirring. The old one goes back in its tin, with the lid left open, so that nobody forgets. And down in the white, white valley, Hildegard the cow refuses to give back her wig. It suits her.',
];

export default {
  id: 'sisters-who-knitted-the-snow',
  title: 'The Sisters Who Knitted the Snow',
  mood: 'daytime',
  genre: 'magic',
  voice: 'pals-dialogue',
  touches: ['opposite-pals', 'oops-to-wow'],
  blurb:
    'Two old sisters knit clouds into snow with the magic in their hands. Rilla’s magic is wild, Odile’s is neat, and when they stop sharing it, {name} has to find out what makes snow warm.',
  lesson:
    'People who do things differently can make something better together, and “sorry” is a good knot to start with.',
  artStyle:
    'A world made of wool and felt, photographed like a tiny handmade stage: chunky knitted hills, felt cottages with stitched windows, a crooked wooden windmill with patchwork cloth sails, and clouds of fluffy raw wool. Warm mustard, brick red, moss green and oatmeal, with cool grey-blue only in the winter sky, and cozy lamplight indoors. Rilla is a small, round, merry old lady with a short cloud of silver curls, brown skin, a mustard cardigan with a hole in one elbow and odd socks. Odile is a tall, thin old lady with a neat silver bob, brown skin, round glasses, a brick-red buttoned cardigan and a pencil behind one ear. Their magic is soft threads of light around their hands, silver when they work alone and warm gold when they work together; never blue ice or frost blasts, no gowns and no palace. Hildegard is a plump brown and white felt cow. The hedgehog is tiny, with a soft wool tummy. Everything looks touchable and a little bit wonky.',
  scenes: [
    'A crooked wooden windmill with patchwork sails on top of a knitted green-brown hill, its long arms reaching up into fluffy wool clouds; soft silver light glowing in its round window; the child climbing the last of many steps.',
    'Inside the round room: Rilla, a merry old lady in a mustard cardigan, lifting glowing hands, white cloud fluff drifting down through a hole in the roof and looping through the air after her fingers, turning into a snowflake; the child watching in wonder.',
    'Odile pointing out of the window with her pencil at the bare brown valley far below, with little cottages and a cold grey-blue evening sky gathering at the edge; the child and Rilla looking out beside her.',
    'Rilla leaping with wild, curly silver threads of cloud fluff swirling round her, and Odile standing straight, drawing a tidy six-pointed shape in the air with one glowing finger; both cross; the child between them.',
    'A string tied across the middle of the round room with a sister sulking on each side, each hugging half of a torn cloud of white fluff, and a copper kettle sitting exactly under the string.',
    'Rilla at the window, dizzy from spinning, and long loopy tangles of white wool snow draped over the village; one tangle sitting on Hildegard the brown and white cow like a curly wig; the church bell wrapped in wool.',
    'Hard little white squares bouncing off cottage roofs like buttons; Odile at the windmill window with her glowing fingers pinched tight, looking proud and a tiny bit worried.',
    'A bare hedge at the edge of the valley in chilly blue light; the child kneeling to tuck brown leaves around a tiny shivering hedgehog.',
    'The child back in the windmill, reaching across the string to lift the copper kettle; behind it a small dusty tin with warm golden light shining out from under the lid; the two sisters working back to back in silver light.',
    'A golden snowflake floating up out of the open tin, five points neat and five points wild and curly, its warm light on the faces of the child and both sisters.',
    'The two old sisters face to face on either side of the string, looking at each other tenderly with the golden snowflake between them; its light throws their shadows on the round wall as two very little children in wool hats, holding hands; the child sitting on the rug, smiling up at the shadows.',
    'The golden snowflake resting on the child’s open hand, the child smiling with a big idea; Rilla and Odile leaning in from either side of the string to look.',
    'Rilla and Odile holding hands across the string, silver light running from both their fingers and turning to warm gold where it meets; the child beaming.',
    'All three making snow: Odile drawing neat points in the air, Rilla leaping and spinning curly ones, gold threads of light between them, and the child blowing gently on a finished snowflake so that it wakes and dances; teacups jiggling on the shelf.',
    'A stream of tiny golden snowflakes flowing from the windmill window across the evening sky and falling softly on the valley, every one different; a cutaway under the snow shows the hedgehog curled up asleep and little seeds tucked in the soil.',
    'The three of them drinking tea by a warm lamp, one little snowflake stirring the honey pot, the old golden one glowing in its open tin; through the window, Hildegard the cow standing proudly in the snow in her curly wig.',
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
      ask: 'What should {name} add to the magic for luck: a pinch of cinnamon, or a tiny bell?',
      options: [
        {
          icon: '🍪',
          label: 'Pinch of cinnamon',
          line: '{name} sprinkles cinnamon into the golden light. Mmm! This snow will smell like cookies.',
        },
        {
          icon: '🔔',
          label: 'Tiny bell',
          line: '{name} drops a tiny bell into the golden light. Ting! This snow will tinkle when it lands.',
        },
      ],
    },
  ],
} satisfies StarterStory;
