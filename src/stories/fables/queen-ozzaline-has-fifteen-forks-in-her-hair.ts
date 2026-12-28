import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Sunday. Hello, {name}!',
  'Hello, Queen!',
  'Monday: one fork.',
  'One. Yawn.',
  'Tuesday: two forks.',
  'Wednesday: three forks.',
  'Thursday: four forks.',
  'Friday: five! BONK!',
  'Saturday. Too bright!',
  '“Why, Florian?”',
  '“Moon stuck!”',
  'Count, {name}! Fifteen…',
  'Moon free! Dark.',
  'Sunday. Shhh.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'It’s Sunday. {name} goes to the forest with two friends. Florian is a gecko, a small lizard. Greta is a mole who measures things.',
  'They meet the Queen. She’s an orangutan, a big orange ape. Her hair is so tall! “What do you think of me?” she asks.',
  'It’s Monday. “You’re so pretty!” says Florian. The Queen likes that! So she puts a fork in her hair. And she gives him a soft pillow.',
  'Greta measures the hair. “It leans to one side,” she says. That’s true! But the Queen doesn’t like it. Greta has to sleep on a pinecone.',
  'It’s Tuesday. Florian says two nice things. The Queen puts in two more forks. He gets two more pillows!',
  'It’s Wednesday. He says three nice things. She puts in three more forks. “Your hair hit a bird’s nest,” says Greta. She gets a pinecone.',
  'It’s Thursday. She puts in four more forks. The hair is so tall! “It’s almost at the moon,” says Greta. She gets a pinecone.',
  'It’s Friday. She puts in five more forks. The hair goes up and up. BONK! The moon gets stuck on the forks!',
  'It’s Saturday. The moon can’t go down, so it’s bright all night. Nobody can sleep!',
  '“Florian, why can’t I sleep?” asks the Queen. “Because you’re so pretty!” he says. That’s nice. But it doesn’t help her.',
  '“It’s because your hair is stuck to the moon,” says Greta. “I tried to tell you!” The Queen is quiet. Greta told her the truth.',
  '{name} counts the forks. There are fifteen! “Say one true thing, and take one out,” says {name}. They all say true things.',
  'Out comes the last fork! The hair falls down, and the moon can go down too. Now it’s dark. They can sleep!',
  'It’s Sunday night. Now Greta gets the best pillow! The Queen likes true things now. One, two, three… Goodnight, {name}.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'On Sunday, {name} carries the lantern into Hushbranch Forest, with Florian the shiny gecko and Greta the measuring mole.',
  'Queen Ozzaline the orangutan has orange hair piled up like a tower. “Travellers,” she says, “tell me what you think of me.”',
  'Monday: Florian licks his eyeball. “You are gorgeous!” One nice word. The Queen pins one fork in her hair and gives him one pillow.',
  'Greta measures. “Your hair leans left.” The Queen sniffs. “A pinecone for you.” That night, Greta sleeps very lumpily. The Queen only likes nice words, not true ones.',
  'Tuesday: two nice words. “Gorgeous AND glorious!” Two more forks go into the hair. Two pillows for Florian. One pinecone for Greta.',
  'Wednesday: three nice words, three more forks, three pillows. Greta says, “Your hair just knocked a nest over.” Pinecone.',
  'Thursday: four nice words, four more forks, four pillows. “Your hair is nearly touching the moon,” says Greta. Pinecone!',
  'Friday: five nice words, five more forks. The hair goes up and up and… BONK! The moon is stuck on the forks.',
  'Saturday night, the moon cannot go down. It shines like a giant lamp. The owls blink. The bats yawn. Nobody can sleep.',
  '“Florian,” says the Queen, “why can’t I sleep?” Florian bows. “Because you are too gorgeous, glorious, grand and great!” The Queen is still awake. But that doesn’t help at all.',
  'Greta holds up her tape. “Because your hair is stuck in the moon. I told you on Monday. And Tuesday.” The Queen goes quiet.',
  '{name} counts the forks. Fifteen! “One true word, one fork out,” says {name}. Fifteen, fourteen, thirteen… Even Florian says true things.',
  'The last fork comes out. The hair flops. The moon slides free and sinks behind the hill. At last, it is dark. Now everyone can sleep.',
  'Sunday night, Greta gets the softest pillow. The Queen counts true things, not nice words. One, two, three… Goodnight, {name}.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'On Sunday, {name} carries the lantern into Hushbranch Forest, where the moon hangs low in the treetops. Behind come two travellers: Florian the shiny gecko and Greta the mole with her measuring tape.',
  'Queen Ozzaline the orangutan has orange hair piled up like a tall, soft tower, and a big jar for keeping compliments. “Travellers,” she says, “tell me what you think of me.”',
  'Monday: Florian licks his own eyeball, which geckos really do. “You are gorgeous!” One nice word. The Queen pins one silver fork in her hair to remember it, and gives Florian one pillow.',
  'Greta measures. “Your hair is forty centimetres tall and leans left.” The Queen sniffs. “A pinecone for you.” That night the Queen counts one compliment and sleeps. Greta sleeps very lumpily.',
  'Tuesday: two nice words. “Gorgeous AND glorious!” Two more forks go into the hair. That makes three. Two pillows for Florian. Greta says, “It is leaning on a branch now.” Pinecone.',
  'Wednesday: three nice words, three more forks, three pillows. That makes six forks. Greta says, “Your hair just knocked a nest over.” The birds move house, grumbling. Pinecone again.',
  'Thursday: four nice words, four more forks, four pillows. That makes ten forks. “Your hair is nearly touching the moon,” says Greta. “PINECONE!” says the Queen. Florian’s pillow pile wobbles.',
  'Friday: five nice words, five more forks. The hair goes up, and up, and up, and… BONK! It pokes right into the low moon. The moon is stuck on the forks.',
  'Saturday night, the moon cannot go down. It shines all night like a giant lamp. The owls blink. The bats yawn. The Queen counts her whole jar of compliments, and she is still wide awake.',
  '“Florian,” says the Queen, “why can’t I sleep?” Florian bows low. “Because you are too gorgeous, glorious, grand, great and gargantuan!” The Queen waits. She is still awake.',
  'Greta holds up her tape. “Because your hair is stuck in the moon, Your Majesty. I told you on Monday. And Tuesday. And Wednesday.” The Queen goes very quiet. “So you did.”',
  '{name} counts the forks. Fifteen! “One true word, one fork out,” says {name}. Fifteen, fourteen, thirteen… Florian tries. “Your hair is a bit silly. But your laugh is truly lovely.” Two forks out!',
  'The very last fork comes out. The hair flops down like a sleepy cat. The moon slides free and sinks slowly behind the hill. At last, the forest is dark and starry.',
  'Sunday night, Greta gets the softest pillow, and Florian gets one too. The Queen counts true things instead of nice words. One, two, three… Everybody is asleep. Goodnight, {name}.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'On Sunday, {name} carries the lantern into Hushbranch Forest, where the moon hangs so low it rests in the treetops. Behind come two travellers: Florian Glossworth the shiny gecko and Greta Plumbline the mole with her measuring tape.',
  'Queen Ozzaline the orangutan has orange hair piled up like a tall, soft ice-cream tower, and a big glass jar for keeping compliments. She cannot fall asleep without counting them. “Travellers,” she says, “tell me what you think of me.”',
  'Monday: Florian licks his own eyeball, which geckos really do. “You are gorgeous!” One nice word. The Queen pins one silver fork in her hair to remember it, and hands Florian one fluffy pillow.',
  'Greta measures carefully. “Your hair is forty centimetres tall and leaning left.” The Queen sniffs. “A pinecone for you.” That night the Queen counts one compliment and snores. Greta sleeps very, very lumpily.',
  'Tuesday: two nice words. “Gorgeous AND glorious!” Two more forks go into the hair. That makes three. Two more pillows for Florian. Greta says, “It is leaning on a branch now.” Pinecone.',
  'Wednesday: three nice words, three more forks, three more pillows. That makes six forks. Greta says, “Your hair just knocked a nest over.” The birds move house, grumbling. Pinecone again.',
  'Thursday: four nice words, four more forks, four more pillows. That makes ten forks. “Your hair is nearly touching the moon,” says Greta. “PINECONE!” says the Queen. Florian’s pillow pile wobbles like jelly.',
  'Friday: five nice words, five more forks. The hair goes up, and up, and up, and… BONK! It pokes right into the low moon. The moon wiggles. The moon is stuck fast on the forks.',
  'Saturday night, the moon cannot go down. It shines all night like a giant reading lamp. The owls blink. The bats yawn. The Queen counts her whole jar of compliments, twice, and she is still wide awake.',
  '“Florian,” says the Queen, “why can’t I sleep?” Florian bows so low his tail curls. “Because you are too gorgeous, glorious, grand, great and gargantuan!” The Queen waits. She is still awake.',
  'Greta holds up her tape. “Because your hair is stuck in the moon, Your Majesty. I told you on Monday. And Tuesday. And Wednesday.” The Queen goes very quiet. “So you did,” she says softly.',
  '{name} counts the forks. Fifteen! “One true word, one fork out,” says {name}. Fifteen, fourteen, thirteen… Florian has a go. “Your hair is a bit silly. But your laugh is truly lovely.” Two forks out!',
  'The very last fork comes out. The tall hair flops down like a sleepy cat. The moon slides free and sinks slowly behind the hill. At last, the forest is dark, and full of tiny stars.',
  'Sunday night, Greta gets the softest pillow, and Florian keeps one too. The Queen counts true things now, not nice words. One, two, three… The whole forest is asleep. Goodnight, {name}.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'On Sunday evening, {name} carries the lantern into Hushbranch Forest, where the moon hangs so low it rests in the treetops like a sleepy balloon. Behind come two travellers: Florian Glossworth the shiny gecko and Greta Plumbline the mole with her measuring tape.',
  'Queen Ozzaline the orangutan has orange hair piled up like a tall, soft ice-cream tower, and a big glass jar for keeping compliments. She cannot fall asleep without counting them. “Travellers,” she announces, “tell me exactly what you think of me.”',
  'Monday: Florian licks his own eyeball, which geckos really do. “You are gorgeous!” One nice word. The Queen pins one silver fork in her hair to remember it forever, and hands Florian one fluffy pillow.',
  'Greta measures carefully. “Your hair is forty centimetres tall and leaning slightly left.” The Queen sniffs. “A pinecone for you.” That night the Queen counts one compliment and snores. Greta sleeps very, very lumpily.',
  'Tuesday: two nice words. “Gorgeous AND glorious!” Two more forks go into the hair. That makes three. Two more pillows for Florian. Greta says, “It is leaning on a branch now, Your Majesty.” Pinecone.',
  'Wednesday: three nice words, three more forks, three more pillows. That makes six forks. Greta says, “Your hair just knocked a nest over.” The birds pack their twigs and move house, grumbling. Pinecone again.',
  'Thursday: four nice words, four more forks, four more pillows. That makes ten forks. “Your hair is nearly touching the moon,” says Greta. “PINECONE!” says the Queen. Florian’s pillow pile wobbles like a jelly at a party.',
  'Friday: five nice words, five more forks. The hair goes up, and up, and up, and… BONK! It pokes right into the low, round moon. The moon wiggles. The moon wobbles. The moon is stuck fast on the forks.',
  'Saturday night, the moon cannot go down. It shines all night like a giant reading lamp. The owls blink. The bats yawn. The Queen counts her whole jar of compliments, twice, then a third time, and she is still wide awake.',
  '“Florian,” says the Queen, “why can’t I sleep?” Florian bows so low his tail curls up like a snail shell. “Because you are too gorgeous, glorious, grand, great and gargantuan!” The Queen waits. She is still awake.',
  'Greta holds up her tape. “Because your hair is stuck in the moon, Your Majesty. I told you on Monday. And Tuesday. And Wednesday. And Thursday.” The Queen goes very quiet. “So you did,” she says softly. “So you did.”',
  '{name} counts the forks. Fifteen! “One true word, one fork out,” says {name}. Fifteen, fourteen, thirteen… Florian has a go, very nervously. “Your hair is a bit silly. But your laugh is truly lovely.” Two forks out at once!',
  'The very last fork comes out. The tall hair flops down like a sleepy cat. The moon slides free and sinks slowly behind the hill. “Nice words feel lovely,” says the Queen. “But true words help.” At last, the forest is dark.',
  'Sunday night, Greta gets the softest pillow in the palace, and Florian keeps one too. The Queen counts true things now, not nice words. One, two, three… The whole forest is asleep. Goodnight, Greta. Goodnight, {name}.',
];

