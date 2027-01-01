import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Bong! Good morning!',
  'Grey clouds. Hmph!',
  'Hmph! Hmph! HMPH!',
  'Luna has one too.',
  '{name} and Luna: la + awoo!',
  'Pink! Up it goes!',
  'More friends sing!',
  'Up the tower!',
  'La, la, LA! Pink!',
  'BUMMM. Uh-oh.',
  'It wants to sing!',
  'Bum, bum, la! Bong!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Everyone in this town likes to hum. Luna the star pup hums, too, but her hum is very low. Every day at noon, the big clock goes BONG!',
  'One day, little grey clouds float into town. They sit on people’s heads! They make people feel grumpy. “Hmph!” These clouds are called grumbles.',
  'Who has a grumble? The baker does! Who has a grumble? The bus driver does! Stomp, stomp! Hmph!',
  'Oh no! Now Luna has one, too! It sits on her head, right between her ears. “Grrr,” says Luna.',
  '{name} sings to the grumble. “La!” But it’s still grey. Luna sings to it. “Awoo!” It’s still grey. So they try singing together.',
  '“La-awoo!” The grumble turns pink, and it floats away! Now Luna is happy. Grumbles go away when people sing together!',
  'The baker sings with them. Now his grumble is gone! The bus driver sings, too, and her grumble is gone! More and more people sing. Now they’re a band!',
  'But there are so many grumbles in town! So the band climbs up to the top of the clock tower. Now everyone in town will hear them.',
  'One, two, three, sing! Everyone sings together. All over town, the grumbles turn pink and float away!',
  'But one grumble doesn’t go away. It’s as big as a bus! “BUMMM!” it says. Everyone stops singing.',
  '{name} listens to it. “That isn’t a grumpy sound. It’s singing! It has a very low voice, like Luna. Come and sing with us!”',
  'So the big cloud sings with them. “Bum, bum, bum!” It sounds so good! And at noon, the big clock sings, too. BONG!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'In Twinkletown, everybody hums. The baker hums. The bus driver hums. Luna hums too, always a bit too low. At noon, the clock tower goes BONG!',
  'One morning, little grey clouds float in, as small as teacups. Each one sits on somebody’s head and says, “Hmph.” Anyone with a cloud on top feels grumpy.',
  'Who’s got a grumble? (The baker does!) Who’s got a grumble? (The bus driver does!) Stomp, stomp, hmph!',
  'Then {name} looks at Luna the star pup. A little grey grumble is sitting right between her ears. Luna growls a tiny growl.',
  '{name} sings one note, “La!” It stays grey. Luna howls her low, wonky “Awoo!” Still grey. So they try both at once.',
  '“La-awoo!” The grumble turns pink as a strawberry and floats away. Luna’s wonky note was just right! Two notes together, light as a feather! Singing together is what chases grumbles away.',
  'Now the baker sings with them, and the bus driver, and the ducks. Every new friend makes the band bigger.',
  'There are too many grumbles to catch one by one. So the band climbs the clock tower, all the way up! From up there, the whole town can hear.',
  'Ready? Everybody sings a different note, all together. Clap, clap! Grumbles turn pink all over town and float away!',
  'But one grumble does not move. It is as big as a bus, and it rumbles, “BUMMM.” Freeze! Everybody stops.',
  '{name} listens very hard. That’s not a grumble. That’s a low, low note! “Come and sing with us!” calls {name}.',
  'The big cloud sings, “Bum, bum, bum!” Now the band has a bass voice. And at noon, the clock goes BONG!',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'In Twinkletown, everybody hums. The baker hums over her buns. The bus driver, Mr. Okafor, hums at the red lights. Luna the star pup hums too, always a little lower than everyone, which makes her ears go pink. At noon: BONG!',
  'One Tuesday morning, little grey clouds float in over the rooftops, each as small as a teacup. Each one sits on somebody’s head and says, very quietly, “Hmph.”',
  'Who’s got a grumble? (The baker does!) Who’s got a grumble? (Mr. Okafor does!) The buns are burnt, the bus honks crossly, and even the ducks quack “Hmph!” Stomp, stomp!',
  'Then {name} looks at Luna the star pup. A little grey grumble is sitting right between her ears, and Luna growls a tiny growl at a butterfly. That’s not like Luna at all.',
  '{name} sings one note, “La!” The grumble stays grey. Luna howls her low, wonky “Awoo!” Still grey. {name} has an idea. “Let’s sing both at the very same time.”',
  '“La-awoo!” The two notes fit together like a hug. The grumble turns pink as a strawberry and floats up, up and away. Luna’s low note was exactly right! Two notes together, light as a feather!',
  'They sing for the baker. Pink! They sing for Mr. Okafor. Pink! Then the baker sings along, and Mr. Okafor, and the ducks. Every new friend makes the band bigger.',
  'But there are hundreds of grumbles, far too many to catch one by one. “We need to be up high, where the whole town can hear,” says {name}. Up the clock tower!',
  'Ready? Everybody sings a different note, all together. La! Awoo! Quack! Honk! Clap, clap! All over town, grumbles turn pink and float away like bubblegum balloons.',
  'But one grumble does not move. It is as big as a bus and as grey as a rainy Monday. It rumbles, “BUMMM.” Freeze! The whole band stops still.',
  '{name} listens very, very hard. That’s not a grumble. That’s a low, low note, and it is a little bit lonely. “You don’t want to go away,” says {name}. “You want to sing!”',
  'The big cloud sings, “Bum, bum, bum!” and turns the softest pink of all. Now the band has a bass voice. And every day at noon, the clock goes BONG and everybody hums.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'In Twinkletown, everybody hums. The baker hums over her cinnamon buns. The bus driver, Mr. Okafor, hums at every red light. Luna the star pup hums too, always a little lower than everybody else, which makes her ears go pink. At noon, the clock tower sings out: BONG!',
  'One Tuesday morning, little grey clouds float in over the chimneys, each one as small as a teacup. Each one settles on somebody’s head like a tiny hat and says, very quietly, “Hmph.”',
  'Who’s got a grumble? (The baker does!) Who’s got a grumble? (Mr. Okafor does!) The buns are burnt, the bus honks crossly, and even the ducks in the fountain quack, “Hmph!” Stomp, stomp, hmph!',
  'Then {name} looks at Luna the star pup. A little grey grumble is sitting right between her ears, and Luna growls a tiny growl at a butterfly. That is not like Luna at all, not one bit.',
  '{name} sings one note, nice and clear: “La!” The grumble stays grey. Luna howls her low, wonky note: “Awoo!” Still grey. Then {name} has an idea. “Let’s try singing both at the very same time.”',
  '“La-awoo!” The two different notes fit together like a hug. The grumble blushes pink as a strawberry and floats up, up and away. Luna’s low, wonky note was exactly what the song needed! Two notes together, light as a feather!',
  'They sing for the baker. Pink! They sing for Mr. Okafor. Pink! Then the baker sings along, and Mr. Okafor, and the fountain ducks. Every friend they help joins in, so the band gets bigger and bigger.',
  'But there are hundreds of grumbles, far too many to catch one at a time. “We need to be up high, where the whole town can hear us,” says {name}. So the band climbs the clock tower, ninety-nine steps!',
  'Ready? Everybody sings a different note, all together. La! Awoo! Quack! Honk! Clap, clap! All over Twinkletown, grumbles turn pink and float away like a sky full of bubblegum balloons.',
  'But one grumble does not move. It is as big as a bus and as grey as a rainy Monday, and it hangs right over the clock. It rumbles, “BUMMM.” Freeze! The whole band stops still and stares.',
  '{name} listens very, very hard. That’s not a grumble at all. That’s a low, low note, and it sounds a little bit lonely. “You don’t want to go away,” says {name} gently. “You want to sing with us!”',
  'The big cloud sings, “Bum, bum, bum!” and turns the softest pink of all. Now the band has a bass voice. Every day at noon, the clock goes BONG, the cloud goes BUM, and the whole town hums along.',
];

