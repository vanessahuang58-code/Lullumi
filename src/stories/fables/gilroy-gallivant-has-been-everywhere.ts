import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Gilroy is home!',
  'Where? The moon!',
  'Show us here!',
  'Where? A star!',
  'Show us here!',
  '{name} asks: where?',
  'Up, up, up!',
  'Look down, Gilroy!',
  'KER-SPLUNK!',
  'Two moons! Ribbit.',
  'Heavy, heavy coat.',
  'Off it comes!',
  'Show us here.',
  'Stars in the pond!',
  'One true patch.',
  'Right here. Goodnight.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Gilroy is a tall bird called a stork. He tells everyone about his trips. He sews a patch on his coat for every trip.',
  '“Gilroy, Gilroy, where have you been?” “To the moon! I jumped over a big hole!” He sews on a new patch.',
  '“Then show us here,” says Ethelinda the toad. “Jump over this puddle!” But Gilroy won’t do it. Hmm.',
  '“Gilroy, Gilroy, where have you been?” asks Quigley. He’s a little vole who brings the mail. “I took a ride on a shooting star!” Gilroy sews on a new patch.',
  '“Then show us here! Ride down the hill!” But Gilroy won’t do it. Hmm. His coat is getting heavy.',
  '“Gilroy, Gilroy, where have you been?” asks {name}. “I swam in a sea full of stars!” He sews on more patches.',
  '“I don’t need to look at your little pond,” says Gilroy. He looks up at the stars, and he walks backwards. Uh-oh!',
  'The pond is right behind him! “Gilroy, look down!” says {name}. “There’s nothing good down there,” says Gilroy.',
  'KER-SPLUNK! He falls in! His coat has so many patches that it’s too heavy. He can’t get up!',
  'Now he looks down. He sees two moons in the water. “I’m in the moon!” he says. “No, you’re in the pond,” says Ethelinda.',
  '“Gilroy, Gilroy, what will you do?” “I don’t know,” he says. {name} knows why he’s stuck. It’s all those patches!',
  '“Take off your coat!” says {name}. He wiggles out of it. Blub, blub! The coat sinks. Now Gilroy isn’t heavy!',
  'They pull him out. “I never went to the moon,” says Gilroy. “I made it up. I just look at it a lot.” “Then show us that,” says Ethelinda.',
  'So Gilroy shows them. “Look down!” All the stars are shining in the pond! He knows all their names.',
  'Ethelinda gives him one new patch for his coat. It says, “I fell in here.” And that one is true!',
  '“Gilroy, Gilroy, where have you been?” “Right here, with you.” Goodnight, Gilroy.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'In Twinmoon Hollow, the two moons come up. Gilroy Gallivant the stork strides home, beak in the air, coat covered in patches.',
  '“Gilroy, Gilroy, where have you been?” “At the Moon Market! I jumped the biggest crater you’ve ever seen!” He sews on a crater patch.',
  'Ethelinda Gumbottom the toad stops knitting. She points at a puddle. “Then show us here.” “Oh, the air is all wrong here,” says Gilroy.',
  'Quigley the vole postman scurries up. “Gilroy, Gilroy, where have you been?” “On a shooting star! The fastest ride you’ve ever seen!” Another patch.',
  '“Then show us here! Ride my wheelbarrow down the hill!” But Gilroy says he left his fast feet in the sky. His coat droops lower.',
  '{name} asks, “Gilroy, Gilroy, where have you been?” “I swam a sea of stars! The starriest sea you’ve ever seen!” Patch, patch, patch.',
  '“Pah! I never look at ponds,” says Gilroy. He points his beak at the stars and steps backwards. One step. Two steps.',
  '{name} sees the pond right behind Gilroy. “Gilroy, look DOWN!” “Down?” sniffs Gilroy. “Nothing interesting is ever down.”',
  'KER-SPLUNK! Gilroy sits in the shallow pond, water up to his chin. His coat of patches is far too heavy to stand up in.',
  'For the very first time, Gilroy looks down. Two moons float around him. “I’m IN the moon!” “You’re in the pond,” says Ethelinda.',
  '“Gilroy, Gilroy, what will you do?” “I… don’t know,” he says. {name} notices something. Every boasting patch has made the coat heavier.',
  '“Take off the coat!” says {name}. Gilroy wriggles and wriggles. The coat slides off and sinks. Blub, blub, blub. Now Gilroy feels as light as a feather.',
  'Out comes Gilroy, dripping. “I never went to the moon,” he whispers. “I only looked at it. A lot.” “Then show us here,” says Ethelinda.',
  'So Gilroy shows them. “Look down, everyone!” The whole starry sky is in the pond, and he knows every star’s real name.',
  'Ethelinda fishes out the soggy coat. She saves one patch and stitches new words on it: “I fell in here.” Gilroy wears it proudly.',
  '“Gilroy, Gilroy, where have you been?” “Right here, with you. The best place I’ve seen.” He tucks his beak under his wing. Goodnight.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'In Twinmoon Hollow, two moons rise over the duck pond. Gilroy Gallivant the stork strides home with his beak in the air. His long coat is covered in patches, one for every adventure.',
  '“Gilroy, Gilroy, where have you been?” asks everyone. “At the Moon Market! I jumped the biggest crater you’ve ever seen!” And he sews a brand-new crater patch onto his coat.',
  'Ethelinda Gumbottom the toad stops knitting. She points one finger at a puddle. “Then show us here.” Gilroy coughs. “Oh, I can’t jump HERE. The air is all wrong.”',
  'Quigley the vole postman scurries up with his sack. “Gilroy, Gilroy, where have you been?” “Riding a shooting star! The fastest ride you’ve ever seen!” Out comes the needle. Another patch.',
  '“Then show us here!” says Quigley. “Ride my wheelbarrow down Wibble Hill!” But Gilroy says he left his fast feet up in the sky. His coat is getting heavy. It droops.',
  'Then {name} asks, “Gilroy, Gilroy, where have you been?” “Swimming a sea of stars! The starriest sea you’ve ever seen!” Patch, patch, patch. Now the coat drags along the ground.',
  '“Pah! A duck pond is far too small for me. I never look at ponds,” says Gilroy. He points his beak up at the starry sea and steps backwards. One step. Two steps.',
  '{name} sees the pond, right behind Gilroy’s heels. “Gilroy, look DOWN!” Gilroy sniffs. “Down? Nothing interesting is ever down there.” His heavy coat clanks and drags. Three steps…',
  'KER-SPLUNK! Gilroy sits down in the shallow pond with water up to his chin. He is not hurt, just very soggy. But his coat of patches is too heavy to stand up in.',
  'For the very first time, Gilroy looks down. Two shining moons float around him in the water. “I’m IN the moon!” he gasps. “You’re in the pond,” says Ethelinda.',
  '“Gilroy, Gilroy, what will you do?” “I… I don’t know,” says Gilroy. It is the first true thing he has said all night. {name} looks hard at the coat. Every boasting patch made it heavier!',
  '“Take off the coat!” calls {name}. Gilroy wriggles and wriggles. The coat slides off and sinks to the bottom. Blub, blub, blub. Without it, Gilroy feels as light as a feather.',
  'Out comes Gilroy, dripping pondweed. “I never went to the moon,” he whispers. “I only looked at it through my telescope. A lot.” Ethelinda nods. “Then show us here.”',
  'So Gilroy shows them. “Everyone, look down!” The whole starry sky is shining in the pond. He knows every real star by name: the Snail, the Teapot, the Sleepy Kite.',
  'Ethelinda fishes out the soggy coat. She keeps just one patch and stitches new words onto it: “I fell in here.” Gilroy wears it on a ribbon. It is his favourite.',
  '“Gilroy, Gilroy, where have you been?” “Right here, with all of you. The best place I’ve seen.” He tucks his beak under his wing, one eye on the stars, one on the pond. Goodnight.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'In Twinmoon Hollow, two moons rise over the duck pond. Gilroy Gallivant the stork strides home with his beak pointed proudly at the sky. His long coat is covered in patches, one for every adventure he says he’s had.',
  '“Gilroy, Gilroy, where have you been?” everyone asks. “At the Moon Market! I jumped the biggest crater you’ve ever seen!” He whips out his needle and sews a brand-new crater-shaped patch onto his coat.',
  'Ethelinda Gumbottom the toad stops knitting. She points one knobbly finger at a puddle by the gate. “Then show us here.” Gilroy coughs. “Oh, I can’t possibly jump HERE. The air is all wrong.”',
  'Quigley the vole postman scurries up with his mail sack. “Gilroy, Gilroy, where have you been?” “Riding a shooting star! The fastest ride you’ve ever seen!” Out comes the needle again. Another patch.',
  '“Then show us here!” says Quigley. “Ride my wheelbarrow down Wibble Hill!” But Gilroy explains that he left his fast feet up in the sky. His coat is getting heavy now. It sags and droops.',
  'Then {name} asks, “Gilroy, Gilroy, where have you been?” “Swimming a sea of stars! The starriest sea you’ve ever seen!” Patch, patch, patch. Now the enormous coat drags along the ground behind Gilroy.',
  '“Pah! A duck pond is far too small and ordinary for me. I never look at ponds,” says Gilroy grandly. He points his beak up at the starry sea and steps backwards. One step. Two steps.',
  '{name} spots the pond, right behind Gilroy’s heels. “Gilroy, look DOWN!” Gilroy sniffs. “Down? Nothing interesting is ever down there.” His heavy coat clanks and drags. Three steps… four.',
  'KER-SPLUNK! Gilroy sits down in the shallow pond with water up to his chin. He isn’t hurt, only extremely soggy. But his coat of patches is now far too heavy to stand up in.',
  'For the very first time all evening, Gilroy looks down. Two shining moons float around him in the rippling water. “I’m IN the moon!” he gasps. “You’re in the pond,” says Ethelinda, still knitting.',
  '“Gilroy, Gilroy, what will you do?” “I… I don’t know,” says Gilroy. It’s the first true thing he’s said all night. {name} looks hard at the dripping coat. Every boasting patch has made it heavier!',
  '“Take off the coat!” calls {name}. Gilroy wriggles and wriggles. The coat slides off his shoulders and sinks to the muddy bottom. Blub, blub, blub. Without it, Gilroy feels as light as a dandelion seed.',
  'Out comes Gilroy, dripping with pondweed. “I never went to the moon,” he whispers. “I only looked at it through my telescope. A lot. Every night.” Ethelinda nods slowly. “Then show us here.”',
  'So Gilroy shows them. “Everyone, look down!” The whole starry sky is shimmering in the pond. And it turns out he knows every real star by name: the Snail, the Teapot, the Sleepy Kite.',
  'Ethelinda fishes out the soggy coat. She keeps just one patch and stitches new words onto it: “I fell in here.” Gilroy wears it on a ribbon round his neck. It is his favourite patch of all.',
  '“Gilroy, Gilroy, where have you been?” “Right here, with all of you. The best place I’ve seen.” He tucks his beak under his wing, one eye on the stars and one on the pond. Goodnight, Gilroy.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'In Twinmoon Hollow, two round moons rise slowly over the duck pond. Gilroy Gallivant the stork strides home along Reedy Lane with his beak pointed proudly at the sky. His long coat is covered in patches, one for every adventure he says he’s had.',
  '“Gilroy, Gilroy, where have you been?” everyone asks, gathering round. “At the Moon Market! I jumped the biggest crater you’ve ever seen!” He whips out his needle and thread and sews a brand-new crater-shaped patch onto his coat, right there.',
  'Ethelinda Gumbottom the toad stops knitting on her lily pad. She points one knobbly finger at a puddle by the gate. “Then show us here.” Gilroy coughs and fluffs his feathers. “Oh, I can’t possibly jump HERE. The air is all wrong.”',
  'Quigley the vole postman scurries up, his mail sack bumping. “Gilroy, Gilroy, where have you been?” “Riding a shooting star! The fastest ride you’ve ever seen!” Out comes the needle again. Stitch, stitch. Another patch, shaped like a star with a tail.',
  '“Then show us here!” squeaks Quigley. “Ride my wheelbarrow down Wibble Hill!” But Gilroy explains that he left his fast feet somewhere up in the sky. His coat is getting heavy now. It sags and droops, and his knees wobble.',
  'Then {name} steps forward and asks, “Gilroy, Gilroy, where have you been?” “Swimming a sea of stars! The starriest sea you’ve ever seen!” Patch, patch, patch. Now the enormous coat drags along the ground behind Gilroy like a lumpy tail.',
  '“Pah! A duck pond is far too small and ordinary for a traveller like me. I never look at ponds,” says Gilroy grandly. He points his beak up at the starry sea and steps backwards. One step. Two steps.',
  '{name} spots the pond, right behind Gilroy’s heels. “Gilroy, look DOWN!” Gilroy sniffs. “Down? My dear, nothing interesting is ever down there.” His heavy coat clanks and scrapes along the reeds. Three steps… four…',
  'KER-SPLUNK! Gilroy sits down in the shallow pond with water right up to his chin. He isn’t hurt, only extremely soggy and surprised. But his coat of patches is now soaked and far too heavy to stand up in.',
  'For the very first time all evening, Gilroy looks down. Two shining moons float around him in the rippling water, and a hundred stars too. “I’m IN the moon!” he gasps. “You’re in the pond,” says Ethelinda, still knitting.',
  '“Gilroy, Gilroy, what will you do?” “I… I don’t know,” says Gilroy, in a small voice. It’s the first true thing he’s said all night. {name} looks hard at the dripping coat and understands. Every boasting patch has made it heavier!',
  '“Take off the coat!” calls {name}. Gilroy wriggles and wriggles and wriggles. The coat slides off his shoulders and sinks to the muddy bottom with all its pretend adventures. Blub, blub, blub. Without it, Gilroy feels as light as a dandelion seed.',
  'Out comes Gilroy, dripping with pondweed. “I never went to the moon,” he whispers. “Or a shooting star. I only looked at them through my little brass telescope. A lot. Every single night.” Ethelinda nods slowly. “Then show us here.”',
  'So Gilroy shows them. “Everyone, look down!” The whole starry sky is shimmering in the still pond. And it turns out he truly knows every star by name: the Snail, the Teapot, the Sleepy Kite and the Wobbly Ladder.',
  'Ethelinda fishes out the soggy coat with her knitting needle. She keeps just one patch and stitches new words onto it: “I fell in here.” Gilroy wears it on a ribbon round his neck. It is the only true patch, and his favourite of all.',
  '“Gilroy, Gilroy, where have you been?” “Right here, with all of you. The best place I’ve seen.” He tucks his beak under his wing, one sleepy eye on the stars and one on the pond, just in case. Goodnight, Gilroy.',
];

