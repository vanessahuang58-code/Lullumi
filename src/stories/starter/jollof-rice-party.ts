import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  '“Mine is best!”',
  '{name}: “I’ll judge!”',
  'The Jollof Show!',
  'Tap, tap, tap!',
  'Rice is talking!',
  '“A PARTY!”',
  'Tap, tap, dance!',
  'Rice everywhere!',
  '“Who wins?”',
  'All mixed up!',
  '“BOTH!”',
  '“Here we go again.”',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'It’s Nana’s birthday party in Ghana! Auntie Efua made a big pot of jollof. That’s yummy red rice. “My jollof is the best!” she says.',
  '“Ha!” says Auntie Bisi. She made a pot of jollof too. “MINE is the best!” Mum sighs. “Here we go again. They always do this.”',
  '{name} picks up a big spoon and talks into it. “Welcome to the Great Jollof Show!” says {name}. “I’m the judge! I’ll pick the best one!”',
  'Auntie Efua taps her spoon on her pot. Tap, tap, tap! She does it for good luck. Which pot will {name} try first?',
  '{name} takes the lid off. There are tiny voices inside! “Is that the judge?” The rice can talk!',
  '“We don’t want to see who’s best,” says the rice. “We don’t want to fight. We want to have a PARTY!”',
  'Auntie Efua taps her spoon again. Tap, tap, tap! Now all the rice jumps out of the two pots and starts to dance!',
  'The rice dances on the plates. It dances on the table. It even dances in Uncle Yaw’s hat! Everybody dances too!',
  '“But wait,” say the aunties. “Who won? Whose jollof is the best?” The music stops. They all look at {name}.',
  '{name} looks at the rice. It all danced together, so now it’s all mixed up! Nobody can tell which rice came from which pot!',
  '“The winner is BOTH of you!” says {name}. “It’s best when it’s all together!” The aunties laugh, and they hug.',
  '“But MY dancing is the best,” says Auntie Efua. “Ha!” says Auntie Bisi. Mum sighs. “Here we go again!”',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'It’s Nana’s birthday party in the backyard in Accra, Ghana. Auntie Efua stirs her big pot. “My Ghana jollof is the best,” she says.',
  '“Ha!” says Auntie Bisi from Nigeria. “Nigerian jollof is the best!” Mum sighs. “Here we go again. They do this at every party.”',
  '{name} holds a wooden spoon like a microphone. “Welcome to the Great Jollof Show! I’m the judge!” The aunties bow and pose.',
  'Auntie Efua taps her spoon on the pot three times. Tap, tap, tap. “For luck,” she says. She always does that.',
  '{name} lifts the lid. Steam puffs up, and then come tiny voices. “Is that the judge?” The rice grains are peeking out!',
  'The grains hop up onto the rims of both pots. “We heard there’s a contest,” they say. “We don’t want a contest. We want a PARTY!”',
  'Nana claps. “Well, it IS my birthday.” Auntie Efua taps her spoon. Tap, tap, tap! And the grains jump out and dance!',
  'Rice dances on the plates. Rice dances past the fried plantain. A grain lands in sleeping Uncle Yaw’s hat. Everybody dances!',
  'Then the aunties stop. “But wait. Who is the best?” The music stops. Everyone looks at Judge {name}.',
  '{name} looks very closely at the dancing rice. They’re all mixed up together. Which grain came from which pot? Nobody can tell!',
  '“The winner is… BOTH!” says {name}. “Best together!” The aunties look at the rice. Then they laugh and hug.',
  '“Well, MY dancing is the best,” says Auntie Efua. “Ha!” says Auntie Bisi. Mum sighs. “Here we go again.” Uncle Yaw wakes up. “Did I miss anything?”',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'It’s Nana’s birthday party in the backyard in Accra, Ghana, with music, balloons and two enormous pots of jollof rice. Auntie Efua stirs hers. “My Ghana jollof is the best,” she says.',
  '“Ha!” says Auntie Bisi, who came all the way from Nigeria. “Nigerian jollof is the best!” Mum sighs. “Here we go again,” she whispers to {name}. “They do this at every single party.”',
  '{name} holds up a wooden spoon like a microphone. “Welcome to the Great Jollof Show! I am the judge!” The aunties play along. They bow, they wave, they pose like movie stars.',
  'Auntie Efua’s rice is tomato red and smells of peppers. Auntie Bisi’s is smoky from cooking over a wood fire, with a crispy bottom everyone fights over. Auntie Efua taps her spoon on the pot three times. Tap, tap, tap. “For luck.”',
  '{name} lifts the lid. Steam puffs up, and then come tiny, tiny voices. “Shh! Is that the judge?” The rice grains are peeking out! All that tapping has woken them up.',
  'The grains hop up onto the rims of both pots. “We heard there’s a contest,” they squeak. “But we don’t want a contest. Contests are boring. We want a PARTY!”',
  'Nana claps her hands. “Well, it IS my birthday.” Auntie Efua can’t help it. She taps her spoon. Tap, tap, tap! And the grains leap out of both pots and dance!',
  'Rice dances on the plates. Rice dances in a long line past the fried plantain. A grain lands in sleeping Uncle Yaw’s hat. The cousins dance, the neighbors dance, even the cat dances!',
  'Then the aunties stop. “But wait,” says Auntie Bisi. “Who is the best?” The music stops. The rice stops. Everyone turns to look at Judge {name}.',
  '{name} looks very, very closely at the rice. The grains are all mixed up together, holding hands. Which one came from which pot? Nobody can tell. Not even the aunties!',
  '“The winner is… BOTH!” says {name}. “Jollof is best together!” The aunties look at the rice. They look at each other. Then they laugh and hug, and the party goes on.',
  '“Well, MY dancing is the best,” says Auntie Efua. “Ha!” says Auntie Bisi. Mum sighs. “Here we go again.” And Uncle Yaw wakes up. “Did I miss anything?”',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'It’s Nana’s birthday party in the backyard in Accra, Ghana, with drums, balloons and two enormous pots of jollof rice. Auntie Efua stirs hers with a long spoon. “My Ghana jollof is the best,” she says.',
  '“Ha!” says Auntie Bisi, who came all the way from Nigeria in her best head wrap. “Nigerian jollof is the best!” Mum sighs. “Here we go again,” she whispers to {name}. “They do this at every single party.”',
  '{name} holds up a wooden spoon like a microphone. “Welcome to the Great Jollof Show! I am the judge!” The aunties play along. They bow, they wave, they pose like movie stars on a red carpet.',
  'Auntie Efua’s rice is tomato red and smells of peppers and onions. Auntie Bisi’s is smoky from cooking over a wood fire, with a crispy bottom everyone fights over. Auntie Efua taps her spoon on the pot three times. Tap, tap, tap. “For luck.”',
  '{name} lifts the lid. Steam puffs up, and then come tiny, tiny voices. “Shh! Is that the judge?” The rice grains are peeking out! All that tapping has woken them up, and they are wide awake.',
  'The grains hop up onto the rims of both pots, little and orange and bouncy. “We heard there’s a contest,” they squeak. “But we don’t want a contest. Contests are boring. We want a PARTY!”',
  'Nana claps her hands. “Well, it IS my birthday.” Auntie Efua can’t help herself. She taps her spoon on the pot. Tap, tap, tap! And the grains leap out of both pots and dance!',
  'Rice dances on the plates. Rice dances in a long, wiggly line past the fried plantain. A grain lands in sleeping Uncle Yaw’s hat. The cousins dance, the neighbors dance, and even the cat does a little shuffle.',
  'Then the aunties stop. “But wait,” says Auntie Bisi, hands on her hips. “Who is the best?” The music stops. The rice stops. Everyone turns to look at Judge {name}.',
  '{name} looks very, very closely at the rice. The grains are all mixed up together, holding hands in one big circle. Which one came from which pot? Nobody can tell. Not even the aunties!',
  '“The winner is… BOTH!” says {name}. “Jollof is best together!” The aunties look at the rice. They look at each other. Then they laugh and hug, and Auntie Bisi taps her spoon too. Tap, tap, tap!',
  '“Well, MY dancing is the best,” says Auntie Efua. “Ha!” says Auntie Bisi. Mum sighs. “Here we go again.” And Uncle Yaw wakes up with rice in his hat. “Did I miss anything?”',
];

