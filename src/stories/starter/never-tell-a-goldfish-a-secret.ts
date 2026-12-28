import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Never tell a goldfish a secret.',
  'This is Gordon.',
  '{name} tells Gordon. Shh.',
  'Blub. Blub. Blub.',
  'Everybody knows!',
  'Was it Thaddeus?',
  'No. Too slow.',
  'Was it Pistachio? “Party!”',
  'Look. A bubble.',
  'P-A-R-T-Y. Gordon!',
  'Gordon is invited.',
  'SURPRISE! Blub.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'This book has one rule. Never tell a goldfish a secret. Why? You’ll see!',
  'This is Gordon. Gordon is a goldfish. His bowl is by the window, and the window is open.',
  '{name} has a secret. There will be a surprise party for Grandma Winifred! {name} whispers the secret to Gordon.',
  'Gordon doesn’t say a word. He’s a fish! He just blows bubbles. One bubble. Two bubbles. Lots of bubbles.',
  'The next day, everyone on the street knows about the party. Even Grandma knows! Oh no! Who told the secret?',
  'Was it Thaddeus the tortoise? He has pink frosting on his nose. Hmm!',
  'No. Thaddeus is very slow. It takes him all day to walk across the kitchen! He couldn’t tell the whole street.',
  'Was it Pistachio the parrot? He shouts, “Party! Party!” Hmm!',
  'No. Pistachio says “Party!” all the time. He even says it in the bath! Now, look at Gordon’s bubble.',
  'There are letters in the bubbles! They spell P-A-R-T-Y! The bubbles went out the window, and everyone read them. It was Gordon!',
  'Now the party isn’t a surprise. Is Gordon sorry? He’s a fish, so we don’t know. {name} asks him to come anyway.',
  '“SURPRISE!” everyone shouts. Grandma pretends that she didn’t know. And Gordon blows one more bubble.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'This book has one rule, and it is a very good rule. Never tell a goldfish a secret. Remember that.',
  'This is Gordon. Gordon is a goldfish. Gordon’s bowl sits by the kitchen window. The window is open. Remember that too.',
  '{name} has a secret: a surprise party for Grandma Winifred, on Saturday at three o’clock. {name} whispers it to Gordon.',
  'Gordon says nothing. Gordon is a fish. But Gordon always blows bubbles when somebody whispers. Lots of bubbles. Do not worry about the bubbles.',
  'The next morning, the mail carrier winks. The baker says, “See you Saturday!” Grandma Winifred says, “I wonder what’s happening Saturday.”',
  'Somebody told. {name} looks for clues. Thaddeus the tortoise was in the kitchen. Thaddeus loves anything pink. Thaddeus has pink frosting on his nose.',
  'But Thaddeus takes a whole day to cross the kitchen. He could never tell the whole street by morning. Not Thaddeus.',
  'Pistachio the parrot flaps his wings. “Party! Party!” he squawks. Very suspicious. {name} looks at Pistachio for a long time.',
  'But Pistachio says “Party!” about everything: crackers, baths, Tuesdays. Now look at Gordon. Gordon is blowing a bubble.',
  'The bubble floats out the window. It spells P-A-R-T-Y. The next one spells SATURDAY. It was Gordon. We did warn you.',
  'The surprise is ruined. Is Gordon sorry? Hard to say. Gordon is a fish. {name} thinks about it, and invites Gordon anyway.',
  'On Saturday, Grandma Winifred says, “SURPRISE? For ME?” and acts very surprised. Gordon wears a tiny paper hat. Gordon blows one more bubble.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'This book has one rule, and it is a very good rule. Never tell a goldfish a secret. Not a big secret. Not a small secret. Remember that.',
  'This is Gordon. Gordon is a goldfish. Gordon has orange fins and a very calm face. Gordon’s bowl sits by the kitchen window. The window is open. Remember that too.',
  '{name} has a secret: a surprise party for Grandma Winifred, on Saturday at three o’clock, with a cake. {name} leans close to the bowl and whispers it to Gordon.',
  'Gordon says nothing. Gordon is a fish. But Gordon always blows bubbles when somebody whispers. One bubble. Then another. Then quite a lot. Do not worry about the bubbles. Probably.',
  'The next morning, the mail carrier winks at {name}. The baker says, “See you Saturday!” And Grandma Winifred says, “I wonder what’s happening on Saturday.” Everybody knows.',
  'Somebody told. {name} looks for clues. Thaddeus the tortoise was in the kitchen yesterday. Thaddeus loves anything pink. Thaddeus has pink frosting on his nose. That is a clue.',
  'But Thaddeus takes a whole day to cross the kitchen. He could never tell all of Linden Street by morning. The frosting was from a cupcake. Not Thaddeus.',
  'Pistachio the parrot flaps his green wings. “Party! Party!” he squawks. That is very suspicious. {name} looks at Pistachio for a long, long time.',
  'But Pistachio says “Party!” about everything: crackers, baths, Tuesdays and the vacuum cleaner. He doesn’t know about Saturday. Now look at Gordon. Gordon is blowing a bubble.',
  'The bubble floats up, out of the open window, over the street. It spells P-A-R-T-Y. The next one spells SATURDAY. The next one spells 3 O’CLOCK. It was Gordon. We did warn you.',
  'The surprise is ruined. Is Gordon sorry? Hard to say. Gordon is a fish. {name} thinks about it, and decides that Gordon is invited anyway. Everyone loves a party.',
  'On Saturday at three, Grandma Winifred opens the door. “SURPRISE? For ME?” she says, acting very surprised. Gordon wears a tiny paper hat. Gordon blows one more bubble. It says SHHH.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'This book has one rule, and it is a very good rule. Never tell a goldfish a secret. Not a big secret. Not a small secret. Not even a medium one. Remember that.',
  'This is Gordon. Gordon is a goldfish. Gordon has orange fins and a very calm face. Gordon’s bowl sits on the kitchen windowsill. The window is open. Remember that too. It will matter later.',
  '{name} has a secret: a surprise party for Grandma Winifred, on Saturday at three o’clock, with cake and balloons. {name} leans close to the bowl and whispers it to Gordon.',
  'Gordon says nothing. Gordon is a fish. But Gordon always blows bubbles when somebody whispers. One bubble. Then another. Then, quite quickly, a lot of bubbles. Do not worry about the bubbles. Probably.',
  'The next morning, the mail carrier winks at {name}. The baker says, “See you Saturday!” And Grandma Winifred says, “I wonder what could possibly be happening on Saturday.” Everybody knows.',
  'Somebody told. {name} looks for clues. Thaddeus the tortoise was in the kitchen yesterday. Thaddeus loves anything pink: pink socks, pink petals, pink frosting. Thaddeus has pink frosting on his nose. A very sticky clue.',
  'But Thaddeus takes a whole day to cross the kitchen. He could never tell all of Linden Street by morning. And the frosting was from a cupcake he found under the table. Not Thaddeus.',
  'Pistachio the parrot flaps his green wings. “Party! Party!” he squawks, and bobs his head. That is very suspicious. {name} looks at Pistachio for a long, long time. Pistachio looks back.',
  'But Pistachio says “Party!” about everything: crackers, baths, Tuesdays and the vacuum cleaner. He doesn’t know anything about Saturday. Now look at Gordon. Gordon is blowing a bubble. Look closely.',
  'The bubble floats up, out of the open window, over the rooftops. It spells P-A-R-T-Y. The next one spells SATURDAY. The next one spells 3 O’CLOCK. It was Gordon. It was always Gordon. We did warn you.',
  'The surprise is ruined. Is Gordon sorry? Hard to say. Gordon is a fish. {name} thinks about it for a while, and decides that Gordon is invited anyway. Secrets come and go, but friends stay.',
  'On Saturday at three, Grandma Winifred opens the door. “SURPRISE? For ME?” she says, acting very, very surprised. Gordon wears a tiny paper hat. Gordon blows one more bubble. It says SHHH. Too late, Gordon.',
];

