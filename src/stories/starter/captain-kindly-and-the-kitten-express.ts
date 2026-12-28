import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Captain Kindly! That’s {name}!',
  'Four kittens. All aboard!',
  'Choo-choo! Mew-mew!',
  'Stop! Broken bridge!',
  'Hic-toot! Hic-toot!',
  'Beavers! Hello!',
  'Gnaw, gnaw. Logs!',
  'Too heavy. Toot!',
  'Lofty lifts. Up!',
  'Slow, slow. Across!',
  'Home, home, home!',
  'Clove picks a hat.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  '{name} drives a train today! It’s called the Kitten Express. {name}’s train name is Captain Kindly.',
  'Four kittens are on the train. They are Sardine, Pepper, Toffee and Clove. The train will take them to their new homes. “All aboard!”',
  'Choo-choo! Off they go. The train is named Pennywhistle, and she can talk! The kittens sing, “Mew-mew!”',
  'Squeeeal! Stop! There’s a bridge over the river. But the bridge is broken! They can’t get across.',
  'Pennywhistle is worried. When she’s worried, she gets the hiccups! Hic-toot! Hic-toot!',
  'The toots are so loud that the beavers hear them. Up they pop out of the river! “Did somebody call us?”',
  'Beavers are good at making things from wood. Gnaw, gnaw! They bite the logs and fix the bridge.',
  'But one big log is too heavy for the beavers. Who can lift it? A crane! “Pennywhistle, toot for Lofty the crane!”',
  'Here comes Lofty with Inez, the driver. Lofty picks up the big log. Up a little. Down a little. There! It fits!',
  '{name} checks the bridge. It’s strong now. So the train goes across, very slowly. They made it!',
  'Sardine gets a new home. Pepper gets a new home. Toffee gets a new home. They’re all so happy!',
  'But where’s Clove? He’s asleep in Inez’s big hat! “I think he picked me!” laughs Inez. Now Clove has a home too.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Captain {name} Kindly straightens a shiny conductor’s hat. Today the Kitten Express takes four kittens to their brand-new homes.',
  'Ticket check! Punch, Sardine. Punch, Pepper. Punch, Toffee. Punch, Clove, who is sitting in the captain’s hat again. “All aboard, all the way home!”',
  'Choo-choo! Pennywhistle the little green engine puffs past sunflower fields. Mew-mew, sing the kittens from their basket car.',
  'Squeeeal! Pennywhistle stops just in time. The bridge over Rushwater River has a big crack and a missing beam!',
  'Pennywhistle is a worrier. When she worries, she gets the hiccups. Hic-toot! Hic-toot! Her cheeks go red.',
  'But the hiccup toots echo far down the river, and up pop the Birchbottom beavers. “Did somebody call?”',
  'Gnaw, gnaw, gnaw! The beavers chew logs, carry sticks and patch the cracks with mud. Their teeth never stop growing, so they love a chewing job.',
  'But the big middle beam is too heavy for anyone. “Pennywhistle,” says {name}, “toot again, on purpose this time! Call Lofty the crane!”',
  'Toot-toot! Lofty the crane rolls down the hill with Inez the driver. Lofty lifts the beam. “Up a bit. Down a bit. There!”',
  'Captain Kindly checks every plank and bolt. Then slowly, slowly, Pennywhistle rolls across. Not one wobble!',
  'Sardine goes to the station master. Pepper goes to the farm twins. Toffee goes to old Mrs. Abernathy, who knits tiny sweaters.',
  'And Clove? Clove hops out and curls up in Inez’s big floppy hat. “Well,” laughs Inez, “I guess this one picked me!”',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Captain {name} Kindly straightens a shiny conductor’s hat with a gold button. Today the Kitten Express has a very important job: taking four kittens to their brand-new homes.',
  'Ticket check! Punch, Sardine. Punch, Pepper. Punch, Toffee. Punch, Clove, who is sitting in the captain’s hat again, for the third time today. “All aboard, all the way home!”',
  'Choo-choo! Pennywhistle the little green engine puffs past sunflower fields and sleepy cows. Mew-mew, mew-mew, sing the kittens from their basket car.',
  'Squeeeal! Pennywhistle stops just in time. The wooden bridge over Rushwater River has a big crack in it, and the middle beam is missing!',
  'Now, Pennywhistle is a worrier. And when she worries, she gets the hiccups. Hic-toot! Hic-toot! Her round cheeks go bright red. “Oh, I’m so sorry!”',
  'But the hiccup toots bounce far down the river, from bank to bank, and up pop the Birchbottom beavers, dripping wet. “Did somebody call for help?”',
  'Gnaw, gnaw, gnaw! The beavers chew logs, carry sticks and patch the cracks with mud. A beaver’s front teeth never stop growing, so they love a good chewing job.',
  'But the big middle beam is too heavy for anyone to lift. {name} has an idea. “Pennywhistle, toot again, on purpose this time! Let’s call Lofty the crane!”',
  'Toot-toot! Lofty the yellow crane rolls down the hill with Inez the driver. Lofty swings the beam into place. “Up a bit. Down a bit. Left a bit. There!”',
  'Captain Kindly checks every plank and every bolt, twice. Then slowly, slowly, slowly, Pennywhistle rolls across the bridge. Not one wobble! Everyone cheers.',
  'At the station, Sardine goes to the station master. Pepper goes to the farm twins. Toffee goes to old Mrs. Abernathy, who has already knitted a tiny sweater.',
  'And Clove? Clove hops right off the train and curls up in Inez’s big floppy hat. “Well,” laughs Inez, “I guess this one picked me!” Hic-toot, says Pennywhistle, happily.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Captain {name} Kindly straightens a shiny conductor’s hat with a gold button on the front. Today the Kitten Express has a very important job: taking four kittens to their brand-new homes.',
  'Ticket check! Punch, Sardine. Punch, Pepper. Punch, Toffee. Punch, Clove, who is sitting in the captain’s hat again, for the third time today. “All aboard, all the way home!”',
  'Choo-choo! Pennywhistle the little green engine puffs past sunflower fields and sleepy cows, her round face smiling. Mew-mew, mew-mew, sing the kittens from their basket car.',
  'Squeeeal! Pennywhistle’s brakes screech, and she stops just in time. The wooden bridge over Rushwater River has a big crack in it, and the middle beam is missing!',
  'Now, Pennywhistle is a worrier. And when she worries, she gets the hiccups. Hic-toot! Hic-toot! Hic-toot! Her round cheeks go bright red. “Oh dear, I’m so sorry! I can’t stop!”',
  'But the hiccup toots bounce far down the river, from bank to bank, and up pop the Birchbottom beavers, dripping wet and very curious. “Did somebody call for help?”',
  'Gnaw, gnaw, gnaw! The beavers chew logs, carry sticks and patch the cracks with mud. A beaver’s front teeth never stop growing, so they love a good, long chewing job.',
  'But the big middle beam is far too heavy for anyone to lift. {name} has an idea. “Pennywhistle, your toots called the beavers! Toot again, on purpose this time! Let’s call Lofty the crane!”',
  'Toot-toot! Lofty the yellow crane rolls down the hill with Inez the driver waving. Lofty swings the beam gently into place. “Up a bit. Down a bit. Left a bit. There!”',
  'Captain Kindly checks every plank and every bolt, twice, because that’s what good captains do. Then slowly, slowly, slowly, Pennywhistle rolls across the bridge. Not one wobble! Everyone cheers.',
  'At Gooseberry Station, Sardine goes to the station master, who needs a mouse-catcher. Pepper goes to the farm twins. Toffee goes to old Mrs. Abernathy, who has already knitted a tiny sweater.',
  'And Clove? Clove hops right off the train and curls up in Inez’s big floppy hat. “Well,” laughs Inez, “I guess this one picked me!” And Pennywhistle gives one happy little hic-toot.',
];