/** Ages 8-9 challenging. */
const step6: PageTexts = [
  'In Twinkletown, everybody hums. The baker hums over her cinnamon buns. The bus driver, Mr. Okafor, hums at every red light. The window cleaner hums up her ladder. Luna the star pup hums too, always a little lower than everybody else, which makes her ears go pink. And at noon, the old clock tower bell sings out across the rooftops: BONG!',
  'One Tuesday morning, little grey clouds float in over the chimneys, each one as small as a teacup. Each one settles on somebody’s head like a tiny, drizzly hat and says, very quietly and very crossly, “Hmph.”',
  'Who’s got a grumble? (The baker does!) Who’s got a grumble? (Mr. Okafor does!) The buns are burnt, the bus honks crossly, the window cleaner drops her sponge, and even the ducks in the fountain quack, “Hmph!” Stomp, stomp, hmph!',
  'Then {name} looks at Luna the star pup. A little grey grumble is sitting right between her ears, and Luna growls a tiny growl at a butterfly. That is not like Luna at all, not one single bit. Luna loves butterflies.',
  '{name} sings one note, nice and clear: “La!” The grumble stays grey. Luna howls her low, wonky note: “Awoo!” Still grey, and now a little drizzly. Then {name} has an idea. “What if we sing both our notes at the very same time?”',
  '“La-awoo!” The two different notes fit together like a hug, and that is called harmony. The grumble blushes pink as a strawberry and floats up, up and away. Luna’s low, wonky note was exactly what the song needed! Two notes together, light as a feather!',
  'They sing for the baker. Pink! They sing for Mr. Okafor. Pink! Then the baker sings along on a wooden spoon, and Mr. Okafor toots his bus horn in tune, and the fountain ducks quack the high part. The band grows and grows.',
  'But there are hundreds of grumbles, far too many to catch one at a time. “We need to be up high, where the whole town can hear us,” says {name}. So the band climbs the clock tower, all ninety-nine twisty steps, puffing and humming.',
  'Ready? Everybody sings a different note, all together. La! Awoo! Quack! Honk! Clap, clap! All over Twinkletown, the grumbles turn pink, one after another, and float away like a sky full of bubblegum balloons. People wave goodbye to them.',
  'But one grumble does not move. It is as big as a bus and as grey as a rainy Monday, and it hangs right over the clock face. It rumbles, deep and slow, “BUMMM.” Freeze! The whole band stops still and stares.',
  '{name} listens very, very hard, the way you listen for a sound far away. That’s not a grumble at all. That’s a low, low note, and it sounds a little bit lonely. “You don’t want to go away,” says {name} gently. “You want to sing with us!”',
  'The big cloud sings, “Bum, bum, bum!” and turns the softest pink of all. Now the band has a bass voice, the lowest in town. Every day at noon, the clock goes BONG, the cloud goes BUM, and the whole of Twinkletown hums along.',
];

