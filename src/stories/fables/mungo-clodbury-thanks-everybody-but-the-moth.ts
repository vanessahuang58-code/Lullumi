import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Hello, farm. Hello, {name}.',
  '“Thank you, spade!”',
  '“Bad luck, sky!”',
  'Look! A little light.',
  'Stuck! “Bad luck!”',
  'Push, push… pop!',
  'Dig, dig… CLONK!',
  'A lost wellie!',
  'Golden seeds!',
  '“Thank you, dirt!”',
  '“And me?” says Moth.',
  '{name} saw Quilla!',
  '“Thank you, Quilla.”',
  'Plant, plant, plant.',
  'Glow, pumpkins, glow.',
  'Goodnight, two wellies.',
  'Goodnight, little light. Goodnight, {name}.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Look, {name}. Here’s a farm on a hill. Up in the sky, there are two moons. Farmer Mungo lives here. He’s a pig.',
  'When something good happens, he says thank you to things. “Thank you, spade! Thank you, gate!”',
  'When something bad happens, he yells at the sky. “Bad luck! That Luck Moth never helps me!”',
  'But look close, {name}! There’s a tiny moth by his ear. She has a tiny lantern. Her name is Quilla, and she always helps him!',
  'Mungo doesn’t look where he’s going. Squelch! His cart gets stuck in the mud. “Bad luck!” “Try to push it,” whispers Quilla.',
  '{name} and Mungo push the cart. Pop! It’s out! “Thank you, cart!” says Mungo. He doesn’t thank Quilla.',
  'Mungo goes to dig up some turnips. Dig, dig, dig… CLONK! What’s that?',
  'It’s his boot! He lost it a long time ago. And there’s a little can inside it.',
  'He opens the can. It’s full of gold seeds! They glow like tiny suns.',
  'Mungo is so happy that he dances. He puts flowers on the dirt. “Thank you, dirt!” he says.',
  'Quilla sits on his nose. “You thank the dirt,” she says. “But I hid that can for you, Mungo!”',
  '“Moths don’t do anything,” says Mungo. “Then who lights your way home every night?” asks {name}.',
  'Mungo looks at her little lantern. He looks at her tired wings. “It was you! Thank you, Quilla. I’m sorry.”',
  'They plant the gold seeds by the road. This time, Mungo doesn’t thank the dirt. He thanks Quilla!',
  'Up grow big pumpkins that glow like lamps! Now the road isn’t dark. The cart won’t get stuck again.',
  'Now it’s bedtime. Mungo has both of his boots on, even in bed! “Goodnight, Quilla. Thank you.”',
  'And goodnight to you, {name}. You see the little helpers that nobody else sees.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Look, {name}. Here is a farm on a hill under two moons, and Farmer Mungo, a pig with one green wellie.',
  'When something goes right, Mungo thanks it. “Thank you, spade! Thank you, gate! Thank you, nice stone!”',
  'When something goes wrong, he scowls at the sky. “Bad luck! That Luck Moth never helps me!”',
  'But look closer, {name}. By Mungo’s ear flies a tiny moth with a lantern. Her name is Quilla, and she is always helping.',
  'Mungo grumbles at the stars, not the path. Squelch! The cart gets stuck. “BAD LUCK!” Quilla whispers, “Try pushing.”',
  '{name} and Mungo lean on the cart and push together. POP! “Clever cart!” says Mungo. Quilla’s light flickers.',
  'In the top field, under a silver comet, Mungo digs the last turnips. Dig, lift, dig, lift… CLONK.',
  'Up comes something muddy and green. “My long-lost left wellie!” cries Mungo. And something is tucked inside.',
  'It is a little blue tin, full of golden seeds that glow like a hundred tiny suns.',
  'Mungo dances a jig and gives the hole a daisy crown. “Thank you, dear dirt! Thank you, spade!”',
  'Quilla lands on his snout. “You thank the dirt, and blame me for rain. But who hid that tin?”',
  '“Moths do nothing,” huffs Mungo. But {name} saw Quilla every night, and asks, “Then who lights your way home?”',
  'Mungo sees the glowing lane and the tired little wings. “Oh, Quilla. I never looked. Thank you. And sorry.”',
  'By moonlight, they plant the golden seeds down the lane. This time Mungo thanks Quilla, not the dirt.',
  'Up curl moon-pumpkins, glowing like orange lanterns. The path is lit all night, and no cart will stick again.',
  'Mungo goes to bed in two wellies. Pitter-pat, rain. “Rain is just rain,” he yawns. “Goodnight, Quilla. Thank you.”',
  'And you, {name}, with your noticing eyes, can rest too. On your windowsill, a tiny lantern-moth keeps watch. Goodnight.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Look, {name}. Here is a farm on Hushwillow Hill, where two moons hang low. Here is Farmer Mungo Clodbury, a round pig in a holey straw hat and one green wellie.',
  'When something goes right, Mungo thanks it, loud and proud. “Thank you, spade! Thank you, gate, for swinging! Thank you, little stone, for being a nice shape!”',
  'But when something goes wrong, he scowls at the stars. Rain? “Bad luck!” A stubbed toe? “Bad luck!” His lost left wellie? “That Luck Moth never helps me!”',
  'Now look closer, {name}. By Mungo’s ear flutters a moth no bigger than a button, with a lantern and tiny spectacles. Her name is Quilla Glimmerwing, and she is always helping.',
  'Tonight Mungo grumbles at the sky instead of watching the path. Squelch! The cart wheel sinks into mud. “BAD LUCK!” he bellows. Quilla whispers, “Try pushing, Mungo.”',
  '{name} and Mungo lean on the cart and push, soft and strong, together. Squelch… POP! “What a clever cart!” says Mungo. Quilla’s lantern gives a tired little flicker.',
  'Up in the top field, under a slow silver comet, Mungo digs the last turnips of the year. The night smells of cool earth. Dig, lift, dig, lift… CLONK.',
  'Mungo digs deeper, and up comes something muddy and green. “My WELLIE! My long-lost left wellie!” It is heavy, {name}, because something is tucked inside.',
  'Out slides a little blue tin. Mungo lifts the lid, and warm light spills over his snout. Inside are golden seeds, glowing like a hundred tiny suns.',
  'Mungo dances a jiggly jig and gives the hole a daisy crown. “Thank you, dear dirt! Thank you, splendid spade! Thank you, wellie, for keeping it safe!”',
  'Quilla lands on his snout, light as a whisper. “Mungo, you thank the dirt and the spade. When it rains, you blame me. But who tucked that tin there?”',
  '“Moths do nothing,” huffs Mungo. But {name} has seen Quilla light the lane and tie the turnip sack. So {name} asks softly, “Who lights your way home every night?”',
  'Mungo looks, really looks: the glowing lane, the tied sack, the tired little wings. His ears droop. “Oh, Quilla. I never saw the light by my ear. Thank you. And sorry.”',
  'By moonlight, the three of them plant the golden seeds down the lane, one, two, three. Mungo pats each one in, and this time he thanks Quilla, not the dirt.',
  'By the time the second moon is high, round moon-pumpkins glow along the path like orange lanterns. Now the lane is lit all night, and no cart will stick again.',
  'Mungo climbs into bed in both wellies, because he missed them. Pitter-pat, the rain begins. “Rain is just rain,” he yawns. “Goodnight, spade. Goodnight, Quilla. Thank you most.”',
  'And you, {name}, with your kind, noticing eyes, can rest now too. On your windowsill, a button-sized moth with a lantern keeps watch. “Thank you for noticing,” she whispers. Goodnight.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Look, {name}. Here is a farm on Hushwillow Hill, where two moons hang low like lamps. And here is Farmer Mungo Clodbury, a round pink pig in a holey straw hat and one green wellie.',
  'When something goes right, Mungo thanks it, loud and proud. “Thank you, spade, for digging! Thank you, gate, for swinging! Thank you, little stone, for being a nice shape!” ',
  'But when something goes wrong, he scowls up at the stars. Rain on the washing? “Bad luck!” A stubbed toe? “Bad luck!” His lost left wellie? “That Luck Moth again! She never helps me!”',
  'Now look closer, {name}. By Mungo’s ear flutters a moth no bigger than a button, with a lantern and tiny spectacles. Her name is Quilla Glimmerwing, and she is always helping.',
  'Tonight Mungo pulls his turnip cart home, grumbling at the sky instead of watching the path. Squelch! A wheel sinks into the mud. “BAD LUCK!” he bellows. Quilla whispers, “Try pushing, Mungo.”',
  '{name} and Mungo lean on the cart and push, soft and strong, together. Squelch, squelch… POP! Out rolls the wheel. “What a clever cart!” says Mungo. Quilla’s lantern gives a tired little flicker.',
  'Up in the top field, under a slow silver comet, Mungo digs the last turnips of the year. The night smells of cool earth and clover. Dig and lift, dig and lift… CLONK.',
  'Mungo digs deeper, and deeper still, and up comes something muddy and green. “My WELLIE! My long-lost left wellie!” It is heavy, {name}, because something is tucked inside.',
  'Out slides a little blue tin. Mungo lifts the lid, and a warm light spills over his snout. Inside are golden seeds, glowing like a hundred tiny suns. It is treasure, the kind that grows.',
  'Mungo dances a jig and gives the hole a daisy crown. He whispers to the soil. “Thank you, dear dirt! Thank you, splendid spade! Thank you, wellie, for keeping it safe!”',
  'Then Quilla lands on his snout, light as a whisper. “Mungo, you thank the dirt and the spade and the wellie. When it rains, you blame me. But who tucked that tin there, long ago?”',
  '“A moth?” huffs Mungo. “Moths do nothing.” But {name} has seen Quilla light the lane and tie the turnip sack. So {name} asks softly, “Mungo, who lights your way home every night?”',
  'Mungo looks, really looks: the glowing lane, the tied sack, the tired little wings. His ears droop. “Oh, Quilla. I shouted at the sky so long, I never saw the light by my ear. Thank you. And sorry.”',
  'By moonlight, the three of them plant the golden seeds down the lane, one, two, three. Mungo pats each one in, and this time he thanks Quilla, not the dirt.',
  'By the time the second moon is high, green vines curl up and round moon-pumpkins glow along the path like orange lanterns. Now the lane is lit all night, and no cart will ever stick again.',
  'Mungo climbs into bed wearing both wellies, because he missed them. Pitter-pat, the rain begins, and he only smiles. “Rain is just rain,” he yawns. “Goodnight, spade. Goodnight, Quilla. Thank you most of all.”',
  'And you, {name}, with your kind, noticing eyes, can rest now too. Look, on your windowsill: a button-sized moth with a lantern, keeping watch. “Thank you for noticing,” she whispers. Goodnight.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'Look, {name}. Here is a farm on Hushwillow Hill, where two moons hang low like lamps. And here is Farmer Mungo Clodbury, a round pink pig in a holey straw hat, one green wellie and one stripy sock.',
  'Mungo has a habit. When something goes right, he thanks it, loud and proud. “Thank you, spade, for digging! Thank you, gate, for swinging! Thank you, little stone, for being a nice shape!” He even thanks his hat.',
  'But when something goes wrong, Mungo scowls up at the stars. Rain on the washing? “Bad luck!” A stubbed toe? “Bad luck!” His left wellie, lost three summers ago? “That Luck Moth again! She never helps me!”',
  'Now look closer, {name}, the way only you can. By Mungo’s ear flutters a moth no bigger than a button, with a lantern on her back and tiny spectacles. Her name is Quilla Glimmerwing, and she is always helping.',
  'Tonight Mungo pulls his turnip cart home, grumbling at the sky instead of watching the path. Squelch! A wheel sinks deep into the mud. “BAD LUCK!” he bellows at the stars. Quilla whispers, “Try pushing, Mungo.”',
  '{name} and Mungo lean on the cart and push, soft and strong, together. Squelch, squelch… POP! Out rolls the wheel. “What a clever cart!” says Mungo, patting it. Quilla’s lantern gives a small, tired flicker.',
  'Up in the top field, under a slow silver comet, Mungo digs the last turnips of the year. Dig and lift, dig and lift, and the night smells of cool earth and clover. Then the spade goes… CLONK.',
  'Mungo digs deeper, and deeper still, and up comes something muddy and green. “My WELLIE!” he cries. “My long-lost left wellie!” And it is heavy, {name}, because something is tucked inside it.',
  'Out slides a little blue tin. Mungo lifts the lid, and a warm, honey-coloured light spills over his snout. Inside are golden seeds, glowing like a hundred tiny suns. It is treasure, the kind that grows.',
  'Mungo dances a jiggly jig. He makes the hole a daisy crown. He whispers to the soil and kisses the spade. “Thank you, dear dirt! Thank you, splendid spade! Thank you, wellie, for keeping it safe!”',
  'Then Quilla lands on the tip of his snout, light as a whisper. “Mungo,” she says, “you thank the dirt, the spade and the wellie. When it rains, you blame me. But who tucked that tin there, long ago?”',
  '“A moth?” huffs Mungo. “Moths do nothing.” But you saw Quilla, {name}. You saw her light the lane and tie the turnip sack, night after night. So {name} asks softly, “Mungo, who lights your way home?”',
  'Mungo looks, really looks: the glowing lane, the tied sack, the tired little wings. His ears droop. “Oh, Quilla. I shouted at the sky so long, I never saw the light right by my ear. Thank you. And sorry.”',
  'Then, by moonlight, the three of them plant the golden seeds along the lane, one, two, three, all the way down the hill. Mungo pats each one in, and this time he does not thank the dirt. He thanks Quilla.',
  'By the time the second moon is high, green vines curl up, and round moon-pumpkins glow along the path like soft orange lanterns. Now the lane is lit all night long, and no cart will ever stick again.',
  'Mungo climbs into bed wearing both wellies, because he missed them. Pitter-pat, the rain begins. He does not shout “bad luck.” He only smiles. “Rain is just rain,” he yawns. “Goodnight, spade. Goodnight, Quilla. Thank you most of all.”',
  'And you, {name}, with your kind, noticing eyes, it is time to rest too. Look, on your windowsill: a button-sized moth with a lantern, keeping watch. “Thank you for noticing,” she whispers. Goodnight.',
];

