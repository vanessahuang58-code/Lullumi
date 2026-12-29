import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Morning, Bonkle! Morning, Wumpus!',
  'Foggly-woggly eyes!',
  'Doctor, {name}! Quick!',
  'Plip! Plop! Shut!',
  'Clinkety-clonk! Button.',
  'Creak… clonk! Button.',
  'Clonk, clonk! Buttons.',
  'Roomy, says {name}.',
  'CLONK-a-BONK! Puff!',
  'Open! I can see!',
  'Look… look… hmm.',
  'I see NOTHING!',
  'In my b— oops.',
  'Six buttons, {name}!',
  'Out it all comes!',
  'Two yeses. Sorry!',
  'Morning, everybody!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'This is Hobnella. She’s a hippo on the moon. She says, “Morning, my clock! Morning, my rug! Morning, all!”',
  'But now she can’t see so well. She says “Good morning” to a mop! She thinks it’s the mailman.',
  '{name} sees a sign. “Doctor Fiddlesnatch fixes eyes!” “Come quick!” says Hobnella. “I’ll pay you with honey!”',
  'The doctor is a pack rat, and he hums a tune. He puts drops in her eyes. Plip! He puts lettuce on top. Plop! “Keep your eyes shut!” he says.',
  'Now Hobnella can’t see him. So he puts her clock in his bag! He leaves a button there.',
  'The next time, he takes her rocking chair! Creak, clonk! He leaves a button there too.',
  'Clonk! Clonk! He takes her lamp and her teapot. He leaves two more buttons.',
  '“Your room looks empty,” says {name}. “No, it doesn’t!” says Hobnella. She can’t see that her things are gone.',
  'CLONK! BONK! He takes the rug AND the piano! He leaves two buttons. His bag is fat now. Puff!',
  'He takes the lettuce off her eyes. Now Hobnella can see! “You’re all better!” he says. “Pay me!”',
  'Hobnella looks all around her room. She looks very, very slowly. Something is wrong.',
  '“I’m NOT all better!” she says. “Before, I could see six things in here. Now I can’t see any!”',
  '“But they’re all in my b—” says the doctor. Oops! He was going to say BAG!',
  '{name} counts the buttons. There are six. And six things are gone! The doctor took them all.',
  'It all comes out of the bag. There’s a tuba and a boat in there too! He took those from other people.',
  '“You left a button and took my things,” says Hobnella. “But I never said yes!” The doctor says sorry.',
  'Now the doctor asks first. “May I?” he says. “Morning, my clock! Morning, Doctor! Morning, {name}!”',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'On Zibblewick Moon, down Flumpety Lane, Hobnella the hippo calls good morning again: “Morning, Bonkle my clock! Morning, Wumpus my rug!”',
  'But her big eyes have gone foggly and blurred. She said “Morning, dear postman!” to a mop. How absurd!',
  '{name} spots a sign: “FIDDLESNATCH FIXES EYES!” Hobnella calls, “Come quick! A jar of moon-honey is your prize!”',
  'In hums Doctor Fiddlesnatch, a pack rat. “Diddle-dee! Drops go plip. Lettuce goes plop. Eyes shut, now, for me!”',
  'While Hobnella waits with lettuce for eyes, Bonkle goes clinkety-clonk in the bag. A button stays. Surprise!',
  'Next visit: the chair. Creak, clinkety-clonk! One more button sits where the rocking chair was. Plonk!',
  'Then off go the lamp and the teapot as well. Clonk! Clonk! Two buttons. And Hobnella can’t tell.',
  '“Your room looks roomy,” says {name}, “and buttony too!” “Nonsense!” munches Hobnella. “Morning, Bonkle! Toodle-oo!”',
  'Last visit: the rug and the piano. Heave! Shove! CLONK-a-BONK! The bag is as fat as a cloud up above.',
  'Off come the leaves. Hobnella blinks. She can SEE! “Cured!” beams the doctor. “Now honey for me!”',
  'Hobnella looks left. Hobnella looks right. She looks at the shelf. She thinks with all of her might.',
  '“Cured? Before, I saw Bonkle and Wumpus and more. Now I can’t see a thing but buttons and floor!”',
  '“But your things are all here in my b—” says the doctor. Oops! His whiskers go pink, and his tail droops.',
  '{name} lines up the buttons: one, two, three, four, five, six. “Six buttons for six things. That’s the trick!”',
  'Out of the bag tumbles all of the stuff, plus a tuba, a canoe and a trampoline. Enough!',
  '“A swap needs two yeses,” says Hobnella, “not one!” The doctor says sorry and puts it all back. Then honey. Yum!',
  'Now it’s “Morning, Bonkle! Morning, Doctor! Morning, {name}!” And the doctor asks first: “May I borrow a crumb?”',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'On Zibblewick Moon, down Flumpety Lane, Hobnella Flapdoodle the hippo greets her things every morning again: “Morning, Bonkle my clock! Morning, Wumpus my rug! Morning, teapot!”',
  'But lately her eyes have gone foggly and blurred. She said “Morning, dear postman!” to a mop on the stairs, and patted a hat like a puppy. How absurd!',
  '{name} spots a sign on a lamppost: “DOCTOR FIDDLESNATCH FIXES EYES, FOGGLY OR FIZZY!” Hobnella calls him at once. “Come quick! A jar of moon-honey is your prize!”',
  'In hums Doctor Fiddlesnatch, a pack rat with a bag as big as a bath. “Diddle-dum-dee! Drops go plip. Lettuce goes plop. Keep your eyes shut till I say!”',
  'But while Hobnella sits there with lettuce for eyes, the doctor tiptoes to the shelf. Clinkety-clonk! In goes Bonkle the clock. In its place he leaves… a button. Surprise!',
  'Next visit, the rocking chair creaks into the bag. Creakety-clinkety-CLONK! And where the chair used to stand, a brand-new button sits on the floor. Plonk!',
  'On visit three, off go the lamp and the teapot as well. Clonk! Clonk! Two more buttons. Hobnella munches her lettuce. With her eyes shut, she can’t tell.',
  '“Your room’s getting roomy,” says {name}, “and terribly buttony too!” “Nonsense,” says Hobnella. “Morning, Bonkle!” But no clock ticks back. Not a tick. Not a tock.',
  'Last visit: the rug and the piano. Heave! Shove! CLONK-a-BONK-a-BOO! The bag is so fat it bulges like a cloud, and the doctor goes puff, puff, puff.',
  'Off come the leaves. Hobnella blinks one, two, three. She can SEE! “Cured!” beams the doctor, rubbing his paws. “Hooray for me! Now my honey, please!”',
  'Hobnella looks left. Hobnella looks right. She looks at the shelf and the floor and the walls. She looks for a very long time. Then she smiles a slow smile.',
  '“Cured?” says Hobnella. “Oh no. Before, I could see Bonkle and Wumpus and my rocking chair and more. Now I can’t see one single thing! Only buttons, and floor!”',
  '“But they’re not gone! They’re all safe in my b—” says the doctor, and stops. Oops! His whiskers go pink. His tail droops. His own trick has given him away.',
  '{name} lines up the buttons: one, two, three, four, five, six. “Six buttons,” says {name}, “for six missing things. A button where each one used to be!”',
  'Out of the bag tumbles everything: Bonkle, Wumpus, the chair, the lamp, the teapot, the piano… plus a tuba, a canoe and a trampoline from down the lane!',
  '“Pack rats always swap,” squeaks the doctor. “A swap needs two yeses,” says Hobnella, “not one.” So he says sorry and puts it all back. Then she pays him his honey.',
  'Next morning: “Morning, Bonkle! Morning, Wumpus! Morning, Doctor! Morning, {name}!” The doctor asks, “May I borrow a biscuit, please?” “Yes!” He leaves a button anyway.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'On Zibblewick Moon, at the end of Flumpety Lane, Hobnella Flapdoodle the hippo greets all her things every morning again: “Morning, Bonkle my clock! Morning, Wumpus my rug! Morning, Sir Gloopington the teapot!”',
  'But lately her eyes have gone foggly and blurred, like a bathroom mirror full of steam. She said “Morning, dear postman!” to a mop on the stairs, and patted a hat like a puppy. How absurd!',
  '{name} spots a sign on a lamppost: “DOCTOR FIDDLESNATCH FIXES EYES, FOGGLY OR FIZZY OR FLIBBLED!” Hobnella calls him at once. “Come quick! A whole jar of moon-honey is your prize!”',
  'In hums Doctor Fiddlesnatch, a pack rat with a bag as big as a bath. “Diddle-dum-dee! Drops go plip. Lettuce goes plop. Now keep your eyes shut, my dear, till I say so. No peeking!”',
  'But while Hobnella sits there with lettuce for eyes, the doctor tiptoes to the shelf. Clinkety-clonk! In goes Bonkle the clock. And in its place, he leaves a small round button. Surprise!',
  'Next visit, Creakaloo the rocking chair creaks into the bag. Creakety-clinkety-CLONK! And where the chair used to stand by the fire, a brand-new button sits on the floor. Plonk!',
  'On visit three, off go Glowzle the lamp and Sir Gloopington the teapot as well. Clonk! Clonk! Two more buttons. Hobnella munches her lettuce. With her eyes shut tight, she can’t tell.',
  '“Your room’s getting roomy,” says {name}, “and terribly buttony too!” “Nonsense,” says Hobnella. “It’s all just as I left it. Morning, Bonkle!” But no clock ticks back. Not a tick. Not a tock.',
  'Last visit: Wumpus the rug and Plinkerdoo the piano. Heave! Shove! CLONK-a-BONK-a-BOO! The bag is so fat it bulges like a thundercloud, and the doctor drags it out going puff, puff, puff.',
  'Off come the leaves. Hobnella blinks one, two, three. She can SEE! “Cured!” beams the doctor, rubbing his paws together. “Hooray for me! Now, my jar of moon-honey, if you please!”',
  'Hobnella looks left. Hobnella looks right. She looks at the shelf and the floor and the walls and the hook where the lamp used to hang. She looks for a long, long time. Then she smiles a slow smile.',
  '“Cured?” says Hobnella. “Oh no, Doctor. Before, I could see Bonkle and Wumpus and Creakaloo and more. Now I can’t see one single thing in my house! Only buttons, and floor!”',
  '“But they’re not gone! They’re all perfectly safe in my b—” says the doctor, and stops. Oops! His whiskers go pink as a plum. His tail droops. His own sneaky trick has given him away.',
  '{name} lines up the buttons on the windowsill: one, two, three, four, five, six. “Six buttons,” says {name}, “for six missing things. He left a button wherever he took something!”',
  'Out of the bag tumbles everything: Bonkle, Wumpus, the chair, the lamp, the teapot, the piano… plus a tuba, a canoe, a birdbath and a trampoline from all the way down the lane!',
  '“Pack rats always swap,” squeaks the doctor. “A swap needs two yeses,” says Hobnella, “not just one.” So he says sorry, puts it all back, and pushes the tuba home. Then she pays him his honey.',
  'Next morning: “Morning, Bonkle! Morning, Wumpus! Morning, Doctor! Morning, {name}!” And the doctor asks, very politely, “May I borrow a biscuit, please?” “Yes!” He leaves a button anyway.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'On Zibblewick Moon, at the end of Flumpety Lane, lives Hobnella Flapdoodle, a hippo who greets all her things every morning, again and again: “Morning, Bonkle my clock! Morning, Wumpus my rug! Morning, Sir Gloopington the teapot!”',
  'But lately her eyes have gone foggly and blurred, like a bathroom mirror full of steam. She said “Morning, dear postman!” to a mop on the stairs, and patted a feathery hat like a puppy. How perfectly absurd!',
  '{name} spots a sign on a crooked lamppost: “DOCTOR FIDDLESNATCH FIXES EYES, FOGGLY OR FIZZY OR FLIBBLED!” Hobnella calls him at once. “Come quick, Doctor! A whole jar of moon-honey is your prize, when I can see!”',
  'In hums Doctor Fiddlesnatch, a pack rat in a striped bow tie, with a bag as big as a bath. “Diddle-dum-dee! Drops go plip. Lettuce goes plop. Now keep your eyes shut, my dear, till I say so. No peeking!”',
  'But while Hobnella sits there with lettuce for eyes, the doctor tiptoes to the shelf. Clinkety-clonk! In goes Bonkle the clock. And in its place, like every pack rat, he leaves a small round button. Surprise!',
  'Next visit, Creakaloo the rocking chair creaks into the enormous bag. Creakety-clinkety-CLONK! And where the chair used to stand by the fire, a brand-new button sits on the rug. Plonk!',
  'On visit three, off go Glowzle the lamp and Sir Gloopington the teapot as well. Clonk! Clonk! Two more buttons. Hobnella happily munches her lettuce. With her eyes shut tight, she simply can’t tell.',
  '“Your room’s getting roomy,” says {name}, “and terribly buttony too!” “Nonsense,” says Hobnella. “Everything is exactly where I left it. Morning, Bonkle!” But no clock ticks back. Not a tick. Not even a tock.',
  'Last visit: Wumpus the rug and Plinkerdoo the piano. Heave! Shove! CLONK-a-BONK-a-BOO! The bag is so fat it bulges like a thundercloud, and the doctor has to drag it out the door, going puff, puff, puff.',
  'Off come the leaves. Hobnella blinks one, two, three. The fog has gone. She can SEE! “Cured!” beams the doctor, rubbing his paws together. “Hooray for marvellous me! Now, my jar of moon-honey, if you please!”',
  'Hobnella looks left. Hobnella looks right. She looks at the empty shelf, the bare floor, the plain walls and the hook where the lamp used to hang. She looks for a long, long time. Then she smiles a slow, clever smile.',
  '“Cured?” says Hobnella. “Oh no, Doctor, I’m worse! Before, I could see Bonkle and Wumpus and Creakaloo and Plinkerdoo and more. Now I can’t see one single thing in my house! Only buttons, and floor!”',
  '“But they’re not gone! They’re all perfectly safe in my b—” says the doctor, and stops. Oops! His whiskers go pink as a plum. His tail droops to the floor. His own sneaky trick has tripped him up and given him away.',
  '{name} lines up the buttons along the windowsill: one, two, three, four, five, six. “Six buttons,” says {name}, “for six missing things. The doctor left a button in every spot where he took something!”',
  'Out of the bag tumbles everything: Bonkle, Wumpus, the chair, the lamp, the teapot, the piano… plus a tuba, a canoe, a birdbath, a weathervane and a trampoline from all the way down Flumpety Lane!',
  '“Pack rats always swap,” squeaks the doctor. “A swap needs two yeses,” says Hobnella, “not just one.” So he says sorry, puts every single thing back, and pushes the tuba home in the canoe. Then she pays him his honey.',
  'Next morning: “Morning, Bonkle! Morning, Wumpus! Morning, Doctor! Morning, {name}!” And the doctor asks, very politely, “May I borrow one biscuit, please?” “Yes, you may!” He leaves a button anyway, and everyone laughs.',
];