/** Ages 8-9 challenging. */
const step6: PageTexts = [
  'This book has one rule, and it is a very good rule. Never tell a goldfish a secret. Not a big secret. Not a small secret. Not even a medium-sized one. We are telling you now so that nobody can say they were not told.',
  'This is Gordon. Gordon is a goldfish. Gordon has orange fins, one wiggly strand of pondweed stuck to his tail, and a very calm face. Gordon’s bowl sits on the kitchen windowsill. The window is open. Remember that. It will matter later.',
  '{name} has a secret: a surprise party for Grandma Winifred, on Saturday at three o’clock, with cake and yellow balloons. {name} leans close to the bowl, checks that nobody is listening, and whispers it to Gordon.',
  'Gordon says nothing. Gordon is a fish. But Gordon has one habit: whenever somebody whispers, Gordon blows bubbles. One bubble. Then another. Then, quite quickly and with great concentration, a lot of bubbles. Do not worry about the bubbles. Probably.',
  'The next morning, the mail carrier winks at {name}. The baker says, “See you Saturday!” The lady at number nine waves a party hat. And Grandma Winifred says, “I wonder what could possibly be happening on Saturday.” Everybody knows.',
  'Somebody told. {name} puts on a thinking face and looks for clues. Thaddeus the tortoise was in the kitchen yesterday. Thaddeus loves anything pink: pink socks, pink petals, pink frosting. Thaddeus has pink frosting on his nose. A very sticky clue.',
  'But Thaddeus takes a whole day to cross the kitchen, and most of a week to cross the garden. He could never tell all of Linden Street by morning. The frosting came from a cupcake under the table. Not Thaddeus.',
  'Pistachio the parrot flaps his green wings. “Party! Party!” he squawks, and bobs his head up and down. That is very suspicious. {name} looks at Pistachio for a long, long time. Pistachio looks back. Nobody blinks.',
  'But Pistachio says “Party!” about everything: crackers, baths, Tuesdays, rain and the vacuum cleaner. He doesn’t know anything about Saturday. So who is left? Look at Gordon. Gordon is blowing a bubble. Look very closely.',
  'The bubble floats up, out of the open window, over the rooftops of Linden Street. It spells P-A-R-T-Y. The next one spells SATURDAY. The next one spells 3 O’CLOCK. It was Gordon. It was always Gordon. We did warn you.',
  'The surprise is ruined. Is Gordon sorry? It is hard to say. Gordon is a fish, and his face looks exactly the same as always. {name} thinks about it for a while, and decides that Gordon is invited anyway. Secrets come and go, but friends stay.',
  'On Saturday at three, Grandma Winifred opens the door. “SURPRISE? For ME?” she says, acting very, very surprised, and only winking a little. Gordon wears a tiny paper hat. Gordon blows one more bubble. It says SHHH. Too late, Gordon.',
];

