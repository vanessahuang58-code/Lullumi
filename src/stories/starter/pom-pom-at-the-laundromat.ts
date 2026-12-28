import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Heave, {name}! Wiggle?',
  'Ding-a-ling! Washers!',
  'Whirl, whirl! Ooooh!',
  'Boing! Flop. Oops.',
  'A stripy sock! Hello!',
  'Bubbles! Pop, pop!',
  'Scoop! Into the dryer…',
  'Where’s Pom-Pom?',
  'Round, round… wave!',
  'STOP! Ding! FLUFF!',
  'Ha ha! Socks stuck!',
  'Every lost sock!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'It’s laundry day! {name} has a big bag of dirty clothes. That’s funny. The bag is wiggling! What’s in there?',
  'They go to the laundromat. It’s a place with lots of big washing machines. Each one has a round window.',
  'Out of the bag pops Pom-Pom, the little fuzzy ball! Pom-Pom loves socks. Pom-Pom came along to be with them! Ooooh!',
  'Boing! Pom-Pom lands on a table. Mr. Ferdinand folds his towels to look like swans. Oops! One swan falls over.',
  'Pom-Pom looks in the washing machine. A red sock goes round and round. It looks like it’s waving! Pom-Pom waves back.',
  'Uh-oh! There’s too much soap! Bubbles come out all over the floor. Pom-Pom bounces in them. Pop, pop, pop!',
  'The clothes are clean. {name} puts them all in the dryer. But Pom-Pom is in there too, hugging the red sock! {name} doesn’t know!',
  '{name} looks under the chairs. {name} looks in the baskets. Where’s Pom-Pom?',
  'Then {name} looks in the dryer window. A sock goes round and round. And somebody fuzzy waves!',
  '“Stop!” says {name}. Mr. Ferdinand opens the door. Out comes Pom-Pom! The warm air made Pom-Pom twice as fluffy!',
  'There are socks stuck all over Pom-Pom! Everybody laughs. Even Mr. Ferdinand!',
  'At home, {name} looks under the bed. There’s Pom-Pom’s little nest. It’s made of all the socks that {name} ever lost!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'It’s laundry day! {name} heaves the big laundry bag down Wilma Street. Hmm. The bag is wiggling. And humming.',
  'Ding-a-ling! The Bubble Bucket Laundromat has rows and rows of washing machines, each with a round glass window.',
  'Out of the bag pops Pom-Pom, hugging one of {name}’s socks. Pom-Pom loves socks. Whirl, whirl go the machines. Ooooh!',
  'Boing! Pom-Pom lands on the folding table. Mr. Ferdinand folds towels into swans. One swan flops. Oops.',
  'Inside the washer, a red stripy sock swirls round and round, as if it’s waving. Pom-Pom waves back. A new friend!',
  'Uh-oh. Too much soap. Bubbles foam out of the door! Pom-Pom bounces through the suds. Pop, pop, POP!',
  'Washing’s done. {name} scoops everything into the dryer. But Pom-Pom is hidden in the bundle, hugging the stripy sock! Click.',
  '{name} looks under the chairs, in the baskets, behind the soap. No Pom-Pom! Where could Pom-Pom be?',
  'Then {name} spots it, going round and round in the dryer window: a stripy sock… and a fuzzy wave. Uh-oh!',
  '“Stop!” calls {name}. Mr. Ferdinand opens the door at once. Out tumbles Pom-Pom, warm and twice as fluffy. FLUFF!',
  'And socks cling all over Pom-Pom, stuck on tight! Everybody laughs. Mr. Ferdinand folds a towel into a Pom-Pom.',
  'At home, {name} finds Pom-Pom’s secret nest under the bed. It’s made of every sock that ever went missing!',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'It’s laundry day! {name} heaves the big laundry bag out of the door and down Wilma Street. Bump, bump, bump. Hmm. The bag is wiggling. And humming a little song.',
  'Ding-a-ling! The door of the Bubble Bucket Laundromat jingles. Inside are rows and rows of washing machines, each with a round glass window, like a wall of portholes.',
  'Out of the bag pops Pom-Pom, hugging one of {name}’s socks. Pom-Pom loves socks more than anything. Whirl, whirl, whirl go the machines. Pom-Pom’s eyes go round too. Ooooh!',
  'Boing! Pom-Pom lands on the folding table. Mr. Ferdinand, who runs the laundromat, folds every towel into a swan. Boing! One swan flops flat. Mr. Ferdinand blinks. Oops.',
  'Inside the washer, a red stripy sock swirls round and round, round and round, flapping as if it’s waving. Pom-Pom presses up against the glass and waves back. A new friend!',
  'Uh-oh. Somebody used too much soap. Bubbles foam out of the machine door and across the floor! Pom-Pom bounces through the suds like a fuzzy frog. Pop, pop, POP!',
  'The washing is done. {name} scoops the whole damp bundle into the dryer. But Pom-Pom is hidden in the middle of it, hugging the stripy sock tight! Click. Tumble, tumble.',
  '{name} looks under the chairs, in the baskets, behind the soap boxes, even in the lost-and-found. No Pom-Pom anywhere! Where could Pom-Pom be?',
  'Then {name} spots something going round and round in the dryer window: a pair of pants, a stripy sock, and… a fuzzy wave. Pom-Pom is in there!',
  '“Stop, please!” calls {name}. Mr. Ferdinand stops the dryer at once and opens the door. Out tumbles Pom-Pom, warm, soft, and twice as fluffy as before. FLUFF!',
  'And the socks! All the socks cling to Pom-Pom’s fur, stuck on tight! Everybody laughs. Mr. Ferdinand folds one last towel into a perfect, fluffy Pom-Pom.',
  'That night, {name} finds Pom-Pom’s secret nest under the bed. It’s made of socks: every single sock that ever went missing! And on top, a red stripy one.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'It’s laundry day! {name} heaves the big laundry bag out of the door and down Wilma Street. Bump, bump, bump. Hmm. The bag is wiggling. And it seems to be humming a small, happy song.',
  'Ding-a-ling! The door of the Bubble Bucket Laundromat jingles. Inside are rows and rows of washing machines, each with a round glass window, like a wall of portholes on a ship.',
  'Out of the bag pops Pom-Pom, hugging one of {name}’s socks. Pom-Pom loves socks more than anything in the world. Whirl, whirl, whirl go the machines. Pom-Pom’s eyes go round too. Ooooh!',
  'Boing! Pom-Pom lands on the folding table. Mr. Ferdinand, who runs the laundromat, folds every single towel into a swan. Boing! One swan flops flat. Mr. Ferdinand blinks, very slowly. Oops.',
  'Inside the washer, a red stripy sock swirls round and round, round and round, flapping its toe as if it’s waving. Pom-Pom presses up against the warm glass and waves back. A new best friend!',
  'Uh-oh. Somebody used far too much soap. Bubbles foam out of the machine door and spread across the floor! Pom-Pom bounces through the suds like a fuzzy frog. Pop, pop, POP!',
  'The washing is done. {name} scoops the whole damp bundle into the dryer. Nobody sees that Pom-Pom is hidden in the middle of it, hugging the stripy sock as tight as can be! Click. Tumble, tumble.',
  '{name} looks under the chairs, in the baskets, behind the soap boxes, even inside the lost-and-found bin. No Pom-Pom anywhere! Where in the whole wide laundromat could Pom-Pom be?',
  'Then {name} spots something going round and round in the dryer window: a pair of pants, a stripy sock, and… a fuzzy wave. Pom-Pom is in there, waving!',
  '“Stop, please!” calls {name}. Mr. Ferdinand stops the dryer at once and opens the door. Out tumbles Pom-Pom, warm, soft, and twice as fluffy as before, like a dandelion clock. FLUFF!',
  'And the socks! All the warm socks cling to Pom-Pom’s fur, stuck on tight! Everybody laughs. Mr. Ferdinand laughs so hard he has to sit down. Then he folds a towel into a perfect, fluffy Pom-Pom.',
  'That night, {name} finds Pom-Pom’s secret nest under the bed. It’s made of socks: every single sock that ever went missing from {name}’s house! And right on top, snuggled in, is a red stripy one.',
];

