import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Hi, {name}! Sled!',
  'CHARGE! …Nobody moves.',
  'Be careful. Be careful.',
  'FWUMP! Cold.',
  'Who threw it?',
  'So far away!',
  'How big is the thrower?',
  'Ha— FWUMP!',
  'Oops.',
  'A giant footprint!',
  'Our meadow is nice.',
  'Wave, wave!',
  'A big wave back!',
  'Thank you!',
  'CHARGE! Together!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'It’s snowing. {name} pulls a sled. There’s a fox and a very big lion on it!',
  '“Let’s go to the Top Meadow and make it ours!” says Tatum the fox. “CHARGE!” But nobody moves.',
  '“Wait,” says Hugo the lion. “I have a list. Number one: be careful. Number two: be careful!”',
  'Up the hill they go. Then a snowball flies over the trees. FWUMP! It hits Hugo on the nose! “Cold,” he says.',
  '“It’s just a snowball!” says Tatum. “But who threw it?” asks Hugo. There’s nobody here.',
  '{name} points to a mountain. It’s so far away! The snowball came from there!',
  '“That’s a long way to throw,” says Hugo. “So how big is the one who threw it?” Hmm. Very big!',
  '“I’m not scared of ANYTHING!” says Tatum. “I laugh at snowballs!” FWUMP! Now Tatum is all snow.',
  '“I was wrong,” says Tatum, from under the snow. “I’m scared of the one who throws these!”',
  '{name} finds a footprint in the snow. It’s as big as a bathtub! They can all stand in it.',
  '“Someone big lives up there,” says Hugo. “Let’s go back to our own meadow.” “Yes, let’s!” says Tatum.',
  '“First, let’s be nice and say hello from here,” says {name}. So they all wave at the mountain.',
  'Something big and furry waves back! It’s next to a snowman as tall as a house. It’s friendly!',
  'Plop! One more snowball lands, very softly. It has a note. “Thank you for not coming in without asking!”',
  '“CHARGE!” says Tatum. This time they all go! They slide down the hill to their own meadow. Wheee!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Snow lies thick on Mittenvale. {name} pulls a sled with a fox and a very big lion on it.',
  '“Let’s claim the Top Meadow!” says Tatum the fox. “Is it safe?” asks Hugo the lion. “CHARGE!” Nobody moves.',
  '“One moment,” says Hugo, reading his careful list. “Earmuffs? Yes. Number one: be careful. Number two: be careful again.”',
  'Up the slope they go. Then a snowball flies over the trees. FWUMP! Right on Hugo’s nose. “…Cold.”',
  '“Only a snowball! CHARGE!” says Tatum. Nobody moves. “Where did it come from?” asks Hugo. Only far-off Whitebun Peak.',
  '{name} points. The snowball is as big as a pumpkin. “That’s a very long way to throw,” says Hugo.',
  '“If one snowball flies that far,” says Hugo, “how big is the thrower?” Tatum thinks. “…Medium?”',
  'Tatum climbs a rock. “I’m not afraid of ANYTHING! I laugh at snowballs! Ha—” FWUMP. Tatum is a snowy lump.',
  '“…Tatum?” A small voice says, “I’ve changed my speech. I’m afraid of ONE thing: whoever is throwing these.”',
  '{name} finds a footprint as long as a bathtub. Hugo and Tatum both stand in it. “Hugo…” “I know.”',
  '“Maybe we don’t need the Top Meadow,” says Tatum. “Our own meadow is nice,” says Hugo. “No snowballs.”',
  '{name} has an idea: wave hello from far away. Hugo waves his earmuffs. Tatum waves his stick. Wave, wave!',
  'On Whitebun Peak, something enormous and woolly waves back, by a snowman as tall as a lighthouse! “See?” says Hugo.',
  'A gentle snowball plops down with a note: THANK YOU FOR NOT BARGING IN. Tatum reads it twice.',
  'In their own meadow, they build a little snowman. “CHARGE!” This time, carefully, {name}, Hugo and Tatum all go!',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Snow lies thick on Mittenvale. Far away stands Whitebun Peak. Down below, {name} pulls a sled. On it sit a fox and a very big lion.',
  '“Today we claim the Top Meadow!” says Tatum the fox, swishing a pointer stick. “Is it safe?” asks Hugo the lion, fixing his earmuffs. “Of course! CHARGE!” Nobody moves.',
  '“Hugo. I said charge.” “One moment,” says Hugo, unrolling a long list. “Earmuffs? Yes. Emergency biscuit? Yes. Careful list, number one: be careful.” “Number two?” “Be careful again.”',
  'They crunch up the slope. Then a snowball sails over the treetops. FWUMP! Right on Hugo’s nose. Snow slides down his whiskers. “…Cold,” says Hugo.',
  '“Only a snowball,” says Tatum. “CHARGE!” Nobody moves. “Where did it come from?” asks Hugo. They turn round. Nobody for miles. Just Whitebun Peak, very far away.',
  '{name} points at the snowball. It is as big as a pumpkin. “That,” says Hugo quietly, “is a very long way to throw a snowball.”',
  '“So?” says Tatum. “So,” says Hugo, “if one snowball flies that far and lands that hard, how big is the thrower?” Tatum opens his mouth. Shuts it. “…Medium?”',
  'Tatum climbs a rock to make a speech. “I, Tatum Pounceworth, am not afraid of ANYTHING! I laugh at snowballs! Ha—” FWUMP. Tatum is now a fox-shaped lump of snow.',
  '“…Tatum?” says Hugo. A small voice comes from the lump. “I have changed my speech. I am afraid of ONE thing: whoever is throwing these.”',
  'Then {name} finds a footprint. It is as long as a bathtub. Hugo stands in it. Tatum stands in it. “Hugo,” whispers Tatum. “I know,” whispers Hugo.',
  '“Maybe we don’t need the Top Meadow,” says Tatum. “Our own meadow is nice,” says Hugo. “Flat. Safe. No snowballs.” “Hugo, your careful list is very clever.”',
  '“Should we tiptoe away?” asks Hugo. {name} has a better idea: wave hello from a safe distance. Hugo waves his earmuffs. Tatum waves his pointer. {name} waves both arms.',
  'Far away on Whitebun Peak, something enormous and woolly waves back. Beside it stands a snowman as tall as a lighthouse. “See?” says Hugo. “Careful AND right,” says Tatum.',
  'One last snowball comes sailing down, slow and gentle. Plop. Inside is a note: THANK YOU FOR NOT BARGING IN. HAVE A NICE DAY. Tatum reads it twice.',
  'Back in their own meadow, they build a small snowman with Hugo’s earmuffs. “CHARGE!” says Tatum. And this time, carefully, {name}, Hugo and Tatum all charge downhill together.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Snow lies thick on Mittenvale. Far away, past the frozen river and the pine woods, stands Whitebun Peak. Down below, {name} pulls a sled. On it sit a fox and a very big lion.',
  '“Today,” says Tatum the fox, swishing a stick like a pointer, “we claim the Top Meadow!” “Is it safe?” asks Hugo the lion, fixing his earmuffs. “Everything’s safe when I’m in charge. CHARGE!” Nobody moves.',
  '“Hugo. I said charge.” “One moment,” says Hugo, unrolling a long list. “Earmuffs? Yes. Emergency biscuit? Yes.” “HUGO.” “Careful list, Tatum. Number one: be careful.” “Number two?” “Be careful again.”',
  'They crunch up the slope. Then, out of the blue sky, a snowball sails over the treetops. FWUMP! Right on Hugo’s nose. Snow slides slowly down his whiskers. “…Cold,” says Hugo.',
  '“Pfft. Only a snowball,” says Tatum. “CHARGE!” Nobody moves. “Tatum,” says Hugo, “where did it come from?” They turn round. Nobody in the woods. Nobody by the river. Just Whitebun Peak, very far away.',
  '{name} points at the snowball. It is as big as a pumpkin, and it came all the way from Whitebun Peak. “That,” says Hugo quietly, “is a very long way to throw a snowball.”',
  '“So?” says Tatum. “So,” says Hugo, “if one snowball can fly that far and land that hard, how big is the thrower?” Tatum opens his mouth. Tatum shuts his mouth. “…Medium?”',
  '“Nonsense!” says Tatum, climbing a rock to make a speech. “I, Tatum Pounceworth, am not afraid of ANYTHING! I laugh at snowballs! Ha! I laugh at—” FWUMP. Tatum is now a fox-shaped lump of snow.',
  '“…Tatum?” says Hugo. A small voice comes from the lump. “I have changed my speech. I am afraid of ONE thing.” “What’s that?” “Whoever is throwing these.”',
  'Then {name} finds a footprint in the snow. It is as long as a bathtub. Hugo stands in it. Tatum stands in it. “Hugo,” whispers Tatum. “I know,” whispers Hugo.',
  '“Maybe,” says Tatum slowly, “we don’t need the Top Meadow.” “Maybe,” says Hugo, “our own meadow is nice.” “Very nice.” “Flat. Safe. No snowballs.” “Hugo, your careful list is very clever.”',
  '“Should we just tiptoe away?” asks Hugo. {name} has a better idea: wave hello, from a nice safe distance. Hugo waves his earmuffs. Tatum waves his pointer. {name} waves both arms, as high as can be.',
  'Far away on Whitebun Peak, something enormous and woolly waves back. Beside it stands a snowman as tall as a lighthouse. “See?” says Hugo. “You were right,” says Tatum. “Careful AND right.”',
  'Then one last snowball comes sailing down, slow and gentle. Plop. It lands at their feet. Inside is a note: THANK YOU FOR NOT BARGING IN. HAVE A NICE DAY. Tatum reads it twice.',
  'Back in their own little meadow, the three friends build a small snowman wearing Hugo’s earmuffs. “Ready?” says Tatum. “CHARGE!” And this time, carefully, {name}, Hugo and Tatum all charge down the hill together.',
];

