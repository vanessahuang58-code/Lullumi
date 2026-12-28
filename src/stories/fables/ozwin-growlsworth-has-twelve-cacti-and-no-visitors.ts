import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Monday. Twelve cacti.',
  'One mouse. One nose!',
  '“Let me go!” “Ha!”',
  'Tuesday. OW! A thorn!',
  'Grumble, grumble. ROAR!',
  'Wednesday. Midge again.',
  'One, two, three… out!',
  'Thursday. A net!',
  'Seven knots. Nibble! Free!',
  'Friday. Midge in a jar!',
  'Help, {name}! Tell Ozwin!',
  'Saturday. “Roar!”',
  'Purrrrr.',
  '“She helped me. Twice!”',
  'Sunday. Two gloves!',
  'Thirteen cacti. Hooray!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'It’s Monday. Ozwin is a very grumpy lion. He sleeps by his twelve cactus plants. “I like them,” he says. “They don’t talk.”',
  'Here comes Midge. She’s a mouse who brings parcels, or boxes. Hers is so big that she can’t see. She runs right over his nose!',
  'He grabs her. “Please let me go!” she says. “I’ll help you one day.” “Ha! You’re so tiny!” says Ozwin. But he lets her go. Then he slams his door.',
  'It’s Tuesday. Ozwin takes care of his plants. OW! He gets a big thorn stuck in his paw.',
  'It hurts so much! But he doesn’t want to ask for help. So he roars and roars, all day. The whole town can hear him.',
  'It’s Wednesday. Midge comes back up the hill. She sees his sore paw. He roars at her. But she doesn’t run away!',
  'She pulls on the thorn. One, two, three… pop! It’s out! Ozwin looks at his paw. “Thank you,” he says.',
  'It’s Thursday. An inspector comes. He’s a stoat, and he’s mad about all the roaring. He hangs up a net. Ozwin walks right into it!',
  'Midge is back! She nibbles on the knots. Snip, snip! Ozwin is free. “I told you I would help!”',
  'It’s Friday. The inspector finds out that Midge helped. He puts her in a jar, up on Prickle Hill! “Tomorrow, the lion will roar at you!”',
  '“Midge is in a jar!” {name} tells Ozwin. “That’s not my problem.” But that night, he can’t sleep. He thinks about Midge.',
  'It’s Saturday. Everyone comes to see. “Roar at her!” says the inspector. They all cover their ears.',
  'Ozwin opens his mouth very wide. And then he purrs! He opens the jar, and Midge jumps out.',
  '“I let her go one time,” says Ozwin. “Then she helped me two times. Now I’m helping her.” “I’m sorry,” says the inspector.',
  'It’s Sunday. Midge still has that big box. It’s for Ozwin! There are thick gloves in it. Now the thorns can’t hurt his paws!',
  'Ozwin has a new plant. He named it Midge! And his door is open now. Everyone can come and see him.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'On Monday, Ozwin Growlsworth, the grumpiest lion on Prickle Hill, naps among his twelve cacti. “Cacti never chatter,” he says.',
  'Along comes Midge Haulwhisker, a delivery mouse, with a parcel ten times bigger than she is. She can’t see, and runs right over his nose!',
  'Ozwin pins her tail. “Let me go!” squeaks Midge. “One day I’ll help you!” “Ha!” He lets her go, and slams his door.',
  'On Tuesday, Ozwin repots cactus number seven with his bare paws. OW! One long thorn sticks right in his paw.',
  'He is far too proud to ask for help. He limps and grumbles one hundred grumbles, and roars at the whole market below.',
  'On Wednesday, Midge comes back up the hill with her parcel. She sees the sore paw. Ozwin roars, but she does not run.',
  'One tug, two tugs, three tugs… pop! Out comes the thorn. Ozwin stares at his paw. “…Thank you,” he mumbles.',
  'On Thursday, Inspector Stiffwhisker the stoat counts one hundred roar complaints, and hangs a big net on the path. Ozwin walks right into it!',
  'Midge nibbles one, two, three, four, five, six, seven knots. Snip! Ozwin is free. “See?” says Midge. “I told you.”',
  'On Friday, the inspector pops Midge into a jam jar. “For freeing the beast! Tomorrow he’ll roar you right out of Marrowby!”',
  '{name} tells Ozwin everything. “Not my problem,” he grumbles. But that night he counts his cacti twelve times, and can’t sleep.',
  'On Saturday, three hundred animals crowd the market. The inspector opens the gate. “Roar her away!” Everyone covers their ears.',
  'Ozwin opens his great big mouth, wide, wider… and purrs. Then he lifts the jar lid, and Midge climbs onto his nose.',
  '“I let her go once,” says Ozwin. “She helped me twice. Kindness keeps coming back.” The inspector drops his clipboard and says sorry.',
  'On Sunday, Midge finally delivers her parcel. Inside are two thick gardening gloves and a note: “For the lion on Prickle Hill.” They were for him all along!',
  'Now there are thirteen cacti on Prickle Hill. The new tiny one is called Midge. And Ozwin’s door is open to visitors, even chatty ones.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'On Monday, Ozwin Growlsworth, the grumpiest lion on Prickle Hill, naps among his twelve cacti in a striped gardening apron. He likes cacti best of all. “Cacti never chatter,” he says.',
  'Along comes Midge Haulwhisker, a delivery mouse, carrying a parcel ten times bigger than she is. “I’ve got it, I’ve got it!” She can’t see a thing, and runs right over Ozwin’s nose!',
  'Ozwin pins her tail under one big paw. “Let me go!” squeaks Midge. “One day I’ll help you!” “Ha! A mouse, help ME?” He lets her go, and slams his door on her parcel.',
  'On Tuesday, Ozwin repots cactus number seven, called Spikella, with his bare paws, because gloves are for fussy people. OW! One long, sharp thorn sticks right in the middle of his paw.',
  'He is far too proud to ask anyone for help. So he limps about and grumbles one hundred grumbles, and roars down at the whole of Marrowby Market below. The pigeons drop their pies.',
  'On Wednesday, Midge comes puffing back up the hill with her enormous parcel. She sees the sore, swollen paw. Ozwin gives her his biggest roar, but this time she does not run.',
  'She grips the thorn with both tiny paws. One tug, two tugs, three tugs… pop! Out it comes. Ozwin stares at his paw for a long time. “…Thank you,” he mumbles to his feet.',
  'On Thursday, Inspector Stiffwhisker the stoat counts one hundred roar complaints on his clipboard. He blows his whistle, and hangs a big rope net across the path. Ozwin walks right into it!',
  'Midge hears the grumbling and comes running. She nibbles one, two, three, four, five, six, seven knots. Snip! The net falls open and Ozwin is free. “See?” says Midge. “I told you.”',
  'On Friday, the inspector pops Midge into a jam jar. “For setting the beast loose! Tomorrow, at the Saturday market, he will roar you right out of Marrowby!” He blows his whistle twice.',
  '{name} tells Ozwin everything. “Not my problem,” he grumbles, and turns his back. But that night he counts his cacti twelve times, then twelve times again, and he cannot sleep one wink.',
  'On Saturday, three hundred animals crowd the market square. Midge sits in her jar on the stage. The inspector opens the gate for Ozwin. “Roar her away!” Everyone covers their ears.',
  'Ozwin opens his great big mouth, wide, then wider, then even wider… and purrs. A deep, rumbly purr. Then he lifts the jar lid with one claw, and Midge climbs up onto his nose.',
  '“I let her go once,” says Ozwin, to everyone. “She helped me twice. That’s how kindness works. It keeps coming back.” The inspector drops his clipboard, goes pink, and says sorry.',
  'On Sunday, Midge finally delivers her parcel. Inside are two thick, padded gardening gloves, and a note: “For the lion on Prickle Hill. Mind the prickles!” They were for him all along.',
  'Now there are thirteen cacti on Prickle Hill. The new tiny one is called Midge. Ozwin wears his gloves every day, and his door is open to visitors, even the very chatty ones.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'On Monday, Ozwin Growlsworth, the grumpiest lion on Prickle Hill, naps among his twelve cacti in a striped gardening apron. He likes cacti best of all, much better than visitors. “Cacti never chatter,” he says.',
  'Along comes Midge Haulwhisker, a delivery mouse, carrying a parcel ten times bigger than she is. “I’ve got it, I’ve got it, no help needed!” She can’t see a thing, and runs right over Ozwin’s nose!',
  'Ozwin pins her tail under one enormous paw. “Let me go!” squeaks Midge. “One day I’ll help you!” “Ha! A mouse, help ME?” He lets her go anyway, and slams his door on her parcel.',
  'On Tuesday, Ozwin repots cactus number seven, called Spikella, with his bare paws, because gloves are for fussy people. OW! One long, sharp thorn sticks right in the squishy middle of his paw.',
  'He is far too proud to ask anyone for help. So he limps about and grumbles one hundred grumbles, and roars down at the whole of Marrowby Market below. The pigeons drop their pies in fright.',
  'On Wednesday, Midge comes puffing back up the hill, still dragging her enormous parcel. She sees the sore, swollen paw. Ozwin gives her his very biggest roar, but this time she does not run away.',
  'She grips the thorn with both tiny paws and leans back. One tug, two tugs, three tugs… pop! Out it comes. Ozwin stares at his paw for a long time. “…Thank you,” he mumbles to his feet.',
  'On Thursday, Inspector Stiffwhisker the stoat counts one hundred roar complaints on his clipboard. He blows his whistle, and hangs a big rope net across the path to catch the noisy beast. Ozwin walks right into it!',
  'Midge hears the grumbling and comes running. She nibbles one, two, three, four, five, six, seven knots, as fast as her teeth can go. Snip! The net falls open and Ozwin is free. “See?” says Midge. “I told you.”',
  'On Friday, the inspector pops Midge into a jam jar. “For setting the beast loose! Tomorrow, at the Saturday market, he will roar you right out of Marrowby, and serve you right!” He blows his whistle twice.',
  '{name} tells Ozwin everything. “Not my problem,” he grumbles, and turns his back. But that night he counts his cacti twelve times, then twelve times again, and he cannot sleep one single wink.',
  'On Saturday, three hundred animals crowd the market square, munching popcorn. Midge sits in her jar on the stage. The inspector opens the gate for Ozwin. “Roar her away!” Everyone covers their ears and waits.',
  'Ozwin opens his great big mouth, wide, then wider, then even wider than that… and purrs. A deep, rumbly, tummy-tickling purr. Then he lifts the jar lid with one careful claw, and Midge climbs up onto his nose.',
  '“I let her go once,” says Ozwin, to all three hundred animals. “She helped me twice. That’s how kindness works. It keeps coming back.” The inspector drops his clipboard, goes very pink, and says sorry.',
  'On Sunday, Midge finally delivers her parcel. Inside are two thick, padded gardening gloves, and a note: “For the lion on Prickle Hill. Mind the prickles! Love, Auntie Growlsworth.” They were for him all along.',
  'Now there are thirteen cacti on Prickle Hill. The new tiny one is called Midge. Ozwin wears his gloves every single day, and his door is open to visitors, even the very, very chatty ones.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'On Monday, Ozwin Growlsworth, the grumpiest lion on Prickle Hill, naps among his twelve cacti in a striped gardening apron, his mane tied up in a bun. He likes cacti best of all, much better than visitors. “Cacti never chatter,” he says.',
  'Along comes Midge Haulwhisker, a delivery mouse, carrying a parcel ten times bigger than she is. “I’ve got it, I’ve got it, absolutely no help needed!” She can’t see a single thing over the top, and runs right over Ozwin’s nose!',
  'Ozwin pins her tail under one enormous paw. “Let me go!” squeaks Midge. “One day I’ll help you, I promise!” “Ha! A mouse, help ME?” He lets her go anyway, because she is too small to bother with, and slams his door on her parcel.',
  'On Tuesday, Ozwin repots cactus number seven, called Spikella, with his bare paws, because he says gloves are for fussy people. OW! One long, needle-sharp thorn sticks right in the squishy middle of his paw.',
  'He is far too proud to ask anyone for help. So he limps about and grumbles one hundred grumbles, and roars down at the whole of Marrowby Market below. The pigeons drop their pies in fright, and somebody writes a complaint.',
  'On Wednesday, Midge comes puffing back up the hill, still dragging her enormous, slightly squashed parcel. She sees the sore, swollen paw. Ozwin gives her his very biggest, loudest roar, but this time she does not run away.',
  'She grips the thorn with both tiny paws, plants her feet and leans back. One tug, two tugs, three tugs… pop! Out it comes. Ozwin stares at his paw for a very long time. “…Thank you,” he mumbles to his feet.',
  'On Thursday, Inspector Stiffwhisker the stoat counts one hundred roar complaints on his clipboard. He blows his whistle, very officially, and hangs a big rope net across the path to catch the noisy beast. Ozwin walks right into it!',
  'Midge hears the grumbling and comes running. She nibbles one, two, three, four, five, six, seven knots, as fast as her little teeth can go. Snip! The net falls open and Ozwin tumbles free. “See?” says Midge. “I told you so.”',
  'On Friday, the inspector pops Midge into a jam jar with holes in the lid. “For setting the beast loose! Tomorrow, at the Saturday market, he will roar you right out of Marrowby, and serve you right!” He blows his whistle twice.',
  '{name} tells Ozwin everything. “Not my problem,” he grumbles, and turns his back. But that night he counts his cacti twelve times, then twelve times again, then once more for luck, and he cannot sleep one single wink.',
  'On Saturday, three hundred animals crowd the market square under the two pale moons, munching popcorn. Midge sits in her jar on the stage. The inspector opens the gate for Ozwin. “Roar her away!” Everyone covers their ears and waits.',
  'Ozwin opens his great big mouth, wide, then wider, then even wider than anyone thought a mouth could go… and purrs. A deep, rumbly, tummy-tickling purr. Then he lifts the jar lid with one careful claw, and Midge climbs up onto his nose.',
  '“I let her go once,” says Ozwin, to all three hundred animals. “And she helped me twice. That’s how kindness works. It keeps coming back, like a boomerang.” The inspector drops his clipboard, goes very pink, and says sorry.',
  'On Sunday, Midge finally delivers her parcel. Inside are two thick, padded gardening gloves, and a note: “For the lion on Prickle Hill. Mind the prickles! Love, Auntie Growlsworth.” They were for him all along. He had slammed the door on them.',
  'Now there are thirteen cacti on Prickle Hill. The new tiny one is called Midge, and it is the prickliest of all. Ozwin wears his gloves every single day, and his door is open to visitors, even the very, very, very chatty ones.',
];