/** Ages 8-9 challenging. */
const step6: PageTexts = [
  'It’s laundry day! {name} heaves the big, lumpy laundry bag out of the front door and down Wilma Street. Bump, bump, bump. Hmm. The bag is wiggling. And it seems to be humming a small, happy song all by itself.',
  'Ding-a-ling! The door of the Bubble Bucket Laundromat jingles. Inside, it smells of warm soap. There are rows and rows of washing machines, each with a round glass window, like a wall of portholes on a ship.',
  'Out of the bag pops Pom-Pom, hugging one of {name}’s socks. Pom-Pom loves socks more than anything else in the whole world. Whirl, whirl, whirl go the machines. Pom-Pom’s eyes go round and round too. Ooooh!',
  'Boing! Pom-Pom lands on the folding table. Mr. Ferdinand, who runs the laundromat, folds every single towel into a swan, because he can. Boing! One swan flops flat. Mr. Ferdinand blinks, very slowly. Oops.',
  'Inside the washer, a red stripy sock swirls round and round, round and round, flapping its toe as if it’s waving hello. Pom-Pom presses up against the warm glass and waves back with both tiny feet. A new best friend!',
  'Uh-oh. Somebody used far, far too much soap. Bubbles foam out of the machine door and spread across the whole floor! Pom-Pom bounces through the suds like a fuzzy frog in a pond. Pop, pop, POP! Pop-pop-pop!',
  'The washing is done. {name} scoops the whole damp bundle into the dryer, just like always. Nobody sees that Pom-Pom is hidden right in the middle of it, hugging the stripy sock as tight as can be! Click. Tumble, tumble.',
  '{name} looks under the chairs, in the baskets, behind the soap boxes, even inside the lost-and-found bin, which has one mitten and a trumpet in it. No Pom-Pom anywhere! Where in the whole wide laundromat could Pom-Pom be?',
  'Then {name} spots something going round and round in the dryer window: a pair of pants, a stripy sock, and… a fuzzy wave. Pom-Pom is riding round with the sock, waving!',
  '“Stop, please!” calls {name}. Mr. Ferdinand stops the dryer at once and swings open the door. Out tumbles Pom-Pom, warm, soft, and twice as fluffy as before, like a dandelion clock on a breezy day. FLUFF! Twice as BIG, too!',
  'And the socks! All the warm socks cling to Pom-Pom’s fur, stuck on tight, like a sock coat! Everybody laughs. Mr. Ferdinand laughs so hard he has to sit down. Then he folds one last towel into a perfect, fluffy Pom-Pom.',
  'That night, {name} finds Pom-Pom’s secret nest under the bed. It’s made of socks: every single sock that ever went missing from {name}’s house, in every color! And right on top, snuggled in and fast asleep, is a red stripy one.',
];

