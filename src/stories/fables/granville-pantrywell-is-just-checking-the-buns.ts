import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Buns, buns, {name}!',
  'One bun each?',
  'Just checking, Sprig!',
  'Munch, munch, munch.',
  'Stuck! Head out!',
  'Heave! Still stuck.',
  'Wait all night?',
  'Nuts! Grab, grab!',
  'Sprig is stuck!',
  'Let go, Sprig!',
  'Two nuts. Out!',
  'No, thank you.',
  'Shh. Count stars.',
  'Yawn. Tea towel.',
  'Pop! Out!',
  'Goodnight, sleepy {name}.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'A sign on the bakery says: one bun each, night friends.',
  '“I see eleven buns,” says Granville. “There are three of us,” says Sprig.',
  '“I’ll just check they’re fresh,” says Granville. He squeezes in.',
  '“Munch. Fresh. Munch. Fresh.” “Granville, how many?” “All of them.”',
  'Granville’s head pops out. His tummy does not. “Stuck!”',
  'Sprig and {name} pull. Heave! The flap only squeaks.',
  '“Wait till the buns go down,” says Sprig. “All night?”',
  'Sprig finds a jar of hazelnuts. “Just a few…” Grab!',
  '“Granville? My paw is stuck too.” “How stuck?” “Very.”',
  '“Let go of some!” says Granville. “Now who is greedy?”',
  'Sprig lets go and takes two nuts. Out comes the paw!',
  'Sprig offers Granville a nut. “No, thank you. I need room!”',
  'They wait. {name} counts stars. “Am I smaller?” “A tiny bit.”',
  'Sprig curls up on Granville’s head. {name} brings a tea towel.',
  'Pop! Granville slides out, softly, onto the doormat.',
  '“One bun each, next time.” Goodnight, Granville, Sprig and {name}.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'The bakery on Crumblecrust Lane is shut for the night. A plate inside the cat flap says: ONE BUN EACH, NIGHT FRIENDS.',
  '“I count eleven buns,” says Granville the raccoon. “There are three of us,” says Sprig the dormouse. “So… eleven for me?” “No.”',
  '“I’ll just pop in and check they’re fresh,” says Granville, tucking in his napkin. He squeezes through the cat flap.',
  '“Munch. This one’s fresh. Munch. So is this one.” “Granville, how many have you checked?” “All of them. To be fair.”',
  '“Coming out now!” His head pops out of the flap. His tummy does not. “Er, Sprig? Small problem. Eleven-bun-sized.”',
  'Sprig pulls one paw and {name} pulls the other. “Heave!” The flap squeaks. Granville stays exactly where he is.',
  '“You went in thin,” says Sprig. “You’ll come out thin when the buns go down.” “How long is that?” “All night.”',
  'Sprig spots a tall jar on the step: HAZELNUTS FOR SQUIRRELS, TAKE A FEW. “Just a few,” says Sprig, and grabs a huge pawful.',
  '“Er, Granville?” “Yes?” “Small problem.” “How small?” “Hazelnut-sized.” Sprig’s paw is stuck in the jar.',
  '“Let go of some!” says Granville. “But then I’ll have fewer!” says Sprig. “Hmm,” says Granville. “Now who’s greedy?”',
  'Sprig opens the paw, slides it out, and takes just two nuts. “Oh,” says Sprig. “That was easy.”',
  'Sprig holds up a hazelnut for Granville. Granville looks at it for a long time. “No, thank you. I’m saving room. For getting out.”',
  'The lane goes quiet. {name} counts the stars over the bakery sign. “Am I smaller yet?” whispers Granville. “A teeny bit.”',
  'Sprig yawns and curls up on Granville’s head like a fluffy hat. {name} tucks a tea towel over them both.',
  'Just before the sun comes up, there is a soft little pop. Granville slides out onto the doormat, still asleep.',
  '“Next time, one bun each,” mumbles Granville. “And two nuts,” mumbles Sprig. Goodnight, Granville. Goodnight, Sprig. Goodnight, {name}.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'The bakery on Crumblecrust Lane is shut for the night. Inside the round cat flap sits a plate of sticky buns and a note: ONE BUN EACH, NIGHT FRIENDS. LOVE, WOLSELEY.',
  '“I count eleven buns,” says Granville the raccoon, already wearing his napkin. “There are three of us,” says Sprig the dormouse. “So… eleven for me?” “No, Granville.”',
  '“I’ll just pop in and check they’re fresh,” says Granville. “For everybody’s safety.” He squeezes through the cat flap. Sprig and {name} look at each other.',
  '“Munch. This one’s fresh. Munch. So is this one. Munch munch.” “Granville, how many have you checked?” A pause. “All of them. To be fair to the buns.”',
  '“Coming out now!” Granville’s head pops out of the flap. His tummy does not. “Er, Sprig? Small problem.” “How small?” “About eleven buns.”',
  'Sprig grabs one paw and {name} grabs the other. “One, two, three, heave!” The flap squeaks. Granville stays exactly where he is. “Ow. My pride.”',
  '“You went in thin,” says Sprig, “so you’ll come out thin, once the buns go down.” “How long will that take?” “About all night.” “ALL NIGHT?”',
  'Sprig sits on the step to wait, and spots a tall jar: SUGARED HAZELNUTS FOR SQUIRRELS. TAKE A FEW. “Just a few,” says Sprig, and grabs an enormous pawful.',
  '“Er, Granville?” “Yes, Sprig?” “Small problem.” “How small?” “Hazelnut-sized.” Sprig tugs and tugs, but the full paw won’t fit back out of the jar.',
  '“Let go of some!” says Granville. “But then I’ll have fewer!” squeaks Sprig. Granville raises one eyebrow. “Hmm. Now who’s being greedy?”',
  'Sprig opens the paw. Rattle, rattle, the nuts drop back. Out slides the paw, easy as anything. Then Sprig takes just two. “Oh. That was simple.”',
  'Sprig holds up one sugary hazelnut for Granville. Granville stares at it for a long, long time. “No, thank you,” he sighs. “I’m saving room. For getting out.”',
  'The lane goes very quiet. {name} counts the stars over the bakery sign. “Am I smaller yet?” whispers Granville. Sprig squints. “A teeny, tiny bit.”',
  'Sprig yawns and curls up on Granville’s head like a soft, fluffy hat. {name} fetches a tea towel from the washing line and tucks it over them both.',
  'Just before the sun comes up, there is a soft little pop. Granville slides out onto the doormat, still fast asleep, with Sprig still on his head.',
  '“Next time, one bun each,” mumbles Granville. “And two nuts,” mumbles Sprig. Goodnight, Granville. Goodnight, Sprig. Goodnight, sleepy {name}.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'The bakery on Crumblecrust Lane is shut for the night. Inside the round cat flap sits a plate of sticky cinnamon buns and a note: ONE BUN EACH, NIGHT FRIENDS. LOVE, WOLSELEY THE BAKER.',
  '“I count eleven buns,” says Granville the raccoon, who always wears a napkin, just in case. “There are three of us,” says Sprig the dormouse. “So… eleven for me?” “No, Granville.”',
  '“I’ll just pop in and check they’re fresh,” says Granville. “For everybody’s safety.” He squeezes through the cat flap with a wiggle. Sprig and {name} look at each other.',
  '“Munch. This one’s fresh. Munch. So is this one. Munch munch munch.” “Granville, how many have you checked?” A long pause. “All of them. It’s only fair to the buns.”',
  '“Coming out now!” Granville’s head pops out of the flap, crumbs on his whiskers. His tummy does not. “Er, Sprig? Small problem.” “How small?” “About eleven buns.”',
  'Sprig grabs one paw and {name} grabs the other. “One, two, three, heave!” The flap squeaks. The bakery bell jingles. Granville stays exactly where he is. “Ow. My pride.”',
  '“You went in thin,” says Sprig, “so you’ll come out thin, once those buns go down.” “How long will that take?” Sprig looks at the moon. “About all night.” “ALL NIGHT?”',
  'Sprig sits on the step to wait, and spots a tall jar: SUGARED HAZELNUTS FOR SQUIRRELS. PLEASE TAKE A FEW. “Just a few,” says Sprig, and grabs an enormous pawful.',
  '“Er, Granville?” “Yes, Sprig?” “Small problem.” “How small?” “Hazelnut-sized.” Sprig tugs and tugs, but a paw full of nuts is much too fat to fit back out of the jar.',
  '“Let go of some!” says Granville. “But then I’ll have fewer!” squeaks Sprig. Granville raises one stripy eyebrow. “Hmm. And who is being greedy now, exactly?”',
  'Sprig opens the paw. Rattle, rattle, the nuts tumble back. Out slides the paw, easy as anything. Then Sprig takes just two, one at a time. “Oh. That was simple.”',
  'Sprig holds up one sugary hazelnut for Granville. Granville stares at it for a long, long, longing time. “No, thank you,” he sighs. “I’m saving room. For getting out.”',
  'The lane goes very quiet. {name} counts the stars over the bakery sign, all the way to twenty. “Am I smaller yet?” whispers Granville. Sprig squints. “A teeny, tiny bit.”',
  'Sprig yawns and curls up on Granville’s head like a soft, fluffy hat. {name} fetches a tea towel from the washing line and tucks it over them both, very gently.',
  'Just before the sun comes up, there is a soft little pop. Granville slides out onto the warm doormat, still fast asleep, with Sprig still snoring on his head.',
  '“Next time, one bun each,” mumbles Granville. “And two nuts,” mumbles Sprig. Goodnight, Granville. Goodnight, Sprig. Goodnight, sleepy {name}, snug on the bakery step.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'The bakery on Crumblecrust Lane is shut for the night, its windows glowing. Inside the round cat flap sits a plate of sticky cinnamon buns and a note: ONE BUN EACH, NIGHT FRIENDS. LOVE, WOLSELEY THE BAKER.',
  '“I count eleven buns,” says Granville the raccoon, who always wears a napkin, just in case a snack turns up. “There are three of us,” says Sprig the dormouse. “So… eleven for me?” “No, Granville.”',
  '“I’ll just pop in and check they’re fresh,” says Granville. “For everybody’s safety, you understand.” He squeezes through the cat flap with a wiggle and a grunt. Sprig and {name} look at each other and wait.',
  '“Munch. This one’s fresh. Munch. So is this one. Munch munch munch.” “Granville, how many have you checked?” calls Sprig. A very long pause. “All of them. It’s only fair to the buns. Nobody likes being left out.”',
  '“Coming out now!” Granville’s head pops out of the flap, crumbs all over his whiskers. His tummy does not. “Er, Sprig? Small problem.” “How small?” “About eleven buns, roughly. Possibly twelve.” “There were only eleven.” “Then eleven.”',
  'Sprig grabs one paw and {name} grabs the other. “One, two, three, heave!” The flap squeaks. The bakery bell jingles. Granville stays exactly, completely where he is, like a cork in a bottle. “Ow. My pride.”',
  '“You went in thin,” says Sprig, “so you’ll come out thin, once those buns go down.” “And how long will that take?” Sprig looks up at the moon and thinks. “About all night.” “ALL NIGHT?”',
  'Sprig sits on the step to wait, swinging tiny feet, and spots a tall glass jar: SUGARED HAZELNUTS FOR SQUIRRELS. PLEASE TAKE A FEW. “Just a few,” says Sprig, and grabs the most enormous pawful.',
  '“Er, Granville?” “Yes, Sprig?” “Small problem.” “How small?” “Hazelnut-sized,” sighs Sprig. Sprig tugs and tugs and tugs, but a paw stuffed full of nuts is much too fat to fit back out of the jar.',
  '“Let go of some!” says Granville. “But then I’ll have fewer!” squeaks Sprig. Granville raises one stripy eyebrow, which is hard to do with your head in a cat flap. “Hmm. And who is being greedy now?”',
  'Sprig opens the paw. Rattle, rattle, the nuts tumble back into the jar. Out slides the paw, easy as anything. Then Sprig takes just two, one at a time. “Oh,” says Sprig. “That was simple.”',
  'Sprig holds up one sugary hazelnut for Granville. Granville stares at it for a long, long, longing time. His tummy rumbles hopefully. His napkin flutters. “No, thank you,” he sighs. “I’m saving room. For getting out.”',
  'The lane goes very quiet. {name} counts the stars over the bakery sign, all the way to twenty and back. “Am I smaller yet?” whispers Granville. Sprig squints carefully at the gap around his tummy. “A teeny, tiny bit. About one bun.”',
  'Sprig yawns an enormous yawn and curls up on Granville’s head like a soft, fluffy hat. {name} fetches a tea towel from the washing line and tucks it over them both, very gently, right up to their noses.',
  'Just before the sun peeks over the rooftops, there is a soft little pop. Granville slides out onto the warm doormat, still fast asleep, with Sprig still snoring on his head, and the empty plate licked clean beside them.',
  '“Next time, one bun each,” mumbles Granville. “And two nuts,” mumbles Sprig. Goodnight, Granville. Goodnight, Sprig. Goodnight, sleepy {name}, snug on the bakery step as the lane turns pink.',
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
    'The note says one bun each. Granville the raccoon checks all eleven, to be fair, and now his head is out of the cat flap and his tummy isn’t. Then Sprig the dormouse finds a jar of hazelnuts. A cosy, giggly bedtime of waiting with {name}.',
  lesson: 'Grabbing too much gets you stuck; take a little, and wait patiently.',
  artStyle:
    'Soft night-time watercolour with warm coloured-pencil lines, like a cosy bedtime picture book: Crumblecrust Lane, a crooked cobbled street with a little bakery that has a striped awning, a round green cat flap, a glowing yellow window, a hanging sign shaped like a bun, a washing line of tea towels and a tall glass jar of sugared hazelnuts on the doorstep. Palette of deep indigo, honey yellow, cinnamon brown and rose pink at dawn. Granville Pantrywell is a plump grey raccoon with a ringed tail and a black mask, always wearing a white napkin with a red border tucked under his chin, crumbs on his whiskers; through the middle pages only his head and front paws stick out of the cat flap. Sprig is a tiny golden dormouse with a fluffy tail and a thimble lantern; Wolseley the baker appears only as a note in loopy writing. A different number of buns is left on the plate in each picture, counting down from eleven.',
  scenes: [
    'Crumblecrust Lane at night: the shut bakery, the round cat flap, a plate of eleven buns and a note; Granville, Sprig and the child outside.',
    'Granville counting buns on his claws while Sprig counts three friends; the child in between.',
    'Granville wiggling through the cat flap, napkin flapping; Sprig and the child giving each other a look.',
    'Inside the bakery, seen through the window: Granville munching bun after bun; the plate nearly empty.',
    'Granville’s head out of the cat flap, crumbs on his whiskers, his round tummy clearly stuck inside.',
    'Sprig and the child pulling a paw each; the flap squeaking; the bakery bell jiggling.',
    'Sprig pointing up at the moon; Granville wailing “All night?” from the cat flap.',
    'Sprig on the step grabbing an enormous pawful of hazelnuts from a tall jar.',
    'Sprig’s paw stuck in the jar, feet braced; Granville peering sideways from the cat flap.',
    'Granville raising one eyebrow at Sprig; Sprig looking guilty with a jar on one paw.',
    'Sprig’s empty paw sliding out of the jar easily, then holding exactly two hazelnuts.',
    'Sprig offering a hazelnut; Granville turning his face away with great effort, tummy rumbling.',
    'Quiet lane under the stars; the child counting stars over the bun-shaped sign.',
    'Sprig asleep on Granville’s head like a fluffy hat; the child tucking a tea towel over them.',
    'Dawn glow on the rooftops; a soft pop as Granville slides onto the doormat still asleep.',
    'Granville, Sprig and the child asleep together on the bakery step as the lane turns pink.',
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
      ask: 'What should {name} tell Sprig to do?',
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
