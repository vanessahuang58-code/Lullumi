import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Sleepover, {name}! We lost.',
  'Bendy weasels! Zero wins.',
  'A bell! Who ties it?',
  'Captains! Big hats!',
  'Taller! Taller! Duck!',
  'Ready… steady… “I’m awake!”',
  'Got the acorn! Run!',
  'BONK! Stuck!',
  'Tag! Tag! Oh dear.',
  'Hats off, {name}! Pop!',
  'No more big hats.',
  'Jingle, jingle! Ha!',
  'Bunk beds. Jingle.',
  'Night-night, {name}.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  '{name} is sleeping over at a mouse house. Tibby and Thimblewick are the mouse kids. “We lost AGAIN, Papa!” says Tibby.',
  'They play a game with the weasels next door. You have to get the other team’s acorn. “They’re so bendy!” says Thimblewick. “We always lose.”',
  '“Let’s tie a bell on them, so we can hear them come!” says Thimblewick. “That’s nice,” says Papa. “But who will do it?” Nobody wants to!',
  '“I know!” says Tibby. “We need captains! They tell the team what to do. And they have BIG hats!”',
  'They put more and more things on their hats. Now the hats are so tall! “Can you still get in the door?” asks Papa.',
  'Papa blows the whistle to start the game. But he falls asleep first! “I’m awake! GO!”',
  'The mice run up, and they grab the acorn! Now they have to run home. The weasels run after them!',
  'The mice run through a hole in the hedge. Zip! Zip! Then BONK! The two tall hats get stuck!',
  '“Tag! We got you!” laugh the weasels. The mice lose again. And Tibby and Thimblewick are still stuck!',
  'They all pull and pull. Then {name} has an idea. “Take off the HATS!” Pop! Pop! They’re free!',
  '“Those hats made us look big,” says Tibby. “But they got us stuck!” Papa smiles. “Mm-hm.”',
  'Pruett is one of the weasels. “Can I wear the bell? I like it!” she says. Jingle! So she puts it on herself. Now they can hear her!',
  'Now it’s time for bed. “Can we have SMALL hats tomorrow?” whispers Tibby. “Go to sleep,” says Papa.',
  '“Goodnight, Tibby. Goodnight, Thimblewick. Goodnight, {name},” says Papa. Next door, a bell goes jingle. Zzz.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  '{name} is sleeping over at the Nibblecombe mouse house. Tibby flops on the rug. “We lost AGAIN, Papa!” “Lost what, sweet pea?”',
  '“Acorn Dash,” says Thimblewick. “The weasels next door are SO bendy. We’ve played ten times.” “And we won zero,” says Tibby.',
  'Thimblewick has an idea. “Let’s tie a bell on Pruett!” Everyone cheers. Papa stirs the cocoa. “Lovely. Who’s going to tie it?” Silence.',
  '“Saying is easy,” says Papa. “Doing is the tricky bit.” Tibby jumps up. “I KNOW! We need captains! With big hats!”',
  'Tibby’s hat grows taller and taller. Thimblewick’s hat gets a snack pocket. “Can you still fit through the door?” asks Papa. “Captains duck!”',
  'At sunset, Papa sits in the deckchair with a whistle. Pruett and Pipsnap the weasels giggle at the hats. “Ready… steady…” Snore. “I’m awake! GO!”',
  'The mice sneak up and grab the weasels’ acorn! “CHARGE!” shouts Captain Tibby. The weasels bend round the flowerpots and chase.',
  'Everyone dashes for the Hedge Hole. Zip, zip, zip go the other mice. Then BONK! BONK! The captains’ hats are stuck!',
  '“Tag! Tag!” giggle Pruett and Pipsnap. The mice lose, eleven times now. And Tibby and Thimblewick are still stuck in the hedge.',
  'Everyone pulls, even the weasels. Then {name} has an idea. “Take off the HATS!” Pop! Pop! Out tumble Tibby and Thimblewick.',
  '“Funny thing,” says Papa. “Big fancy hats make you look important, and then they make you stuck.” “And squash snacks,” says Thimblewick.',
  'But first, Pruett picks up the bell. “Can I wear it? It jingles nice!” She ties it on herself. Then everybody plays, no hats.',
  'Later, in the bunk beds, Tibby whispers, “Tomorrow, maybe SMALL hats?” “Sleep,” says Papa. From next door comes a tiny jingle.',
  'Papa tucks everyone in. “Night, Tibby. Night, Thimblewick. Night, {name}.” He sits down. “I’m awake…” Snore. Jingle. Goodnight.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'It’s a sleepover at the Nibblecombe mouse house, in the roots of the pear tree on Hollyhock Lane. Tibby flops on the rug next to {name}. “We lost AGAIN, Papa!” “Lost what, sweet pea?”',
  '“Acorn Dash,” says Thimblewick. “You grab the weasels’ acorn and run home through the Hedge Hole. But the weasels next door are SO bendy.” “Ten games,” says Tibby. “We won zero.”',
  'Thimblewick has an idea. “Let’s tie a bell on Pruett, so we hear her coming!” Everyone cheers. Papa stirs the cocoa. “Lovely plan. Who’s going to tie it on?” Tibby looks at Thimblewick. Thimblewick looks at {name}. Silence.',
  '“Mm-hm,” says Papa. “Saying is easy. Doing is the tricky bit.” Tibby jumps up. “I KNOW! We need captains, like a real army! With big hats, so everyone knows who’s in charge!”',
  'Tibby’s hat grows taller and taller: a flag, a teaspoon, a thimble on top. Thimblewick’s hat gets a snack pocket and the bell. “Can you still fit through the door?” asks Papa. “Captains duck!”',
  'At sunset, Papa sits in the deckchair with his whistle. Pruett and Pipsnap, the weasels from next door, giggle. “Are those hats or houses?” “Ready… steady…” Papa snores. “I’m awake! GO!”',
  'The mice sneak past the flowerpots and grab the weasels’ acorn! “CHAAARGE!” shouts Captain Tibby, hat wobbling. The weasels bend round the watering can and give chase.',
  'Everyone dashes for the Hedge Hole. Zip, zip, zip go the plain mice, straight through. Then BONK! BONK! The captains’ tall hats hit the hedge. Tibby and Thimblewick are stuck!',
  '“Tag! Tag!” giggle Pruett and Pipsnap. The mice have lost again. Eleven games now. And Tibby and Thimblewick are still wedged in the Hedge Hole, wriggling. “PAPA!” “I’m awake!”',
  'Everybody pulls, even the weasels. Heave! Nothing. Then {name} looks at the hats and has an idea. “Take off the HATS!” Pop! Pop! Out tumble Tibby and Thimblewick in a heap.',
  '“Funny thing about big fancy hats,” says Papa. “They make you look important, and then they get you stuck.” Tibby nods. “We didn’t need them.” “And they squash snacks,” says Thimblewick.',
  'But first, Pruett picks up the bell. “Can I wear it? It jingles nice!” She ties it on herself. So everyone plays the last round with no hats at all, jingling and giggling under the moon.',
  'Later, in the bunk beds, Tibby whispers, “Tomorrow, maybe small hats?” “Sleep,” says Papa. “Tiny hats?” “Sleep.” From the house next door comes a soft little jingle.',
  'Papa tucks everyone in. “Night, Tibby. Night, Thimblewick. Night, {name}.” He sits down in the armchair. “I’m awake…” he says. Snore. Jingle. And the mouse house is still. Goodnight.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'It’s a sleepover at the Nibblecombe mouse house, tucked in the roots of the old pear tree on Hollyhock Lane. Tibby flops face-down on the rag rug next to {name}. “We lost AGAIN, Papa!” “Lost what, sweet pea?” asks Papa from the kitchen.',
  '“Acorn Dash,” says Thimblewick. “You grab the weasels’ acorn and run home through the Hedge Hole before they tag you. But the weasels next door are SO bendy.” “Ten games,” says Tibby into the rug. “We won zero.”',
  'Thimblewick has an idea. “Let’s tie a bell on Pruett, so we always hear her coming!” Everyone cheers. Papa stirs the cocoa. “Lovely plan. Who’s going to tie it on?” Tibby looks at Thimblewick. Thimblewick looks at {name}. Nobody says a word.',
  '“Mm-hm,” says Papa, pouring. “Saying is easy. Doing is the tricky bit.” Tibby leaps up, chalk in paw. “I KNOW! We need captains, like a real army! With big hats, so everyone knows who’s in charge!”',
  'Tibby’s hat grows taller and taller: a flag, a teaspoon, a pinecone, a thimble on top. Thimblewick’s hat gets a snack pocket, a cocoa straw and the bell. “Can you still fit through the door?” asks Papa. “Captains duck, Papa!”',
  'At sunset, Papa sits in the stripy deckchair with his whistle. Pruett and Pipsnap, the long, bendy weasels from next door, start to giggle. “Are those hats, or houses?” “Ready… steady…” Papa snores. Then: “I’m awake! GO!”',
  'The mice sneak past the flowerpots and grab the weasels’ acorn! “CHAAARGE!” shouts Captain Tibby, hat wobbling like a jelly tower. The weasels bend round the watering can, under the wheelbarrow, and give chase.',
  'Everyone dashes for the Hedge Hole. Zip, zip, zip go the plain mice, straight through and home. Then BONK! BONK! The captains’ enormous hats smack into the hedge. Tibby and Thimblewick are stuck tight!',
  '“Tag! Tag!” giggle Pruett and Pipsnap. The mice have lost again. That’s eleven games now. And Tibby and Thimblewick are still wedged in the Hedge Hole, legs wriggling. “PAPA!” From the deckchair: “I’m awake!”',
  'Everybody pulls, even the weasels. Heave-ho! Nothing moves. Then {name} looks carefully at the hats, wedged sideways in the twigs, and has an idea. “Take off the HATS!” Pop! Pop! Out tumble Tibby and Thimblewick in a heap.',
  '“Funny thing about big fancy hats,” says Papa, helping them up. “They make you look important, and then they get you stuck.” Tibby nods slowly. “We didn’t even need them.” “And they squash your snacks,” says Thimblewick sadly.',
  'But first, Pruett picks up the bell from Thimblewick’s squashed hat. “Can I wear it? It jingles nice!” She ties it on herself, round her tail. So everyone plays the last round with no hats at all, jingling and giggling under the moon.',
  'Later, in the bunk beds, Tibby whispers, “Papa? Tomorrow, maybe small hats?” “Sleep,” says Papa. “Tiny hats?” “Sleep.” “Teeny-tiny—” “Tibby.” From the house next door comes a soft little jingle as Pruett turns over in bed.',
  'Papa tucks everyone in, one by one. “Night, Tibby. Night, Thimblewick. Night, {name}.” He sits down in the old armchair. “I’m awake…” he murmurs. Snore. Jingle. And the whole mouse house is still. Goodnight.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'It’s a sleepover at the Nibblecombe mouse house, tucked in the roots of the old pear tree on Hollyhock Lane, under a big ringed moon. Tibby flops face-down on the rag rug next to {name}. “We lost AGAIN, Papa!” “Lost what, sweet pea?” calls Papa from the kitchen.',
  '“Acorn Dash,” says Thimblewick, patting the snacks in his pocket for comfort. “You grab the weasels’ acorn and run home through the Hedge Hole before they tag you. But the weasels next door are SO bendy.” “Ten games,” says Tibby into the rug. “We have won exactly zero.”',
  'Thimblewick has an idea. “Let’s tie a bell on Pruett, so we always hear her coming!” Everyone cheers. Papa stirs the cocoa. “Lovely plan. Truly. Who’s going to tie it on?” Tibby looks at Thimblewick. Thimblewick looks at {name}. Nobody says a single word.',
  '“Mm-hm,” says Papa, pouring four mugs. “Saying is easy. Doing is the tricky bit.” Tibby leaps up, chalk in paw, and starts drawing on the floor. “I KNOW! We need captains, like a real army! With big hats, so everyone knows who’s in charge!”',
  'Tibby’s hat grows taller and taller: a flag, a teaspoon, a pinecone, a feather duster and a thimble on top. Thimblewick’s hat gets a snack pocket, a cocoa straw and the bell. “Can you still fit through the door?” asks Papa, eyebrows up. “Captains duck, Papa!”',
  'At sunset, Papa settles into the stripy deckchair with his whistle. Pruett and Pipsnap, the long, bendy weasels from next door, take one look and start to giggle. “Are those hats, or houses?” “Ready… steady…” Papa snores. Then, with a jump: “I’m awake! GO!”',
  'The mice sneak past the flowerpots and grab the weasels’ acorn! “CHAAARGE!” shouts Captain Tibby, hat wobbling like a tower made of jelly. The weasels bend round the watering can, loop under the wheelbarrow and pour after them like two furry ribbons.',
  'Everyone dashes for the Hedge Hole. Zip, zip, zip go the plain mice, straight through and safe home. Then BONK! BONK! The captains’ enormous hats smack right into the hedge. The teaspoon clangs. The snacks crunch. Tibby and Thimblewick are stuck tight!',
  '“Tag! Tag!” giggle Pruett and Pipsnap, very gently. The mice have lost again. That makes eleven games now. And Tibby and Thimblewick are still wedged in the Hedge Hole, back legs wriggling in the air. “PAPA!” From the deckchair comes: “I’m awake!”',
  'Everybody pulls, even the weasels. Heave-ho! Nothing moves an inch. Then {name} looks carefully at the hats, jammed sideways in the twigs like corks in a bottle, and has an idea. “Take off the HATS!” Pop! Pop! Out tumble Tibby and Thimblewick in a heap.',
  '“Funny thing about big fancy hats,” says Papa, helping them up and brushing off leaves. “They make you look important, and then they get you stuck.” Tibby nods slowly. “We didn’t even need them. We’re fast without them.” “And they squash your snacks,” says Thimblewick sadly.',
  'But first, Pruett picks up the bell from Thimblewick’s squashed hat. “Ooh, can I wear it? It jingles nice!” And she ties it on herself, round the tip of her tail. So the bell gets tied after all, and everyone plays the last round with no hats, jingling and giggling under the moon.',
  'Later, in the bunk beds, Tibby whispers, “Papa? Tomorrow, maybe small hats?” “Sleep,” says Papa. “Tiny hats?” “Sleep.” “Teeny-tiny—” “Tibby.” From the house next door comes one soft little jingle, as Pruett rolls over in her sleep.',
  'Papa tucks everyone in, one by one, and turns down the lamp. “Night, Tibby. Night, Thimblewick. Night, {name}.” He sits down in the old armchair by the door. “I’m awake…” he murmurs. Snore. Jingle. And the whole mouse house is warm and still. Goodnight.',
];

