import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'The clinic is open!',
  'Next, please! Next, pease!',
  'Floppy’s ear is ripped.',
  'Squeeze, squeeze. All better.',
  'HIC! Smoke puffs!',
  'Breathe slow. Sip. Gone!',
  'Bleep is sad.',
  'Listen. Hug. Glow!',
  'Jump! Arlo copies. Ow!',
  'Squeeze. Breathe. Tell me.',
  'A plaster with stars.',
  'Gentle Doctor {name}!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  '{name} plays doctor with Teddy. They make a place for sick toys to come. Doctor Teddy wears a paper mask.',
  'The toys wait in a line. “Next, please!” says {name}. “Next, pease!” says little Arlo. He copies everything that {name} does.',
  'First is Floppy the bunny. Her ear is ripped! “Where does it hurt?” asks {name}.',
  '“You can squeeze my finger while I fix it,” says {name}. Floppy squeezes. {name} fixes the ear. All better!',
  'Next is Mr. Smudge the dragon. HIC! He has the hiccups! When a dragon hiccups, smoke comes out!',
  '“Breathe in slowly,” says {name}. “Now breathe out slowly. Now have a tiny sip of water.” It works! No more hiccups!',
  'Last is Bleep the robot. The light on his tummy is blue. That means he’s sad.',
  '{name} sits and listens to Bleep. “I’m lonely in the toy box,” says Bleep. {name} gives him a hug. Now his light is yellow! He’s happy!',
  'Now it’s time to go play. {name} jumps off the step. Arlo copies and jumps too. Bump! Oh no! He hurt his knee!',
  '{name} knows what to do. “Squeeze my hand. Breathe slowly. Now tell me where it hurts.” It’s just what {name} did for the toys!',
  'Dad washes Arlo’s knee. {name} puts a bandage on it. It has stars all over it! Now Arlo feels better.',
  '“You’re a very kind doctor,” says Dad. Then Arlo copies {name} one more time. He puts a bandage on Doctor Teddy!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  '{name} opens a clinic on the landing. The sign says DOCTOR TEDDY’S CLINIC. Doctor Teddy wears a paper mask and looks very wise.',
  'The patients wait in a line on the stairs. “Next, please!” calls {name}. “Next, pease!” copies little Arlo, who copies everything.',
  'First is Floppy the bunny. One ear is ripped, and stuffing is poking out. “Where does it hurt?” asks {name} gently.',
  '“You can squeeze my finger while I fix it,” says {name}. Floppy squeezes. The ear is fixed. All better!',
  'Next is Mr. Smudge the dragon. HIC! A puff of smoke. HIC! Another puff. “I can’t stop!” he hiccups.',
  '“Breathe in slowly, like smelling soup,” says {name}. “Hold it. Now out. Now a tiny sip.” The hiccups stop!',
  'The last patient is Bleep the robot. Bleep’s chest light is blue and droopy. “I don’t know why I’m sad,” beeps Bleep.',
  '{name} sits down and listens. Bleep feels lonely at the bottom of the toy box. A hug, and Bleep’s light glows yellow!',
  '“Clinic closed!” {name} jumps off the back step, like always. Arlo copies, of course. Bump! Now his knee is scraped.',
  'Arlo is scared it will sting. “Squeeze my hand, like Floppy,” says {name}. “Breathe slow, like Mr. Smudge. Then tell me.”',
  'Arlo squeezes and breathes. Dad washes the knee very gently, and {name} puts on a plaster covered in stars.',
  '“You’re the gentlest doctor of all,” says Dad. Then Arlo copies {name} one more time, and gives Doctor Teddy a plaster too.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  '{name} opens a clinic on the landing at the top of the stairs. The sign says DOCTOR TEDDY’S CLINIC. Doctor Teddy sits on a cushion, wearing a paper mask and looking very wise.',
  'The patients wait in a long line on the stairs, one toy on every step. {name} puts on a toy stethoscope. “Next, please!” “Next, pease!” copies little Arlo from behind the banister.',
  'First is Floppy the bunny. One long ear is ripped at the seam, and fluffy white stuffing is poking out. “Where does it hurt?” asks {name} gently.',
  '“This might feel funny,” says {name}. “You can squeeze my finger while I fix it.” Floppy squeezes hard. The ear gets fixed with care. All better!',
  'Next is Mr. Smudge, the green dragon. HIC! A little puff of smoke. HIC! Another puff. “I’ve had hiccups since breakfast,” he hiccups. “I can’t stop!”',
  '“Breathe in slowly, like you’re smelling hot soup,” says {name}. “Hold it, one, two, three. Now out. Now one tiny sip of water.” The hiccups stop!',
  'The last patient is Bleep the robot. Bleep’s chest light is blue and droopy, and the antenna is bent down low. “I don’t know why I’m sad,” beeps Bleep.',
  '{name} doesn’t rush. {name} just sits down and listens. Bleep has been feeling lonely at the bottom of the toy box. A long hug, and Bleep’s light glows yellow!',
  '“Clinic closed!” {name} runs outside and jumps off the back step, the way {name} always does. Little Arlo copies, of course. But his legs are short. Bump! His knee is scraped and pink.',
  'Arlo is scared it will sting. {name} kneels down. “Squeeze my hand, like Floppy did. Breathe slow, like Mr. Smudge. Then tell me what happened, like Bleep.”',
  'Arlo squeezes and breathes, and tells all about the jump. Dad washes the knee very gently, and {name} sticks on a plaster covered in tiny stars.',
  '“You’re the gentlest doctor of all,” says Dad. Arlo sniffs and smiles. Then, copying {name} as always, he sticks a plaster on Doctor Teddy’s tummy, just in case.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  '{name} opens a clinic on the landing at the top of the stairs. The cardboard sign says DOCTOR TEDDY’S CLINIC. Doctor Teddy sits on a cushion, wearing a paper mask and looking very wise.',
  'The patients wait in a long line down the stairs, one toy on every step. {name} puts on a toy stethoscope and calls, “Next, please!” “Next, pease!” copies little Arlo from behind the banister.',
  'First is Floppy the bunny. One long ear is ripped at the seam, and fluffy white stuffing is poking out. Floppy is trembling. “Where does it hurt?” asks {name} gently.',
  '“This might feel a bit funny,” says {name}. “You can squeeze my finger while I fix it.” Floppy squeezes hard. The ear gets fixed with care, plus a bow. All better!',
  'Next is Mr. Smudge, the green dragon. HIC! A little puff of smoke. HIC! Another puff, shaped like a doughnut. “I’ve had hiccups since breakfast,” he hiccups. “I can’t stop!”',
  '“Breathe in slowly, like you’re smelling hot soup,” says {name}. “Hold it, one, two, three. Now breathe out. Now one tiny sip of water.” Mr. Smudge sips. The hiccups stop!',
  'The last patient is Bleep the robot. Bleep’s chest light is blue and droopy, and the antenna is bent down low. “I don’t know why I’m sad,” beeps Bleep. “I just am.”',
  '{name} doesn’t rush and doesn’t fix anything. {name} just sits down and listens. Bleep has been feeling lonely at the bottom of the toy box. A long hug, and Bleep’s light glows yellow!',
  '“Clinic closed!” calls {name}, and runs outside to jump off the back step, the way {name} always does. Little Arlo copies, of course. But his legs are shorter. Bump! His knee is scraped and pink.',
  'Arlo is scared it will sting. {name} kneels down beside him. “Squeeze my hand, like Floppy did. Breathe slow, like Mr. Smudge. Then tell me what happened, like Bleep.”',
  'Arlo squeezes and breathes, and tells all about the big jump. Dad washes the knee very gently with warm water, and {name} sticks on a plaster covered in tiny stars.',
  '“You’re the gentlest doctor of all,” says Dad. Arlo sniffs, wipes his nose and smiles. Then, copying {name} as always, he sticks a plaster on Doctor Teddy’s tummy, just in case.',
];