export default {
  id: 'mungo-clodbury-thanks-everybody-but-the-moth',
  title: 'Mungo Clodbury Thanks Everybody but the Moth',
  mood: 'bedtime',
  genre: 'fablesKindness',
  voice: 'tender-lyrical',
  touches: ['grumpy-heart', 'slow-down', 'talks-to-reader'],
  source: { tale: 'The Farmer and Fortune', origin: 'Aesopic tradition' },
  blurb:
    'Farmer Mungo thanks his spade, his gate and a nicely shaped stone, and blames the Luck Moth for every puddle. Then he digs up his long-lost wellie with treasure inside, and {name}, who has spotted a tiny lantern on every page, asks who really put it there.',
  lesson:
    'Say thank you to the ones who really help you, and don’t just blame bad luck when things go wrong.',
  artStyle:
    'Soft, glowing gouache on warm paper with gentle grainy texture, like a lamplit bedtime book: deep midnight blues and violets, honey-gold light, moss green and turnip purple. Hushwillow Hill is a rolling farm under two low round moons (one big and creamy, one small and pearly), with a muddy lane, a wooden turnip cart, a top field of turnips and, later, a lane of glowing orange moon-pumpkins. Mungo Clodbury is a round, pot-bellied pink pig with a freckled snout, patched blue dungarees, a battered straw hat with three holes (his left ear pokes through one), one green wellie on his right foot and a red-and-white stripy sock on his left, until the last pages, when he wears two green wellies, even in bed. Quilla Glimmerwing is a moth the size of a button with dusty lilac wings speckled with gold, tiny round spectacles, a little leather satchel and a warm glowing lantern on her back like a firefly bulb. Running visual gag: Quilla appears on EVERY page in a small corner, quietly helping (lighting the lane, tying the turnip sack, holding a leaf over Mungo’s hat in the rain, guiding the cart wheel) while Mungo thanks objects or scowls at the sky. The child is drawn noticing her. Mood: hushed, wondering and cosy, with a smile.',
  scenes: [
    'Hushwillow Hill at dusk under two low moons; the child walks up the lane to Mungo the pig in his holey straw hat, one green wellie and one stripy sock; a tiny lantern glow by his ear.',
    'Mungo beaming and thanking his spade, his swinging gate and a nicely shaped stone; he is bowing to his hat; Quilla tidies the gate latch in the corner.',
    'Mungo scowling and shaking a hoof at the starry sky: rain on the washing line, a stubbed toe, one bare stripy-socked foot; Quilla holds a leaf over his hat.',
    'Close-up: Quilla the button-sized moth with lantern and spectacles by Mungo’s ear; the child looking straight at her, smiling.',
    'Mungo hauling the turnip cart while glaring at the stars; one wheel sunk deep in a mud puddle; Quilla whispering in his ear.',
    'The child and Mungo pushing the cart together, mud splashing, the wheel popping free; Mungo patting the cart; Quilla’s lantern flickering tiredly.',
    'The top field under a slow silver comet; Mungo digging turnips; a big CLONK starburst at his spade.',
    'Mungo holding up a muddy green left wellie in delight; something heavy weighing down the toe.',
    'A little blue tin open in Mungo’s hooves, golden seeds glowing like tiny suns and lighting his snout.',
    'Mungo dancing a jig, a daisy crown placed around the hole, kissing the spade; Quilla sitting on the tin lid, chin in hands.',
    'Quilla perched on the tip of Mungo’s snout, wings folded, speaking gently; Mungo cross-eyed looking at her.',
    'Mungo huffing; behind him, small inset pictures of Quilla lighting the lane and tying the sack; the child asking a question.',
    'Mungo’s ears drooping as he finally sees the lit lane and the tired little moth; he cups her gently in his hooves.',
    'Mungo, the child and Quilla planting golden seeds in a row down the moonlit lane.',
    'A lane of glowing orange moon-pumpkins on curling vines, lighting the path down the hill under the second moon.',
    'Mungo tucked in bed wearing two green wellies, rain pattering on the window, smiling; Quilla in a matchbox bed on his bedside table.',
    'The child’s own windowsill at night: a button-sized moth with a lantern keeping watch over the sleeping child.',
  ],
  text: {
    '2-3': { simple: step1, harder: step2, challenging: step3 },
    '4-5': { simple: step2, harder: step3, challenging: step4 },
    '6-7': { simple: step3, harder: step4, challenging: step5 },
    '8-9': { simple: step4, harder: step5, challenging: step6 },
  },
  choices: [
    {
      afterPage: 5,
      ask: 'The cart is stuck! How should {name} help push: with a big “heave-ho!” or a quiet count of three?',
      options: [
        { icon: '💪', label: 'Big “heave-ho!”', line: '“Heave-ho!” calls {name}.' },
        { icon: '🤫', label: 'Quiet count of three', line: '“One, two, three,” counts {name}.' },
      ],
    },
    {
      afterPage: 13,
      ask: 'How should Mungo thank Quilla: with a moonflower, or a thimble of sweet nectar? What does {name} think?',
      options: [
        {
          icon: '🌸',
          label: 'A moonflower',
          line: 'Mungo gives Quilla a moonflower, and her lantern glows pink.',
        },
        {
          icon: '🍯',
          label: 'A thimble of nectar',
          line: 'Mungo pours Quilla a thimble of nectar, and her lantern glows pink.',
        },
      ],
    },
  ],
} satisfies StarterStory;
