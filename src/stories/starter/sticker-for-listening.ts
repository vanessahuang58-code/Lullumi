import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Acorn Club! Hello!',
  'Stickers! Collect them!',
  '“Ears on!” EARS ON!',
  'Only {name} listens.',
  'Lots of salt.',
  'Bite. BLEH!',
  'Up goes a hand.',
  'Two cups! TWO CUPS!',
  'Freeze! Just a pinch.',
  'Mmm! Yummy cake!',
  'A Listening Sticker!',
  'Doorstop cake.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'This is the Acorn Club. Mr. Pemberton is in charge. He’s a big, gentle dog who talks very slowly.',
  'The kids in the club can win stickers. But nobody has the shiny Listening Sticker yet. You have to listen really well to get it.',
  '“Ears on!” says Mr. Pemberton. That means it’s time to listen. “EARS ON!” they all shout. Today they will bake a cake!',
  'Mr. Pemberton tells them what goes in the cake. He reads very, very slowly. Soon nobody is listening. Only {name} is.',
  'The cake needs a little bit of salt. But they didn’t listen. They put in a whole cup! That’s a lot of salt!',
  'The cake looks good. Everyone takes a big bite. “BLEH!” It’s much too salty!',
  '“Did anybody listen to me?” asks Mr. Pemberton. {name} puts up a hand. “I did!”',
  'So {name} helps them make a new cake. “How much flour?” asks {name}. This time, they all listen. “TWO CUPS!” they shout.',
  'A mouse named Teaspoon picks up the salt. “Freeze!” says {name}. “Just a tiny pinch!” Good listening, Teaspoon!',
  'The new cake comes out of the oven. It’s golden and sweet. Mmm!',
  'Mr. Pemberton gives {name} the shiny Listening Sticker. And he gives {name} a big hug.',
  'What about the salty cake? It’s as hard as a rock! So they use it to hold the door open.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Welcome to the Acorn Club, in a little green hut on Nutmeg Hill. The leader is Mr. Pemberton, a big, gentle dog.',
  'The club members collect stickers: the Puddle Sticker, the Knot Sticker, the Snail Sticker. But nobody has the shiny Listening Sticker.',
  'Today the club is baking a cake. “Ears on!” says Mr. Pemberton. “EARS ON!” shouts the whole club. He reads the recipe very, very slowly.',
  'By the word “flour”, Nettle the hedgehog is watching a butterfly. The Pickle twins are drumming. Only {name} is listening.',
  'So in goes one pinch of sugar and a whole cup of salt. That is a lot of salt.',
  'The cake comes out of the oven looking lovely. Everyone takes a big bite. “BLEH!” Salt cake!',
  '“Hmm,” says Mr. Pemberton. “Did anybody listen to the recipe?” It is very quiet. Then {name} puts up a hand.',
  '{name} remembers every line. “How much flour?” “TWO CUPS!” “How much sugar?” “ONE CUP!” Everyone listens and shouts back.',
  'Then Teaspoon the mouse lifts the salt jar high. “FREEZE!” says {name}. Everyone freezes. “Just one tiny pinch.”',
  'This time the cake comes out golden and puffy, and smells of vanilla. Everyone takes a bite. “Mmm!”',
  'Mr. Pemberton gives {name} the shiny Listening Sticker. “And you all listened to {name},” he says. So everyone gets one!',
  'And the salt cake? It is far too salty to eat, so now it holds the hut door open. That’s the Doorstop Sticker.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Welcome to the Acorn Club, in a little green hut at the top of Nutmeg Hill. The club leader is Mr. Pemberton, a big, gentle, floppy-eared dog. Hello, Mr. Pemberton!',
  'The club members collect stickers in little books: the Puddle Sticker, the Knot Sticker, the Snail-Spotting Sticker. But nobody, not one single member, has the shiny Listening Sticker.',
  'Today the club is baking a cake. “Ears on!” says Mr. Pemberton. “EARS ON!” shouts the whole club. He opens his old recipe book and reads it out, very, very slowly. Mr. Pemberton does everything slowly.',
  'By the word “sugar”, Nettle the hedgehog is watching a butterfly. The Pickle twins, two little frogs, are drumming on the pans. Teaspoon the mouse is sniffing the chocolate chips. Only {name} is listening.',
  'So in goes one tiny pinch of sugar and one whole cup of salt. And the eggs, with the shells still on. That is a lot of salt. That is a lot of shell.',
  'The cake comes out of the oven looking round and lovely. Everyone takes a big bite. Crunch. “BLEH!” Salt cake! Even Mr. Pemberton’s ears go flat.',
  '“Hmm,” says Mr. Pemberton kindly. “Did anybody listen to the recipe?” It is very, very quiet in the hut. Then, slowly, {name} puts up a hand.',
  '{name} remembers every line. “How much flour?” “TWO CUPS!” “How much sugar?” “ONE CUP!” “And the eggs?” “NO SHELLS!” Everyone is listening now, and shouting back.',
  'Then Teaspoon lifts the big salt jar, ready to tip it all in. “FREEZE!” says {name}. Everyone freezes like statues. “Salt is just one tiny pinch.”',
  'This time the cake comes out golden and puffy, and the hut smells of warm vanilla. Everyone takes a bite. Nobody says “BLEH.” Everybody says “Mmmmm!”',
  'Mr. Pemberton gives {name} the shiny Listening Sticker. “And all of you listened to {name},” he says. So everyone gets one. Then it’s time for a big, warm Pemberton hug.',
  'And the salt cake? It is far too hard and salty to eat, so now it holds the hut door open on windy days. That earned it a sticker too: the Doorstop Sticker.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Welcome to the Acorn Club, in a little green hut at the top of Nutmeg Hill, with a wonky chimney. The club leader is Mr. Pemberton, a big, gentle, floppy-eared dog. Hello, Mr. Pemberton!',
  'The club members collect stickers in little books: the Puddle Sticker, the Knot Sticker, the Snail-Spotting Sticker. But nobody, not one single member, has the shiny Listening Sticker.',
  'Today the club is baking a cake for the Nutmeg Hill picnic. “Ears on!” says Mr. Pemberton. “EARS ON!” shouts the whole club. He opens his old, floury recipe book and reads it out, very, very slowly, the way he does everything.',
  'By the second line, Nettle the hedgehog is watching a butterfly on the window. The Pickle twins, two little frogs, are drumming on the pans with wooden spoons. Teaspoon the mouse is sniffing the chocolate chips. Only {name} is listening.',
  'So in goes one tiny pinch of sugar and one whole cup of salt. And the eggs, with the shells still on. That is a lot of salt. That is a lot of shell.',
  'The cake comes out of the oven looking round and lovely and only a little bit lumpy. Everyone takes a big bite. Crunch. “BLEH!” Salt cake! Even Mr. Pemberton’s ears go flat.',
  '“Hmm,” says Mr. Pemberton kindly, wiping his whiskers. “Did anybody listen to the recipe?” It is very, very quiet in the hut. Nettle looks at the floor. Then, slowly, {name} puts up a hand.',
  '{name} remembers every line. “How much flour?” “TWO CUPS!” “How much sugar?” “ONE CUP!” “And the eggs?” “NO SHELLS!” Everyone is listening now, ears on, and shouting back.',
  'Then Teaspoon lifts the big salt jar, ready to tip the whole thing in, just to be helpful. “FREEZE!” says {name}. Everyone freezes like statues, even the Pickle twins. “Salt is just one tiny pinch.”',
  'This time the cake comes out golden and puffy, and the whole hut smells of warm vanilla. Everyone takes a careful bite. Nobody says “BLEH.” Everybody says “Mmmmm!”',
  'Mr. Pemberton peels off the shiny Listening Sticker for {name}. “And all of you listened to {name},” he says, “which is listening too.” So everyone gets one. Then it’s time for a big, warm Pemberton hug.',
  'And the salt cake? It is far too hard and salty to eat, so now it holds the hut door open on windy days, and does a very good job. Teaspoon nibbled one corner, just to check. That earned it a sticker too: the Doorstop Sticker.',
];