/** Ages 8-9 challenging. */
const step6: PageTexts = [
  '{name} opens a clinic on the landing at the top of the stairs. The cardboard sign says DOCTOR TEDDY’S CLINIC: OPEN, in big red letters. Doctor Teddy sits on a cushion, wearing a paper mask and looking very wise indeed.',
  'The patients wait in a long line down the stairs, one toy on every step, all very patient, which is why they’re called patients. “Next, please!” calls {name}. “Next, pease!” copies little Arlo from behind the banister.',
  'First is Floppy the bunny. One long ear is ripped at the seam, and fluffy white stuffing is poking out like a cloud. Floppy is trembling all over. “Where does it hurt?” asks {name} gently.',
  '“This might feel a bit funny,” says {name}. “You can squeeze my finger the whole time I fix it.” Floppy squeezes hard. The ear gets fixed with great care, plus a neat little bow. All better!',
  'Next is Mr. Smudge, the green dragon. HIC! A little puff of smoke. HIC! Another puff, shaped exactly like a doughnut. “I’ve had hiccups since breakfast,” he hiccups. “I can’t stop, and I’m scaring the dolls!”',
  '“Breathe in slowly, like you’re smelling a bowl of hot soup,” says {name}. “Hold it, one, two, three. Now breathe out, long and slow. Now one tiny sip of water.” Mr. Smudge sips. The hiccups stop!',
  'The last patient is Bleep the robot. Bleep’s chest light is blue and droopy, and the antenna is bent down low like a wilted flower. “I don’t know why I’m sad,” beeps Bleep quietly. “I just am.”',
  '{name} doesn’t rush and doesn’t try to fix anything. {name} just sits down on the carpet and listens. Bleep has been feeling lonely at the bottom of the toy box. A long hug, and Bleep’s light glows a warm yellow!',
  '“Clinic closed!” calls {name}, and races outside to jump off the back step, the way {name} always does. Little Arlo copies, of course; Arlo copies everything. But his legs are much shorter. Bump! His knee is scraped and pink.',
  'Arlo is scared it will sting. {name} kneels down beside him on the grass. “Squeeze my hand, like Floppy did. Breathe in slow, like Mr. Smudge. Then you can tell me what happened, like Bleep.”',
  'Arlo squeezes and breathes, and tells all about the big, brave jump. Dad washes the knee very gently with warm water, and {name} sticks on a plaster covered in tiny stars, smoothing down every edge.',
  '“You know, you’re the gentlest doctor of all,” says Dad. Arlo sniffs, wipes his nose on his sleeve and smiles. Then, copying {name} as always, he sticks a plaster on Doctor Teddy’s round tummy, just in case.',
];