/** Ages 8-9 challenging. */
const step6: PageTexts = [
  'Snow lies thick on Mittenvale. Far away, past the frozen river, past the pine woods, stands the white tip of Whitebun Peak. Down below, {name} pulls a sled. On the sled sit a fox and a very big lion.',
  '“Today,” says Tatum the fox, swishing a stick like a pointer, “we claim the Top Meadow! Best sledding hill in the world!” “Is it safe?” asks Hugo the lion, fixing his earmuffs. “Everything is safe when I’m in charge. CHARGE!” Nobody moves.',
  '“Hugo. I said charge.” “One moment,” says Hugo, unrolling a very long list. “Earmuffs? Yes. Spare mittens? Yes. Emergency biscuit? Yes.” “HUGO.” “Careful list, Tatum. Number one: always be careful.” “What’s number two?” “Be careful again.”',
  'They crunch up the slope. Then, out of the big blue sky, a snowball sails over the treetops. FWUMP! It lands right on Hugo’s nose. Hugo blinks. Snow slides slowly down his whiskers. “…Cold,” says Hugo.',
  '“Pfft,” says Tatum. “Only a snowball. CHARGE!” Nobody moves. “Tatum,” says Hugo, “where did it come from?” They all turn round. There is nobody for miles. Nobody in the woods. Nobody by the river. Just Whitebun Peak, very far away.',
  '{name} points at the snowball. It is as big as a pumpkin and as round as a moon, and it came all the way from Whitebun Peak. “That,” says Hugo quietly, “is a very long way to throw a snowball.”',
  '“So?” says Tatum. “So,” says Hugo, “if one snowball can fly that far and land that hard, how big do you think the thrower is?” Tatum opens his mouth. Tatum shuts his mouth. “…Medium?” says Tatum.',
  '“Nonsense!” says Tatum, climbing a rock to make a speech. “I, Tatum Pounceworth, am not afraid of ANYTHING! I laugh at snowballs! Ha! I laugh at—” FWUMP. A second snowball. Tatum is now a small, fox-shaped lump of snow.',
  '“…Tatum?” says Hugo. A small voice comes from inside the lump. “I have changed my speech.” “Oh?” “I, Tatum Pounceworth, am afraid of ONE thing.” “And what is that?” “Whoever is throwing these.”',
  'Then {name} finds something in the snow. A footprint. It is as long as a bathtub, with five round toes. Hugo stands in it. Tatum stands in it. “Hugo,” whispers Tatum. “I know,” whispers Hugo.',
  '“Maybe,” says Tatum slowly, “we don’t need the Top Meadow.” “Maybe,” says Hugo, “our own little meadow is nice.” “Very nice.” “Lovely, really.” “Flat. Safe. No snowballs.” “Hugo, I think your careful list is very clever.”',
  '“Should we just tiptoe away?” asks Hugo. {name} has a better idea: wave hello, from a nice safe distance. So they wave. Hugo waves his earmuffs. Tatum waves his pointer stick. {name} waves both arms, as high as can be.',
  'Far away, on Whitebun Peak, something enormous and white and woolly waves back. Beside it stands a snowman as tall as a lighthouse. “See?” says Hugo. “You were right,” says Tatum. “Careful AND right.”',
  'Then one last snowball comes sailing down, slow and gentle this time. Plop. It lands at their feet. Inside is a little rolled-up note: THANK YOU FOR NOT BARGING IN. HAVE A NICE DAY. Tatum reads it twice.',
  'Back in their own little meadow, the three friends build a snowman of their own. It is quite small. It wears Hugo’s earmuffs. “Ready?” says Tatum. “CHARGE!” And this time, carefully, {name}, Hugo and Tatum all charge down the hill together.',
];

