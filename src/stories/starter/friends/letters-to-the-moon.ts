import type { PageTexts, StarterStory } from '../types';

// Told mostly in letters between Dream the bunny and her cousin Yutu, the
// rabbit who lives on the moon, with a few quiet lines in between.

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Dear Yutu, I miss you! Love, Dream.',
  'Fly, little moths! Up, up!',
  'Dear Dream, I miss you more!',
  'We hopped high. Yutu stayed!',
  'On the moon, I hop SO high!',
  'Dear Yutu, I am sad today.',
  'Look up. Same moon!',
  'Dear Yutu, {name} drew you this!',
  'The moon gets thin.',
  'Yutu? Are you there?',
  'No moon! Oh no!',
  '“It will come back,” says {name}.',
  'A thin moon smile!',
  'Lots of letters!',
  'Same moon. Love you.',
  'Goodnight, Yutu. Goodnight, {name}.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Dear Yutu, how is the moon? I miss you! My friend {name} is helping me write this letter. Love, your cousin, Dream.',
  'The Moonmoths are three little moths who carry letters. They fly up a moonbeam to the moon. They read the letter out loud on the way!',
  'Dear Dream, I miss you more! I saw you wave. Love, Yutu.',
  'Dear Yutu, remember when we were little? We hopped up high to touch the moon. One night you hopped so high that you stayed there! Love, Dream.',
  'Dear Dream, yes! I remember! Things are lighter up here on the moon. I can hop six times higher! Love, Yutu.',
  'Dear Yutu, Grandma made dumplings for the whole family. But your seat was empty, and I was sad. Love, Dream.',
  'Dear Dream, I get sad too. When you miss me, look up at the moon. I will look at it too. Then we are both looking at the same thing! Love, Yutu.',
  'Dear Yutu, I looked up at the moon, and it worked! I felt better. {name} drew you a picture. Love, Dream.',
  'Every night, the moon looks thinner and thinner. And the Moonmoths have no letter for Dream.',
  'Dear Yutu, are you there? The moon is getting so small. And you didn’t write back. Love, Dream.',
  'Then one night, there is no moon in the sky at all. “Did Yutu go away too?” asks Dream. She is worried.',
  '“The moon didn’t go away,” says {name}. “It’s still up there. It’s just dark, so we can’t see it. It will come back.”',
  'They wait. Then one night, a thin bit of moon shines, like a silver smile. And the Moonmoths bring a big, fat letter!',
  'Dear Dream, I wrote to you every night! The Moonmoths couldn’t come in the dark. So here are all my letters! I miss you! Love, Yutu.',
  'Dear Yutu, I read them all! Now I know. When I can’t see the moon, it is still there, and so are you. Love, Dream.',
  'Dream waves at the moon. Far away, a tiny white dot waves back. Goodnight, Yutu. Goodnight, {name}.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Dear Yutu, It’s me, Dream! The moon is big and round tonight. Can you see me waving? My friend {name} is helping me write. Love, Dream. P.S. I miss you.',
  'Dream folds the letter into a tiny square. Dot, Dash and Dusk, the Moonmoths, carry it up, up, up the silver moonbeam. The Moonmoths are very good at carrying letters, and very bad at not reading them out loud on the way.',
  'Dear Dream, I saw you waving! You looked like a small white dot. Chang’e says hello. What does the garden smell like now? Love, Yutu. P.S. I miss you more. P.P.S. The Moonmoths read this letter out loud, didn’t they? Hello, Moonmoths.',
  'Dear Yutu, It smells like peach blossoms and rain. Remember when we were tiny, and every full moon we hopped as high as we could? And one night you hopped so high you stayed up there? Love, Dream.',
  'Dear Dream, I remember! You did a binky, that happy twisty jump. Up here, everything is light. I can hop six times higher than at home! Love, Yutu. P.S. I fell over twice writing this. P.P.S. Three times.',
  'Dear Yutu, Today I felt sad. Grandma made dumplings for the whole family, and your seat was empty. I gave your dumpling to Lumi. Love, Dream.',
  'Dear Dream, I felt sad too. Chang’e taught me a trick. When you miss someone, look at the moon. We’re looking at the same moon right now. Love, Yutu.',
  'Dear Yutu, We tried your trick, and it worked! The moon looked like a hug. Love, Dream. P.S. {name} drew you a picture.',
  'But night by night, the moon gets thinner and thinner. And the Moonmoths come back with no letter at all. “We would tell you if there was one,” says Dot. “We tell everybody everything,” says Dash. “It’s a problem,” says Dusk.',
  'Dear Yutu, Are you there? The moon is getting so small. Did I say something wrong? Love, Dream.',
  'Then one night, there is no moon at all. Just stars. Dream sits at the window, ears down. “Did the moon go away? Did Yutu go away?”',
  '{name} remembers something. “The moon doesn’t go away,” says {name}. “It just hides in the shadow for a little while. It always comes back.”',
  'So they wait. And then, one night, there it is: a thin silver smile in the sky. The Moonmoths fly down with a big, fat letter.',
  'Dear Dream, Did you worry? The moon just has sleepy nights. I wrote you a letter every single night, so here they are, all at once! Love, Yutu. P.S. I miss you. P.P.S. I miss you. P.P.P.S. Chang’e says that is enough P.S.’s for one letter.',
  'Dear Yutu, I read all fourteen letters in one go. I know now. Even when I can’t see the moon, it’s there. And so are you. Love, Dream.',
  'Dream waves at the thin silver moon. “Goodnight, Yutu.” Far away, a tiny white dot waves back. P.S. Goodnight, {name}.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Dear Yutu, It’s me, your cousin Dream! The moon is big and round tonight. Can you see me waving from the garden? My friend {name} is helping me write this. Love, Dream. P.S. I miss you.',
  'Dream folds the letter into a tiny square, no bigger than a petal. Dot, Dash and Dusk, the three Moonmoths, carry it up, up, up the long silver moonbeam, giggling all the way. The Moonmoths are very good at carrying letters, and very bad at not reading them out loud on the way.',
  'Dear Dream, I saw you waving! From up here you looked like a small white dot with ears. Chang’e, the moon lady, says hello. What does the garden smell like now? Love, Yutu. P.S. I miss you more. P.P.S. The Moonmoths read this letter out loud, didn’t they? Hello, Moonmoths.',
  'Dear Yutu, It smells like peach blossoms and rain. Do you remember when we were tiny, in the Jade Moon Garden, and every full moon we hopped as high as we could to touch it? And one night you hopped so high, you stayed? Love, Dream.',
  'Dear Dream, I remember! You were so happy you did a binky, that twisty jump bunnies do. Up here, everything is light and floaty. I can hop six times higher than I could at home! Love, Yutu. P.S. I fell over twice writing this. P.P.S. Three times.',
  'Dear Yutu, Today I felt sad. Grandma made dumplings for the whole family, and everyone came except you. Your seat was empty. I gave your dumpling to Lumi, who ate it in one bite. Love, Dream.',
  'Dear Dream, I felt sad today too. So Chang’e taught me a trick. When you miss someone far away, look up at the moon. We’re looking at the very same moon, right now, together. Love, Yutu.',
  'Dear Yutu, We tried your trick, {name} and me, and it worked! The moon looked just like a big round hug. Love, Dream. P.S. {name} drew you a picture.',
  'But night by night, the moon gets thinner and thinner, like a cookie with bites taken out. And the Moonmoths come back with no letter at all. “We would tell you if there was one,” says Dot. “We tell everybody everything,” says Dash. “It’s a problem,” says Dusk.',
  'Dear Yutu, Are you there? The moon is getting so small. Are you squished? Did I say something wrong? Please write back. Love, Dream.',
  'Then one night, there is no moon at all. Only stars. Dream sits at the window, her ears drooping all the way down. “Did the moon go away?” she whispers. “Did Yutu go away?”',
  '{name} remembers something from a book. “The moon doesn’t go away,” says {name}. “It just hides in the shadow for a little while. Every month. It always, always comes back.”',
  'So they wait, and count the nights. And then, one evening, there it is: a thin silver smile low in the sky. The Moonmoths flutter down carrying a big, fat, bumpy letter.',
  'Dear Dream, Did you worry? The moon just has sleepy nights, when its bright side looks away from you. I wrote you a letter every single night anyway, so here they are, all at once! Love, Yutu. P.S. I miss you. P.P.S. I miss you. P.P.P.S. Chang’e says that is enough P.S.’s for one letter.',
  'Dear Yutu, I read all fourteen letters in one go, under the blanket. Now I know. Even when I can’t see the moon, it’s still there. And so are you. Love, Dream.',
  'Dream waves up at the thin silver moon. “Goodnight, Yutu.” And far, far away, a tiny white dot with ears waves back. P.S. Goodnight, {name}.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Dear Yutu, It’s me, your cousin Dream! The moon is big and round and bright tonight. Can you see me waving from the garden? I’m the one by the peach tree. My friend {name} is helping me write this. Love, Dream. P.S. I miss you.',
  'Dream folds the letter into a tiny square, no bigger than a petal. Dot, Dash and Dusk, the three Moonmoths, take it in their little legs and carry it up, up, up the long silver moonbeam, giggling all the way. The Moonmoths are very good at carrying letters, and very bad at not reading them out loud on the way.',
  'Dear Dream, I saw you waving! From up here you looked like a small white dot with two ears. Chang’e, the kind moon lady, says hello and sends a sprinkle of osmanthus flowers. What does the garden smell like now? Love, Yutu. P.S. I miss you more. P.P.S. The Moonmoths read this letter out loud, didn’t they? Hello, Moonmoths.',
  'Dear Yutu, It smells like peach blossoms and warm rain. Do you remember when we were tiny, in the Jade Moon Garden, and every full moon we hopped as high as we possibly could to touch it? And one night you hopped so high that you stayed? Love, Dream.',
  'Dear Dream, I remember! You were so happy that you did a binky, that twisty, wiggly jump that bunnies do. Up here, everything is light and floaty. I can hop six whole times higher than I could at home! Love, Yutu. P.S. I fell over twice writing this. P.P.S. Three times.',
  'Dear Yutu, Today I felt sad. Grandma made dumplings for the whole family, and everyone came, aunties and uncles and baby cousins, except you. Your seat was empty. I gave your dumpling to Lumi, who ate it in one single bite. Love, Dream.',
  'Dear Dream, I felt sad today too. So Chang’e taught me a trick. When you miss someone who is far away, look up at the moon. We’re looking at the very same moon, right now, together, at the very same time. Love, Yutu.',
  'Dear Yutu, We tried your trick, {name} and me, out on the grass, and it worked! The moon looked just like a big round hug. Love, Dream. P.S. {name} drew you a picture. It’s for your wall.',
  'But night by night, the moon gets thinner and thinner, like a cookie with bites taken out of it. And the Moonmoths flutter back with no letter at all. “We would tell you if there was one,” says Dot. “We tell everybody everything,” says Dash. “It’s a problem,” says Dusk.',
  'Dear Yutu, Are you there? The moon is getting so small. Are you squished? Did I say something wrong? Please, please write back. Love, Dream.',
  'Then one night, there is no moon at all. Only stars. Dream sits at the window, her long ears drooping all the way down to her toes. “Did the moon go away?” she whispers. “Did Yutu go away?”',
  '{name} remembers something from a book about the sky. “The moon doesn’t go away,” says {name}. “It just hides in the shadow for a little while. It happens every month. It always, always comes back.”',
  'So they wait, night after night. And then, one evening, there it is: a thin silver smile, low in the sky. The Moonmoths flutter down, carrying a big, fat, bumpy letter between them.',
  'Dear Dream, Did you worry? The moon just has sleepy nights, when its bright side looks away from you for a while. I wrote you a letter every single night anyway, so here they are, all at once! Love, Yutu. P.S. I miss you. P.P.S. I miss you. P.P.P.S. Chang’e says that is enough P.S.’s for one letter.',
  'Dear Yutu, I read all fourteen letters in one go, under the blanket, with a lantern. Now I know. Even when I can’t see the moon, it’s still there. And so are you. Love, Dream.',
  'Dream waves up at the thin silver moon. “Goodnight, Yutu.” And far, far away, a tiny white dot with two ears waves back. P.S. Goodnight, {name}.',
];

