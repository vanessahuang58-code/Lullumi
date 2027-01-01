import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Grumble-rumble! Hungry wolf.',
  'Alarm! Squeak, squeak!',
  'Pillow Patrol, fluff and roll!',
  'Snacks for Quimby!',
  'Cushions! Bubbles! Wag!',
  'Ribbon? ACHOO!',
  '{name} spots a ring.',
  'A lead at night.',
  'What are stars?',
  'No, thank you.',
  'New mission!',
  'Stars! Squeak!',
  'Snacks for stars!',
  'Fluff and roll… and HOWL!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Quimby is a wolf. He lives out in the snow, and he knows all the stars. But he’s so hungry! Rumble, goes his tummy.',
  'Some pets live in a warm house with Grandma. A little bird looks out. “There’s a hungry wolf at the fence!” Squeak! goes the alarm.',
  'They’re the Pillow Patrol. They help everyone! There’s a dog, a cat and a fish named Doctor Glubbs. And {name}! They have a trolley of snacks. “Fluff and roll!”',
  'They bring him some food. “You can live with us!” says Bunsby. He’s the dog, and he’s the boss. “You’ll eat three times a day!”',
  'Quimby looks at the house. It has soft pillows, and baths, and warm toast. He wags his tail!',
  'Everyone in the patrol wears a ribbon. So Quimby puts one on. It tickles his nose. ACHOO! It lands in the fish bowl.',
  '{name} looks at Bunsby’s neck. The fur is all flat there, in a ring. How did that happen?',
  '“That’s from my collar,” says Bunsby. “Grandma puts me on a leash at night, so I can’t go past the gate.”',
  '“So you never go out to see the stars?” asks Quimby. “What are stars?” asks Bunsby. He has never seen any!',
  'Quimby gives the ribbon back. “Thank you, friends,” he says. “It’s so nice here. But I want to be free.”',
  'The fish has an idea. “Let’s help Bunsby see the stars!” So {name} asks Grandma for a very, very long leash.',
  'That night, Bunsby can walk all the way up the hill! Quimby shows him the stars. “That one looks like a bone!” Bunsby is so happy.',
  'Now they meet every Friday. The patrol brings food for Quimby. And Quimby teaches them about the stars!',
  'Quimby goes home. He’s full, and he’s free. “Pillow Patrol, fluff and roll!” they call. “And HOWL!” says Quimby. Goodnight, {name}!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'At the snowy edge of Whistlewood lives Quimby Scruffle, a skinny wolf who knows every star in the sky. GRUMBLE-RUMBLE goes his empty tummy.',
  'At Plumpton Hall, Corporal Chirpington the budgie peeks through a tiny telescope. “Hungry wolf at the fence!” SQUEAK goes the alarm duck.',
  'Roll call! Commander Bunsby the round spaniel. Duchess Snoozabel the cat. Doctor Glubbs the goldfish. And {name}! “Pillow Patrol, fluff and roll!”',
  'They roll a snack trolley to the fence. “Join the Pillow Patrol!” says Bunsby. “Three dinners a day and a velvet cushion!”',
  'Quimby tours the Hall: a mountain of cushions, the Bubble Bath Blaster, warm buttered toast. For the first time all winter, his tail wags.',
  'He tries on the patrol uniform, a big pink ribbon. It tickles his nose. ACHOO! The ribbon flies into the fishbowl. “Hey!” bubbles Doctor Glubbs.',
  '{name} notices something odd: a flat, squashed ring in Bunsby’s fluffy neck fur, like the mark a sock leaves on an ankle.',
  '“Oh, that’s from my Sparkle Collar,” says Bunsby. “Every night Grandma Plumpton clips a lead on, so I can’t wander past the gate.” Squeak.',
  '“Never past the gate? Not even to see the stars?” asks Quimby. Bunsby blinks. “What… are stars?” The whole patrol gasps.',
  'Quimby gently hands back the ribbon. “Thank you, friends. But I’d rather be hungry and free than full and tied up.”',
  'Doctor Glubbs bubbles, “New mission! Operation Starlight!” {name} has an idea: ask Grandma Plumpton for a very, very long lead.',
  'That night, on the garden hill, Quimby points over the fence. “The Big Sausage! The Little Bone!” Bunsby squeaks with joy.',
  'They make a deal. Every Friday the patrol brings a snack basket to the fence, and Quimby teaches them a new star.',
  'Quimby trots home, full and free. Bunsby watches the stars from his cushion. “Pillow Patrol, fluff and roll!” “And HOWL!” Arooo!',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'At the snowy edge of Whistlewood lives Quimby Scruffle, a long, skinny wolf with a kinked tail and a patched star-map satchel. He knows every star in the sky, but not one snack. GRUMBLE-RUMBLE!',
  'Over at Plumpton Hall, Corporal Chirpington the budgie peeks through a tiny brass telescope. “Hungry wolf at the fence! Repeat, hungry wolf!” SQUEAK, SQUEAK goes the rubber-duck alarm.',
  'Roll call! Commander Bunsby Wigglesworth, the roundest spaniel ever brushed. Duchess Snoozabel, nap expert. Doctor Glubbs, goldfish, Mission Control. And {name}, Snack Carrier! “Pillow Patrol, fluff and roll!”',
  'They roll the snack trolley right to the fence. Quimby gobbles everything in one gulp. “Who ARE you?” “Join the Pillow Patrol!” says Bunsby. “Three dinners a day, a velvet cushion, warm baths!”',
  'So Quimby squeezes through the gate for a tour. A mountain of cushions. The Bubble Bath Blaster. Warm buttered toast on a silver tray. For the first time all winter, his tail wags.',
  'He tries on the patrol uniform: a big pink ribbon tied in a bow. It tickles his nose. ACHOO! The ribbon flies straight into the fishbowl. “Excuse me!” bubbles Doctor Glubbs.',
  '{name} notices something odd while everyone laughs: a flat, squashed ring all the way around Bunsby’s fluffy neck fur, like the mark a sock leaves on an ankle.',
  '“Oh, that’s from my Sparkle Collar,” says Bunsby. “Every night they clip a lead on it, so I can’t wander. I never go past the garden gate.” His rubber duck squeaks nervously.',
  '“Never past the gate? Not even at night, to see the stars?” asks Quimby. Bunsby blinks his big brown eyes. “What… are stars?” The whole Pillow Patrol gasps.',
  'Quimby gently hands back the soggy ribbon. “Thank you, friends. Your toast is delicious. But I would rather be hungry and free under the stars than full and tied up.”',
  'Doctor Glubbs blows a bubble. “New mission! Operation Starlight!” And {name} has the best idea: ask Grandma Plumpton for the longest lead in the house, and one late night out.',
  'That night, on the garden hill, Quimby points over the fence. “That’s the Big Sausage. That’s the Little Bone. And that’s the Toast Rack.” Bunsby’s rubber duck squeaks with joy.',
  'Then they make a deal. Every Friday, the patrol rolls a snack basket to the fence, and Quimby teaches them a brand-new star. Everybody gets what they need.',
  'Quimby trots home to the woods, full and free. Bunsby watches the stars from his cushion by the window. “Pillow Patrol, fluff and roll!” From the hill comes an answer: “And HOWL!”',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'At the snowy edge of Whistlewood lives Quimby Scruffle, a long, skinny wolf with a kinked tail and a patched star-map satchel. He knows the name of every star in the sky, but he hasn’t found one snack all week. GRUMBLE-RUMBLE!',
  'Over at Plumpton Hall, Corporal Chirpington the budgie peeks through a tiny brass telescope. “Hungry wolf at the fence! Repeat, very hungry wolf!” SQUEAK, SQUEAK goes the rubber-duck alarm. Everybody scrambles.',
  'Roll call! Commander Bunsby Wigglesworth, the roundest spaniel ever brushed. Duchess Snoozabel, nap expert, with the Cushion Launcher. Doctor Glubbs, goldfish, Mission Control. And {name}, Snack Carrier! “Pillow Patrol, fluff and roll!”',
  'They roll the snack trolley right up to the fence. Quimby gobbles everything in one gulp. “Who ARE you?” “Join the Pillow Patrol!” says Bunsby. “Three dinners a day, a velvet cushion and warm bubble baths!”',
  'So Quimby squeezes through the gate for the grand tour. A mountain of cushions. The Bubble Bath Blaster. The Fluff-o-Matic brushing machine. Warm buttered toast on a silver tray. For the first time all winter, his tail wags.',
  'He tries on the patrol uniform: a big pink ribbon tied in a bow. It tickles his nose. Ah… ah… ACHOO! The ribbon flies straight into the fishbowl. “Excuse me!” bubbles Doctor Glubbs, now wearing it.',
  '{name} notices something odd while everyone is laughing: a flat, squashed ring all the way around Bunsby’s fluffy neck fur, like the mark a sock leaves on an ankle. What could make a mark like that?',
  '“Oh, that’s from my Sparkle Collar,” says Bunsby. “Every night they clip a lead on it, so I can’t wander off. I never go past the garden gate. Never ever.” His rubber duck squeaks nervously.',
  '“Never past the gate? Not even at night, to see the stars?” asks Quimby. Bunsby blinks his big brown eyes. “What… are stars?” The whole Pillow Patrol gasps. Corporal Chirpington drops the telescope.',
  'Quimby gently hands back the soggy pink ribbon. “Thank you, friends. Your toast is delicious, and your cushions are lovely. But I would rather be hungry and free under the stars than full and tied up.”',
  'Doctor Glubbs blows a big bubble. “New mission! Operation Starlight!” And {name} has the best idea of all: ask Grandma Plumpton for the longest lead in the house, and one late night out on the hill.',
  'That night, on the garden hill, Quimby points over the fence with his kinked tail. “That’s the Big Sausage. That’s the Little Bone. And that one’s the Toast Rack.” Bunsby’s rubber duck squeaks with joy.',
  'Then they make a deal, paw on paw. Every Friday, the patrol rolls a snack basket to the fence, and Quimby teaches them a brand-new star. Everybody gets what they need, and nobody gets tied up.',
  'Quimby trots home to the woods, full and free. Bunsby watches the stars from his cushion by the window. “Pillow Patrol, fluff and roll!” From the dark hill comes an answer: “And HOWL!” Arooooo!',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'At the snowy edge of Whistlewood lives Quimby Scruffle, a long, skinny wolf with a kinked tail, scruffy elbows and a patched star-map satchel. He knows the name of every star in the sky, because he spends every night counting them instead of finding food. GRUMBLE-RUMBLE!',
  'Over at grand old Plumpton Hall, Corporal Chirpington the budgie peeks through a tiny brass telescope on the windowsill. “Hungry wolf at the fence! Repeat, very hungry wolf!” SQUEAK, SQUEAK goes the rubber-duck alarm. Everybody scrambles off their cushions.',
  'Roll call! Commander Bunsby Wigglesworth, the roundest spaniel ever brushed, in a quilted vest. Duchess Snoozabel, nap expert, with the Cushion Launcher. Doctor Glubbs, goldfish, Mission Control, in a fishbowl on wheels. And {name}, Snack Carrier! “Pillow Patrol, fluff and roll!”',
  'They roll the snack trolley right up to the fence. Quimby gobbles everything in one gulp, then politely wipes his whiskers. “Who ARE you?” “Join the Pillow Patrol!” says Bunsby, wiggling all over. “Three dinners a day, a velvet cushion and warm bubble baths!”',
  'So Quimby squeezes through the gate for the grand tour. A mountain of cushions. The Bubble Bath Blaster. The Fluff-o-Matic brushing machine. Warm buttered toast on a silver tray, with jam. For the first time all winter, his skinny tail wags all by itself.',
  'He tries on the patrol uniform: a big pink ribbon tied in a floppy bow. It tickles his nose. Ah… ah… ACHOO! The ribbon flies straight into the fishbowl and lands on Doctor Glubbs. “Excuse me!” bubbles Doctor Glubbs, who secretly rather likes it.',
  '{name} notices something odd while everyone is laughing: a flat, squashed ring all the way around Bunsby’s fluffy neck fur, like the mark a sock leaves on an ankle at bedtime. What could make a mark like that, every single day?',
  '“Oh, that’s from my Sparkle Collar,” says Bunsby cheerfully. “Every night they clip a lead on it, so I can’t wander off. I never go past the garden gate. Never ever. Not once.” His rubber duck lets out a small, nervous squeak.',
  '“Never past the gate? Not even at night, to see the stars?” asks Quimby. Bunsby blinks his big brown eyes. “What… are stars?” The whole Pillow Patrol gasps at once. Corporal Chirpington drops the telescope. Duchess Snoozabel actually wakes up.',
  'Quimby gently hands back the soggy pink ribbon. “Thank you, friends. Your toast is delicious, and your cushions are the softest in the world. But I would rather be hungry and free under the stars than full and tied up every night.”',
  'Doctor Glubbs blows a big, important bubble. “New mission! Operation Starlight!” And {name} has the best idea of all: ask Grandma Plumpton for the longest lead in the whole house, and one late, late night out on the garden hill.',
  'That night, on the garden hill, Quimby points over the fence with his kinked tail. “That’s the Big Sausage. That’s the Little Bone. And that wobbly one’s the Toast Rack.” Bunsby stares and stares, and his rubber duck squeaks with pure joy.',
  'Then they make a deal, paw on paw on fin. Every Friday, the patrol rolls a snack basket to the fence, and Quimby teaches them a brand-new star. Everybody gets exactly what they need, and nobody has to be tied up to get it.',
  'Quimby trots home to the woods, full and free, his tail swishing through the snow. Bunsby watches the stars from his cushion by the window. “Pillow Patrol, fluff and roll!” From the dark hill comes an answer: “And HOWL!” Arooooo!',
];