export default {
  id: 'pom-pom-at-the-laundromat',
  title: 'Pom-Pom at the Laundromat',
  mood: 'daytime',
  genre: 'funny',
  voice: 'mischief',
  touches: ['cheeky-and-patient'],
  blurb:
    'Pom-Pom sneaks into {name}’s laundry bag and discovers the laundromat: whirling machines, a waving stripy sock, a sea of bubbles and a very fluffy ride in the dryer.',
  lesson: 'Always check before you shut a door on the laundry, and keep an eye on curious friends.',
  artStyle:
    'Retro, cheerful picture-book art in flat cut-paper shapes and pastel risograph colors (mint, bubblegum pink, butter yellow, sky blue) with soft speckled texture: a corner laundromat with a striped awning on a city street, rows of round-windowed washers and dryers like portholes, plastic chairs, a folding table stacked with towels folded into swans, soap boxes, a lost-and-found bin with a mitten and a trumpet, and big drifts of round white suds. Pom-Pom is a round, fuzzy, lime-and-lemon ball with big shiny eyes and tiny feet, who comes out of the dryer twice as big and covered in clinging socks. Mr. Ferdinand is a tall, calm man with a neat gray mustache and a bow tie. Gentle slapstick, warm and funny, nothing scary: the short dryer ride is stopped right away, and from then on everyone checks the laundry for Pom-Pom.',
  scenes: [
    'The child dragging a wiggling laundry bag down a city street.',
    'A bright laundromat with rows of round machine windows.',
    'Pom-Pom popping out of the bag hugging a sock, eyes spinning.',
    'Pom-Pom landing on a towel swan; Mr. Ferdinand blinking.',
    'A red stripy sock swirling in a washer window; Pom-Pom waving.',
    'Foamy bubbles spilling across the floor; Pom-Pom bouncing in suds.',
    'The child scooping a damp bundle into the dryer; a fuzzy tuft and a stripy sock peeking out.',
    'The child searching under chairs and in the lost-and-found bin.',
    'Through the dryer window: pants, a stripy sock and a waving Pom-Pom; the child calling stop.',
    'An enormous fluffy Pom-Pom bouncing out of the dryer.',
    'Pom-Pom covered in clinging socks; Mr. Ferdinand laughing.',
    'A secret nest of lost socks under the bed, the stripy sock on top.',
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
      ask: 'Which washing machine should {name} pick: the one with the blue door, or the red door?',
      options: [
        {
          icon: '🔵',
          label: 'Blue door',
          line: '{name} picks the machine with the blue door. Clunk!',
        },
        {
          icon: '🔴',
          label: 'Red door',
          line: '{name} picks the machine with the red door. Clunk!',
        },
      ],
    },
    {
      afterPage: 7,
      ask: 'Pom-Pom is gone! Where should {name} look first: under the chairs, or in the baskets?',
      options: [
        {
          icon: '🪑',
          label: 'Under the chairs',
          line: '{name} crawls under every chair. Just a button.',
        },
        {
          icon: '🧺',
          label: 'In the baskets',
          line: '{name} digs through every basket. Just a towel.',
        },
      ],
    },
  ],
} satisfies StarterStory;
