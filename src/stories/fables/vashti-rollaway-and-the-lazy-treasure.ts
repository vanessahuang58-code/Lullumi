import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'A new case, {name}!',
  'Treasure? Dig!',
  'Clue, clue, clue.',
  'Scarecrow? A boot.',
  'Push, push, beetle!',
  'Treasure yet? No.',
  'Stuck! HELP!',
  'Push first, dears.',
  'Heave! Pop!',
  'Treasure yet? No.',
  'Stars. Worms. Hmm.',
  'Green! Look, {name}!',
  'Pumpkins! Huge!',
  'Coins! Clink!',
  'Love, Uncle Lysle.',
  'Case closed!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Vashti is a tiny beetle. She is also a detective, so she solves mysteries. {name} is her helper.',
  'Three big capybaras come to see her. They are very lazy. “Our uncle hid a treasure in his field,” they say. “Can you find it for us?”',
  'They look for clues. Their uncle sent them a card. It says DIG! He left them a spade too. And the field is hard and full of roots.',
  '“I think the treasure is under the scarecrow!” says Vashti. They dig and dig. But it’s just an old boot!',
  '“I’m a tiny beetle,” says Vashti. “I can’t dig up a whole field. You three have to help!”',
  'So the capybaras start to dig. They don’t like it. “Is it treasure yet?” asks one named Tobble. No, not yet.',
  'They put rocks and roots in a cart to take them to the Moon Road. But the cart gets stuck in the mud! They sit down and yell, “HELP! Big Gudrun!”',
  'Big Gudrun is a very strong moose. “Did you try to push it?” she asks. No, they didn’t. “Try first,” she says. “Then I’ll help.”',
  'So everyone pushes, and {name} pushes too. Heave! The cart pops out! Big Gudrun didn’t have to help at all. They did it!',
  'They work all week long. Now the whole field is dug up. “Is it treasure yet?” asks Tobble. No. There’s no treasure box.',
  'That night, Vashti looks at the field. She sees lots of worms. It’s a clue! Worms live in good, soft soil. Things grow well there.',
  '{name} sees something too. Little green plants are popping up! “What if the treasure isn’t in the field?” says {name}. “What if the field IS the treasure?”',
  'The soil is soft now, because they dug it up. So the plants grow and grow. Soon the field is full of silver pumpkins!',
  'They take the pumpkins to the market and sell them. Clink, clink! Look at all that money!',
  'Then they get one more card from their uncle. “Did you find it? The treasure was the digging! Love, Uncle Lysle.”',
  '“Is it treasure yet?” asks Tobble. “Yes, Tobble!” they all say. The mystery is solved!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Case file: the Lazy Treasure. Detective Vashti Rollaway is a dung beetle, the smallest detective on the Moon Road. {name} is the assistant.',
  'Three capybaras roll in, lying in a cart. “Uncle Lysle buried treasure in Silverpip Field,” says Snorbert. “Find it. We’re busy.”',
  'Clue 1: the postcard says DIG, underlined three times. Clue 2: an old spade. Clue 3: the field is hard and weedy.',
  'Wrong guess! “It’s under the scarecrow!” says Vashti. Vashti and {name} dig and dig. They find one old boot.',
  'Fact: a dung beetle can push a ball much heavier than itself. “But I can’t dig a whole field,” says Vashti. “You three can.”',
  'They dig. Snorbert bosses. Lollie chews roots. Tobble asks, “Is it treasure yet?” They find a marble and a duck-shaped potato.',
  'They fill the cart with stones and roots to take down the Moon Road. Squelch! It sticks in the mud. Snorbert sits down. “HELP! Big Gudrun!”',
  'Big Gudrun the moose strolls up with a lantern on her antlers. “Have you pushed?” she asks. “Shoulders to the wheel first, dears.”',
  'Vashti pushes her ball. {name} grabs the wheel. Everyone pushes. Heave! The cart pops out. Gudrun barely touched it.',
  'They dig every corner for a whole week. No treasure chest. “Is it treasure yet?” asks Tobble. Nobody answers.',
  'At night, Vashti climbs her ball to look at the Milky Way. Fact: dung beetles steer by it. Then she sees Clue 4: worms, everywhere. Worms love good, soft soil.',
  'Then {name} spots green shoots all over the dug-up field. “What if the treasure isn’t in the field? What if it IS the field?” The dug-up soil is growing things!',
  'Fact: digging makes soil soft, so air and water can reach the roots. Weeks later, Silverpip Field is bursting with silver pumpkins!',
  'This time nobody calls for help. They push the cart of pumpkins to the Moon Market themselves and sell them all. Clink, clink! A pile of coins!',
  'A new postcard arrives: “Found it? The treasure was the digging. Love, Uncle Lysle.” “And the pushing,” says Snorbert.',
  '“Is it treasure yet?” asks Tobble. “Yes, Tobble.” Vashti rolls the case file into a neat ball. Case closed!',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Case file: the Lazy Treasure. Detective Vashti Rollaway is a shiny green dung beetle, the smallest detective on the Moon Road. When she thinks, she rolls things into balls. {name} is the assistant.',
  'Three capybaras roll in, lying in a cart that rolled downhill all by itself. “Uncle Lysle buried treasure in Silverpip Field,” yawns Snorbert. “Please find it. We’re very busy.” They are in a mud bath.',
  'Vashti rolls the postcard into a thinking ball. Clue 1: it says DIG, underlined three times. Clue 2: Uncle Lysle’s old spade, the handle worn smooth. Clue 3: the field is hard, weedy and grows nothing.',
  'Wrong guess! “Aha! It’s under the scarecrow!” says Vashti. Vashti and {name} dig and dig and dig. They find one old boot, with a snail in it. The snail is not treasure.',
  'Fact: a dung beetle can push a ball much, much heavier than itself. “But I can’t dig a whole field,” says Vashti. “I’m the size of a button. You three can.” The capybaras groan.',
  'So they dig. Snorbert bosses everyone. Lollie chews roots, because a capybara’s front teeth never stop growing. Tobble asks, “Is it treasure yet?” They find a marble and a potato shaped like a duck.',
  'They fill the cart with stones and roots to take away. Squelch! The wheels sink in the mud by the gate. Snorbert sits right down. “HELP!” he shouts. “Big Gudrun! Come and lift it!”',
  'Big Gudrun, the giant moose of the Moon Road, strolls up with a lantern swinging from her antlers. She looks at the cart. “Have you pushed?” “Pushed?” “Shoulders to the wheel first, dears. Then I’ll help.”',
  'Vashti shows them, pushing her thinking ball up the bank. {name} grabs the wheel. Snorbert, Lollie and Tobble push too. HEAVE! The cart pops out! Gudrun only touched it with one hoof. Maybe.',
  'They dig every corner of the field for a whole week, until their paws ache. No chest. No gold. “Is it treasure yet?” asks Tobble. Snorbert sighs a very long sigh. The case has gone cold.',
  'That night, Vashti climbs her ball to look at the Milky Way. Fact: dung beetles use it to steer in the dark. She looks down, too. Clue 4: worms, everywhere, wriggling in the soft soil.',
  'Then {name} spots tiny green shoots all over the dug-up field. “Vashti,” says {name}, “what if the treasure isn’t in the field? What if the treasure IS the field?” Vashti’s feelers twitch.',
  'Fact: soft, dug soil lets air and water reach the roots, and worms help too. Weeks later, Silverpip Field is bursting with silver pumpkins, the biggest anyone has ever seen. “Is it treasure yet?” “Nearly!”',
  'This time nobody calls for help. They push the heavy cart all the way to the Moon Market themselves, puffing and proud. They sell every pumpkin. Clink, clink, clink! A great big pile of coins!',
  'A new postcard arrives, with a picture of Uncle Lysle building sandcastles. “Found it? The treasure was the digging. Love, Uncle Lysle.” “And the pushing,” adds Snorbert, rubbing his shoulder.',
  'Now the capybaras dig first and bathe after. “Is it treasure yet?” asks Tobble. “Yes, Tobble,” says Vashti. She rolls the whole case file into one neat ball and pushes it home. Case closed!',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Case file: the Lazy Treasure. Detective Vashti Rollaway is a shiny green dung beetle, the smallest detective on the whole Moon Road. When she thinks hard, she rolls things into balls. And {name} is the trusty assistant.',
  'Three capybaras roll in, lying in a cart that rolled downhill all by itself. “Uncle Lysle buried treasure in Silverpip Field,” yawns Snorbert from his towel. “Please find it for us. We’re very busy.” They are in a mud bath.',
  'Vashti rolls the postcard into a thinking ball. Clue 1: it says DIG, underlined three times. Clue 2: Uncle Lysle’s old spade, its handle worn smooth. Clue 3: the field is hard, weedy and grows absolutely nothing.',
  'Wrong guess! “Aha! It’s under the scarecrow!” says Vashti. Vashti and {name} dig, and dig, and dig. They find one old boot with a snail in it. The snail is not treasure. The snail is offended.',
  'Fact: a dung beetle can push a ball much, much heavier than itself. “But I can’t dig a whole field,” says Vashti. “I’m the size of a button. You three, on the other hand, are the biggest rodents in the world.” The capybaras groan.',
  'So they dig. Snorbert bosses everyone. Lollie chews roots, because a capybara’s front teeth never stop growing. Tobble asks, “Is it treasure yet?” every few minutes. They find a marble, a teapot lid and a potato shaped like a duck.',
  'They fill the cart with stones and roots to take away. Squelch! The wheels sink deep in the mud by the gate. Snorbert sits right down on the grass. “HELP!” he shouts. “Big Gudrun! Come and lift it for us!”',
  'Big Gudrun, the giant moose of the Moon Road, strolls up with a lantern swinging from her antlers. She looks at the cart. She looks at the capybaras. “Have you pushed?” “Pushed?” “Shoulders to the wheel first, dears. Then I’ll help.”',
  'Vashti shows them, pushing her thinking ball right up the bank. {name} grabs the muddy wheel. Snorbert, Lollie and Tobble push too. HEAVE! The cart pops out with a slurp! Gudrun only touched it with one hoof. Possibly.',
  'They dig every corner of the field for a whole week, until their paws ache and their fur is full of soil. No chest. No gold. “Is it treasure yet?” asks Tobble. Snorbert sighs a very long sigh. The case has gone cold.',
  'That night, Vashti climbs on top of her ball to look at the Milky Way. Fact: dung beetles use its glow to steer in the dark. She looks down, too. Clue 4: worms, everywhere, wriggling happily in the soft soil.',
  'Then {name} spots tiny green shoots popping up all over the dug-up field. “Vashti,” says {name}, “what if the treasure isn’t in the field at all? What if the treasure IS the field?” Vashti’s feelers twitch twice.',
  'Fact: soft, dug soil lets air and water reach the roots, and worm tunnels help too. Weeks later, Silverpip Field is bursting with silver pumpkins, the biggest anyone has ever seen. “Is it treasure yet?” “Nearly, Tobble!”',
  'This time nobody calls for help. They push the heavy cart all the way to the Moon Market themselves, puffing and proud, and Gudrun waves from the road. They sell every pumpkin. Clink, clink, clink! A great big pile of coins!',
  'A new postcard arrives, with a picture of Uncle Lysle building sandcastles at the seaside. “Found it? The treasure was the digging. Love, Uncle Lysle.” “And the pushing,” adds Snorbert, rubbing his shoulder proudly.',
  'Now the capybaras dig first and bathe after. “Is it treasure yet?” asks Tobble. “Yes, Tobble,” says Vashti. “It always was.” She rolls the whole case file into one neat ball and pushes it home. Case closed!',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'Case file: the Lazy Treasure. Detective Vashti Rollaway is a shiny green dung beetle, the smallest detective on the whole Moon Road. When she thinks hard, she rolls things into balls: notes, mud, once a sandwich. And {name} is the trusty assistant.',
  'Three capybaras roll in, lying in a cart that rolled downhill all by itself. “Uncle Lysle buried treasure in Silverpip Field and moved to the seaside,” yawns Snorbert from his towel. “Please find it for us. We’re very busy.” They are in a mud bath.',
  'Vashti rolls the postcard into a thinking ball. Clue 1: it says DIG, underlined three times. Clue 2: Uncle Lysle’s old spade, its wooden handle worn silky smooth. Clue 3: the field itself is hard, weedy and grows absolutely nothing.',
  'Wrong guess! “Aha! It’s under the scarecrow, obviously!” says Vashti. Vashti and {name} dig, and dig, and dig. They find one old boot with a snail living in it. The snail is not treasure. The snail is quite offended.',
  'Fact: a dung beetle can push a ball much, much heavier than itself. “But I can’t dig a whole field,” says Vashti. “I’m the size of a button. You three, on the other paw, are the biggest rodents in the world.” The capybaras groan loudly.',
  'So they dig. Snorbert bosses everyone. Lollie chews roots, because a capybara’s front teeth never stop growing. Tobble asks, “Is it treasure yet?” every few minutes. They find a marble, a teapot lid and a potato shaped exactly like a duck.',
  'They fill the cart with stones and roots to take away. Squelch! The wheels sink deep into the mud by the gate. Snorbert sits right down on the grass and folds his arms. “HELP!” he shouts at the sky. “Big Gudrun! Come and lift it for us!”',
  'Big Gudrun, the giant moose of the Moon Road, strolls up with a lantern swinging from her enormous antlers. She looks at the cart. She looks at the capybaras. “Have you pushed?” “Pushed?” “Shoulders to the wheel first, dears. Then I’ll help.”',
  'Vashti shows them how, pushing her thinking ball right up the muddy bank. {name} grabs the slippery wheel. Snorbert, Lollie and Tobble push too. HEAVE! The cart pops out with a slurp! Gudrun only touched it with one hoof. Possibly. Nobody is sure.',
  'They dig every corner of the field for a whole week, until their paws ache and their fur is full of soil. No chest. No gold. Not even a coin. “Is it treasure yet?” asks Tobble. Snorbert sighs a very long sigh. The case has gone cold.',
  'That night, Vashti climbs on top of her ball to look at the Milky Way. Fact: dung beetles really do use its glow to steer in the dark. She looks down, too, and spots Clue 4: worms, everywhere, wriggling happily through the soft soil.',
  'Then {name} spots tiny green shoots popping up all over the dug-up field, in every corner they turned. “Vashti,” says {name}, “what if the treasure isn’t in the field at all? What if the treasure IS the field?” Vashti’s feelers twitch twice.',
  'Fact: soft, dug soil lets air and water reach the roots, and worm tunnels help too. Weeks later, Silverpip Field is bursting with silver pumpkins, the biggest and shiniest anyone has ever seen. “Is it treasure yet?” “Nearly, Tobble!”',
  'This time nobody calls for help. They push the heavy cart all the way to the Moon Market themselves, puffing and proud, and Big Gudrun waves her lantern from the road. They sell every single pumpkin. Clink, clink, clink! A great big pile of coins!',
  'A new postcard arrives, with a picture of Uncle Lysle in a stripy sunhat, building sandcastles. “Found it? The treasure was the digging. Love, Uncle Lysle.” “And the pushing,” adds Snorbert, rubbing his shoulder, looking secretly proud.',
  'Now the capybaras dig first and bathe after. “Is it treasure yet?” asks Tobble, holding a silver pumpkin. “Yes, Tobble,” says Vashti. “It always was.” She rolls the whole case file into one neat ball and pushes it home under the stars. Case closed!',
];