export default {
  id: 'quimby-scruffle-and-the-pillow-patrol',
  title: 'Quimby Scruffle and the Pillow Patrol',
  mood: 'daytime',
  genre: 'fablesEnough',
  voice: 'rescue-mission',
  touches: ['rescue-team', 'kind-heroes', 'opposite-pals'],
  source: { tale: 'The Wolf and the Housedog', origin: "Aesop's Fables (Townsend no. 116)" },
  blurb:
    'The Pillow Patrol rescues a starving star-gazing wolf with toast, cushions and bubble baths. But {name} spots the funny ring in the Commander’s fur, and the rescue mission turns right around.',
  lesson: 'Being free is worth more than the comfiest cushion in the world.',
  artStyle:
    'Bold, bouncy risograph-style print in three inks (cherry pink, teal and sunflower yellow) with a little grainy texture and chunky outlines, like a comic-book rescue show. Whistlewood is a snowy pine forest under a huge starry sky; Plumpton Hall is a fat, cosy manor with round windows, a garden hill and a white picket fence between hall and woods. Quimby Scruffle is a long, very skinny grey wolf with scruffy elbows, a tail with a kink in the middle, and a patched brown satchel stitched with a star map; his ribs never show, he just looks lanky and hungry, with a loud tummy drawn as wiggly lines. Commander Bunsby Wigglesworth is an extremely round, freshly brushed caramel-and-white spaniel in a quilted teal vest with a PP badge, always holding a yellow rubber squeaky duck; under his neck fur is a flattened ring, visible from page 1 if you look. Duchess Snoozabel is a fluffy grey cat with half-closed eyes and a cushion launcher. Doctor Glubbs is an orange goldfish in a fishbowl on roller-skate wheels (wearing the pink ribbon from page 6 on). Corporal Chirpington is a green budgie with a tiny brass telescope. The child wears a patrol vest with a snack-basket badge.',
  scenes: [
    'A snowy forest edge at dusk: skinny Quimby with his star-map satchel looking up at the stars, tummy rumbling in wiggly lines.',
    'Inside Plumpton Hall: Corporal Chirpington at a brass telescope on the windowsill, the rubber-duck alarm squeaking, everyone tumbling off cushions.',
    'The roll call line-up: round Bunsby, sleepy Duchess Snoozabel with the Cushion Launcher, Doctor Glubbs in a wheeled fishbowl, the child with a snack basket.',
    'The patrol rolling a laden snack trolley to the fence; Quimby gobbling in one gulp; Bunsby wiggling with an invitation.',
    'The grand tour: a mountain of cushions, the Bubble Bath Blaster, the Fluff-o-Matic, toast on a silver tray; Quimby’s tail wagging.',
    'Quimby sneezing in a big pink ribbon; the ribbon landing on Doctor Glubbs in the fishbowl.',
    'Close-up from the child’s eye: the flat ring in Bunsby’s neck fur while everyone laughs in the background.',
    'Bunsby showing a sparkly collar and a lead hanging on a hook by the door, the garden gate beyond; the duck squeaking nervously.',
    'Everyone gasping, Corporal Chirpington dropping the telescope, Duchess Snoozabel wide awake for once.',
    'Quimby handing back the soggy ribbon at the gate, friendly, the woods and stars behind him.',
    'Doctor Glubbs blowing a mission bubble; the child talking to Grandma Plumpton, a kind old lady holding up a very long lead.',
    'Night on the garden hill: the patrol at the fence, Quimby on the other side pointing at stars shaped like a sausage, a bone and a toast rack.',
    'A paw, a paw and a fin on the fence post in a deal; a snack basket labelled FRIDAY.',
    'Quimby trotting into the snowy woods, full and free; Bunsby at the round window on his cushion, gazing at the stars.',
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
      ask: 'What should {name} load onto the snack trolley for the hungry wolf: warm porridge, or a pile of biscuits?',
      options: [
        {
          icon: '🥣',
          label: 'Warm porridge',
          line: '{name} loads up warm porridge. Clatter, clatter!',
        },
        {
          icon: '🍪',
          label: 'A pile of biscuits',
          line: '{name} loads up a pile of biscuits. Clatter, clatter!',
        },
      ],
    },
    {
      afterPage: 10,
      ask: 'What should {name} say to Quimby: “We understand,” or “We’ll miss you”?',
      options: [
        {
          icon: '🤝',
          label: 'We understand',
          line: '“We understand,” says {name}. Then Doctor Glubbs starts bubbling very fast.',
        },
        {
          icon: '💙',
          label: 'We’ll miss you',
          line: '“We’ll miss you,” says {name}. Then Doctor Glubbs starts bubbling very fast.',
        },
      ],
    },
  ],
} satisfies StarterStory;