export default {
  id: 'ozwin-growlsworth-has-twelve-cacti-and-no-visitors',
  title: 'Ozwin Growlsworth Has Twelve Cacti and No Visitors',
  mood: 'daytime',
  genre: 'fablesKindness',
  voice: 'counting-days',
  touches: ['grumpy-heart', 'small-outsmarts-big', 'counting-along'],
  source: {
    tale: 'Androcles and the Lion + The Lion And The Mouse',
    origin: "Aesop's Fables (two fables woven together)",
  },
  blurb:
    'A grumpy lion who prefers cacti to company slams the door on a mouse with a very big parcel. One week, one thorn, seven knots and three hundred popcorn-munching neighbours later, {name} finds out what was in the parcel.',
  lesson:
    'Be kind, even to someone very small: kindness keeps coming back, and the smallest friend can help the most.',
  artStyle:
    'Warm, sunny crayon and gouache on cream paper with dusty cactus greens, terracotta pots, mustard yellows and a pink-orange sky with two pale daytime moons; each day of the week painted in big hand-lettered words in the corner of its page. Prickle Hill is a round sandy hill with a stone cottage and a round red door, twelve potted cacti in a row (each a different shape, each with a tiny name tag), and Marrowby Market at its foot with striped awnings, pie stalls and pigeons. Ozwin Growlsworth is a huge, heavy-browed tawny lion with his shaggy mane tied up in a messy bun, wearing a red-and-white striped gardening apron; his scowl softens a little each day. Midge Haulwhisker is a tiny brown mouse in a little blue delivery cap and satchel, always hauling a lumpy brown-paper parcel much bigger than herself, tied with string, getting more squashed every day. Inspector Stiffwhisker is a thin white stoat with a black tail tip, a whistle on a cord and a clipboard of complaints. The child is a market visitor who keeps turning up at the right moment.',
  scenes: [
    'Monday: Ozwin in his striped apron and mane bun, napping among twelve named cacti, a do-not-disturb sign on his red door.',
    'Midge, invisible behind a giant parcel, running straight up and over the sleeping lion’s nose.',
    'Ozwin holding Midge’s tail under one paw, laughing; then the red door slamming on the parcel.',
    'Tuesday: Ozwin repotting a cactus named Spikella bare-pawed; a thorn in his paw; a pair of gloves ignored on a hook.',
    'Ozwin limping and roaring from the hilltop; pigeons in the market below dropping their pies.',
    'Wednesday: Midge dragging the squashed parcel uphill, standing her ground as Ozwin roars.',
    'Midge leaning back with both paws on the thorn; pop; Ozwin staring at his paw.',
    'Thursday: Inspector Stiffwhisker blowing his whistle beside a rope net; Ozwin tangled in it.',
    'Midge nibbling through knot after knot, numbered one to seven; the net falling open.',
    'Friday: Midge in a jam jar with holes in the lid, the inspector pointing at a poster of the Saturday market.',
    'The child on Ozwin’s doorstep explaining; night, and Ozwin awake in bed counting cacti through the window.',
    'Saturday: a huge crowd with popcorn in the market square, Midge in her jar on the stage, everyone covering their ears.',
    'Ozwin’s enormous open mouth, a tiny purr drawn in curly lines; Midge climbing onto his nose.',
    'Ozwin speaking to the crowd with Midge on his nose; the inspector’s clipboard falling, his cheeks pink.',
    'Sunday: the parcel opened at last on the doorstep: two big padded gloves and a note from Auntie.',
    'Thirteen cacti, the newest a tiny prickly one labelled Midge; Ozwin in gloves, his door wide open to visitors.',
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
      ask: 'Ozwin slammed the door on Midge’s parcel. What should {name} do?',
      options: [
        {
          icon: '✊',
          label: 'Knock again',
          line: '{name} knocks again. Knock, knock. Just snoring.',
        },
        {
          icon: '📝',
          label: 'Leave a note',
          line: '{name} leaves a note on the door. Ozwin snores.',
        },
      ],
    },
    {
      afterPage: 10,
      ask: 'Midge is in a jar! How should {name} get up Prickle Hill fast?',
      options: [
        {
          icon: '🏃',
          label: 'Run up the hill',
          line: '{name} runs all the way up Prickle Hill.',
        },
        {
          icon: '🛒',
          label: 'Ride a pie cart',
          line: '{name} rides a wobbly pie cart up Prickle Hill.',
        },
      ],
    },
  ],
} satisfies StarterStory;