export default {
  id: 'vashti-rollaway-and-the-lazy-treasure',
  title: 'Detective Vashti Rollaway and the Case of the Lazy Treasure',
  mood: 'daytime',
  genre: 'fablesEffort',
  voice: 'case-file',
  touches: ['animal-detectives', 'small-outsmarts-big', 'shout-along'],
  source: {
    tale: 'Hercules and the Wagoner + The Farmer and His Sons',
    origin: "Aesop's Fables (two fables woven together)",
  },
  blurb:
    'Three capybaras would like their uncle’s buried treasure found, please, without getting out of the mud bath. Detective Vashti Rollaway is the size of a button, {name} has a very good question, and a giant moose would just like to know if anybody has tried pushing.',
  lesson: 'Hard work is a treasure of its own, and help comes to those who push first.',
  artStyle:
    'Warm, textured collage on brown kraft paper with torn-tissue skies, cut-paper soil in layered browns, pencil scribbles and little stuck-on case-file tags (CLUE 1, CLUE 2, WRONG GUESS, FACT, CASE CLOSED) with paper-clip shadows. Palette: earthy browns, moss green, pumpkin silver, a deep blue night sky with a creamy Milky Way. Detective Vashti Rollaway is a tiny shiny emerald-green dung beetle with a slightly too-long tan trench coat and a notebook on a string; she is almost always pushing a ball (a rolled postcard, mud, her case file), which grows bigger through the book. Snorbert is the largest capybara, chestnut brown, with a stripy bath towel over his shoulders and a bossy pointing paw. Lollie is a sandy capybara always chewing a reed or root. Teeny Tobble is a little round capybara with a dandelion clock tucked behind one ear. Big Gudrun is a huge, gentle, shaggy brown moose with a brass lantern hanging from her antlers. Uncle Lysle, seen only on postcards, is a grey-muzzled capybara in a stripy sunhat. Silverpip Field is hard and weedy at first, soft and dark later, and finally full of huge silver pumpkins. The child is the assistant on every page.',
  scenes: [
    'Vashti’s tiny office on the Moon Road; the child at her side; through the window a cart rolling downhill with three capybaras lying in it.',
    'Snorbert in a towel waving a postcard from a warm mud bath; Lollie chewing; Tobble peeping over the edge.',
    'Three case-file tags: CLUE 1 the postcard with DIG underlined three times, CLUE 2 a smooth-handled spade, CLUE 3 a hard weedy field; Vashti rolling the postcard into a ball.',
    'A WRONG GUESS tag: Vashti and the child digging under a scarecrow; one old boot with an indignant snail inside.',
    'A FACT tag: Vashti pushing a ball far bigger than herself; the three capybaras groaning in their mud bath.',
    'The capybaras digging: Snorbert pointing, Lollie chewing a root, Tobble holding up a duck-shaped potato; a marble and a teapot lid in the soil.',
    'The cart full of weeds and stones sunk in mud by the gate; Snorbert sitting with arms folded, shouting at the sky.',
    'Big Gudrun the moose, lantern on antlers, peering down kindly at the stuck cart and the capybaras.',
    'Everyone pushing: Vashti with her ball, the child on the wheel, three capybaras straining; Gudrun’s hoof hovering just near the cart.',
    'The whole field dug over; tired capybaras lying flat; Tobble asking his question; a CASE GONE COLD tag.',
    'Night: Vashti on top of her ball gazing at the creamy Milky Way; a FACT tag; worms wriggling below in soft soil; a CLUE 4 tag.',
    'The child kneeling by tiny green shoots across the dug field, asking a question; Vashti’s feelers twitching.',
    'Silverpip Field bursting with enormous silver pumpkins; the capybaras gaping; Tobble hugging one.',
    'The capybaras pushing a cart heaped with silver pumpkins to the Moon Market; coins piling up; Gudrun waving her lantern from the road.',
    'A postcard close-up: Uncle Lysle in a stripy sunhat building sandcastles; Snorbert rubbing his shoulder, secretly proud.',
    'A CASE CLOSED tag: the capybaras digging before their mud bath; Vashti pushing a ball made of the whole case file home under the stars, the child beside her.',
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
      ask: 'What should {name} take to the field: a big spade, or a little bucket?',
      options: [
        {
          icon: '⛏️',
          label: 'A big spade',
          line: '{name} grabs a big spade. Time to dig!',
        },
        {
          icon: '🪣',
          label: 'A little bucket',
          line: '{name} brings a little bucket. Time to dig!',
        },
      ],
    },
    {
      afterPage: 7,
      ask: 'The cart is stuck! What should {name} do: look closely at the wheel, or run to the Moon Road?',
      options: [
        {
          icon: '🔍',
          label: 'Look at the wheel',
          line: '{name} looks at the wheel. It is deep in the mud. Then someone very big comes along.',
        },
        {
          icon: '🏃',
          label: 'Run to the road',
          line: '{name} runs to the Moon Road. Someone very big is already coming.',
        },
      ],
    },
  ],
} satisfies StarterStory;