export default {
  id: 'never-tell-a-goldfish-a-secret',
  title: 'Never Tell a Goldfish a Secret',
  mood: 'daytime',
  genre: 'mysteries',
  voice: 'deadpan',
  touches: ['talks-to-reader'],
  blurb:
    '{name} tells Gordon the goldfish about Grandma Winifred’s surprise party. By morning, the whole street knows. Who told? (We did warn you.)',
  lesson: 'Some secrets slip out, but friends are still friends.',
  artStyle:
    'Dry, quiet picture-book art in flat, muted gouache with crisp pencil edges and lots of empty space, so the reader can spot clues the narrator does not mention: a tidy kitchen with a round fishbowl on the windowsill and the window open, rows of terraced houses on Linden Street. Gordon is a small orange goldfish with a calm, unreadable face and big round eyes. Thaddeus is a wrinkly old tortoise with pink frosting on his nose. Pistachio is a bright green parrot on a perch. The bubbles drift out of the window and, if you look closely, they form little letters. Grandma Winifred wears a cardigan and pearl earrings. Soft creams, olive greens and goldfish orange; funny, still and deadpan.',
  scenes: [
    'A goldfish bowl alone on a windowsill. The window is open.',
    'Gordon the goldfish, close up, with a perfectly calm face.',
    '{name} whispering to the bowl, hand cupped.',
    'Gordon blowing a long line of bubbles.',
    'The mail carrier winking and the baker waving on Linden Street.',
    'Thaddeus the tortoise with pink frosting on his nose.',
    'Thaddeus, very slowly, halfway across the kitchen floor.',
    'Pistachio the green parrot squawking on his perch.',
    'Gordon blowing one bubble; it starts to drift up.',
    'Bubbles floating over the rooftops, spelling PARTY and SATURDAY.',
    '{name} writing GORDON on an invitation.',
    'Grandma Winifred acting surprised; Gordon in a tiny paper hat; a bubble saying SHHH.',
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
      ask: 'What cake should {name} plan for the secret party?',
      options: [
        {
          icon: '🍋',
          label: 'Lemon cake',
          line: 'A lemon cake for the party. Shh. It’s a secret.',
        },
        {
          icon: '🍓',
          label: 'Strawberry cake',
          line: 'A strawberry cake for the party. Shh. It’s a secret.',
        },
      ],
    },
    {
      afterPage: 6,
      ask: 'Thaddeus has frosting on his nose! How should {name} check?',
      options: [
        {
          icon: '🐢',
          label: 'Ask Thaddeus',
          line: '{name} asks Thaddeus, very seriously, “Did you tell?”',
        },
        {
          icon: '🔍',
          label: 'Look for tracks',
          line: '{name} looks for tracks. There are very few tracks.',
        },
      ],
    },
  ],
} satisfies StarterStory;