export default {
  id: 'doctor-teddys-busy-clinic',
  title: 'Doctor Teddy’s Very Busy Clinic',
  mood: 'daytime',
  genre: 'feelings',
  voice: 'family-talk',
  touches: ['pretend-turns-real', 'feelings-strategy'],
  blurb:
    'Next, please! {name} runs a toy clinic with a ripped bunny, a hiccuping dragon and a sad robot. Then little brother Arlo, who copies everything, comes in with a real scraped knee, and {name} knows just what to do.',
  lesson: 'Squeezing a hand, breathing slowly and being listened to help big hurts feel smaller.',
  artStyle:
    'Soft, tender picture-book art in crayon and watercolor on creamy paper, with gentle wobbly outlines: a sunny upstairs landing turned into a clinic with a cardboard sign in red marker, a line of toys waiting one per stair, a plastic toy stethoscope and a clipboard. Doctor Teddy is a worn honey-brown teddy bear with a paper mask on elastic; Floppy is a pale pink bunny with one long ripped ear; Mr. Smudge is a small green felt dragon who puffs grey doughnut-shaped smoke rings; Bleep is a boxy silver tin robot with a round chest light that turns from droopy blue to warm yellow. Little Arlo is a toddler in dungarees and a striped top, always half a step behind the child, copying every pose. Dad has a beard and rolled-up sleeves. A green back garden with a mossy step. Warm pinks, honey browns and leafy greens; calm, kind and reassuring, nothing scary, the scrape shown only as a small pink patch.',
  scenes: [
    'The child opening a clinic on the landing; Doctor Teddy in a paper mask on a cushion.',
    'Toys waiting one per step down the stairs; Arlo peeking through the banister, copying the child’s pose.',
    'Floppy the bunny with a ripped ear, stuffing poking out, trembling.',
    'Floppy squeezing the child’s finger while the ear gets a bandage and a bow.',
    'Mr. Smudge the green dragon hiccuping a doughnut-shaped puff of smoke.',
    'The child showing a slow breath; Mr. Smudge sipping from a tiny cup.',
    'Bleep the robot with a droopy blue chest light and bent antenna.',
    'The child sitting and listening, then hugging Bleep, whose light glows yellow.',
    'The child leaping off the mossy back step; Arlo copying mid-jump, then sitting with a scraped knee.',
    'The child kneeling and holding Arlo’s hand, both breathing slowly.',
    'Dad washing the knee; the child smoothing on a star plaster.',
    'Arlo smiling, sticking a plaster on Doctor Teddy’s tummy.',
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
      ask: 'What should {name} use to fix Floppy’s ear: a ribbon bandage, or a big spotty plaster?',
      options: [
        {
          icon: '🎀',
          label: 'Ribbon bandage',
          line: '{name} picks a soft ribbon for a bandage.',
        },
        {
          icon: '🩹',
          label: 'Spotty plaster',
          line: '{name} picks a big spotty plaster.',
        },
      ],
    },
    {
      afterPage: 7,
      ask: 'How should {name} start helping Bleep: sit close and stay quiet, or ask, “Want to tell me about it?”',
      options: [
        {
          icon: '🤫',
          label: 'Sit close, quietly',
          line: '{name} sits close to Bleep, quiet and kind.',
        },
        {
          icon: '💬',
          label: 'Ask about it',
          line: '“Want to tell me about it?” asks {name} softly.',
        },
      ],
    },
  ],
} satisfies StarterStory;