/** Ages 8-9 challenging. */
const step6: PageTexts = [
  'Welcome to the Acorn Club, in a little green hut at the top of Nutmeg Hill, with a wonky chimney, a bell on the door and a kettle that whistles. The club leader is Mr. Pemberton, a big, gentle, floppy-eared dog. Hello, Mr. Pemberton!',
  'The club members collect stickers in little books with their names on: the Puddle Sticker, the Knot Sticker, the Snail-Spotting Sticker, even the Tidying-Up Sticker. But nobody, not one single member, has ever earned the shiny Listening Sticker.',
  'Today the club is baking a cake for the Nutmeg Hill picnic. “Ears on!” says Mr. Pemberton. “EARS ON!” shouts the whole club, tugging their ears. He opens his old, floury recipe book and reads it out, very, very slowly, line by line, the way he does everything, even sneezing.',
  'By the second line, Nettle the hedgehog is watching a butterfly on the window. The Pickle twins, two little frogs, are drumming on the pans with wooden spoons, very loudly. Teaspoon the mouse is quietly sniffing the chocolate chips. Only {name} is listening.',
  'So in goes one tiny pinch of sugar and one whole cup of salt. And the eggs, with the shells still on. Then a handful of chocolate chips, minus the ones Teaspoon ate. That is a lot of salt. That is a lot of shell. That is not many chips.',
  'The cake comes out of the oven looking round and lovely and only a little bit lumpy. Everyone takes a big, hopeful bite. Crunch. Pause. “BLEH!” Salt cake! Even Mr. Pemberton’s ears go flat, which almost never happens.',
  '“Hmm,” says Mr. Pemberton kindly, wiping his whiskers with a napkin. “Did anybody listen to the recipe?” It is very, very quiet in the hut. Nettle looks at the floor. The twins look at the ceiling. Then, slowly, {name} puts up a hand.',
  '{name} remembers every single line. “How much flour?” “TWO CUPS!” “How much sugar?” “ONE CUP!” “And the eggs?” “NO SHELLS!” Everyone is listening now, ears on, and shouting the answers back as loud as they possibly can.',
  'Then Teaspoon lifts the big salt jar, ready to tip the whole thing in, just to be helpful. “FREEZE!” says {name}. Everyone freezes like statues, even the Pickle twins, mid-hop. “Salt is just one tiny pinch. A mouse-sized pinch.”',
  'This time the cake comes out golden and puffy, and the whole hut smells of warm vanilla and melted chocolate. Everyone takes a careful bite. Nobody says “BLEH.” Everybody says “Mmmmm!” and politely asks for another slice.',
  'Mr. Pemberton peels off the shiny Listening Sticker and presses it into {name}’s book. “And all of you listened to {name},” he says, “which is listening too.” So everyone gets one. Then it’s time for a big, warm, slightly furry Pemberton hug.',
  'And the salt cake? It is far too hard and salty to eat, so now it holds the hut door open on windy days, and does a very good job of it. Teaspoon has nibbled one corner, just to check. That earned it a sticker too: the very first Doorstop Sticker in Acorn Club history.',
];

