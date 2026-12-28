import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Boing! Ooooh?',
  'Brrr! Mmmph.',
  'POP! Eek!',
  'Whirr! Wheee!',
  'Sniff, sniff…',
  'Ah… ah… AH-CHOO! POOF!',
  'Fweeeee!',
  '{name}! Uh-oh.',
  'Swish! Boing! Dance!',
  'Sweep, spin, wiggle!',
  'Clean! Ta-da!',
  'Ah… choo. Poof.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Boing! Pom-Pom is a small, fuzzy ball who can bounce. Today Pom-Pom bounces into {name}’s kitchen. Ooooh! What are all these things?',
  'Pom-Pom opens the fridge. Brrr! It’s so cold in there! The things in this kitchen can talk. “Close my door!” says the fridge.',
  'Next is the toaster. Tick, tick, tick… POP! Up jumps the toast! Pom-Pom is so surprised that Pom-Pom jumps too. Eek!',
  'Next is the mixer. Whirr, whirr! It spins round and round. So Pom-Pom spins round and round too. Wheee!',
  'Next is a big paper bag. Soft white flour is inside. Sniff, sniff. It gets in Pom-Pom’s nose. That tickles!',
  'Ah… ah… AH-CHOO! The big sneeze blows the flour out of the bag. POOF! Now the whole kitchen is white!',
  'The kettle is so surprised that it whistles. Fweeeee! The fridge won’t even look!',
  '{name} walks in. The kitchen is all white! Pom-Pom is all white too! Uh-oh. Is {name} mad?',
  'No! {name} starts to dance and clean at the same time! So Pom-Pom dances too. Swish, swish! Boing, boing!',
  'Sweep and spin! Wipe and wiggle! The mixer hums a song for them. Cleaning up is fun!',
  'Ta-da! The kitchen is clean again! Even the grumpy fridge smiles a little.',
  'But look! There’s a tiny bit of flour on Pom-Pom’s nose. Ah… choo! Poof! Everyone laughs.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Boing! Boing! A small fuzzy ball called Pom-Pom bounces into {name}’s kitchen. Pom-Pom has never seen a kitchen. Ooooh?',
  'Pom-Pom tugs open the big fridge. Brrr! Frosty fur! The fridge grumbles, “Mmmph. Close. The. Door.”',
  'Pom-Pom hops onto the counter. Tick, tick, tick… POP! Up jumps the toast. Up jumps Pom-Pom, even higher. Eek!',
  'Whirr, whirr, WHIRR! The mixer’s beaters spin round and round. Pom-Pom spins round and round too. Wheee! Dizzy!',
  'Next, a big paper bag. Pom-Pom peeks inside. Soft white dust. Sniff, sniff. It tickles Pom-Pom’s nose…',
  'Ah… ah… AH-CHOO! POOF! A big white cloud fills the kitchen. Flour on the floor, flour on the walls, flour on the cat.',
  'The kettle is so shocked it whistles. Fweeeee! The toaster hides behind the bread bin. The fridge shuts its eyes.',
  '{name} walks in. Everything is white. In the middle sits a white Pom-Pom, very, very still. Uh-oh.',
  'Swish, swish! Pom-Pom peeks. {name} is dancing! Boing, boing! Pom-Pom dances too. A clean-up dance!',
  'Sweep and spin! Wipe and wiggle! Hop and mop! The mixer hums the beat, and the kettle toots along.',
  'Ta-da! The kitchen is clean again. The toaster comes out. Even grumpy Fridge opens a crack to peek and smile.',
  'But one tiny speck of flour is left, right on the end of Pom-Pom’s nose. Ah… ah… choo. Poof! Everyone laughs.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Boing! Boing! A small fuzzy ball called Pom-Pom bounces through the window into {name}’s kitchen. Pom-Pom has never seen a kitchen before. Ooooh? Everything is shiny and new.',
  'Pom-Pom tugs open the big humming fridge. Brrr! A puff of cold air, and frosty fur! The fridge grumbles in a low voice, “Mmmph. Close. The. Door. Please.”',
  'Pom-Pom hops up onto the counter. Something is going tick, tick, tick… POP! Up jumps the toast. Up jumps Pom-Pom, even higher, right into the fruit bowl. Eek!',
  'Whirr, whirr, WHIRR! The mixer’s beaters spin round and round, round and round. Pom-Pom spins round and round too, faster and faster. Wheee! Dizzy, dizzy, dizzy!',
  'Next, Pom-Pom finds a big paper bag. Inside is soft white dust, like snow. Pom-Pom leans in close. Sniff, sniff. Uh-oh. It tickles Pom-Pom’s nose…',
  'Ah… ah… ah… AH-CHOO! POOF! A big white cloud fills the kitchen. Flour on the floor, flour on the walls, flour on the cat, who is not pleased about it.',
  'The kettle is so shocked it whistles all by itself. Fweeeee! The toaster hides behind the bread bin. The grumpy fridge squeezes its eyes shut and hums louder.',
  '{name} walks in. Everything is white, like a snowy day indoors. In the middle sits one small, white Pom-Pom, very, very still, pretending to be a snowball. Uh-oh.',
  'Swish, swish! Pom-Pom peeks with one eye. {name} isn’t cross. {name} is dancing! Boing, boing! Pom-Pom bounces up and dances too. It’s a clean-up dance!',
  'Sweep and spin! Wipe and wiggle! Hop and mop! The mixer hums the beat, whirr-whirr, and the kettle toots along. Even the cat taps one paw, just a little.',
  'Ta-da! The kitchen is clean again. The toaster comes out from behind the bread bin. And grumpy Fridge opens its door just a crack, to peek, and smiles a frosty smile.',
  'But one tiny speck of flour is left, right on the very end of Pom-Pom’s nose. Ah… ah… choo. Poof! A teeny cloud. And everybody, even Fridge, laughs.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Boing! Boing! A small fuzzy ball called Pom-Pom bounces through the open window into {name}’s kitchen. Pom-Pom has never seen a kitchen before. Ooooh? Everything is shiny and new and asking to be touched.',
  'Pom-Pom tugs open the big humming fridge. Brrr! A puff of cold air, and suddenly Pom-Pom has frosty fur! The fridge grumbles in a low, rumbly voice, “Mmmph. Close. The. Door. Please.”',
  'Pom-Pom hops up onto the counter. Something there is going tick, tick, tick… POP! Up jumps the toast. Up jumps Pom-Pom, even higher, and lands right in the fruit bowl. Eek! Hello, banana.',
  'Whirr, whirr, WHIRR! The mixer’s beaters spin round and round, round and round. Pom-Pom spins round and round beside them, faster and faster, and faster still. Wheee! Dizzy, dizzy, dizzy!',
  'Next, Pom-Pom wobbles over to a big paper bag. Inside is soft white dust, as fine as snow. Pom-Pom leans in close, closer, closer. Sniff, sniff. Uh-oh. It tickles Pom-Pom’s nose…',
  'Ah… ah… ah… AH-CHOO! POOF! A huge white cloud fills the kitchen. Flour on the floor, flour on the walls, flour on the cat, who sits very still and is not pleased about it at all.',
  'The kettle is so shocked it whistles all by itself. Fweeeee! The toaster hides behind the bread bin. And the grumpy old fridge squeezes its eyes shut and hums louder, pretending nothing happened.',
  '{name} walks in. Everything is white, like a snowy day indoors. In the very middle sits one small, white Pom-Pom, very, very still, pretending as hard as possible to be a snowball. Uh-oh.',
  'Swish, swish! Pom-Pom peeks with one eye. {name} isn’t cross at all. {name} is dancing! Boing, boing! Pom-Pom bounces up and dances too, puffing little clouds. It’s a clean-up dance!',
  'Sweep and spin! Wipe and wiggle! Hop and mop! The mixer hums the beat, whirr-whirr, and the kettle toots along, fwee-fwee. Even the cat taps one paw, just a little, when nobody is looking.',
  'Ta-da! The kitchen is clean again, cleaner than before. The toaster tiptoes out from behind the bread bin. And grumpy Fridge opens its door just a crack, to peek, and smiles a small, frosty smile.',
  'But one tiny speck of flour is left, right on the very end of Pom-Pom’s nose. Ah… ah… choo. Poof! A teeny-tiny cloud. And everybody, even grumpy Fridge, laughs until the magnets rattle.',
];