export default {
  id: 'queen-ozzaline-has-fifteen-forks-in-her-hair',
  title: 'Queen Ozzaline Has Fifteen Forks in Her Hair',
  mood: 'bedtime',
  genre: 'fablesTruth',
  voice: 'counting-days',
  touches: ['counting-along', 'grumpy-heart', 'slow-down'],
  source: { tale: 'The Apes and the Two Travelers', origin: "Aesop's Fables (Townsend no. 206)" },
  blurb:
    'Every day the gecko says nicer things, and every day the Queen pins more forks in her hair. Every day the mole says true things, and gets a pinecone to sleep on. By Friday the moon is stuck, and {name} has fifteen forks to count.',
  lesson:
    'Nice words feel lovely, but a true friend tells you the truth, even when it is hard to hear.',
  artStyle:
    'Soft bedtime watercolor with fine brown ink lines and gentle granulated washes, in deep teal, plum and moonlight cream with warm orange accents. Hushbranch Forest is a tangle of tall, swaying treetops with a treehouse palace of woven branches and hanging lanterns, and a huge pale moon hanging so low it rests among the leaves. Queen Ozzaline is a plump, round-faced orangutan in a little velvet cape, with long orange hair swirled up into a tall soft tower like an ice-cream cone; silver forks are pinned into it, one more each day (1, 3, 6, 10, then 15), and her compliment jar of paper leaves sits by her bed. Florian Glossworth is a slim, glossy lime-green gecko with big gold eyes, often caught licking his own eyeball, collecting a growing wobbly pile of striped pillows. Greta Plumbline is a small velvety black mole with round spectacles and a yellow measuring tape always unspooling from her pocket, curled on one knobbly pinecone. The child carries a round paper lantern. Each spread can show the fork count small in a corner for counting along. Quiet, warm and funny, growing darker and softer toward the end.',
  scenes: [
    'Sunday evening: the child with a paper lantern leading Florian the gecko and Greta the mole into Hushbranch Forest, the low moon resting in the treetops.',
    'Queen Ozzaline in her branch palace, orange hair piled in a tower, beside her compliment jar, asking what they think of her.',
    'Monday: Florian licking his eyeball mid-compliment; the Queen pinning one silver fork into her hair and handing over one pillow.',
    'Greta measuring the hair with her tape; Monday night with Florian on one pillow and Greta curled lumpily on a pinecone.',
    'Tuesday: three forks in the hair, the tower leaning on a branch, Florian with two pillows, Greta pointing.',
    'Wednesday: six forks; a bird nest tipping off a branch, grumpy birds carrying twigs away.',
    'Thursday: ten forks; the tower nearly touching the moon; Florian on a wobbly stack of pillows; the Queen shouting PINECONE.',
    'Friday: fifteen forks; BONK as the tip of the hair pokes into the moon and sticks.',
    'Saturday night: the stuck moon blazing like a lamp; blinking owls, yawning bats, the Queen wide awake surrounded by compliment leaves.',
    'Florian bowing so low his tail curls, listing grand words; the Queen still wide awake.',
    'Greta holding up her measuring tape, which runs all the way up the hair to the moon; the Queen looking thoughtful.',
    'The child counting forks out loud while everyone takes turns; forks being pulled out one by one into a basket.',
    'The hair flopping down; the moon sliding free and sinking behind the hill; the forest turning dark and starry.',
    'Sunday night: Greta asleep on the softest pillow, Florian on one, the Queen counting true things, the child asleep with the lantern dimmed.',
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
      ask: 'Greta has a lumpy pinecone bed. What should {name} share with Greta: a blanket of leaves, or a soft hum?',
      options: [
        {
          icon: '🍃',
          label: 'A leaf blanket',
          line: '{name} tucks a blanket of soft leaves over Greta. The pinecone is still lumpy, but a bit less.',
        },
        {
          icon: '🎵',
          label: 'A soft hum',
          line: '{name} hums a soft tune for Greta. The pinecone is still lumpy, but a bit less.',
        },
      ],
    },
    {
      afterPage: 11,
      ask: 'How should {name} help get the forks out: count them out loud, or hold the basket?',
      options: [
        {
          icon: '🔢',
          label: 'Count out loud',
          line: '“Let’s count them together,” says {name}, standing on tiptoe.',
        },
        {
          icon: '🧺',
          label: 'Hold the basket',
          line: '{name} holds up a basket for the forks, then starts to count.',
        },
      ],
    },
  ],
} satisfies StarterStory;