export default {
  id: 'hobnella-flapdoodle-cant-see-a-thing',
  title: 'Hobnella Flapdoodle Can’t See a Thing (Clinkety-Clonk!)',
  mood: 'daytime',
  genre: 'fablesClever',
  voice: 'nonsense-bounce',
  touches: ['shout-along', 'small-outsmarts-big'],
  source: { tale: 'The Old Woman and the Physician', origin: "Aesop's Fables (Townsend no. 68)" },
  blurb:
    'Hobnella the hippo says good morning to her clock, her rug and her teapot. Then her eyes go foggly, a pack-rat doctor arrives with a bath-sized bag, and every visit her room gets a little roomier (and a lot more buttony). Clinkety-clonk! {name} counts the buttons.',
  lesson: 'Sneaky tricks have a way of giving the trickster away. A fair swap needs two yeses.',
  artStyle:
    'Bouncy, scribbly ink line with bright flat risograph colours (tangerine, teal, bubblegum pink and moon yellow) and slightly misregistered prints, on a lumpy little moon with a crooked lane of round cottages and a big ringed planet in the sky. Hobnella Flapdoodle is a large, gentle lavender hippo in a polka-dot housecoat and fluffy slippers, with a pink flower behind one ear; when her eyes are foggy they are drawn as little swirls, and during treatment she has two crisp green lettuce leaves over her eyes, which she nibbles. Her things all have faces: Bonkle is a round, bossy brass clock; Wumpus a shaggy orange rug; Creakaloo a spindly rocking chair; Glowzle a tall teal lamp with a fringed shade; Sir Gloopington a fat spotty teapot; Plinkerdoo a small upright piano. Doctor Pimbleton Fiddlesnatch is a skinny grey pack rat in a white coat and a striped red bow tie, with a curly-straw stethoscope and a brown doctor’s bag that grows enormous and lumpy across the book. A small round button (each a different colour) appears on every spot where something used to be.',
  scenes: [
    'Hobnella the hippo in her cosy round cottage on Flumpety Lane, waving good morning to a clock, a rug and a teapot that all have faces.',
    'Hobnella with swirly foggy eyes saying good morning to a mop and patting a feathery hat; the mop looks embarrassed.',
    'The child pointing at a sign on a crooked lamppost; Hobnella shouting down the lane, a jar of moon-honey on the table.',
    'Doctor Fiddlesnatch the pack rat bustling in with his bag; drops going plip; two lettuce leaves going plop onto Hobnella’s eyes.',
    'The doctor tiptoeing off with Bonkle the clock (looking alarmed) and leaving a red button on the shelf; Hobnella nibbling a lettuce leaf.',
    'Creakaloo the rocking chair being squeezed into the bag; a blue button on the floor by the fire.',
    'The lamp and the teapot disappearing into the bag; two more buttons; Hobnella smiling under her lettuce.',
    'The child gesturing at a very empty room dotted with buttons; Hobnella cheerfully greeting an empty shelf.',
    'The doctor heaving the rug and the piano into a bag now as fat as a thundercloud, puffing and sweating.',
    'The lettuce comes off; Hobnella blinking with clear, bright eyes; the doctor holding out his paws for the honey.',
    'Hobnella turning slowly in a totally bare room with six bright buttons; the child watching her think.',
    'Hobnella with her hand to her forehead, pretending to be very worried, pointing at the empty room.',
    'The doctor frozen mid-word, pointing at his bulging bag, whiskers turning pink, tail drooping.',
    'The child lining six coloured buttons up along the windowsill, counting.',
    'Everything tumbling out of the bag in a heap: clock, rug, chair, lamp, teapot, piano, plus a tuba, a canoe, a birdbath and a trampoline.',
    'The doctor carrying things back, pushing a tuba down the lane in a canoe; Hobnella handing over the jar of honey.',
    'Next morning: everyone in their places waving; the doctor politely holding one biscuit and leaving a button on the plate.',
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
      ask: 'How should {name} call the doctor: ring the big bell, or shout down the lane?',
      options: [
        {
          icon: '🔔',
          label: 'Ring the big bell',
          line: 'Ding-a-dong-a-ding! {name} rings the bell, and somebody comes humming up the lane.',
        },
        {
          icon: '📣',
          label: 'Shout down the lane',
          line: '“DOCTOR!” shouts {name}, and somebody comes humming up the lane.',
        },
      ],
    },
    {
      afterPage: 11,
      ask: 'What should {name} whisper to Hobnella: “Count your things” or “Look at the buttons”?',
      options: [
        {
          icon: '🔢',
          label: 'Count your things',
          line: '“Count your things,” whispers {name}. Hobnella counts. Zero!',
        },
        {
          icon: '🔘',
          label: 'Look at the buttons',
          line: '“Look at the buttons,” whispers {name}. Hobnella looks. Six!',
        },
      ],
    },
  ],
} satisfies StarterStory;