/** Ages 8-9 challenging. */
const step6: PageTexts = [
  'Boing! Boing! A small fuzzy ball called Pom-Pom bounces through the open window into {name}’s kitchen. Pom-Pom has never, ever seen a kitchen before. Ooooh? Everything is shiny and new and practically asking to be poked, opened and tried.',
  'Pom-Pom tugs open the big humming fridge. Brrr! A puff of cold air, and suddenly Pom-Pom has frosty fur and a frosty face! The fridge grumbles in a low, rumbly voice, “Mmmph. Close. The. Door. Please. You’re letting the cold out.”',
  'Pom-Pom hops up onto the counter. Something up there is going tick, tick, tick, like a tiny clock… POP! Up jumps the toast. Up jumps Pom-Pom, even higher, and lands right in the fruit bowl. Eek! Hello, banana.',
  'Whirr, whirr, WHIRR! The mixer’s beaters spin round and round, round and round. Pom-Pom spins round and round beside them, faster and faster, and then faster still. Wheee! Dizzy, dizzy, dizzy! The ceiling is now the floor.',
  'Next, Pom-Pom wobbles over to a big paper bag that says FLOUR. Inside is soft white dust, as fine as snow. Pom-Pom leans in close, closer, closer still. Sniff, sniff. Uh-oh. Something tickles Pom-Pom’s nose…',
  'Ah… ah… ah… AH-CHOO! POOF! A huge white cloud fills the whole kitchen. Flour on the floor, flour on the walls, flour on the curtains and flour on the cat, who sits very still and is not pleased about it at all.',
  'The kettle is so shocked it whistles all by itself. Fweeeee! The toaster hides behind the bread bin. And the grumpy old fridge squeezes its eyes shut and hums louder and louder, pretending very hard that nothing happened.',
  '{name} walks in. Everything is white, like a snowy day indoors. In the very middle sits one small, white Pom-Pom, very, very still, pretending as hard as possible to be a snowball. A snowball with two worried eyes. Uh-oh.',
  'Swish, swish! Pom-Pom peeks with one eye. {name} isn’t cross at all. {name} is dancing! Boing, boing! Pom-Pom bounces up and dances too, puffing little white clouds with every hop. It’s a clean-up dance!',
  'Sweep and spin! Wipe and wiggle! Hop and mop! The mixer hums the beat, whirr-whirr, and the kettle toots along, fwee-fwee. Even the cat taps one floury paw, just a little, when it thinks nobody is looking.',
  'Ta-da! The kitchen is clean again, cleaner than it has been in years. The toaster tiptoes out from behind the bread bin. And grumpy Fridge opens its door just a crack, to peek, and smiles a small, frosty smile.',
  'But one tiny speck of flour is left, right on the very end of Pom-Pom’s nose. Ah… ah… choo. Poof! A teeny-tiny cloud, the size of a sneeze. And everybody, even grumpy old Fridge, laughs until the magnets rattle.',
];