/** Ages 8-9 challenging. */
const step6: PageTexts = [
  'Captain {name} Kindly straightens a shiny conductor’s hat with a gold button on the front and checks the big pocket watch. Today the Kitten Express has a very important job: taking four kittens to their brand-new homes.',
  'Ticket check! Punch, Sardine. Punch, Pepper. Punch, Toffee. Punch, Clove, who is sitting in the captain’s hat again, for the third time today, looking very pleased about it. “All aboard, all the way home!”',
  'Choo-choo! Pennywhistle the little green engine puffs past sunflower fields and sleepy brown cows, her round face smiling at everyone she passes. Mew-mew, mew-mew, sing the kittens from their basket car.',
  'Squeeeal! Pennywhistle’s brakes screech, and she stops just in time. The old wooden bridge over Rushwater River has a big crack running across it, and the middle beam has washed away completely!',
  'Now, Pennywhistle is a worrier. And when she worries, she gets the hiccups. Hic-toot! Hic-toot! Hic-toot! Her round cheeks go bright red. “Oh dear, I’m so sorry! I can’t stop, and it’s so embarrassing!”',
  'But the hiccup toots bounce far down the river, from bank to bank to bank, and up pop the Birchbottom beavers, dripping wet and very curious. “Did somebody call for help? We heard a very unusual whistle.”',
  'Gnaw, gnaw, gnaw! The beavers chew logs, carry sticks and patch the cracks with mud, smoothing it flat with their paws. A beaver’s front teeth never stop growing, so they love a good, long chewing job.',
  'But the big middle beam is far too heavy for anyone to lift, even all the beavers together. {name} has an idea. “Pennywhistle, your toots called the beavers! Toot again, on purpose this time! Let’s call Lofty the crane!”',
  'Toot-toot! Lofty the yellow crane rolls down the hill with Inez the driver waving from the cab. Lofty swings the beam gently into place while everyone calls out, “Up a bit. Down a bit. Left a bit. There!”',
  'Captain Kindly checks every plank and every bolt, twice, because that’s what careful captains do. Then slowly, slowly, slowly, Pennywhistle rolls across the bridge, holding her breath. Not one wobble! The beavers cheer and slap their tails.',
  'At Gooseberry Station, Sardine goes to the station master, who needs a mouse-catcher. Pepper goes to the farm twins, who argue about who gets to hold her first. Toffee goes to old Mrs. Abernathy, who has already knitted a tiny sweater.',
  'And Clove? Clove hops right off the train and curls up in Inez’s big floppy hat as if it’s been waiting for her. “Well,” laughs Inez, “I guess this one picked me!” And Pennywhistle gives one happy little hic-toot, just for fun.',
];