/** Ages 8-9 challenging. */
const step6: PageTexts = [
  'Dear Yutu, It’s me, your cousin Dream! The moon is big and round and bright tonight, the way it is at the Mid-Autumn Festival. Can you see me waving from the garden? I’m the one by the peach tree. My friend {name} is helping me write this, and spell the long words. Love, Dream. P.S. I miss you.',
  'Dream folds the letter into a tiny square, no bigger than a peach petal. Dot, Dash and Dusk, the three Moonmoths, take it carefully in their little legs and carry it up, up, up the long silver moonbeam, giggling and finishing each other’s sentences all the way. The Moonmoths are very good at carrying letters, and very bad at not reading them out loud on the way.',
  'Dear Dream, I saw you waving! From up here you looked like a small white dot with two ears. Chang’e, the kind lady of the moon, says hello and sends a sprinkle of sweet osmanthus flowers. What does the garden smell like now? I can’t remember. Love, Yutu. P.S. I miss you more. P.P.S. The Moonmoths read this letter out loud, didn’t they? Hello, Moonmoths.',
  'Dear Yutu, It smells like peach blossoms and warm rain. Do you remember when we were tiny, in the Jade Moon Garden, and every full moon we hopped as high as we possibly could to touch it? And one night you hopped so high that you landed on it, and you stayed? Love, Dream.',
  'Dear Dream, I remember! You were so happy that you did a binky, that twisty, wiggly jump in the air that bunnies do when they can’t hold the happiness in. Up here, everything is light and floaty. I can hop six whole times higher than I could at home! Love, Yutu. P.S. I fell over twice writing this. P.P.S. Three times.',
  'Dear Yutu, Today I felt sad. Grandma made dumplings for the whole family, and everyone came, aunties and uncles and wobbly baby cousins, everyone except you. Your seat at the table was empty. I gave your dumpling to Lumi, who ate it in one single bite and said it was delicious. Love, Dream.',
  'Dear Dream, I felt sad today too. So Chang’e taught me a trick she uses. When you miss someone who is far away, look up at the moon. We’re looking at the very same moon, right now, together, at the very same moment. That makes the far-away a little bit closer. Love, Yutu.',
  'Dear Yutu, We tried your trick, {name} and me, lying on our backs in the grass, and it worked! The moon looked just like a big round hug. Love, Dream. P.S. {name} drew you a picture. It’s for your wall, so you don’t forget what we look like.',
  'But night by night, the moon gets thinner and thinner, like a round cookie with bites taken out of one side. And the Moonmoths flutter back down the moonbeam with no letter at all. “We would tell you if there was one,” says Dot. “We tell everybody everything,” says Dash. “It’s a problem,” says Dusk.',
  'Dear Yutu, Are you there? The moon is getting so small. Are you squished in there? Did I say something wrong? Please, please, please write back. Love, Dream.',
  'Then one night, there is no moon at all. Only stars, sharp and cold. Dream sits at the window, her long ears drooping all the way down to her toes. “Did the moon go away?” she whispers. “Did Yutu go away, too?”',
  '{name} remembers something from a book about the sky. “The moon doesn’t go away,” says {name}. “It just hides in the shadow for a little while. It happens every single month, and it’s called a new moon. It always, always comes back.”',
  'So they wait, night after night after night. And then, one evening, there it is: a thin silver smile, low in the sky. The Moonmoths flutter down, carrying a big, fat, bumpy letter between all three of them.',
  'Dear Dream, Did you worry? The moon just has sleepy nights, when its bright side looks away from you for a while. I could still see you the whole time, waving at nothing! I wrote you a letter every single night anyway, so here they are, all at once! Love, Yutu. P.S. I miss you. P.P.S. I miss you. P.P.P.S. Chang’e says that is enough P.S.’s for one letter.',
  'Dear Yutu, I read all fourteen letters in one go, under the blanket, with a lantern, and I laughed at every one. Now I know. Even when I can’t see the moon, it’s still there. And so are you, and so is everyone I love who is far away. Love, Dream.',
  'Dream waves up at the thin silver moon, and does one small, sleepy binky. “Goodnight, Yutu.” And far, far away, a tiny white dot with two ears waves back. P.S. Goodnight, {name}.',
];

