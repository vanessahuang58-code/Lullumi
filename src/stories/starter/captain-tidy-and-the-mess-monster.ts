import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Toys everywhere! Messy!',
  'Wobble, wobble… a Mess Monster!',
  'Roll, roll! It grabs more mess.',
  'Big as a bus! Uh-oh!',
  '{name} is Captain Tidy!',
  'Luna blocks. Roll, roll. Giggle!',
  '“No… home,” says the monster.',
  'Give everything a home!',
  'Socks here! Blocks there!',
  'Smaller… smaller… a teddy!',
  'All tidy! Hooray!',
  'Oops, Lumi! Again!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  '{name}’s room is very messy. There are socks on the lamp and blocks all over the floor.',
  'One night, the mess starts to move. All the socks and toys stick together and stand up. It’s a Mess Monster!',
  'The Mess Monster rolls out the door. It picks up everything it sees, and everything sticks to it.',
  'It gets bigger and bigger. Soon it’s as big as a bus! It rolls down the street and picks up bikes.',
  '“We need a superhero!” says Lumi the fox. So {name} puts on a cape. Now {name} is Captain Tidy!',
  'Luna the wolf pup tries to stop the monster. But it just rolls around her and laughs. “Hee hee! Mess!”',
  '{name} listens. The monster is saying something in a sad voice. “No… home.” Its toys don’t know where to go!',
  '{name} has an idea. “All these things are lost. Let’s put each one back in its own home!”',
  'So everyone helps to clean up. Socks go in the drawer. Blocks go in the box. Books go on the shelf.',
  'Each time they put something away, the monster gets smaller. At last there’s only one thing left. It’s a teddy bear!',
  'The teddy bear’s home is on {name}’s bed. Now the room is clean, and nothing is lost. Hooray!',
  'Then Lumi turns around. Oops! Lumi’s big tail knocks down the blocks. “Captain Tidy, we need you again!”',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  '{name}’s room is very, very messy. There are socks on the lamp, blocks on the floor and crayons in the slippers.',
  'One night, the mess starts to wobble. Then it stands up! It’s a big, lumpy Mess Monster made of toys and socks. “MESSSS!”',
  'It rolls out the door, picking up more mess as it goes: laundry, cereal boxes and the dog’s ball.',
  'Soon the Mess Monster is as big as a bus, rolling down the street and picking up bikes and bins!',
  'Lumi the fox and Nova the cat rush over. “This is a job for a superhero!” So {name} puts on a pillowcase cape and becomes Captain Tidy!',
  'Luna the wolf pup tries to stop it. But the monster just rolls around her, giggling. “Hee hee! Mess!”',
  '{name} listens closely. The monster is whispering something sad. “Lost… no… home.” It doesn’t want to be a monster at all.',
  'Captain Tidy has an idea. “All these things just need homes! Let’s give every single thing a home!”',
  'So everyone plays the tidy game. Socks race to the drawer. Blocks hop into the bin. Books march back to the shelf.',
  'The Mess Monster gets smaller and smaller, until only one thing is left: a little teddy bear with a happy face.',
  'Teddy’s home is on {name}’s bed. Now the room is tidy, the street is tidy, and the dog has his ball back. Hooray!',
  'Then Lumi spins around, and swish! A fluffy tail knocks over the block tower. “Captain Tidy,” says Nova, “we need you again!”',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  '{name}’s room is very, very messy. There are socks on the lamp, blocks all over the floor, crayons in the slippers and a sandwich crust under the bed. Nobody knows how long it’s been there.',
  'One night, the mess starts to wobble. Then it starts to wiggle. Then it stands up! It’s a big, lumpy Mess Monster made of toys and socks, with two buttons for eyes. “MESSSS!”',
  'It rolls right out of the bedroom door, picking up more mess as it goes: a pile of laundry, three cereal boxes, a hairbrush and the dog’s favorite squeaky ball.',
  'Soon the Mess Monster is as big as a bus, rolling down the street and scooping up bikes, rubbish bins and a garden gnome. “MESSSS!” Everyone hides behind their curtains.',
  'Lumi the fox and Nova the cat come running. “This is a job for a superhero!” So {name} ties a pillowcase on like a cape, puts a bucket on like a helmet, and becomes Captain Tidy!',
  'Luna the wolf pup stands in front of the monster to stop it. But it just rolls round and round her, giggling. “Hee hee hee! Mess, mess, mess!”',
  'Then {name} does something nobody else thought of. {name} listens. The monster is whispering something very sad. “Lost… lost… no home.” It doesn’t want to be a monster at all.',
  'Captain Tidy has an idea. “All these things are just lost! They need homes. Let’s give every single thing a home, and make it a game!”',
  'So everyone plays the Great Tidy Game. Lumi sorts the socks into pairs. Nova times the block race. Luna carries the heavy bikes. And the books march back to the shelf, one, two, one, two.',
  'With every toy that goes home, the Mess Monster gets smaller and smaller and smaller, until only one thing is left in the middle of the street: a little teddy bear with a happy stitched smile.',
  'Teddy’s home is on {name}’s bed, right next to the pillow. Now the bedroom is tidy, the street is tidy, the gnome is back in his garden, and the dog has his squeaky ball back. Hooray!',
  'Then Lumi spins around to see, and swish! A fluffy tail knocks the whole block tower over with a crash. Everyone laughs. “Captain Tidy,” says Nova, “we need you again!”',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  '{name}’s room is very, very messy. There are socks on the lamp, blocks all over the floor, crayons in the slippers and a sandwich crust under the bed. Nobody knows how long it’s been there, and nobody wants to find out.',
  'One night, the mess starts to wobble. Then it starts to wiggle. Then it stands up! It’s a big, lumpy Mess Monster made of toys and socks, with two odd buttons for eyes. “MESSSS!”',
  'It rolls right out of the bedroom door, picking up more mess as it goes: a pile of laundry, three cereal boxes, a hairbrush, a rubber duck and the dog’s favorite squeaky ball.',
  'Soon the Mess Monster is as big as a bus, rolling down the street and scooping up bikes, rubbish bins and a garden gnome. “MESSSS!” Everyone in the street hides behind their curtains.',
  'Lumi the fox and Nova the cat come running. “This is a job for a superhero!” So {name} ties a pillowcase on like a cape, pops a bucket on like a helmet, and becomes Captain Tidy!',
  'Luna the wolf pup stands bravely in front of the monster to stop it. But it just rolls round and round and round her, giggling. “Hee hee hee! Mess, mess, mess!”',
  'Then {name} does something nobody else thought of. {name} listens, very carefully. The monster is whispering something very sad. “Lost… lost… no home.” It doesn’t want to be a monster at all.',
  'Captain Tidy has an idea. “All these things are just lost! They need homes. Let’s give every single thing a home, and let’s make it a game, so it’s fun!”',
  'So everyone plays the Great Tidy Game. Lumi sorts the socks into matching pairs. Nova times the block race with her stopwatch. Luna carries the heavy bikes. And the books march back to the shelf, one, two, one, two.',
  'With every toy that goes home, the Mess Monster gets smaller and smaller and smaller, until only one thing is left in the middle of the street: a little teddy bear with a happy stitched smile and one floppy ear.',
  'Teddy’s home is on {name}’s bed, right next to the pillow. Now the bedroom is tidy, the street is tidy, the gnome is back in his garden, and the dog has his squeaky ball back. Hooray for Captain Tidy!',
  'Then Lumi spins around to admire it all, and swish! A big fluffy tail knocks the whole block tower over with a crash. Everyone bursts out laughing. “Captain Tidy,” says Nova, “we need you again!”',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  '{name}’s room is very, very messy. There are socks on the lamp, blocks all over the floor, crayons in the slippers and a sandwich crust under the bed. Nobody knows how long it’s been there, and honestly, nobody wants to find out.',
  'One night, the mess starts to wobble. Then it starts to wiggle. Then it stands up! It’s a big, lumpy Mess Monster made of toys and socks, with two odd buttons for eyes and a jump rope for a tail. “MESSSS!”',
  'It rolls right out of the bedroom door, picking up more mess as it goes: a pile of laundry, three cereal boxes, a hairbrush, a rubber duck and the dog’s favorite squeaky ball, still squeaking.',
  'Soon the Mess Monster is as big as a bus, rolling down the street and scooping up bikes, rubbish bins and a very startled garden gnome. “MESSSS!” Everyone in the street hides behind their curtains.',
  'Lumi the fox and Nova the cat come running. “This is a job for a superhero!” So {name} ties a pillowcase on like a cape, pops a bucket on like a helmet, and becomes Captain Tidy, defender of neat rooms everywhere!',
  'Luna the wolf pup stands bravely in front of the monster to stop it. But it just rolls round and round and round her, giggling, until she’s dizzy. “Hee hee hee! Mess, mess, mess!”',
  'Then {name} does something nobody else thought of. {name} listens, very carefully. The monster is whispering something very sad. “Lost… lost… no home.” It doesn’t want to be a monster at all. It’s just a big pile of lost things.',
  'Captain Tidy has an idea. “All these things are just lost! They need homes. Let’s give every single thing a home, and let’s make it a game, so it’s actually fun!”',
  'So everyone plays the Great Tidy Game. Lumi sorts the socks into matching pairs. Nova times the block race with her stopwatch. Luna carries the heavy bikes. And the books march back to the shelf in a line, one, two, one, two.',
  'With every toy that goes home, the Mess Monster gets smaller and smaller and smaller, until only one thing is left in the middle of the street: a little teddy bear with a happy stitched smile and one floppy ear.',
  'Teddy’s home is on {name}’s bed, right next to the pillow, where teddies belong. Now the bedroom is tidy, the street is tidy, the gnome is back in his garden, and the dog has his squeaky ball back. Hooray for Captain Tidy!',
  'Then Lumi spins around to admire it all, and swish! A big fluffy tail knocks the whole block tower over with a tremendous crash. Everyone bursts out laughing. “Captain Tidy,” says Nova, “we need you again!”',
];