/** Ages 8-9 challenging. */
const step6: PageTexts = [
  'It’s Nana’s seventieth birthday party in the backyard in Accra, Ghana, with drums, balloons and two enormous pots of jollof rice bubbling side by side. Auntie Efua stirs hers with a long wooden spoon. “My Ghana jollof is the best,” she says.',
  '“Ha!” says Auntie Bisi, who came all the way from Lagos, Nigeria, in her best head wrap. “Nigerian jollof is the best!” Mum sighs. “Here we go again,” she whispers to {name}. “They do this at every single party. Every single one.”',
  '{name} holds up a wooden spoon like a microphone. “Welcome to the Great Jollof Show! I am the judge!” The aunties play along at once. They bow, they wave, they pose like movie stars on a red carpet made of a tablecloth.',
  'Auntie Efua’s rice is tomato red and smells of peppers, onions and thyme. Auntie Bisi’s is smoky from cooking over a wood fire, with a crispy bottom layer that everyone fights over. Auntie Efua taps her spoon on the pot three times. Tap, tap, tap. “For luck.”',
  '{name} lifts the lid. Steam puffs up, and then come tiny, tiny voices. “Shh! Is that the judge?” The rice grains are peeking out! All that tapping has woken them up, and now they are wide, wide awake.',
  'The grains hop up onto the rims of both pots, little and orange and bouncy as popcorn. “We heard there’s a contest,” they squeak. “But we don’t want a contest. Contests are boring. We want a PARTY!”',
  'Nana claps her hands and laughs. “Well, it IS my birthday.” Auntie Efua can’t help herself. She taps her spoon on the pot. Tap, tap, tap! It sounds just like a drum. And the grains leap out of both pots and dance!',
  'Rice dances on the plates. Rice dances in a long, wiggly line past the fried plantain and the birthday cake. A grain lands in sleeping Uncle Yaw’s hat. The cousins dance, the neighbors dance, and even the cat does a small, embarrassed shuffle.',
  'Then the aunties stop. “But wait,” says Auntie Bisi, hands on her hips. “Who is the best?” The drums stop. The rice stops. Even the cat stops. Everyone turns to look at Judge {name}.',
  '{name} looks very, very closely at the rice. The grains are all mixed up together, holding hands in one big circle around Nana. Which one came from which pot? Nobody can tell. Not even the aunties, and they know everything!',
  '“The winner is… BOTH!” says {name}. “Jollof is best together!” The aunties look at the rice. They look at each other. Then they laugh and hug, and Auntie Bisi taps her spoon too. Tap, tap, tap! Now it sounds like two drums.',
  '“Well, MY dancing is the best,” says Auntie Efua. “Ha!” says Auntie Bisi. Mum sighs. “Here we go again.” And Uncle Yaw wakes up with three grains of rice dancing in his hat. “Did I miss anything?”',
];

