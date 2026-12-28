import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Cookies! Yum!',
  'BURRRP!',
  'Burp! Crumbs!',
  'Whoosh! Ears!',
  'A sock? A duck?',
  'Woof! Meow!',
  'Hop, hop, jar!',
  'BURRRRP! Apples!',
  'Peek inside…',
  'Grandpa’s music!',
  'Toot-toot!',
  '“Excuse me!” Ha, {name}!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'It’s a rainy day. {name}, Lumi and Dream bake cookies with Grandma.',
  'They put the cookies in an old jar. Lumi opens it to get one. BURRRP! The jar burps!',
  'Each time they open the jar, it burps again. And it gets louder!',
  'BURRRP! This burp is so big that it blows Dream’s ears back!',
  'The jar burps out a sock and a rubber duck! How did they get in there?',
  'BURRRP! The dogs howl. The cat hides under the sofa!',
  'They put a big book on the lid. But the jar hops around the kitchen!',
  'It hops out to the garden. BURRRRP! Apples fall from the tree!',
  '{name} looks in the jar. There’s something shiny stuck inside!',
  'It’s Grandpa’s harmonica! You blow in it to make music. Air blew in it and made the burps!',
  '{name} pulls it out. Grandpa plays a happy song on it.',
  'The jar doesn’t burp now. But when you take a cookie, it says, “Excuse me!”',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'On a rainy day, {name}, Lumi and Dream bake chocolate cookies with Grandma.',
  'They put them in the old owl cookie jar. Lumi sneaks one. BURRRP!',
  'Every time anyone opens the lid, the jar burps louder. Crumbs fly everywhere!',
  'BURRRP! The burp blows Dream’s ears straight back. Flour puffs up like a cloud!',
  'The jar burps out a sock, a marble and a rubber duck. Where did those come from?',
  'BURRRRP! The neighbors’ dogs howl. The cat hides under the sofa!',
  'They put a heavy book on the lid. The jar hops around the kitchen like a frog!',
  'It hops into the garden. BURRRRRRP! Apples rain down from the tree!',
  '{name} looks closely into the jar’s round mouth. Something shiny is stuck inside!',
  'It’s Grandpa’s lost harmonica! Air goes through it and makes the burp sound!',
  '{name} pulls it out. Grandpa plays a happy tune, and everyone eats cookies.',
  'Now the jar is quiet. But when anyone takes a cookie, it says, “Excuse me!”',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'It’s a rainy afternoon. {name}, Lumi the fox and Dream the bunny bake a big batch of chocolate-chip cookies with Grandma. The kitchen smells wonderful.',
  'They put the cookies in Grandma’s old cookie jar, the one shaped like a round, sleepy owl. Then Lumi sneaks one out. BURRRRP! The jar burps!',
  'Everyone stares. {name} lifts the lid again. BURRRRP! Louder this time. Crumbs fly everywhere, like a little cookie snowstorm.',
  'BURRRRRP! The next burp blows Dream’s long ears straight back and knocks over the flour bag. Puff! Everyone is covered in white dust, like ghosts.',
  'Then the jar burps out a sock. Then a marble. Then a rubber duck that squeaks when it lands. “I’ve been looking for that duck for a year!” says Grandma.',
  'BURRRRRRP! The windows rattle. Next door, the dogs start to howl. The cat zooms under the sofa and refuses to come out.',
  'They put Grandma’s heaviest cookbook on the lid to keep it shut. But the jar just hops around the kitchen like a frog. Hop, hop, BURP, hop!',
  'It hops right out of the back door into the garden. BURRRRRRRRP! The biggest burp of all. The apple tree shakes, and apples rain down. Bonk, bonk, bonk!',
  'Then {name} notices something. Every burp sounds a little bit musical, like a low, wobbly note. {name} peeks right inside the owl’s round mouth.',
  'Something shiny is stuck sideways in the jar’s neck. It’s Grandpa’s harmonica, lost since last summer! Every time air rushes through it: BURRRP!',
  '{name} wiggles it out carefully. The jar goes quiet. Grandpa is so happy that he plays a tune on it, and everyone eats cookies in the rain.',
  'Now the owl jar is calm and quiet. Except for one thing: whenever anyone takes a cookie, it says, very politely, “Excuse me!”',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'It’s a rainy afternoon, with water pattering on the windows. {name}, Lumi the fox and Dream the bunny bake a big batch of chocolate-chip cookies with Grandma. The whole kitchen smells warm and wonderful.',
  'They put the cookies in Grandma’s old cookie jar, the one shaped like a round, sleepy owl with painted spectacles. Then Lumi sneaks one out when nobody is looking. BURRRRP! The jar burps!',
  'Everyone stares at the jar. {name} lifts the lid again, very slowly. BURRRRP! Louder this time. Crumbs fly out everywhere, like a little cookie snowstorm.',
  'BURRRRRP! The next burp blows Dream’s long ears straight back and knocks over the bag of flour. Puff! Everyone is covered in white dust, like three surprised little ghosts.',
  'Then the jar burps out a sock. Then a marble. Then a rubber duck that squeaks when it lands. “I’ve been looking for that duck for a whole year!” says Grandma, amazed.',
  'BURRRRRRP! The windows rattle in their frames. Next door, the dogs start to howl along. The cat zooms under the sofa and refuses to come out, even for a treat.',
  'They put Grandma’s heaviest cookbook on the lid to keep it shut. But the jar just hops around the kitchen like a frog, book and all. Hop, hop, BURP, hop!',
  'It hops right out of the back door and into the garden. BURRRRRRRRP! The biggest burp of all. The apple tree shakes, and apples rain down on the lawn. Bonk, bonk, bonk!',
  'Then {name} notices something interesting. Every burp sounds a little bit musical, like a low, wobbly note on an instrument. {name} kneels down and peeks right inside the owl’s round mouth.',
  'Something shiny is stuck sideways in the jar’s neck. It’s Grandpa’s harmonica, lost since last summer! Every time the lid opens and air rushes through it, out comes a BURRRP!',
  '{name} wiggles it out very carefully. The jar goes completely quiet. Grandpa is so happy that he plays a jolly tune on it right away, and everyone eats cookies while the rain pitter-patters.',
  'Now the owl cookie jar is calm and quiet again. Except for one funny thing: whenever anyone takes a cookie, it says, very politely, “Excuse me!”',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'It’s a rainy afternoon, with water pattering on the windows and gurgling down the drainpipes. {name}, Lumi the fox and Dream the bunny bake a big batch of chocolate-chip cookies with Grandma. The whole kitchen smells warm, sweet and absolutely wonderful.',
  'They put the cookies in Grandma’s old cookie jar, the one shaped like a round, sleepy owl with painted spectacles that has sat on the counter for fifty years. Then Lumi sneaks one out when nobody is looking. BURRRRP! The jar burps!',
  'Everyone stares at the jar in silence. {name} lifts the lid again, very, very slowly. BURRRRP! Louder this time. Crumbs fly out everywhere, swirling round the kitchen like a little cookie snowstorm.',
  'BURRRRRP! The next burp blows Dream’s long ears straight back and knocks over the bag of flour on the counter. Puff! Everyone is covered from head to toe in white dust, like three very surprised little ghosts.',
  'Then the jar burps out a sock. Then a marble. Then a rubber duck that squeaks when it lands in the sink. “I’ve been looking for that duck for a whole year!” says Grandma, putting her hands on her cheeks.',
  'BURRRRRRP! The windows rattle in their frames, and the spoons jingle in the drawer. Next door, the dogs start to howl along. The cat zooms under the sofa and refuses to come out, even for a sardine.',
  'They put Grandma’s heaviest cookbook, the one with a thousand recipes, on top of the lid to keep it shut. But the jar just hops around the kitchen like a frog, book and all. Hop, hop, BURP, hop, hop, BURP!',
  'It hops right out of the back door and into the rainy garden. BURRRRRRRRP! The biggest burp of all, so big that it echoes. The apple tree shakes from top to bottom, and apples rain down on the lawn. Bonk, bonk, bonk!',
  'Then {name} notices something interesting that nobody else has. Every burp sounds a little bit musical, like a low, wobbly note played on an instrument. {name} kneels down on the wet grass and peeks right inside the owl’s round mouth.',
  'Something shiny is stuck sideways in the narrow neck of the jar. It’s Grandpa’s harmonica, lost since last summer! Every time the lid opens and air rushes in and out through it, out comes an enormous BURRRP!',
  '{name} wiggles it out very carefully, a little bit at a time. The jar goes completely quiet. Grandpa is so happy to see his harmonica that he plays a jolly tune on it right away, and everyone eats cookies while the rain pitter-patters on the roof.',
  'Now the owl cookie jar is calm and quiet again, sitting on the counter as if nothing ever happened. Except for one funny thing: whenever anyone takes a cookie, it says, very politely, “Excuse me!”',
];