export default {
  id: 'gilroy-gallivant-has-been-everywhere',
  title: 'Gilroy Gallivant Has Been Everywhere (Show Us Here!)',
  mood: 'bedtime',
  genre: 'fablesTruth',
  voice: 'repeat-predict',
  touches: ['shout-along', 'slow-down'],
  source: {
    tale: 'The Astronomer + The Boasting Traveler',
    origin: "Aesop's Fables (two fables woven together)",
  },
  blurb:
    'Gilroy the stork has jumped a moon crater, ridden a shooting star and swum a sea of stars, and he has the patches to prove it. Lots of patches. Heavy patches. Ask “Where have you been?” and help {name} shout back: “Then show us here!”',
  lesson: 'Showing beats boasting, and the best things are often right at your feet.',
  artStyle:
    'Soft bedtime gouache with stitched-fabric collage for the patches, on deep indigo and teal night skies with two pale moons (one butter-yellow, one silver-blue) that are always reflected in the duck pond. Twinmoon Hollow is a reedy village of round mud cottages with lantern windows on Reedy Lane, a gate, Wibble Hill and a little lily-pad pond. Gilroy Gallivant is a tall, skinny white stork with long orange legs, knobbly knees and an orange beak always tilted up at the sky; a small brass telescope hangs on a cord at his chest; he wears a long greatcoat covered in mismatched patches (a crater, a star with a tail, a wavy starry sea, many more), and the coat visibly gets longer, lumpier and droopier page by page until it drags like a tail. After the pond he wears only a ribbon with one small square patch that reads “I fell in here.” Ethelinda Gumbottom is a squat, mossy-green toad with a calm, flat face, sitting on a lily pad, always knitting something lumpy in mustard wool. Quigley is a tiny brown vole postman with a red mail sack and a squeaky wheelbarrow. Gentle, cosy and funny: the pictures always show what Gilroy will not look at (a puddle, the pond behind his heels).',
  scenes: [
    'Dusk in Twinmoon Hollow, two moons rising; Gilroy striding down Reedy Lane, beak in the air, patched coat flapping; villagers and the child turning to look.',
    'Gilroy telling his crater story with big wing waves while sewing a crater-shaped patch onto his coat; a thought bubble of him leaping a moon crater.',
    'Ethelinda on her lily pad, deadpan, pointing at a small puddle by the gate; Gilroy coughing behind a wing, looking at the sky.',
    'Quigley the vole postman with his mail sack asking the question; Gilroy sewing on a shooting-star patch; the coat now lumpier.',
    'Quigley offering his wheelbarrow at the top of Wibble Hill; Gilroy shrugging at the sky; the coat sagging to his knees.',
    'The child asking the question; Gilroy sewing three wavy starry-sea patches at once; the coat now dragging behind him like a lumpy tail.',
    'Gilroy pointing up at the starry sky with his beak and stepping backwards; the duck pond clearly waiting just behind his heels.',
    'The child pointing urgently down; Gilroy sniffing, beak higher than ever; his heel one step from the water; the heavy coat scraping the reeds.',
    'KER-SPLUNK: Gilroy sitting in the shallow pond up to his chin, coat ballooning around him, startled ducks, Ethelinda unbothered.',
    'Gilroy looking down for the first time, two moon reflections around him in the ripples; Ethelinda knitting on, flat-faced.',
    'Gilroy in the pond looking small and honest; the child studying the dripping, patch-heavy coat.',
    'Gilroy wriggling out of the coat; the coat sinking with big bubbles (blub, blub); Gilroy bobbing up light as a seed.',
    'Gilroy on the bank, dripping pondweed, holding his little brass telescope, confessing; Ethelinda nodding; the child and Quigley listening.',
    'Everyone lying on their tummies at the pond’s edge looking down at the reflected starry sky; Gilroy pointing out star shapes: a snail, a teapot, a sleepy kite.',
    'Ethelinda holding up the soggy coat on her knitting needle; one small patch now stitched “I fell in here” on a ribbon round Gilroy’s neck.',
    'Quiet night by the pond; Gilroy asleep standing on one leg, beak tucked under his wing, one sleepy eye on the stars and one on the pond; two moons glowing in the water.',
  ],
  text: {
    '2-3': { simple: step1, harder: step2, challenging: step3 },
    '4-5': { simple: step2, harder: step3, challenging: step4 },
    '6-7': { simple: step3, harder: step4, challenging: step5 },
    '8-9': { simple: step4, harder: step5, challenging: step6 },
  },
  choices: [
    {
      afterPage: 6,
      ask: 'How should {name} dare Gilroy to show it here: swim across the duck pond, or dip just one toe in?',
      options: [
        {
          icon: '🏊',
          label: 'Swim the duck pond',
          line: '“Then swim across our duck pond!” says {name}.',
        },
        {
          icon: '🦶',
          label: 'Dip just one toe',
          line: '“Then just dip one toe in our duck pond!” says {name}.',
        },
      ],
    },
    {
      afterPage: 12,
      ask: 'How should {name} help Gilroy out of the pond: make a chain of friends, or hold out the garden rake?',
      options: [
        {
          icon: '🤝',
          label: 'A chain of friends',
          line: '{name}, Ethelinda and Quigley hold paws in a long chain and pull. Heave!',
        },
        {
          icon: '🧹',
          label: 'Hold out the rake',
          line: '{name} holds out the garden rake, and Gilroy grabs it with his beak. Heave!',
        },
      ],
    },
  ],
} satisfies StarterStory;