export default {
  id: 'song-that-chased-away-the-grumbles',
  title: 'The Song That Chased Away the Grumbles',
  mood: 'daytime',
  genre: 'magic',
  voice: 'sing-along',
  touches: ['star-on-stage', 'feelings-as-colors'],
  blurb:
    'Little grey grumble clouds settle on every head in Twinkletown. {name} and Luna discover that two notes sung together turn a grumble pink, so the whole town climbs the clock tower to sing.',
  lesson: 'Grumpy feelings get lighter when we share them and sing together.',
  artStyle:
    'Soft, rounded watercolor and colored-pencil art with lots of white space, like a cheerful songbook: a hilly little town of crooked pastel houses, a bakery with cinnamon buns in the window, a round green town bus, a stone fountain with ducks, and a tall clock tower with a brass bell and ninety-nine twisty steps. Grumbles are small, soft grey clouds with sulky little faces that sit on heads like hats; happy ones turn strawberry pink and float up like balloons. The biggest grumble is a huge, gentle grey cloud with a deep, sleepy face. Luna is a small grey wolf pup with a glowing gold star on her head. Warm, musical, gently funny, never scary.',
  scenes: [
    'A pastel town waking up, people humming, the clock tower at noon.',
    'Teacup-sized grey clouds settling on heads like little hats.',
    'Burnt buns, a cross green bus and grumpy ducks in the fountain.',
    'Luna with a grey grumble between her ears, growling at a butterfly.',
    'The child singing one note, Luna howling another.',
    'A grumble turning pink and floating away over Luna’s head.',
    'The baker, the bus driver and the ducks joining the growing band.',
    'The band climbing the twisty steps of the clock tower.',
    'Everyone singing from the tower; pink clouds floating over town.',
    'One bus-sized grey cloud hanging over the clock face.',
    'The child listening hard, inviting the big cloud to sing.',
    'The big pink cloud singing bass over the tower at noon.',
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
      ask: 'Whose grumble should {name} and Luna sing away next?',
      options: [
        {
          icon: '🥐',
          label: 'The baker’s',
          line: '{name} and Luna tiptoe into the bakery, humming.',
        },
        {
          icon: '🚌',
          label: 'The bus driver’s',
          line: '{name} and Luna hop onto the green bus, humming.',
        },
      ],
    },
    {
      afterPage: 7,
      ask: 'What should {name} hand out to the new band members?',
      options: [
        {
          icon: '🥄',
          label: 'Wooden spoons',
          line: '{name} hands everyone a wooden spoon for tapping the beat.',
        },
        {
          icon: '🔔',
          label: 'Little bells',
          line: '{name} hands everyone a little bell for ringing the beat.',
        },
      ],
    },
  ],
} satisfies StarterStory;
