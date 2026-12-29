import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Buns, buns, {name}!',
  'One bun each?',
  'Just checking, Sproutling!',
  'Munch, munch, munch.',
  'Stuck! Head out!',
  'Heave! Still stuck.',
  'Wait all night?',
  'Nuts! Grab, grab!',
  'Sproutling is stuck!',
  'Let go, Sproutling!',
  'Two nuts. Out!',
  'No, thank you.',
  'Shh. Count stars.',
  'Yawn. Tea towel.',
  'Pop! Out!',
  'Goodnight, sleepy {name}.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'It’s night, and the bakery is closed. There’s a plate of buns inside. A note says, “One bun for each of you, night friends.”',
  '“I see eleven buns,” says Granville the raccoon. “But there are three of us,” says Sproutling the mouse. “So we get one each.”',
  '“I’ll just see if they’re good,” says Granville. There’s a little cat door. He squeezes in.',
  'Munch. “This one’s good.” Munch. “This one’s good too.” “Granville, how many did you eat?” “All of them.”',
  'Granville tries to come out. His head fits. But his tummy is full of buns! “Uh-oh. I’m stuck!”',
  'Sproutling pulls on one arm. {name} pulls on the other. Heave! He doesn’t move at all.',
  '“Your tummy is too big,” says Sproutling. “We have to wait until it’s small again.” “How long?” “All night.”',
  'Sproutling sees a jar of nuts. “Take a few,” it says. Sproutling puts a paw in and grabs a whole lot!',
  '“Granville? Now I’m stuck too. My paw won’t come out of the jar!” It’s too full of nuts!',
  '“Let go of some nuts!” says Granville. “But I want them all!” says Sproutling. “Hmm,” says Granville. “Now who’s greedy?”',
  'Sproutling lets go. The paw comes right out! “I’ll just take two,” says Sproutling.',
  '“Do you want a nut?” asks Sproutling. “No, thank you,” says Granville. “I have to get small!”',
  'So they wait. {name} counts the stars. “Am I small yet?” asks Granville. “A little bit.”',
  'Sproutling falls asleep on Granville’s head. {name} puts a blanket on them both.',
  'The sun is almost up. Pop! Granville slides right out of the door. He’s still asleep!',
  '“Next time, one bun each,” says Granville. Goodnight, Granville. Goodnight, Sproutling. Goodnight, {name}.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'The bakery on Crumblecrust Lane is shut for the night. A plate inside the cat flap says: ONE BUN EACH, NIGHT FRIENDS.',
  '“I count eleven buns,” says Granville the raccoon. “There are three of us,” says Sproutling the dormouse. “So… eleven for me?” “No.”',
  '“I’ll just pop in and check they’re fresh,” says Granville, tucking in his napkin. He squeezes through the cat flap.',
  '“Munch. This one’s fresh. Munch. So is this one.” “Granville, how many have you checked?” “All of them. To be fair.”',
  '“Coming out now!” His head pops out of the flap. His tummy does not. “Er, Sproutling? Small problem. Eleven-bun-sized.”',
  'Sproutling pulls one paw and {name} pulls the other. “Heave!” The flap squeaks. Granville stays exactly where he is.',
  '“You went in thin,” says Sproutling. “You’ll come out thin when the buns go down.” “How long is that?” “All night.”',
  'Sproutling spots a tall jar on the step: HAZELNUTS FOR SQUIRRELS, TAKE A FEW. “Just a few,” says Sproutling, and grabs a huge pawful.',
  '“Er, Granville?” “Yes?” “Small problem.” “How small?” “Hazelnut-sized.” Sproutling’s paw is stuck in the jar.',
  '“Let go of some!” says Granville. “But then I’ll have fewer!” says Sproutling. “Hmm,” says Granville. “Now who’s greedy?”',
  'Sproutling opens the paw, slides it out, and takes just two nuts. “Oh,” says Sproutling. “That was easy.”',
  'Sproutling holds up a hazelnut for Granville. Granville looks at it for a long time. “No, thank you. I’m saving room. For getting out.”',
  'The lane goes quiet. {name} counts the stars over the bakery sign. “Am I smaller yet?” whispers Granville. “A teeny bit.”',
  'Sproutling yawns and curls up on Granville’s head like a fluffy hat. {name} tucks a tea towel over them both.',
  'Just before the sun comes up, there is a soft little pop. Granville slides out onto the doormat, still asleep.',
  '“Next time, one bun each,” mumbles Granville. “And two nuts,” mumbles Sproutling. Goodnight, Granville. Goodnight, Sproutling. Goodnight, {name}.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'The bakery on Crumblecrust Lane is shut for the night. Inside the round cat flap sits a plate of sticky buns and a note: ONE BUN EACH, NIGHT FRIENDS. LOVE, WOLSELEY.',
  '“I count eleven buns,” says Granville the raccoon, already wearing his napkin. “There are three of us,” says Sproutling the dormouse. “So… eleven for me?” “No, Granville.”',
  '“I’ll just pop in and check they’re fresh,” says Granville. “For everybody’s safety.” He squeezes through the cat flap. Sproutling and {name} look at each other.',
  '“Munch. This one’s fresh. Munch. So is this one. Munch munch.” “Granville, how many have you checked?” A pause. “All of them. To be fair to the buns.”',
  '“Coming out now!” Granville’s head pops out of the flap. His tummy does not. “Er, Sproutling? Small problem.” “How small?” “About eleven buns.”',
  'Sproutling grabs one paw and {name} grabs the other. “One, two, three, heave!” The flap squeaks. Granville stays exactly where he is. “Ow. My pride.”',
  '“You went in thin,” says Sproutling, “so you’ll come out thin, once the buns go down.” “How long will that take?” “About all night.” “ALL NIGHT?”',
  'Sproutling sits on the step to wait, and spots a tall jar: SUGARED HAZELNUTS FOR SQUIRRELS. TAKE A FEW. “Just a few,” says Sproutling, and grabs an enormous pawful.',
  '“Er, Granville?” “Yes, Sproutling?” “Small problem.” “How small?” “Hazelnut-sized.” Sproutling tugs and tugs, but the full paw won’t fit back out of the jar.',
  '“Let go of some!” says Granville. “But then I’ll have fewer!” squeaks Sproutling. Granville raises one eyebrow. “Hmm. Now who’s being greedy?”',
  'Sproutling opens the paw. Rattle, rattle, the nuts drop back. Out slides the paw, easy as anything. Then Sproutling takes just two. “Oh. That was simple.”',
  'Sproutling holds up one sugary hazelnut for Granville. Granville stares at it for a long, long time. “No, thank you,” he sighs. “I’m saving room. For getting out.”',
  'The lane goes very quiet. {name} counts the stars over the bakery sign. “Am I smaller yet?” whispers Granville. Sproutling squints. “A teeny, tiny bit.”',
  'Sproutling yawns and curls up on Granville’s head like a soft, fluffy hat. {name} fetches a tea towel from the washing line and tucks it over them both.',
  'Just before the sun comes up, there is a soft little pop. Granville slides out onto the doormat, still fast asleep, with Sproutling still on his head.',
  '“Next time, one bun each,” mumbles Granville. “And two nuts,” mumbles Sproutling. Goodnight, Granville. Goodnight, Sproutling. Goodnight, sleepy {name}.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'The bakery on Crumblecrust Lane is shut for the night. Inside the round cat flap sits a plate of sticky cinnamon buns and a note: ONE BUN EACH, NIGHT FRIENDS. LOVE, WOLSELEY THE BAKER.',
  '“I count eleven buns,” says Granville the raccoon, who always wears a napkin, just in case. “There are three of us,” says Sproutling the dormouse. “So… eleven for me?” “No, Granville.”',
  '“I’ll just pop in and check they’re fresh,” says Granville. “For everybody’s safety.” He squeezes through the cat flap with a wiggle. Sproutling and {name} look at each other.',
  '“Munch. This one’s fresh. Munch. So is this one. Munch munch munch.” “Granville, how many have you checked?” A long pause. “All of them. It’s only fair to the buns.”',
  '“Coming out now!” Granville’s head pops out of the flap, crumbs on his whiskers. His tummy does not. “Er, Sproutling? Small problem.” “How small?” “About eleven buns.”',
  'Sproutling grabs one paw and {name} grabs the other. “One, two, three, heave!” The flap squeaks. The bakery bell jingles. Granville stays exactly where he is. “Ow. My pride.”',
  '“You went in thin,” says Sproutling, “so you’ll come out thin, once those buns go down.” “How long will that take?” Sproutling looks at the moon. “About all night.” “ALL NIGHT?”',
  'Sproutling sits on the step to wait, and spots a tall jar: SUGARED HAZELNUTS FOR SQUIRRELS. PLEASE TAKE A FEW. “Just a few,” says Sproutling, and grabs an enormous pawful.',
  '“Er, Granville?” “Yes, Sproutling?” “Small problem.” “How small?” “Hazelnut-sized.” Sproutling tugs and tugs, but a paw full of nuts is much too fat to fit back out of the jar.',
  '“Let go of some!” says Granville. “But then I’ll have fewer!” squeaks Sproutling. Granville raises one stripy eyebrow. “Hmm. And who is being greedy now, exactly?”',
  'Sproutling opens the paw. Rattle, rattle, the nuts tumble back. Out slides the paw, easy as anything. Then Sproutling takes just two, one at a time. “Oh. That was simple.”',
  'Sproutling holds up one sugary hazelnut for Granville. Granville stares at it for a long, long, longing time. “No, thank you,” he sighs. “I’m saving room. For getting out.”',
  'The lane goes very quiet. {name} counts the stars over the bakery sign, all the way to twenty. “Am I smaller yet?” whispers Granville. Sproutling squints. “A teeny, tiny bit.”',
  'Sproutling yawns and curls up on Granville’s head like a soft, fluffy hat. {name} fetches a tea towel from the washing line and tucks it over them both, very gently.',
  'Just before the sun comes up, there is a soft little pop. Granville slides out onto the warm doormat, still fast asleep, with Sproutling still snoring on his head.',
  '“Next time, one bun each,” mumbles Granville. “And two nuts,” mumbles Sproutling. Goodnight, Granville. Goodnight, Sproutling. Goodnight, sleepy {name}, snug on the bakery step.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'The bakery on Crumblecrust Lane is shut for the night, its windows glowing. Inside the round cat flap sits a plate of sticky cinnamon buns and a note: ONE BUN EACH, NIGHT FRIENDS. LOVE, WOLSELEY THE BAKER.',
  '“I count eleven buns,” says Granville the raccoon, who always wears a napkin, just in case a snack turns up. “There are three of us,” says Sproutling the dormouse. “So… eleven for me?” “No, Granville.”',
  '“I’ll just pop in and check they’re fresh,” says Granville. “For everybody’s safety, you understand.” He squeezes through the cat flap with a wiggle and a grunt. Sproutling and {name} look at each other and wait.',
  '“Munch. This one’s fresh. Munch. So is this one. Munch munch munch.” “Granville, how many have you checked?” calls Sproutling. A very long pause. “All of them. It’s only fair to the buns. Nobody likes being left out.”',
  '“Coming out now!” Granville’s head pops out of the flap, crumbs all over his whiskers. His tummy does not. “Er, Sproutling? Small problem.” “How small?” “About eleven buns, roughly. Possibly twelve.” “There were only eleven.” “Then eleven.”',
  'Sproutling grabs one paw and {name} grabs the other. “One, two, three, heave!” The flap squeaks. The bakery bell jingles. Granville stays exactly, completely where he is, like a cork in a bottle. “Ow. My pride.”',
  '“You went in thin,” says Sproutling, “so you’ll come out thin, once those buns go down.” “And how long will that take?” Sproutling looks up at the moon and thinks. “About all night.” “ALL NIGHT?”',
  'Sproutling sits on the step to wait, swinging tiny feet, and spots a tall glass jar: SUGARED HAZELNUTS FOR SQUIRRELS. PLEASE TAKE A FEW. “Just a few,” says Sproutling, and grabs the most enormous pawful.',
  '“Er, Granville?” “Yes, Sproutling?” “Small problem.” “How small?” “Hazelnut-sized,” sighs Sproutling. Sproutling tugs and tugs and tugs, but a paw stuffed full of nuts is much too fat to fit back out of the jar.',
  '“Let go of some!” says Granville. “But then I’ll have fewer!” squeaks Sproutling. Granville raises one stripy eyebrow, which is hard to do with your head in a cat flap. “Hmm. And who is being greedy now?”',
  'Sproutling opens the paw. Rattle, rattle, the nuts tumble back into the jar. Out slides the paw, easy as anything. Then Sproutling takes just two, one at a time. “Oh,” says Sproutling. “That was simple.”',
  'Sproutling holds up one sugary hazelnut for Granville. Granville stares at it for a long, long, longing time. His tummy rumbles hopefully. His napkin flutters. “No, thank you,” he sighs. “I’m saving room. For getting out.”',
  'The lane goes very quiet. {name} counts the stars over the bakery sign, all the way to twenty and back. “Am I smaller yet?” whispers Granville. Sproutling squints carefully at the gap around his tummy. “A teeny, tiny bit. About one bun.”',
  'Sproutling yawns an enormous yawn and curls up on Granville’s head like a soft, fluffy hat. {name} fetches a tea towel from the washing line and tucks it over them both, very gently, right up to their noses.',
  'Just before the sun peeks over the rooftops, there is a soft little pop. Granville slides out onto the warm doormat, still fast asleep, with Sproutling still snoring on his head, and the empty plate licked clean beside them.',
  '“Next time, one bun each,” mumbles Granville. “And two nuts,” mumbles Sproutling. Goodnight, Granville. Goodnight, Sproutling. Goodnight, sleepy {name}, snug on the bakery step as the lane turns pink.',
];

