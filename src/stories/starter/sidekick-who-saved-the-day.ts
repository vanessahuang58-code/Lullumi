import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Super Gus! And Lumi!',
  'Lumi carries the bag.',
  '“You matter,” says {name}.',
  'Uh-oh! A runaway train!',
  'Gus pulls. Huff, puff!',
  'Lumi knows a trick!',
  'The switch is stuck!',
  'Squirt, squirt! Oil!',
  'Clunk! Switch!',
  'Round and round. Stop!',
  '“Lumi saved the day!”',
  'Partners! Hooray!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Super Gus the bear is a famous hero. He is big and strong, and he can fly. Lumi the fox is his helper.',
  'Lumi carries the heavy bag and reads the map. But everyone just looks at Gus. Nobody sees how hard Lumi works.',
  'That makes Lumi feel sad. {name} sees it. “Lumi, you do so much,” says {name}. “You are important too.”',
  'Oh no! The Moon Train is going too fast, and it can’t stop! The bridge up ahead is closed. The train could fall!',
  'Super Gus grabs the back of the train. He pulls and pulls. But the train is too heavy, even for him!',
  'Lumi thinks about the map. “There’s another track that goes round in a big loop!” says Lumi. “The train can go around and around until it slows down!”',
  'To send the train that way, they have to pull a big switch by the track. Lumi and {name} run to it. But the switch is old and rusty, and it’s stuck!',
  'What can they do? Lumi looks in the heavy bag. There is a can of oil! Oil makes rusty things move. Squirt, squirt!',
  'Clunk! Now the switch moves. The train zooms onto the big loop, away from the bridge!',
  'Round and round it goes, slower and slower. Then it stops. Phew! Everyone on the train is safe!',
  '“I couldn’t stop the train,” says Gus. “Lumi did it! Lumi saved the day!” Everyone cheers for Lumi.',
  'Gus gives Lumi a shiny cape. “You aren’t just my helper now. We are a team!” And now Gus helps carry the bag.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Super Gus the bear is the most famous hero in Star City. Lumi the fox is his sidekick, and {name} is the new junior hero.',
  'Lumi carries the heavy bag, polishes Gus’s boots and reads the city map. But the cameras only ever take pictures of Gus.',
  'Lumi feels invisible. {name} notices. “Lumi, you do so much. You’re important too.” Lumi smiles a small smile.',
  'Then the alarm rings! The Moon Train’s brakes are broken, and it’s racing toward Star Bridge, which is closed for repairs!',
  'Super Gus flies after it and grabs the last carriage. He pulls and pulls. Huff, puff! But the train is too heavy, even for him.',
  'Lumi thinks hard about the map. “There’s a loop-the-loop track before the bridge! If the train goes round it, it will slow down!”',
  'To send the train that way, somebody has to pull the big switch. Lumi and {name} race to it. But the switch is old and rusty, and it won’t budge.',
  '{name} pulls and Lumi pushes. Still stuck! Then Lumi remembers the oil can in the bag. Oil makes rusty things move! Squirt, squirt, squirt!',
  'CLUNK! The switch moves just in time. The Moon Train zooms off the main track and onto the loop.',
  'Round and round and round it goes, slower and slower, until it stops with a sigh. Everyone on board is dizzy, but safe!',
  'Super Gus lands, puffing. “I couldn’t have done that,” he says. “Lumi saved the day!” And the cameras flash at Lumi.',
  'Gus gives Lumi a shiny cape. “No more sidekick. From now on, we’re partners.” And now Gus carries half the bag.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Super Gus the bear is the most famous superhero in Star City, with muscles like boulders and a cape as red as a fire truck. Lumi the fox is his sidekick, and {name} is the brand-new junior hero.',
  'Every day, Lumi carries the heavy hero bag, polishes Gus’s big boots, reads the city map and remembers everything. But when the cameras come, they only ever take pictures of Gus.',
  'Lumi starts to feel invisible, like a shadow. {name} notices. “Lumi, you do so much for everybody. You’re just as important as Gus.” Lumi smiles a small, surprised smile.',
  'Then the alarm rings! WOO-WOO! The Moon Train’s brakes are broken, and it’s racing faster and faster toward Star Bridge, which is closed for repairs!',
  'Super Gus flies after it and grabs the very last carriage with both paws. He pulls and pulls and pulls. Huff, puff, huff! But the train is too heavy, even for the strongest bear in town.',
  'Lumi thinks hard about the map, every line and every corner. “Wait! There’s an old loop-the-loop track just before the bridge. If the train goes round it, it will slow right down!”',
  'Lumi and {name} race to the switch box by the tracks. But the switch is old and rusty, and covered in cobwebs. It won’t budge, not even a little bit.',
  '{name} pulls and Lumi pushes, as hard as they can. Still stuck! Then Lumi remembers something in the hero bag: the little oil can. Squirt, squirt, squirt!',
  'CLUNK! The switch moves, just in time. The Moon Train zooms off the main track and onto the loop-the-loop, with Super Gus still hanging on the back.',
  'Round and round and round it goes, slower and slower and slower, until it stops with a long, tired sigh. Everyone on board is very dizzy, but completely safe!',
  'Super Gus lands, puffing and panting. “I couldn’t have done that with muscles alone,” he says. “Lumi saved the day!” And this time, all the cameras flash at Lumi.',
  'Gus gives Lumi a shiny cape of Lumi’s very own. “No more sidekick. From now on, we’re partners, and {name} is on our team too.” And now Gus always carries half of the bag.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Super Gus the bear is the most famous superhero in Star City, with muscles like boulders and a cape as red as a fire truck. Lumi the fox is his sidekick, and {name} is the brand-new junior hero, still learning the ropes.',
  'Every day, Lumi carries the heavy hero bag, polishes Gus’s big boots, reads the city map and remembers every street. But when the cameras come, they only ever take pictures of Gus.',
  'Lumi starts to feel invisible, like a shadow nobody looks at. {name} notices. “Lumi, you do so much for everybody. You’re just as important as Gus.” Lumi smiles a small, surprised smile.',
  'Then the alarm rings! WOO-WOO! The Moon Train’s brakes are broken, and it’s racing faster and faster toward Star Bridge, which is closed for repairs with a big gap in the middle!',
  'Super Gus flies after it and grabs the very last carriage with both paws. He pulls and pulls and pulls. Huff, puff, huff! But the train is too heavy, even for the strongest bear in town.',
  'Lumi thinks hard about the map, every line and every corner. “Wait! There’s an old loop-the-loop track just before the bridge. If the train goes round it, it will slow right down!”',
  'Lumi and {name} race to the switch box by the tracks. But the switch is old and rusty, and covered in dusty cobwebs. It won’t budge, not even a little bit.',
  '{name} pulls and Lumi pushes, as hard as they possibly can. Still stuck! Then Lumi remembers something at the bottom of the hero bag: the little oil can. Squirt, squirt, squirt!',
  'CLUNK! The switch moves, just in time. The Moon Train zooms off the main track and onto the loop-the-loop, with Super Gus still hanging on the back like a flag.',
  'Round and round and round it goes, slower and slower and slower, until it stops with a long, tired sigh. Everyone on board is very dizzy, but completely safe!',
  'Super Gus lands, puffing and panting. “I couldn’t have done that with muscles alone,” he says. “Lumi used brains and remembered everything. Lumi saved the day!” And this time, all the cameras flash at Lumi.',
  'Gus gives Lumi a shiny cape of Lumi’s very own. “No more sidekick. From now on, we’re partners, and {name} is on our team too.” And now Gus always carries half of the bag.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'Super Gus the bear is the most famous superhero in Star City, with muscles like boulders and a cape as red as a fire truck. Lumi the fox is his sidekick, and {name} is the brand-new junior hero, still learning the ropes and eager to help.',
  'Every day, Lumi carries the heavy hero bag, polishes Gus’s big boots, reads the city map and remembers every street and shortcut. But when the cameras come, they only ever take pictures of Gus.',
  'Lumi starts to feel invisible, like a shadow nobody ever looks at. {name} notices. “Lumi, you do so much for everybody. You’re just as important as Gus, you know.” Lumi smiles a small, surprised smile.',
  'Then the alarm rings! WOO-WOO! The Moon Train’s brakes are broken, and it’s racing faster and faster toward Star Bridge, which is closed for repairs with a big gap right in the middle!',
  'Super Gus flies after it and grabs the very last carriage with both paws. He pulls and pulls and pulls until his face goes red. Huff, puff, huff! But the train is too heavy, even for the strongest bear in town.',
  'Lumi thinks hard about the map, every line and every corner. “Wait! There’s an old loop-the-loop track just before the bridge. If the train goes round it, it will slow right down, all by itself!”',
  'Lumi and {name} race to the switch box by the tracks. But the switch is old and rusty, and covered in dusty cobwebs and one grumpy spider. It won’t budge, not even a little bit.',
  '{name} pulls and Lumi pushes, as hard as they possibly can. Still stuck! Then Lumi remembers something at the very bottom of the hero bag, under the sandwiches: the little oil can. Squirt, squirt, squirt!',
  'CLUNK! The switch moves, just in time. The Moon Train zooms off the main track and onto the loop-the-loop, with Super Gus still hanging on the back like a big furry flag.',
  'Round and round and round it goes, slower and slower and slower, until it stops with a long, tired sigh of steam. Everyone on board is very dizzy, but completely safe!',
  'Super Gus lands, puffing and panting. “I couldn’t have done that with muscles alone,” he says. “Lumi used brains and remembered everything. Lumi saved the day!” And this time, all the cameras flash at Lumi.',
  'Gus gives Lumi a shiny cape of Lumi’s very own. “No more sidekick. From now on, we’re partners, and {name} is on our team too.” And now Gus always carries half of the bag, even the heavy half.',
];