export default {
  id: 'captain-kindly-and-the-kitten-express',
  title: 'Captain Kindly and the Stuck Kitten Express',
  mood: 'daytime',
  genre: 'heroes',
  voice: 'rescue-mission',
  touches: ['kind-heroes', 'vehicles-with-faces'],
  blurb:
    '{name} is Captain Kindly, conductor of the Kitten Express, taking four kittens to new homes, until the train reaches a broken bridge and a worried little engine gets the hiccups.',
  lesson: 'Even the things we feel silly about can help.',
  artStyle:
    'Cheerful, rounded storybook art in crayon and soft gouache on creamy paper, like a well-loved train book: rolling green hills, sunflower fields, a rushing blue river with a wooden trestle bridge, a little station with bunting called Gooseberry Station. Pennywhistle is a small green steam engine with a round, rosy face and big worried eyebrows, puffing curly white steam; the kittens ride in a wicker basket car: Sardine (silver tabby), Pepper (black with white socks), Toffee (golden), Clove (tiny tortoiseshell, usually in a hat). {name} wears a navy conductor’s cap with a gold button. The Birchbottom beavers are plump and brown with flat tails; Lofty is a friendly yellow crane with a smiling cab; Inez the driver wears a huge floppy straw hat. Warm, bouncy, full of steam puffs.',
  scenes: [
    '{name} in a conductor’s cap beside Pennywhistle, a small green engine with a face.',
    'Ticket punching four kittens; Clove sitting in the captain’s hat.',
    'The train puffing past sunflower fields; kittens singing in a basket car.',
    'The train stopping at a cracked bridge with a missing beam.',
    'Pennywhistle red-cheeked, hiccupping puffs of steam.',
    'Beavers popping up out of the river, dripping and curious.',
    'Beavers chewing logs and patching the bridge with mud.',
    '{name} pointing up the hill as Pennywhistle toots on purpose.',
    'Lofty the yellow crane lowering the big beam into place.',
    'The train rolling slowly across the mended bridge; beavers cheering.',
    'Kittens meeting families at Gooseberry Station.',
    'Clove curled up in Inez’s big floppy hat; Pennywhistle smiling.',
  ],
  text: {
    '2-3': { simple: step1, harder: step2, challenging: step3 },
    '4-5': { simple: step2, harder: step3, challenging: step4 },
    '6-7': { simple: step3, harder: step4, challenging: step5 },
    '8-9': { simple: step4, harder: step5, challenging: step6 },
  },
  choices: [
    {
      afterPage: 2,
      ask: 'What should {name} give the kittens for the trip: a ball of yarn, or a cozy blanket?',
      options: [
        {
          icon: '🧶',
          label: 'A ball of yarn',
          line: '{name} gives the kittens a ball of yarn. Pat, pat!',
        },
        {
          icon: '🛏️',
          label: 'A cozy blanket',
          line: '{name} tucks a cozy blanket round the kittens.',
        },
      ],
    },
    {
      afterPage: 7,
      ask: 'How should {name} help the beavers: carry sticks, or pat down mud?',
      options: [
        {
          icon: '🪵',
          label: 'Carry sticks',
          line: '{name} carries sticks, one by one, to the beavers.',
        },
        {
          icon: '🤲',
          label: 'Pat down mud',
          line: '{name} pats down mud, smooth and flat.',
        },
      ],
    },
  ],
} satisfies StarterStory;