export default {
  id: 'granville-pantrywell-is-just-checking-the-buns',
  title: 'Granville Pantrywell Is Just Checking the Buns',
  mood: 'bedtime',
  genre: 'fablesEnough',
  voice: 'pals-dialogue',
  touches: ['opposite-pals', 'silly-food', 'slow-down'],
  source: {
    tale: 'The Swollen Fox + The Boy and the Filberts',
    origin: "Aesop's Fables (two fables woven together)",
  },
  blurb:
    'The note says one bun each. Granville the raccoon checks all eleven, to be fair, and now his head is out of the cat flap and his tummy isn’t. Then Sproutling the dormouse finds a jar of hazelnuts. A cosy, giggly bedtime of waiting with {name}.',
  lesson: 'Grabbing too much gets you stuck; take a little, and wait patiently.',
  artStyle:
    'Soft night-time watercolour with warm coloured-pencil lines, like a cosy bedtime picture book: Crumblecrust Lane, a crooked cobbled street with a little bakery that has a striped awning, a round green cat flap, a glowing yellow window, a hanging sign shaped like a bun, a washing line of tea towels and a tall glass jar of sugared hazelnuts on the doorstep. Palette of deep indigo, honey yellow, cinnamon brown and rose pink at dawn. Granville Pantrywell is a plump grey raccoon with a ringed tail and a black mask, always wearing a white napkin with a red border tucked under his chin, crumbs on his whiskers; through the middle pages only his head and front paws stick out of the cat flap. Sproutling is a tiny golden dormouse with a fluffy tail and a thimble lantern; Wolseley the baker appears only as a note in loopy writing. A different number of buns is left on the plate in each picture, counting down from eleven.',
  scenes: [
    'Crumblecrust Lane at night: the shut bakery, the round cat flap, a plate of eleven buns and a note; Granville, Sproutling and the child outside.',
    'Granville counting buns on his claws while Sproutling counts three friends; the child in between.',
    'Granville wiggling through the cat flap, napkin flapping; Sproutling and the child giving each other a look.',
    'Inside the bakery, seen through the window: Granville munching bun after bun; the plate nearly empty.',
    'Granville’s head out of the cat flap, crumbs on his whiskers, his round tummy clearly stuck inside.',
    'Sproutling and the child pulling a paw each; the flap squeaking; the bakery bell jiggling.',
    'Sproutling pointing up at the moon; Granville wailing “All night?” from the cat flap.',
    'Sproutling on the step grabbing an enormous pawful of hazelnuts from a tall jar.',
    'Sproutling’s paw stuck in the jar, feet braced; Granville peering sideways from the cat flap.',
    'Granville raising one eyebrow at Sproutling; Sproutling looking guilty with a jar on one paw.',
    'Sproutling’s empty paw sliding out of the jar easily, then holding exactly two hazelnuts.',
    'Sproutling offering a hazelnut; Granville turning his face away with great effort, tummy rumbling.',
    'Quiet lane under the stars; the child counting stars over the bun-shaped sign.',
    'Sproutling asleep on Granville’s head like a fluffy hat; the child tucking a tea towel over them.',
    'Dawn glow on the rooftops; a soft pop as Granville slides onto the doormat still asleep.',
    'Granville, Sproutling and the child asleep together on the bakery step as the lane turns pink.',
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
      ask: 'What should {name} call through the cat flap?',
      options: [
        {
          icon: '🥐',
          label: 'Save some buns!',
          line: '“Save some buns!” calls {name}.',
        },
        {
          icon: '🚪',
          label: 'Come out now!',
          line: '“Come out now, please!” calls {name}.',
        },
      ],
    },
    {
      afterPage: 10,
      ask: 'What should {name} tell Sproutling to do?',
      options: [
        {
          icon: '🖐️',
          label: 'Open your paw',
          line: '“Open your paw,” says {name}.',
        },
        {
          icon: '🌰',
          label: 'Take just two',
          line: '“Just take two,” says {name}.',
        },
      ],
    },
  ],
} satisfies StarterStory;