export default {
  id: 'sidekick-who-saved-the-day',
  title: 'The Sidekick Who Saved the Day',
  mood: 'daytime',
  genre: 'heroes',
  blurb:
    'Lumi carries the bag for famous Super Gus and nobody ever notices, until the Moon Train runs away and it’s Lumi’s clever memory, with {name}’s help, that saves everyone.',
  lesson:
    'Quiet helpers are heroes too; notice and thank the people who help, and remember brains can beat muscles.',
  artStyle:
    'Bright, bold galaxy comic-book picture art in glowing gouache: Star City under a purple sky, a big friendly bear superhero in a red cape, a shiny silver Moon Train on starlit tracks, a closed bridge with a gap, a looping old track, a rusty switch box with cobwebs, camera flashes, motion lines and sparkles, exciting but never scary. Lumi is a small orange fox with a softly glowing tail, carrying a big hero bag. The child wears a junior hero cape.',
  scenes: [
    'Super Gus the bear posing in a red cape; Lumi beside him with the big hero bag; the child in a junior cape.',
    'Lumi polishing boots and reading a map while cameras flash only at Gus.',
    'Lumi looking sad and small; the child putting a hand on Lumi’s shoulder.',
    'The alarm: a silver Moon Train racing toward a closed bridge with a gap.',
    'Super Gus pulling the last carriage, red-faced; the train dragging him.',
    'Lumi studying the map with an idea; the loop-the-loop track drawn on it.',
    'Lumi and the child at a rusty, cobwebby switch box.',
    'Lumi squirting oil from the hero bag’s little oil can.',
    'The switch clunking over; the train zooming onto the loop with Gus on the back.',
    'The train going round and round and stopping; dizzy, happy passengers.',
    'Cameras flashing at Lumi; Super Gus pointing proudly.',
    'Gus giving Lumi a shiny cape; the three heroes together; Gus carrying half the bag.',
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
      ask: 'How should {name} show Lumi how important Lumi is: a big high five, or a homemade “Lumi Rocks” badge?',
      options: [
        {
          icon: '✋',
          label: 'High five',
          line: '{name} gives Lumi the biggest high five ever. SMACK! Lumi’s tail wags.',
        },
        {
          icon: '🏅',
          label: '“Lumi Rocks” badge',
          line: '{name} pins a homemade “Lumi Rocks” badge on Lumi. Lumi’s tail wags.',
        },
      ],
    },
    {
      afterPage: 7,
      ask: 'What should {name} shout to help everyone push together: “One, two, three, PUSH!” or “Team power!”?',
      options: [
        {
          icon: '💪',
          label: '“One, two, three, PUSH!”',
          line: '“One, two, three, PUSH!” shouts {name}.',
        },
        {
          icon: '🤜',
          label: '“Team power!”',
          line: '“TEAM POWER!” shouts {name}.',
        },
      ],
    },
  ],
} satisfies StarterStory;