export default {
  id: 'letters-to-the-moon',
  title: 'Letters to the Moon',
  mood: 'bedtime',
  genre: 'friends',
  blurb:
    'Dream the bunny misses her cousin Yutu, who lives on the moon, so with {name}’s help she writes him letters. But when the moon gets thinner and thinner, the letters stop coming…',
  lesson:
    'People we love who live far away are still with us, and we can feel close under the same moon.',
  artStyle:
    'Tender, glowing bedtime art in soft watercolour and ink with a gentle Chinese brush-painting touch, in the Lullumi Storybook Galaxy look (Night mode). Many pages show a handwritten letter on pale paper (with small doodles in the margins) laid over the scene. Places: the Jade Moon Garden with a peach tree, round moon gate and green leaves; a long silver moonbeam; the moon with a small white rabbit and the kind moon lady Chang’e in flowing robes among osmanthus flowers. The moon changes over the book: full, thinner, gone (new moon), then a thin silver crescent. Dream is a white bunny with a pink nose; Yutu is a smaller white rabbit with a tiny pestle; the Moonmoths are three small pale-green moths with long twirly tails.',
  scenes: [
    'Dream and the child writing a letter in the garden under a full moon.',
    'Three Moonmoths carrying a tiny folded letter up a silver moonbeam.',
    'Yutu on the moon reading, Chang’e smiling beside him among osmanthus flowers.',
    'Flashback: two tiny bunnies hopping high at a full moon; one landing on it.',
    'Yutu doing an enormous floaty hop on the moon.',
    'A family dumpling dinner with one empty seat; Lumi gulping a dumpling.',
    'Yutu looking down; Dream looking up; one moon between them.',
    'The child and Dream lying in the grass, the moon like a hug; a drawing being folded.',
    'The moon getting thinner night by night; the moths coming back empty-handed.',
    'Dream writing a worried letter, ears drooping.',
    'A night with no moon, only stars; Dream at the window.',
    'The child explaining with a lamp and a ball how the moon turns.',
    'A thin silver crescent; the moths carrying a fat bumpy letter.',
    'Dream surrounded by fourteen letters.',
    'Dream reading letters under the blanket with a lantern.',
    'Dream waving at the crescent moon; a tiny dot waving back.',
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
      ask: 'What should {name} draw for Yutu: all the friends together, or a big juicy carrot?',
      options: [
        {
          icon: '👫',
          label: 'All the friends',
          line: '{name} draws everyone in a row, holding paws.',
        },
        {
          icon: '🥕',
          label: 'A big carrot',
          line: '{name} draws a carrot so big it needs two pages.',
        },
      ],
    },
    {
      afterPage: 12,
      ask: 'How should Dream and {name} wait for the moon: count the nights on a string, or bake mooncakes?',
      options: [
        {
          icon: '🧶',
          label: 'Count the nights',
          line: 'They tie one knot on a string for every night.',
        },
        {
          icon: '🥮',
          label: 'Bake mooncakes',
          line: 'They bake a round mooncake for every night they wait.',
        },
      ],
    },
  ],
} satisfies StarterStory;