export default {
  id: 'captain-tidy-and-the-mess-monster',
  title: 'Captain Tidy and the Mess Monster',
  mood: 'daytime',
  genre: 'heroes',
  blurb:
    'The mess in {name}’s room comes alive as a giggling Mess Monster and rolls off through town, so {name} becomes Captain Tidy to find out what it really wants.',
  lesson:
    'Listening can solve big problems, and tidying up is easier when you make it a game together.',
  artStyle:
    'Bright, bold comic-book picture art in glowing gouache with a hint of galaxy sparkle: a messy kid’s bedroom, a big lumpy friendly Mess Monster made of socks, blocks, laundry and toys with odd button eyes, a cozy street of round houses at dusk, a pillowcase cape and bucket helmet, motion lines, silly and joyful, never scary. Lumi is a small orange fox with a softly glowing tail; Nova a fluffy grey cat with a stopwatch; Luna a small grey wolf pup with a glowing gold star on her head. The child is Captain Tidy.',
  scenes: [
    'A very messy bedroom: socks on the lamp, blocks on the floor, crayons in slippers.',
    'The mess standing up as a lumpy Mess Monster with button eyes.',
    'The Mess Monster rolling out of the door, scooping up laundry, cereal boxes and a squeaky ball.',
    'The monster as big as a bus rolling down the street with bikes and a gnome stuck in it; neighbors hiding.',
    'The child in a pillowcase cape and bucket helmet as Captain Tidy, with Lumi and Nova.',
    'Luna standing in the way while the monster rolls around her, giggling.',
    'The child listening closely; the monster looking sad.',
    'Captain Tidy with an idea, pointing at drawers, bins and shelves.',
    'Everyone playing the tidy game: Lumi pairing socks, Nova with a stopwatch, Luna carrying bikes, books marching.',
    'The monster shrinking to a small teddy bear in the middle of the street.',
    'Teddy on the child’s bed; a tidy room and tidy street; the dog with its ball.',
    'Lumi’s tail knocking over the block tower; everyone laughing.',
  ],
  text: {
    '2-3': { simple: step1, harder: step2, challenging: step3 },
    '4-5': { simple: step2, harder: step3, challenging: step4 },
    '6-7': { simple: step3, harder: step4, challenging: step5 },
    '8-9': { simple: step4, harder: step5, challenging: step6 },
  },
  choices: [
    {
      afterPage: 5,
      ask: 'What should Captain {name} shout before saving the day: “Tidy up, power up!” or “A home for everything!”?',
      options: [
        {
          icon: '⚡',
          label: '“Tidy up, power up!”',
          line: '“Tidy up, POWER UP!” shouts Captain {name}, cape flapping.',
        },
        {
          icon: '🏠',
          label: '“A home for everything!”',
          line: '“A home for EVERYTHING!” shouts Captain {name}, cape flapping.',
        },
      ],
    },
    {
      afterPage: 8,
      ask: 'Which tidy race should {name} start first: the sock race, or the block race?',
      options: [
        {
          icon: '🧦',
          label: 'Sock race',
          line: '“Ready, steady, SOCKS!” calls {name}, and the race begins.',
        },
        {
          icon: '🧱',
          label: 'Block race',
          line: '“Ready, steady, BLOCKS!” calls {name}, and the race begins.',
        },
      ],
    },
  ],
} satisfies StarterStory;