export default {
  id: 'sticker-for-listening',
  title: 'The Sticker for Listening',
  mood: 'daytime',
  genre: 'funny',
  voice: 'sing-along',
  touches: ['collect-them', 'shout-along'],
  blurb:
    'At the Acorn Club, nobody listens to the cake recipe, and the result is a salt cake! Only {name} was listening, and calls out each line for everyone to shout back.',
  lesson: 'Listening carefully helps everyone, and listening to a friend counts too.',
  artStyle:
    'Bold, flat, cheerful shapes with thick rounded outlines and a dry, friendly feel, painted in bright gouache on chunky paper: a little green wooden hut with a wonky chimney on a round hill under a wide blue sky, sticker books full of round badge stickers, a big tan dog with long floppy ears, a red neckerchief and a kind, sleepy smile (Mr. Pemberton), a small brown hedgehog with a striped scarf (Nettle), two tiny green frog twins in matching yellow aprons (the Pickle twins), a very small grey mouse with pink ears (Teaspoon). A mixing bowl, a salt jar labelled with a big S, a golden vanilla cake and a hard grey salt cake used as a doorstop. Plenty of white space, simple backgrounds, comic timing in every picture.',
  scenes: [
    'The little green Acorn Club hut on Nutmeg Hill; Mr. Pemberton waving from the door.',
    'Open sticker books full of round stickers, with one empty shiny space.',
    'Mr. Pemberton tugging his floppy ears; the whole club tugging theirs: “Ears on!”',
    'Nettle watching a butterfly, the Pickle twins drumming on pans, Teaspoon sniffing chips; {name} listening.',
    'A whole cup of salt pouring into the bowl, eggshells flying.',
    'Everyone biting the cake, faces scrunched, Mr. Pemberton’s ears flat.',
    'A quiet hut; {name} raising one hand.',
    '{name} calling out the recipe; the club shouting back with arms up.',
    'Everyone frozen like statues; Teaspoon holding the salt jar mid-tip.',
    'A golden puffy cake on the table; happy faces, steam curling.',
    'Mr. Pemberton pressing a shiny sticker into {name}’s book; a big group hug.',
    'The hard grey salt cake holding the hut door open, with a sticker on it.',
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
      ask: 'What should {name} hold while Mr. Pemberton reads: the big wooden spoon, or the mixing bowl?',
      options: [
        {
          icon: '🥄',
          label: 'Wooden spoon',
          line: '{name} holds the big wooden spoon, ears on, ready to stir.',
        },
        {
          icon: '🥣',
          label: 'Mixing bowl',
          line: '{name} holds the mixing bowl, ears on, ready to catch it all.',
        },
      ],
    },
    {
      afterPage: 10,
      ask: 'What should {name} put on top of the new cake: blueberries, or rainbow sprinkles?',
      options: [
        {
          icon: '🫐',
          label: 'Blueberries',
          line: '{name} puts a ring of fat blueberries on top. Perfect.',
        },
        {
          icon: '🌈',
          label: 'Rainbow sprinkles',
          line: '{name} shakes rainbow sprinkles on top. Perfect.',
        },
      ],
    },
  ],
} satisfies StarterStory;