export default {
  id: 'the-nibblecombes-need-taller-hats',
  title: 'The Nibblecombes Need Taller Hats',
  mood: 'bedtime',
  genre: 'fablesYourself',
  voice: 'family-talk',
  touches: ['pile-up', 'big-little-moments'],
  source: { tale: 'The Mice and the Weasels', origin: "Aesop's Fables (Townsend no. 109)" },
  blurb:
    'The Nibblecombe mice have lost Acorn Dash to the bendy weasels next door ten times, so Tibby decides they need captains with very tall hats. Papa referees from a deckchair (he’s awake). {name} spots why the captains can’t get home.',
  lesson: 'Big show-off things can get you stuck. You don’t need a fancy hat to be great.',
  artStyle:
    'Cosy colored-pencil and soft gouache on warm toned paper, with small, busy domestic details to find, like a snug storybook house drawn in cutaway. Palette: honey, berry red, sage green, cream and twilight blue, getting dimmer and warmer toward the lamp-lit end. The Nibblecombe house is inside the roots of an old pear tree on Hollyhock Lane, with a round red door, a rag rug, a stove with a cocoa pan and wooden bunk beds; the garden has flowerpots, a watering can, a wheelbarrow and a thick green hedge with one small round hole, under a big ringed moon. Papa Nibblecombe is a plump grey mouse with a droopy cardigan, slippers, round spectacles pushed up on his head and a silver whistle on a string, often half-asleep in a red-and-white stripy deckchair. Tibby is a small, bossy brown mouse with a stub of chalk always in her paw; her captain’s hat is a paper cone that grows, page by page, a flag, a teaspoon, a pinecone, a feather duster and a thimble on top. Thimblewick is a smaller, round, worried brown mouse with big ears; his hat has a snack pocket stuffed with crackers, a bendy cocoa straw and a little brass bell. Pruett and Pipsnap Slinkwhistle are long, bendy, friendly brown-and-cream weasels in stripy leg warmers, Pruett with a gap-toothed grin, Pipsnap with a curl on her head; after page 12 Pruett wears the brass bell on her tail.',
  scenes: [
    'Cutaway of the cosy mouse house in the pear tree roots at evening; Tibby face-down on the rag rug, the child beside her; Papa in the kitchen doorway with a cocoa pan.',
    'Thimblewick drawing the game with Tibby’s chalk: an acorn, a hedge with a hole, two very long squiggly weasels; Tibby with a scoreboard reading MICE 0, WEASELS 10.',
    'The kitchen table: Thimblewick holding up a little brass bell, everyone cheering; then everyone looking at each other, the bell in the middle of the table, nobody reaching for it.',
    'Tibby standing on a chair with chalk raised high like a general, a chalk drawing of a huge hat on the floor; Papa sipping cocoa, unconvinced.',
    'Tibby and Thimblewick in towering decorated hats, the flag, teaspoon and thimble on Tibby’s, the snack pocket and bell on Thimblewick’s; both ducking very low under the round red door.',
    'Sunset in the garden: Papa asleep in a stripy deckchair, whistle in his mouth; Pruett and Pipsnap the weasels rolling with giggles at the hats.',
    'The mice running with the acorn; Captain Tibby’s hat wobbling; the weasels looping bendily round the watering can and under the wheelbarrow.',
    'The hedge with its small round hole: plain mice zipping through; Tibby and Thimblewick stuck, their hats jammed sideways in the twigs, teaspoon clanging.',
    'Pruett and Pipsnap gently tapping the stuck captains; a scoreboard now reading MICE 0, WEASELS 11; Papa sitting bolt upright in the deckchair.',
    'Everyone in a pulling chain, weasels too; the child pointing at the hats; then the hats popping off and Tibby and Thimblewick tumbling out in a heap.',
    'Papa helping them up and brushing off leaves; the two squashed hats on the grass; Thimblewick holding up a crumbled cracker.',
    'Pruett with the brass bell tied on the tip of her tail; everyone playing tag with no hats under the ringed moon, jingle lines in the air.',
    'Lamp-lit bunk beds: Tibby whispering from the top bunk, Thimblewick and the child tucked in below; the two big hats hung on a hook; next door, a sleeping weasel with a bell on her tail.',
    'Papa asleep in the armchair by the door, whistle on his chest; three little ones asleep in the bunks; a soft jingle mark drifting in from next door.',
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
      ask: 'What should go on top of Captain Tibby’s hat, {name}: a feather, or a pinwheel?',
      options: [
        {
          icon: '🪶',
          label: 'A feather',
          line: 'On goes a feather, right on top. And that is only the start.',
        },
        {
          icon: '🌀',
          label: 'A pinwheel',
          line: 'On goes a pinwheel, right on top. And that is only the start.',
        },
      ],
    },
    {
      afterPage: 11,
      ask: 'One last round! Which team should {name} play on: the mice, or the bendy weasels?',
      options: [
        {
          icon: '🐭',
          label: 'The mice',
          line: 'For the last round, {name} plays on the mouse team, with no hat at all.',
        },
        {
          icon: '〰️',
          label: 'The bendy weasels',
          line: 'For the last round, {name} plays on the bendy weasel team, with no hat at all.',
        },
      ],
    },
  ],
} satisfies StarterStory;