export default {
  id: 'jollof-rice-party',
  title: 'The Great Jollof Rice Party',
  mood: 'daytime',
  genre: 'cultures',
  voice: 'family-talk',
  touches: ['silly-food', 'big-little-moments'],
  blurb:
    'At Nana’s birthday in Ghana, two aunties argue (again!) about whose jollof rice is best, and {name} plays judge. Then the rice wakes up, and it wants a party, not a contest.',
  lesson: 'When we stop competing, we can celebrate together.',
  artStyle:
    'Bold, joyful gouache picture-book art with chunky shapes, patterned fabrics and warm sunlight, full of movement, like a family photo that started dancing. A backyard in Accra with a mango tree, strings of balloons, plastic chairs and a long table with a printed cloth. Two huge pots: one shiny silver on a gas ring, one blackened on a wood fire with a curl of smoke. The rice grains are tiny, tomato-orange and bouncy, with dot eyes and stick arms, moving in conga lines. Auntie Efua is tall in a bright wax-print dress and always holds a long wooden spoon; Auntie Bisi is round and grand in a big, tall head wrap; Mum is calm with a deadpan look; Nana wears a birthday crown; Uncle Yaw naps in a chair under a wide hat. Palette: tomato red, plantain gold, leaf green and sky blue. Busy, loving and funny.',
  scenes: [
    'A backyard birthday party; two big pots; Auntie Efua pointing at hers proudly.',
    'Auntie Bisi with hands on hips; Mum sighing to the child.',
    'The child with a spoon microphone; both aunties posing like stars.',
    'Close-up of the two pots; Auntie Efua tapping her spoon three times.',
    'The child lifting a lid; steam and tiny rice faces peeking out.',
    'Rice grains lined up along both rims shouting “PARTY!”',
    'Nana clapping; grains leaping out of both pots as the spoon taps.',
    'Conga lines of rice past plantain and cake; a grain in sleeping Uncle Yaw’s hat.',
    'Everyone frozen, turning to look at the child.',
    'The child peering at a ring of mixed-up rice grains holding hands.',
    'The two aunties hugging and laughing, spoons raised like drumsticks.',
    'The aunties dancing a dance-off; Mum sighing; Uncle Yaw waking up confused.',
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
      ask: 'Which pot should Judge {name} open first?',
      options: [
        {
          icon: '🍅',
          label: 'Auntie Efua’s pot',
          line: '{name} reaches for Auntie Efua’s pot first.',
        },
        {
          icon: '🔥',
          label: 'Auntie Bisi’s pot',
          line: '{name} reaches for Auntie Bisi’s smoky pot first.',
        },
      ],
    },
    {
      afterPage: 9,
      ask: 'How should Judge {name} decide?',
      options: [
        {
          icon: '🔍',
          label: 'Look very closely',
          line: '{name} says, “Hmm,” and leans in close.',
        },
        {
          icon: '👂',
          label: 'Listen to the rice',
          line: '{name} leans in to listen, and then to look.',
        },
      ],
    },
  ],
} satisfies StarterStory;
