import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'This is Puff. Sniff!',
  'Clouds love sweet things!',
  'NEVER a pickle!',
  'Sweet in, sweet rain.',
  'Picnic! Sniff, sniff.',
  'Bloop! Pickle! Uh-oh.',
  'Pickle rain! Plop!',
  'Pickles, pickles, pickles!',
  'Crunch! Yum!',
  'Pickle party!',
  '{name}: lemonade, Puff!',
  'Sweet rain! Ahh.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  '{name} has a pet. It’s a little cloud named Puff! There are some rules for a pet cloud. Rule One: give it a name.',
  'Rule Two: give it sweet things. Clouds love lemonade and ice cream!',
  'Rule Three: NEVER give a cloud a pickle. Never!',
  'Why? What a cloud eats comes back down as rain! If it drinks lemonade, it rains lemonade. If it eats a pickle… uh-oh. Now, today {name} is taking Puff on a picnic.',
  'Here they are at the park. Puff likes to sniff things. Puff sniffs all the food.',
  'Puff sniffs the pickle jar. Bloop! A pickle goes in! Puff turns green. Uh-oh!',
  'Now it’s raining pickles! One lands on a man’s hat. It’s Mr. Abernathy. He’s always grumpy about the rain.',
  'There are pickles on the blanket. There are pickles in the pond. There are pickles on the slide!',
  'Mr. Abernathy eats the one on his hat. Crunch. “Hmm. That’s good!” he says. He isn’t grumpy now!',
  '“Let’s have a pickle festival!” says {name}. That’s a big, fun party. Everyone plays pickle games!',
  'Then {name} gives Puff a big cup of lemonade. Slurp! Puff isn’t green now.',
  'And it rains lemonade! Everyone opens their mouths to drink it. Yum!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Rule One of cloud-keeping: a pet cloud needs a name. This is Puff. Puff belongs to {name} and floats along like a balloon with no string.',
  'Rule Two: clouds love sweet things. Lemonade. Ice cream. Cotton candy, which clouds think is a cousin.',
  'Rule Three, the BIG one: NEVER feed a cloud a pickle. Not a little one. Not a nibble. Not even a sniff.',
  'Why? Because a cloud rains whatever it ate last. Lemonade in? Lemonade drizzle. Lovely. Pickles in? You’ll see.',
  'On Saturday, {name} and Puff picnic in Bellwether Park. Puff is very nosy. Puff has to sniff everything. Sniff, sniff, sniff.',
  'Puff sniffs the pickle jar. Too close. The lid pops. Bloop! One pickle goes right into Puff. Puff turns green. Uh-oh.',
  'Pitter-pickle, pitter-pickle! It’s raining pickles! The first one lands on Mr. Abernathy’s hat. He grumbles about every kind of weather.',
  'Pickles on the hat. Pickles on the blanket. Pickles in the duck pond. Pickles on the slide. Pickles on the pickles!',
  'Mr. Abernathy picks a pickle off his hat. He sniffs it. Crunch. “Hmm,” he says. “Best weather we’ve ever had.”',
  '{name} has an idea. “Pickle festival!” Pickle bowling! Pickle towers! A prize for the crunchiest! Mr. Abernathy is the judge.',
  'Then {name} gives Puff a big cup of lemonade with a bendy straw. Slurp. Puff goes from green to white to pale yellow.',
  'Lemonade drizzle! Everyone opens their mouths. And {name} writes Rule Four: if you must feed a cloud a pickle, have a festival ready.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Rule One of cloud-keeping: a pet cloud needs a name. This is Puff. Puff is small and white and belongs to {name}. Puff floats along behind {name} like a balloon with no string.',
  'Rule Two: clouds love sweet things. Lemonade, especially pink. Ice cream, especially vanilla. And cotton candy, which clouds believe is a long-lost cousin.',
  'Rule Three, the BIG one: NEVER feed a cloud a pickle. Not a little one. Not a nibble. Not a slice. Not even a sniff. Write it down. Underline it twice.',
  'Why? Because a cloud rains whatever it ate last. Lemonade in? Sweet lemonade drizzle. Lovely. Ice cream in? Soft vanilla snow. Pickles in? Well. You’ll see.',
  'On Saturday, {name} and Puff go to a picnic in Bellwether Park. Here is something about Puff: Puff is very nosy. Puff has to sniff everything. Sandwiches. Grapes. Shoes.',
  'Puff floats down to sniff the pickle jar. Closer. Closer. Too close! The lid pops. Bloop! One pickle bounces right into Puff. Puff chews. Puff turns green. Uh-oh.',
  'Pitter-pickle, pitter-pickle! It’s raining pickles! The very first one lands on the hat of Mr. Abernathy, who grumbles about every kind of weather. “Rain I know,” he says. “This is new.”',
  'Pickles on the hat. Pickles on the blanket. Pickles in the duck pond. Pickles on the bandstand and the slide. Pickles on the pickles! A pickle hill, taller than the swings!',
  'Mr. Abernathy picks the pickle off his hat. He sniffs it. He looks at it. Crunch. “Hmm,” he says, very slowly. “This is the best weather we have ever had.”',
  '{name} has an idea. “Let’s have a pickle festival!” Soon there’s pickle bowling, pickle towers, a pickle band, and a prize for the crunchiest pickle. Mr. Abernathy is the judge.',
  'Then {name} gives Puff a big cup of cold lemonade with a bendy straw. Slurp, slurp, slurp. Puff goes from green… to white… to a happy pale yellow.',
  'Lemonade drizzle! Everyone tips back their heads and opens their mouths. And {name} writes a brand-new rule. Rule Four: if you must feed a cloud a pickle, have a festival ready.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Rule One of cloud-keeping: a pet cloud needs a name. This is Puff. Puff is small and white and belongs to {name}. Puff floats along behind {name} everywhere, like a balloon that forgot its string.',
  'Rule Two: clouds love sweet things. Lemonade, especially pink. Ice cream, especially vanilla. And cotton candy, which clouds believe is a long-lost cousin who moved to the fair.',
  'Rule Three, the BIG one: NEVER feed a cloud a pickle. Not a little one. Not a nibble. Not a slice. Not even a sniff. Write it down. Underline it twice. Stick it on the fridge.',
  'Why? Because a cloud rains whatever it ate last. Lemonade in? Sweet lemonade drizzle. Lovely. Ice cream in? Soft vanilla snow. Lovelier. Pickles in? Well. You’ll see. Turn the page slowly.',
  'On Saturday, {name} and Puff go to a picnic in Bellwether Park. Here is something about Puff you should know: Puff is very, very nosy. Puff has to sniff everything. Sandwiches. Grapes. Other people’s shoes.',
  'Puff floats down to sniff the pickle jar. Closer. Closer. Much too close! The lid pops off. Bloop! One pickle bounces right into Puff. Puff chews. Puff swallows. Puff turns green. Uh-oh.',
  'Pitter-pickle, pitter-pickle! It’s raining pickles! The very first one lands on the hat of Mr. Abernathy, who grumbles about every kind of weather. “Rain, I know,” he says. “Snow, I know. This is new.”',
  'Pickles on the hat. Pickles on the blanket. Pickles in the duck pond, where the ducks are delighted. Pickles on the bandstand and the slide. Pickles on the pickles! A pickle hill, taller than the swings!',
  'Mr. Abernathy picks the pickle off his hat. He sniffs it. He frowns at it. Crunch. Everyone waits. “Hmm,” he says, very slowly. “This is the best weather we have ever had.”',
  '{name} has an idea. “Let’s have a pickle festival!” Soon there’s pickle bowling, pickle towers, a pickle band with pickle drums, and a prize for the crunchiest pickle. Mr. Abernathy is the very serious judge.',
  'Then {name} gives Puff a big cup of cold lemonade with a bendy straw. Slurp, slurp, slurp. And Puff, slowly, goes from green… to white… to a happy, pale lemonade yellow.',
  'Lemonade drizzle! Everyone tips back their heads and opens their mouths. And {name} writes a brand-new rule in the book. Rule Four: if you must feed a cloud a pickle, have a festival ready. And a judge.',
];