export default {
  id: 'cookie-jar-that-burped',
  title: 'The Cookie Jar That Burped',
  mood: 'daytime',
  genre: 'funny',
  blurb:
    'On a rainy day you bake cookies with Grandma and put them in her old owl cookie jar. But every time someone opens the lid, the jar gives an enormous BURRRP, and the burps keep getting bigger!',
  lesson:
    'A strange noise usually has a simple reason. Listen carefully, and you might find something that was lost.',
  artStyle:
    'Cozy, fever-dream comic picture-book art with exaggerated scale and dramatic close-ups: a warm rainy-day kitchen, trays of chocolate-chip cookies, an old round owl-shaped cookie jar with painted spectacles, huge comic BURRRP shockwaves blowing crumbs like a snowstorm and Dream’s ears straight back, a flour explosion turning everyone into white ghosts, a sock, a marble and a squeaky rubber duck flying out, howling dogs next door and a cat under the sofa, the jar hopping like a frog with a heavy cookbook on its lid, apples raining from a shaking tree, a shiny harmonica stuck in the jar’s neck. Warm kitchen yellows, cookie browns and rainy blues. Lumi is a small orange fox with a softly glowing tail, Dream a white bunny. Loud, silly and clear.',
  scenes: [
    'A cozy rainy-day kitchen: the child, Lumi the orange fox, Dream the white bunny and Grandma baking chocolate-chip cookies.',
    'Lumi sneaking a cookie from an owl-shaped cookie jar as it gives a huge BURRRP.',
    'The child lifting the lid; crumbs flying out like a cookie snowstorm.',
    'A burp blowing Dream’s ears straight back and a flour bag exploding; everyone white with flour.',
    'The jar burping out a sock, a marble and a squeaky rubber duck; Grandma amazed.',
    'Windows rattling; dogs next door howling; the cat zooming under the sofa.',
    'The jar hopping around the kitchen like a frog with a heavy cookbook on its lid.',
    'The jar in the rainy garden giving a giant burp; apples raining down from the tree.',
    'The child kneeling on the wet grass, peeking into the owl jar’s round mouth.',
    'A shiny harmonica stuck sideways in the jar’s neck.',
    'Grandpa happily playing his harmonica; everyone eating cookies.',
    'The calm owl cookie jar on the counter saying “Excuse me!” as the child takes a cookie.',
  ],
  text: {
    '2-3': { simple: step1, harder: step2, challenging: step3 },
    '4-5': { simple: step2, harder: step3, challenging: step4 },
    '6-7': { simple: step3, harder: step4, challenging: step5 },
    '8-9': { simple: step4, harder: step5, challenging: step6 },
  },
  choices: [
    {
      afterPage: 1,
      ask: 'What shape should {name} make the cookies: stars, or hearts?',
      options: [
        {
          icon: '⭐',
          label: 'Stars',
          line: '{name}’s star cookies are all ready. One came out wonky, so Lumi ate it right away.',
        },
        {
          icon: '❤️',
          label: 'Hearts',
          line: '{name}’s heart cookies are all ready, with an extra-big one just for Grandma.',
        },
      ],
    },
    {
      afterPage: 7,
      ask: 'How should {name} try to calm the hopping jar: pat its tummy, or sing it a lullaby?',
      options: [
        {
          icon: '🫳',
          label: 'Pat its tummy',
          line: '{name} pats the jar’s round tummy. It stops for a moment, then: “BURP!” Oops.',
        },
        {
          icon: '🎵',
          label: 'Sing a lullaby',
          line: '{name} sings a lullaby. The jar sways sleepily, then gives a giant hiccup-burp.',
        },
      ],
    },
  ],
} satisfies StarterStory;
