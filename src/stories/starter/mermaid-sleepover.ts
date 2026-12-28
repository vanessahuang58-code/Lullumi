import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'A shell! A party card!',
  'Bubble helmets! Splash!',
  'Hi, Coral! Hi, Pearl!',
  'Up in a bubble! Bloop!',
  'Snacks! Sparkly nails!',
  'Squish! Sponge pillows!',
  'Brush, brush! So many bubbles!',
  'Lights out. Shh.',
  'SNOOORE! Who is that?',
  'A big sleepy whale!',
  '“Wake up, whale!” SNOOORE!',
  'Tickle? Louder!',
  '“Roll over!” says {name}.',
  'A pillow for the whale. Shh.',
  'Shh. Pearl sleeps.',
  'Bye, Coral! See you!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  '{name}, Dream and Nova the cat are at the beach. {name} finds a pink shell with a card in it. “Come to my sleepover! Love, Coral the mermaid.”',
  'They blow into the shell. It’s magic! Big bubbles grow around their heads, so they can breathe under the water. Down they go!',
  'Coral lives in a house made of a shell. She waves to them. Her little sister Pearl waves too. “Welcome!”',
  'Coral shows them her house. There are no stairs. You ride up in a bubble! Bloop! Nova’s helmet gets foggy.',
  'They eat seaweed popcorn. They paint their nails with sea glitter. Nova paints her claws!',
  'They have a pillow fight with soft sponges. Squish! Then the jellyfish light up, pink and blue. They are the night lights!',
  'Time to brush their teeth! But they still have bubbles on their heads, so the bubbles fill up with foam. “Mmmf!” says {name}.',
  'Then they have a story. The lights go out. Everyone snuggles into beds made of shells.',
  'SNOOORE! What’s that? It’s so loud that the whole house shakes! Little Pearl cries. “I can’t sleep!”',
  'They swim out to look. It’s Barnaby, a big old whale! He’s asleep on his back, and he’s snoring!',
  '“Barnaby?” says Coral. A seahorse blows a tiny trumpet. Toot! But Barnaby doesn’t wake up.',
  'They try to cover their ears. It’s still too loud. They tickle him with a feather. Now he snores even louder!',
  '“Grandpa snores when he sleeps on his back,” says {name}. “When he rolls on his side, he stops!” So everyone pushes Barnaby. Heave! He rolls on his side. Now it’s quiet!',
  'They put a big, soft sponge behind him so he won’t roll back. Goodnight, Barnaby!',
  'Back inside, Pearl is fast asleep. Everyone snuggles down under the jellyfish lights.',
  'In the morning, Barnaby sings a song to say sorry. Coral gives {name} a shiny pearl. “Come back soon!”',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'A pink shell washes up at {name}’s feet on the beach. Inside is a tiny rolled-up card: “Please come to my sleepover tonight! Love, Coral the mermaid.”',
  '{name}, Dream and Nova take turns blowing into the shell. Shimmering bubble helmets grow around their heads! “Cats don’t like water,” grumbles Nova. Down they dive.',
  'Coral waves from her pink shell house on the sea floor. Her little sister Pearl waves too, and three baby seahorses wiggle hello. “Welcome to the sleepover!”',
  'Coral shows them her house. You go up in a bubble. Bloop! Nova’s helmet gets foggy. {name} draws a smile on it.',
  'First, snacks: seaweed popcorn and sweet kelp cookies. Then everyone paints their nails with sea glitter. Nova paints her claws silver and is secretly very pleased.',
  'Then they have a pillow fight with big, soft sea sponges. Squish, squish! Then they put on pajamas, and the jellyfish nightlights glow pink and blue.',
  'Time to brush teeth. But it’s hard with a bubble helmet on! It fills up with foam. “Mmmf,” says Dream. “Mmmf!” says {name}.',
  'Then it’s story time, and lights out. Everyone snuggles into a clam-shell bed with a seaweed blanket. Shh. Goodnight.',
  'But then… SNOOORE! The whole shell house shakes, and bubbles fly everywhere. Little Pearl starts to cry. “It’s too loud! I can’t sleep!”',
  'They all swim outside to find out who is snoring. It’s old Barnaby the whale, fast asleep on his back on the sand, with his mouth wide open.',
  '“Barnaby?” whispers Coral. Snore. “Mr. Barnaby, sir?” says {name}. Snore. SNOOORE! He didn’t hear a thing.',
  'They try making seaweed earmuffs. Still loud. They tickle him with a feather. He giggles in his sleep and snores even louder! SNOOORE!',
  '{name} remembers something. “When Grandpa sleeps on his back, he snores. When he rolls onto his side, he stops!” Everyone pushes together. Heave! Barnaby rolls over. Quiet!',
  '“What if he rolls back?” asks Dream. So they push a giant sponge behind him. Barnaby smiles in his sleep. Shh.',
  'Back inside, little Pearl is already fast asleep. Everyone snuggles back into bed under the glowing jellyfish lights, and the sea goes still and sleepy.',
  'In the morning, Barnaby sings a soft whale song to say sorry. Coral gives {name} a shiny pearl. “Come back next week!” “Maybe,” says Nova, smiling.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'A pink swirly shell washes up at {name}’s feet on the beach. Inside is a tiny rolled-up card tied with seaweed: “Please come to my sleepover tonight! Love, your friend Coral the mermaid.”',
  '{name}, Dream and Nova take turns blowing into the shell. Shimmering bubble helmets grow around their heads, so they can breathe underwater! “Cats don’t like water,” grumbles Nova. Down, down they dive.',
  'Coral waves from her pink shell house on the sea floor, her tail shining turquoise. Her little sister Pearl waves too, and three baby seahorses wiggle hello. “Welcome to my sleepover!”',
  'Coral shows them her house. You go up in a bubble. Bloop! The stairs are for decoration. Nova’s helmet gets foggy. {name} draws a smile on it.',
  'First, snacks: seaweed popcorn, sweet kelp cookies and bubbly sea-berry juice. Then everyone paints their nails with sea glitter. Nova paints her claws silver and is secretly very pleased.',
  'Then they have a giggly pillow fight with big, soft sea sponges. Squish, squish, SQUISH! Then they put on silky pajamas, and the jellyfish nightlights float up and glow pink and blue.',
  'Time to brush teeth. But it’s hard with a bubble helmet on! Soon the helmets are full of minty foam. “Mmmf,” says Dream. “Mmmf!” says {name}.',
  'Then it’s story time, and lights out. Everyone snuggles into a clam-shell bed with a soft seaweed blanket, and Coral sings a little mermaid song. Shh. Goodnight.',
  'But then… SNOOORE! The whole shell house shakes, and bubbles fly everywhere. The jellyfish wobble. Little Pearl sits up and starts to cry. “It’s too loud! I can’t sleep!”',
  'They all swim outside to find out who is snoring. It’s old Barnaby the whale, fast asleep on his back on the sandy sea floor, with his great big mouth wide open.',
  '“Barnaby?” whispers Coral. Snore. “Mr. Barnaby, sir?” says {name}. Snore. A seahorse blows a tiny trumpet. Toot! SNOOORE! He didn’t hear a thing.',
  'First they make him seaweed earmuffs. Still loud. Then they tickle his nose with a feather. He giggles in his sleep and snores even louder! SNOOORE! The seahorses spin around.',
  '{name} remembers something about Grandpa. “When Grandpa sleeps on his back, he snores. When he rolls onto his side, he stops!” Everyone pushes together. One, two, three, heave! Barnaby rolls over. Quiet!',
  '“What if he rolls back?” asks Dream. So they push a giant sponge behind him. {name} tucks some seaweed under his chin. Barnaby smiles in his sleep. Shh.',
  'Back inside, little Pearl is already fast asleep, sucking her thumb. Everyone snuggles back into bed under the glowing jellyfish lights, and the whole sea goes still and sleepy.',
  'In the morning, Barnaby sings a soft whale song to say sorry for the noise. Coral gives {name} a shiny pearl to keep. “Come back next week!” “Maybe,” says Nova, smiling.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'A pink swirly shell washes up at {name}’s feet on the beach. Inside is a tiny rolled-up card tied with a ribbon of seaweed: “Please come to my sleepover tonight! Love, your friend Coral the mermaid.”',
  '{name}, Dream and Nova take turns blowing into the shell. Shimmering bubble helmets grow around their heads, so they can breathe underwater! “Cats don’t like water,” grumbles Nova, but she goes anyway. Down, down they dive.',
  'Coral waves from her pink shell house on the sea floor, her tail shining turquoise. Her little sister Pearl waves too, and three baby seahorses wiggle hello. “Welcome, welcome to my sleepover!”',
  'Coral shows them around. There’s a bath full of dry sand, and a bubble that carries you upstairs. Bloop! “I am perfectly calm,” says Nova. Her helmet is all fogged up. {name} draws a smiley face on it.',
  'First, snacks: seaweed popcorn, sweet kelp cookies and bubbly sea-berry juice. Then everyone paints their nails with sea glitter. Nova paints her claws silver and is secretly very, very pleased.',
  'Then they have a giggly pillow fight with big, soft sea sponges. Squish, squish, SQUISH! Then they put on silky pajamas, and the jellyfish nightlights float up to the ceiling and glow pink and blue.',
  'Have you ever brushed your teeth in a bubble helmet? The foam has nowhere to go. It goes up past {name}’s chin, and past {name}’s nose. “Mmmf,” says Dream. “Mmmf mmf,” {name} agrees.',
  'Then it’s story time, and lights out. Everyone snuggles into a clam-shell bed with a soft seaweed blanket, and Coral sings a little mermaid lullaby. Shh. Goodnight.',
  'But then… SNOOORE! The whole shell house shakes, and bubbles fly everywhere. The jellyfish wobble. Little Pearl sits up in bed and starts to cry. “It’s too loud! I can’t sleep!”',
  'They all swim outside to find out who is snoring. It’s old Barnaby the whale, fast asleep on his back on the sandy sea floor, with his great big mouth wide open and his flippers in the air.',
  '“Barnaby?” whispers Coral, close to his ear. Snore. One of the seahorses has brought a very small trumpet. Toot. SNOOORE! All three seahorses are blown backward. “We could shout,” says Nova. “No,” says Coral. “I don’t want to frighten him.”',
  'First they make him seaweed earmuffs. Still loud. Then they tickle his nose with a feather. He giggles in his sleep and snores even louder! SNOOORE! The poor seahorses spin around and around.',
  '{name} remembers something about Grandpa. “When Grandpa sleeps on his back, he snores like a train. When he rolls onto his side, he stops!” Everyone pushes together. One, two, three, heave! Barnaby rolls over. Quiet!',
  '“But what if he rolls back again?” whispers Dream. So they find the biggest sponge in the sea and roll it snug against his back. {name} tucks a blanket of seaweed around him. The old whale sighs one long, happy sigh.',
  'Back inside, little Pearl is already fast asleep, sucking her thumb. Everyone snuggles back into bed under the glowing jellyfish lights, and the whole sea goes still and sleepy and soft.',
  'In the morning, Barnaby sings a soft whale song to say sorry for all the noise. Coral gives {name} a shiny pearl to keep. “Come back next week!” “Maybe,” says Nova, admiring her silver claws.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'A pink swirly shell washes up at {name}’s feet on the beach. Inside is a tiny rolled-up card tied with a ribbon of seaweed: “Please come to my sleepover tonight! Bring your favorite pillow. Love, your friend Coral the mermaid.”',
  '{name}, Dream and Nova take turns blowing into the shell. Shimmering bubble helmets grow around their heads, so they can breathe underwater! “Cats do not like water,” grumbles Nova, but she goes anyway, because it’s a sleepover. Down, down they dive.',
  'Coral waves from her pink shell house on the sea floor, her tail shining turquoise in the blue light. Her little sister Pearl waves too, and three baby seahorses wiggle hello. “Welcome, welcome to my sleepover!”',
  'Coral shows them around. There’s a bath full of dry sand, and a bubble that carries you upstairs. Bloop! “I am perfectly calm,” says Nova. Her helmet is all fogged up. {name} draws a smiley face on it, so that at least the outside looks happy.',
  'First, snacks: seaweed popcorn, sweet kelp cookies and bubbly sea-berry juice in shell cups. Then everyone paints their nails with sea glitter. Nova paints her claws silver and is secretly very, very pleased with herself.',
  'Then they have a giggly pillow fight with big, soft sea sponges. Squish, squish, SQUISH! Then they put on silky pajamas, and the jellyfish nightlights float up to the ceiling and glow pink and blue, like a sky full of balloons.',
  'Have you ever brushed your teeth in a bubble helmet? The foam has nowhere to go. It goes up past {name}’s chin, and past {name}’s nose. “Mmmf,” says Dream. “Mmmf mmf,” {name} agrees. Nobody knows what they said.',
  'Then it’s story time, and lights out. Everyone snuggles into a clam-shell bed with a soft seaweed blanket, and Coral sings a little mermaid lullaby that sounds like waves. Shh. Goodnight.',
  'But then… SNOOORE! The whole shell house shakes, and bubbles fly everywhere. The jellyfish wobble on their strings. Little Pearl sits up in bed and starts to cry. “It’s too loud! I can’t sleep!”',
  'They all swim outside to find out who is snoring. It’s old Barnaby the whale, fast asleep on his back on the sandy sea floor, with his great big mouth wide open and his flippers floating in the air.',
  '“Barnaby?” whispers Coral, close to his ear. Snore. One of the seahorses has brought a very small trumpet. Toot. SNOOORE! All three seahorses are blown backward. “We could shout,” says Nova. “No,” says Coral. “I don’t want to frighten him, poor old thing.”',
  'First they make him seaweed earmuffs. Still loud. Then they tickle his nose with a gull feather. He giggles in his sleep and snores even louder! SNOOORE! The poor seahorses spin around and around like tops.',
  '{name} remembers something about Grandpa. “When Grandpa sleeps on his back, he snores like a train. But when he rolls onto his side, he stops!” Everyone pushes together. One, two, three, heave! Barnaby rolls over. Quiet!',
  '“But what if he rolls back again?” whispers Dream. So they find the biggest sponge in the sea and roll it snug against his back. {name} tucks a blanket of seaweed around him. The old whale sighs one long, happy sigh, all the way down to his tail.',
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
    'Inside the shell house: a round bubble elevator carrying the child, Dream, Nova, Coral and little Pearl up past pearly shelves; Nova’s bubble helmet fogged up with a tiny paw-drawn smiley face on it.',
    'Eating seaweed popcorn and painting nails with sea glitter; Nova admiring silver claws.',
    'A sponge pillow fight; jellyfish nightlights glowing pink and blue.',
    'The child, Dream and Nova lined up at a clam-shell sink brushing teeth, minty bubbles filling their helmets up to the nose; Coral flossing with a strand of sea grass, Pearl showing her tiny teeth.',
    'Everyone snuggled in clam-shell beds at lights-out.',
    'The shell house shaking with a giant snore; Pearl crying.',
    'Old Barnaby the whale asleep on his back on the sand, mouth open.',
    'The child, Dream, Nova, Coral and Pearl floating outside on the sea floor in a row by the whale’s huge ear, hands cupped, whispering; one of the seahorses blowing a very small trumpet shell; the whale still asleep.',
    'Seaweed earmuffs on the whale; tickling his nose with a feather.',
    'Everyone pushing the whale to roll onto his side.',
    'The child, Dream and Coral rolling a big round sea sponge like a snowball and propping it behind the sleeping whale’s back; Barnaby on his side smiling in his sleep, Nova patting the sponge flat.',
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
      afterPage: 9,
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