export default {
  id: 'hugo-fluffmane-has-a-careful-list',
  title: 'Hugo Fluffmane Has a Careful List (Tatum Says CHARGE!)',
  mood: 'daytime',
  genre: 'fablesCareful',
  voice: 'pals-dialogue',
  touches: ['opposite-pals', 'shout-along'],
  source: { tale: 'The Bowman and Lion', origin: "Aesop's Fables (Townsend no. 175)" },
  blurb:
    'Tatum the fox shouts CHARGE and never moves. Hugo the lion checks his careful list twice. When one snowball flies all the way from a faraway peak, Hugo asks the big question: how big is whoever threw it? And {name} finds the answer in the snow.',
  lesson: 'When a small sign shows something big and strong, be wise and careful.',
  artStyle:
    'Crisp, playful gouache on white paper, with the snow left as bare paper and soft blue shadows, and the faraway peak painted in pale lilac haze. Palette: snow white, sky blue, pine green, fox orange, lion gold and earmuff red. Mittenvale is a rolling snowy valley with a frozen river, a pine wood and a gentle sledding slope; Whitebun Peak is a round, bun-shaped white mountain far in the distance. Hugo Fluffmane is a huge, gentle, golden lion with a fluffy, frost-tipped mane, round red earmuffs and a very long paper careful list that unrolls down to his paws. Tatum Pounceworth is a small, bright orange fox with a white-tipped tail and a twiggy pointer stick, always posing on something high while giving a speech. The sled is a wooden toboggan with a red rope. The thrower is only seen far away: an enormous, white, woolly giant with a friendly wave, beside a snowman as tall as a lighthouse. Characters speak in speech bubbles; comic timing with lots of white space. Bright, silly and warm, nothing scary.',
  scenes: [
    'Snowy Mittenvale with Whitebun Peak far away; the child pulling a wooden sled carrying a tiny fox and a huge lion.',
    'Tatum standing on the sled pointing his stick and yelling CHARGE; Hugo fixing his red earmuffs; nobody moving.',
    'Hugo unrolling a very long careful list down the hill; Tatum tapping a paw.',
    'A big snowball sailing over the pine trees and landing FWUMP on Hugo’s nose; snow sliding down his whiskers.',
    'All three turning round: empty woods, empty river, and tiny far-off Whitebun Peak.',
    'The child pointing at a snowball as big as a pumpkin; a dotted line arcing back to the faraway peak.',
    'Hugo explaining with paws wide; Tatum with mouth open, then shut, then a tiny “…Medium?”',
    'Tatum on a rock mid-speech; a second snowball turning him into a fox-shaped lump of snow.',
    'A snowy lump with two ears and a tail poking out, talking; Hugo peering at it.',
    'A footprint as long as a bathtub with five round toes; Hugo and Tatum both standing in it, looking tiny.',
    'Hugo and Tatum sitting on the sled, nodding; the careful list rolled up proudly.',
    'All three waving: Hugo waving his earmuffs, Tatum his stick, the child both arms high.',
    'Far away on Whitebun Peak, an enormous woolly figure waving back beside a snowman as tall as a lighthouse.',
    'A gentle snowball plopping at their feet with a little rolled-up note; Tatum reading it twice.',
    'Their own small meadow: a tiny snowman in red earmuffs, and all three sliding downhill together on the sled.',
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
      ask: 'What should {name} add to Hugo’s careful list: spare socks, or warm cocoa?',
      options: [
        {
          icon: '🧦',
          label: 'Spare socks',
          line: '{name} adds “spare socks” to the list. Hugo nods very seriously.',
        },
        {
          icon: '☕',
          label: 'Warm cocoa',
          line: '{name} adds “warm cocoa” to the list. Hugo nods very seriously.',
        },
      ],
    },
    {
      afterPage: 10,
      ask: 'How should {name} measure the giant footprint: by counting steps, or by lying down in it?',
      options: [
        {
          icon: '👣',
          label: 'Count the steps',
          line: '{name} counts the steps across it: one, two, three, four, five, six!',
        },
        {
          icon: '❄️',
          label: 'Lie down in it',
          line: '{name} lies down in it and makes a snow angel. Still lots of room!',
        },
      ],
    },
  ],
} satisfies StarterStory;
