import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'A shell! A party card!',
  'Bubble helmets! Splash!',
  'Hi, Coral! Hi, Pearl!',
  'Snacks! Sparkly nails!',
  'Squish! Sponge pillows!',
  'Lights out. Shh.',
  'SNOOORE! Who is that?',
  'A big sleepy whale!',
  'Tickle? Louder!',
  '“Roll over!” says {name}.',
  'Shh. Pearl sleeps.',
  'Bye, Coral! See you!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'A pink shell washes up at {name}’s feet. Inside is a card: “Come to my sleepover! Love, Coral the mermaid.”',
  '{name}, Dream and Nova blow into the shell. Bubble helmets grow on their heads! Down they dive.',
  'Coral waves from her shell house. Her little sister Pearl waves too. “Welcome!”',
  'They eat seaweed popcorn. They paint their nails with sea glitter. Nova paints her claws!',
  'They have a pillow fight with soft sea sponges. Squish! Jellyfish nightlights glow pink and blue.',
  'Then it’s story time, and lights out. Everyone snuggles into clam-shell beds.',
  'SNOOORE! The whole shell house shakes! Little Pearl cries. “I can’t sleep!”',
  'They swim outside. It’s old Barnaby the whale, asleep on his back, snoring loudly!',
  'They try seaweed earmuffs. No. They tickle him with a feather. He snores louder!',
  '{name} remembers Grandpa. “When Grandpa rolls on his side, he stops snoring!” Everyone pushes. Heave! Barnaby rolls over. Quiet!',
  'Back inside, Pearl is fast asleep. Everyone snuggles down under the jellyfish lights.',
  'In the morning, Barnaby sings a sorry song. Coral gives {name} a pearl. “Come back soon!”',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'A pink shell washes up at {name}’s feet on the beach. Inside is a tiny rolled-up card: “Please come to my sleepover tonight! Love, Coral the mermaid.”',
  '{name}, Dream and Nova take turns blowing into the shell. Shimmering bubble helmets grow around their heads! “Cats don’t like water,” grumbles Nova. Down they dive.',
  'Coral waves from her pink shell house on the sea floor. Her little sister Pearl waves too, and three baby seahorses wiggle hello. “Welcome to the sleepover!”',
  'First, snacks: seaweed popcorn and sweet kelp cookies. Then everyone paints their nails with sea glitter. Nova paints her claws silver and is secretly very pleased.',
  'Then they have a pillow fight with big, soft sea sponges. Squish, squish! Then they put on pajamas, and the jellyfish nightlights glow pink and blue.',
  'Then it’s story time, and lights out. Everyone snuggles into a clam-shell bed with a seaweed blanket. Shh. Goodnight.',
  'But then… SNOOORE! The whole shell house shakes, and bubbles fly everywhere. Little Pearl starts to cry. “It’s too loud! I can’t sleep!”',
  'They all swim outside to find out who is snoring. It’s old Barnaby the whale, fast asleep on his back on the sand, with his mouth wide open.',
  'They try making seaweed earmuffs. Still loud. They tickle him with a feather. He giggles in his sleep and snores even louder! SNOOORE!',
  '{name} remembers something. “When Grandpa sleeps on his back, he snores. When he rolls onto his side, he stops!” Everyone pushes together. Heave! Barnaby rolls over. Quiet!',
  'Back inside, little Pearl is already fast asleep. Everyone snuggles back into bed under the glowing jellyfish lights, and the sea goes still and sleepy.',
  'In the morning, Barnaby sings a soft whale song to say sorry. Coral gives {name} a shiny pearl. “Come back next week!” “Maybe,” says Nova, smiling.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'A pink swirly shell washes up at {name}’s feet on the beach. Inside is a tiny rolled-up card tied with seaweed: “Please come to my sleepover tonight! Love, your friend Coral the mermaid.”',
  '{name}, Dream and Nova take turns blowing into the shell. Shimmering bubble helmets grow around their heads, so they can breathe underwater! “Cats don’t like water,” grumbles Nova. Down, down they dive.',
  'Coral waves from her pink shell house on the sea floor, her tail shining turquoise. Her little sister Pearl waves too, and three baby seahorses wiggle hello. “Welcome to my sleepover!”',
  'First, snacks: seaweed popcorn, sweet kelp cookies and bubbly sea-berry juice. Then everyone paints their nails with sea glitter. Nova paints her claws silver and is secretly very pleased.',
  'Then they have a giggly pillow fight with big, soft sea sponges. Squish, squish, SQUISH! Then they put on silky pajamas, and the jellyfish nightlights float up and glow pink and blue.',
  'Then it’s story time, and lights out. Everyone snuggles into a clam-shell bed with a soft seaweed blanket, and Coral sings a little mermaid song. Shh. Goodnight.',
  'But then… SNOOORE! The whole shell house shakes, and bubbles fly everywhere. The jellyfish wobble. Little Pearl sits up and starts to cry. “It’s too loud! I can’t sleep!”',
  'They all swim outside to find out who is snoring. It’s old Barnaby the whale, fast asleep on his back on the sandy sea floor, with his great big mouth wide open.',
  'First they make him seaweed earmuffs. Still loud. Then they tickle his nose with a feather. He giggles in his sleep and snores even louder! SNOOORE! The seahorses spin around.',
  '{name} remembers something about Grandpa. “When Grandpa sleeps on his back, he snores. When he rolls onto his side, he stops!” Everyone pushes together. One, two, three, heave! Barnaby rolls over. Quiet!',
  'Back inside, little Pearl is already fast asleep, sucking her thumb. Everyone snuggles back into bed under the glowing jellyfish lights, and the whole sea goes still and sleepy.',
  'In the morning, Barnaby sings a soft whale song to say sorry for the noise. Coral gives {name} a shiny pearl to keep. “Come back next week!” “Maybe,” says Nova, smiling.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'A pink swirly shell washes up at {name}’s feet on the beach. Inside is a tiny rolled-up card tied with a ribbon of seaweed: “Please come to my sleepover tonight! Love, your friend Coral the mermaid.”',
  '{name}, Dream and Nova take turns blowing into the shell. Shimmering bubble helmets grow around their heads, so they can breathe underwater! “Cats don’t like water,” grumbles Nova, but she goes anyway. Down, down they dive.',
  'Coral waves from her pink shell house on the sea floor, her tail shining turquoise. Her little sister Pearl waves too, and three baby seahorses wiggle hello. “Welcome, welcome to my sleepover!”',
  'First, snacks: seaweed popcorn, sweet kelp cookies and bubbly sea-berry juice. Then everyone paints their nails with sea glitter. Nova paints her claws silver and is secretly very, very pleased.',
  'Then they have a giggly pillow fight with big, soft sea sponges. Squish, squish, SQUISH! Then they put on silky pajamas, and the jellyfish nightlights float up to the ceiling and glow pink and blue.',
  'Then it’s story time, and lights out. Everyone snuggles into a clam-shell bed with a soft seaweed blanket, and Coral sings a little mermaid lullaby. Shh. Goodnight.',
  'But then… SNOOORE! The whole shell house shakes, and bubbles fly everywhere. The jellyfish wobble. Little Pearl sits up in bed and starts to cry. “It’s too loud! I can’t sleep!”',
  'They all swim outside to find out who is snoring. It’s old Barnaby the whale, fast asleep on his back on the sandy sea floor, with his great big mouth wide open and his flippers in the air.',
  'First they make him seaweed earmuffs. Still loud. Then they tickle his nose with a feather. He giggles in his sleep and snores even louder! SNOOORE! The poor seahorses spin around and around.',
  '{name} remembers something about Grandpa. “When Grandpa sleeps on his back, he snores like a train. When he rolls onto his side, he stops!” Everyone pushes together. One, two, three, heave! Barnaby rolls over. Quiet!',
  'Back inside, little Pearl is already fast asleep, sucking her thumb. Everyone snuggles back into bed under the glowing jellyfish lights, and the whole sea goes still and sleepy and soft.',
  'In the morning, Barnaby sings a soft whale song to say sorry for all the noise. Coral gives {name} a shiny pearl to keep. “Come back next week!” “Maybe,” says Nova, admiring her silver claws.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'A pink swirly shell washes up at {name}’s feet on the beach. Inside is a tiny rolled-up card tied with a ribbon of seaweed: “Please come to my sleepover tonight! Bring your favorite pillow. Love, your friend Coral the mermaid.”',
  '{name}, Dream and Nova take turns blowing into the shell. Shimmering bubble helmets grow around their heads, so they can breathe underwater! “Cats do not like water,” grumbles Nova, but she goes anyway, because it’s a sleepover. Down, down they dive.',
  'Coral waves from her pink shell house on the sea floor, her tail shining turquoise in the blue light. Her little sister Pearl waves too, and three baby seahorses wiggle hello. “Welcome, welcome to my sleepover!”',
  'First, snacks: seaweed popcorn, sweet kelp cookies and bubbly sea-berry juice in shell cups. Then everyone paints their nails with sea glitter. Nova paints her claws silver and is secretly very, very pleased with herself.',
  'Then they have a giggly pillow fight with big, soft sea sponges. Squish, squish, SQUISH! Then they put on silky pajamas, and the jellyfish nightlights float up to the ceiling and glow pink and blue, like a sky full of balloons.',
  'Then it’s story time, and lights out. Everyone snuggles into a clam-shell bed with a soft seaweed blanket, and Coral sings a little mermaid lullaby that sounds like waves. Shh. Goodnight.',
  'But then… SNOOORE! The whole shell house shakes, and bubbles fly everywhere. The jellyfish wobble on their strings. Little Pearl sits up in bed and starts to cry. “It’s too loud! I can’t sleep!”',
  'They all swim outside to find out who is snoring. It’s old Barnaby the whale, fast asleep on his back on the sandy sea floor, with his great big mouth wide open and his flippers floating in the air.',
  'First they make him seaweed earmuffs. Still loud. Then they tickle his nose with a gull feather. He giggles in his sleep and snores even louder! SNOOORE! The poor seahorses spin around and around like tops.',
  '{name} remembers something about Grandpa. “When Grandpa sleeps on his back, he snores like a train. But when he rolls onto his side, he stops!” Everyone pushes together. One, two, three, heave! Barnaby rolls over. Quiet!',
  'Back inside, little Pearl is already fast asleep, sucking her thumb and hugging a starfish. Everyone snuggles back into bed under the glowing jellyfish lights, and the whole sea goes still and sleepy and soft.',
  'In the morning, Barnaby sings a soft whale song to say sorry for all the noise. Coral gives {name} a shiny pearl to keep forever. “Come back next week!” “Maybe,” says Nova, admiring her silver claws. “Probably.”',
];