/** Ages 8-9 challenging. */
const step6: PageTexts = [
  'Rule One of cloud-keeping: a pet cloud needs a name. This is Puff. Puff is small and white and belongs to {name}. Puff floats along behind {name} everywhere, to the shops, to the bath, to bed, like a balloon that forgot its string.',
  'Rule Two: clouds love sweet things. Lemonade, especially pink. Ice cream, especially vanilla. And cotton candy, which clouds believe is a long-lost cousin who ran away to the fair and never writes.',
  'Rule Three, the BIG one: NEVER feed a cloud a pickle. Not a little one. Not a nibble. Not a slice. Not even a sniff. Write it down. Underline it twice. Stick it on the fridge with your best magnet.',
  'Why? Because a cloud rains whatever it ate last. Lemonade in? Sweet lemonade drizzle. Lovely. Ice cream in? Soft vanilla snow. Lovelier. Pickles in? Well. You’ll see. Turn the page slowly. Maybe hold an umbrella.',
  'On Saturday, {name} and Puff go to a picnic in Bellwether Park. Here is something about Puff you should know: Puff is very, very nosy. Puff has to sniff everything. Sandwiches. Grapes. Dogs. Other people’s shoes, which is less polite.',
  'Puff floats down to sniff the pickle jar. Closer. Closer. Much too close! The loose lid pops off. Bloop! One fat pickle bounces right into Puff. Puff chews. Puff swallows. Puff turns a very worrying green. Uh-oh.',
  'Pitter-pickle, pitter-pickle! It’s raining pickles! The very first one lands on the hat of Mr. Abernathy, who has grumbled about every kind of weather for fifty years. “Rain, I know,” he says. “Snow, I know. This is new.”',
  'Pickles on the hat. Pickles on the blanket. Pickles in the duck pond, where the ducks are delighted. Pickles on the bandstand and the slide and the ice cream van. Pickles on the pickles! A pickle hill, taller than the swings!',
  'Mr. Abernathy picks the pickle off his hat. He sniffs it. He frowns at it over his glasses. Crunch. The whole park waits. “Hmm,” he says, very slowly. “This is the best weather we have ever had.” Nobody has ever heard him say that.',
  '{name} has an idea. “Let’s have a pickle festival!” Soon there’s pickle bowling, pickle towers, a pickle band with pickle drums, and a prize for the crunchiest pickle in the park. Mr. Abernathy is the very serious judge, with a clipboard.',
  'Then {name} gives Puff a big cup of cold lemonade with a bendy straw, because rules are rules. Slurp, slurp, slurp. And Puff, slowly, goes from green… to white… to a happy, pale, lemonade yellow, like sunshine through a window.',
  'Lemonade drizzle! Everyone tips back their heads and opens their mouths. And {name} writes a brand-new rule in the cloud-keeping book. Rule Four: if you must feed a cloud a pickle, have a festival ready. And a judge. And possibly a very big jar.',
];