export default {
  id: 'pom-pom-explores-the-kitchen',
  title: 'Pom-Pom Explores the Kitchen',
  mood: 'daytime',
  genre: 'funny',
  voice: 'mischief',
  touches: ['cheeky-and-patient', 'objects-with-feelings'],
  blurb:
    'Pom-Pom, a small fuzzy ball of curiosity, bounces into {name}’s kitchen for the very first time. Brrr, POP, whirr… AH-CHOO! Almost no words, lots of sounds, and a clean-up dance.',
  lesson:
    'When someone makes a mess while learning, a kind laugh and helping hands go further than a scolding.',
  artStyle:
    'Bold, clean, squishy picture-book art like soft 3D clay rendered in flat bright color, with lots of white space and giant hand-drawn sound words (BOING, POP, WHIRR, AH-CHOO) that bounce across the page: a cheerful kitchen with mint-green cupboards, a tall humming fridge with sleepy grumpy eyes and fruit magnets, a chrome toaster with a startled face, a stand mixer with giddy eyes, a round red kettle with a whistle mouth, a big paper flour bag and a fat orange cat. Pom-Pom is a round, fuzzy, lime-and-lemon ball about the size of an orange, with two big shiny eyes, tiny feet and a tuft on top, and turns completely white after the flour sneeze. Funny, bright and gentle, slapstick without anyone getting hurt.',
  scenes: [
    'Pom-Pom bouncing through a kitchen window, eyes wide.',
    'Pom-Pom frosted with cold at the open fridge; the fridge grumbling.',
    'Toast and Pom-Pom both popping into the air; Pom-Pom landing in the fruit bowl.',
    'Pom-Pom spinning dizzily beside the whirring mixer.',
    'Pom-Pom peering into a big paper flour bag, nose twitching.',
    'An enormous white POOF cloud; flour on the cat.',
    'The kettle whistling, the toaster hiding, the fridge squeezing its eyes shut.',
    'The child in the doorway; a white snowball-Pom-Pom frozen in the middle.',
    'The child dancing with a broom; Pom-Pom bouncing up to join.',
    'A sweeping, mopping dance party; the mixer and kettle keeping the beat.',
    'A clean kitchen; the fridge peeking out with a frosty smile.',
    'A tiny poof of a sneeze from Pom-Pom’s nose; everyone laughing.',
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
      ask: 'Brrr! How should Pom-Pom warm up, {name}: in an oven mitt, or a tea towel?',
      options: [
        {
          icon: '🧤',
          label: 'Puffy oven mitt',
          line: 'Pom-Pom snuggles into a puffy oven mitt. Ahh, warm!',
        },
        {
          icon: '🧺',
          label: 'Stripy tea towel',
          line: 'Pom-Pom rolls up in a stripy tea towel. Ahh, warm!',
        },
      ],
    },
    {
      afterPage: 8,
      ask: 'What should {name} grab for the big clean-up: a broom, or a big yellow sponge?',
      options: [
        {
          icon: '🧹',
          label: 'A broom',
          line: '{name} grabs a broom and turns the music up.',
        },
        {
          icon: '🧽',
          label: 'A big sponge',
          line: '{name} grabs a big yellow sponge and turns the music up.',
        },
      ],
    },
  ],
} satisfies StarterStory;