export default {
  id: 'mermaid-sleepover',
  title: 'The Mermaid Sleepover',
  mood: 'bedtime',
  genre: 'sparkle',
  blurb:
    'Coral the mermaid invites {name}, Dream and Nova to a sleepover under the sea, with glitter nails, sponge pillow fights and jellyfish nightlights. Then a giant SNORE shakes the shell house!',
  lesson:
    'When something is bothering everyone, stay calm and think; often a gentle idea works better than a loud one.',
  artStyle:
    'Dreamy, sparkly picture-book art in glowing watercolor with a soft galaxy shimmer: a sunset beach with a pink swirly shell, shimmering bubble helmets, a pink shell house on a turquoise sea floor, a mermaid with a turquoise tail and her little sister, baby seahorses, clam-shell beds with seaweed blankets, floating jellyfish nightlights glowing pink and blue, sea sponges, a huge gentle sleeping whale on his back on the sand, cozy and funny, soft aquas, pinks and pearls. Dream is a white bunny with a pink nose; Nova a fluffy grey cat.',
  scenes: [
    'A pink shell on the beach with a sleepover invitation; the child reading it.',
    'The child, Dream and a grumpy Nova in bubble helmets diving down.',
    'Coral and little Pearl waving from a pink shell house; baby seahorses.',
    'Eating seaweed popcorn and painting nails with sea glitter; Nova admiring silver claws.',
    'A sponge pillow fight; jellyfish nightlights glowing pink and blue.',
    'Everyone snuggled in clam-shell beds at lights-out.',
    'The shell house shaking with a giant snore; Pearl crying.',
    'Old Barnaby the whale asleep on his back on the sand, mouth open.',
    'Seaweed earmuffs on the whale; tickling his nose with a feather.',
    'Everyone pushing the whale to roll onto his side.',
    'Pearl fast asleep; everyone back in bed under jellyfish lights.',
    'Morning; Barnaby singing sorry; Coral giving the child a pearl.',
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
      ask: 'What should {name} bring to the sleepover: a favorite pillow, or a cuddly teddy?',
      options: [
        {
          icon: '🛏️',
          label: 'Favorite pillow',
          line: '{name} hugs a favorite pillow all the way down. Look, there’s Coral’s house!',
        },
        {
          icon: '🧸',
          label: 'Cuddly teddy',
          line: '{name} holds a cuddly teddy all the way down. Look, there’s Coral’s house!',
        },
      ],
    },
    {
      afterPage: 7,
      ask: 'How should {name} comfort little Pearl: a gentle hug, or a quiet song?',
      options: [
        {
          icon: '🤗',
          label: 'Gentle hug',
          line: '{name} gives Pearl a gentle hug. “We’ll find out who it is,” says {name}.',
        },
        {
          icon: '🎶',
          label: 'Quiet song',
          line: '{name} sings Pearl a quiet song. “We’ll find out who it is,” says {name}.',
        },
      ],
    },
  ],
} satisfies StarterStory;