export default {
  id: 'never-feed-a-cloud-a-pickle',
  title: 'Never Feed a Cloud a Pickle',
  mood: 'daytime',
  genre: 'funny',
  voice: 'silly-rules',
  touches: ['silly-food', 'pile-up'],
  blurb:
    'Rule Three of cloud-keeping: never feed a cloud a pickle. But {name}’s nosy pet cloud, Puff, sniffs the picnic pickle jar, and soon it’s raining pickles all over the park!',
  lesson: 'When something goes wrong, you can sometimes turn it into a celebration.',
  artStyle:
    'Bright, scribbly crayon and marker art with chunky outlines, oil-pastel texture and lots of pickle greens, lemon yellows and picnic-blanket reds, like a joyful notebook with the cloud-keeping rules written in big wobbly capitals on lined paper. A green town park with a duck pond, a bandstand, swings, a slide and an ice cream van, slowly piling up with pickles. Puff is a small, puffy white cloud with dot eyes and a big sniffing nose-bump, turning green after the pickle and pale yellow after lemonade. Mr. Abernathy is a tall, grumpy older man in a brown hat and round glasses whose frown melts into a grin. Funny and sunny, nothing scary.',
  scenes: [
    '{name} with Puff, a small white pet cloud, floating behind like a balloon.',
    'Puff happily surrounded by lemonade, ice cream and cotton candy.',
    'A big RULE THREE: NEVER FEED A CLOUD A PICKLE, written in wobbly capitals.',
    'A chart: lemonade in, lemonade drizzle; pickle in, question mark.',
    'A picnic in Bellwether Park; Puff sniffing sandwiches and shoes.',
    'Puff sniffing the pickle jar as a pickle bloops in; Puff turning green.',
    'Pickle rain landing on grumpy Mr. Abernathy’s hat.',
    'Pickles piling everywhere: blanket, pond, bandstand, slide, a pickle hill.',
    'Mr. Abernathy crunching a pickle, everyone holding their breath.',
    'A pickle festival with pickle bowling, pickle towers and a pickle band.',
    '{name} giving Puff lemonade with a bendy straw; Puff turning pale yellow.',
    'Lemonade drizzle; everyone tipping back their heads; {name} writing Rule Four.',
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
      ask: 'What sweet treat should {name} pack for Puff at the picnic: vanilla ice cream or cotton candy?',
      options: [
        {
          icon: '🍦',
          label: 'Vanilla ice cream',
          line: '{name} packs vanilla ice cream for Puff. And, oops, a jar of pickles for everyone else.',
        },
        {
          icon: '🍭',
          label: 'Cotton candy',
          line: '{name} packs pink cotton candy for Puff. And, oops, a jar of pickles for everyone else.',
        },
      ],
    },
    {
      afterPage: 10,
      ask: 'Which pickle game should {name} play at the festival: pickle bowling or a pickle tower?',
      options: [
        {
          icon: '🎳',
          label: 'Pickle bowling',
          line: '{name} bowls a pickle strike and wins a ribbon.',
        },
        {
          icon: '🗼',
          label: 'A pickle tower',
          line: '{name} builds the wobbliest pickle tower and wins a ribbon.',
        },
      ],
    },
  ],
} satisfies StarterStory;
