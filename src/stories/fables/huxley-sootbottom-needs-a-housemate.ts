import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Huff-a-puff!',
  'Rub-a-dub!',
  'Big sooty hug!',
  '“Just one night?”',
  'Up the hill, {name}!',
  'ACHOO! Puff!',
  'Sooty by noon!',
  'Hug. Smudge!',
  'The Moon’s nightcap!',
  'Sooty by noon!',
  'Two sad friends.',
  '“Next door!” says {name}.',
  'Gate. Pipe. Ding!',
  'White as the moon!',
  'Best next door.',
  'Scrub the bear! ACHOO!',
  'Moon’s cap on.',
  'Goodnight, {name}.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Huxley’s a bear who makes coal all day. It makes him all black. “Hi, {name}! Come and play!”',
  'Lavinia the ermine lives over the lane. With bubble soap and pegs, she cleans white things again!',
  '“My house is too big!” says Huxley. “Live with me, please!” He hugs her. She’s black now, right down to her knees!',
  '“You make things black, and I make things white.” “Please try it!” says Huxley. “Well… just for one night.”',
  '{name} carries Lavinia’s baskets inside. The soot’s on the walls. It’s all black, far and wide!',
  'Huxley cooks Lavinia some stew. Then he sneezes. “ACHOO!” There’s soot on her sheets, and her pillows too!',
  '“Rub-a-dub, scrub-a-dub, white as the moon!” “Huff-a-puff, smudge-a-puff, sooty by noon!”',
  '“I’m sorry!” says Huxley. He gives her a hug. There’s soot on her apron, and soot on the rug!',
  'The Moon’s hat floats down. The Moon calls from the sky, “Please wash it by bedtime, and then let it dry!”',
  '“Rub-a-dub, scrub-a-dub, white as the moon!” Then Huxley helps carry it. Black before noon!',
  'Lavinia is gray now, from whiskers to toes. And Huxley is sad, with some soot on his nose.',
  '{name} has a plan. “Here’s what to do! Have two little houses. One each for you two!”',
  'So Lavinia moves next door, through a gate. Now each has a house, and it works great!',
  '“Rub-a-dub, scrub-a-dub, white as the moon!” She washes the hat. It’s still white at noon!',
  '“We’re best next door,” says Lavinia. “You see?” “And we’re still best friends!” says Huxley. “You and me!”',
  'Lavinia scrubs him until he is fluffy and clean. “ACHOO!” He’s the blackest bear ever seen!',
  'The Moon wears her hat, so white and so bright. And Huxley’s coal keeps us warm tonight.',
  'Goodnight, dear Huxley. Goodnight, his good friend. Goodnight, {name}. Now it’s the end.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'On Cinder Hill, where the coal smoke curls, lives Huxley, the sootiest bear in the world.',
  'Across the lane, Lavinia the ermine calls out her washtub tune: “Rub-a-dub, scrub-a-dub, white as the moon!”',
  'Huxley comes down with a grin ear to ear. “My house is too big! Come and live with me, dear!”',
  '“Oh, Huxley,” she says, “that would never go right. You’d blacken whatever I scrub till it’s white.”',
  'Up Cinder Hill go the baskets of white, with {name} at the front holding pegs very tight.',
  'Huxley stirs welcome stew in a pot, so happy, so happy, he sneezes a lot.',
  '“Rub-a-dub, scrub-a-dub, white as the moon!” “Huff-a-puff, smudge-a-puff, sooty by noon!”',
  '“I’m sorry,” says Huxley, and, meaning it so, he gives her a hug, from her ears to her toes. But he’s covered in soot, so the black spreads and grows!',
  'Then down from the sky, on a silvery thread, floats the Moon’s own nightcap, for wearing to bed.',
  '“Rub-a-dub, scrub-a-dub, white as the moon!” “Let me help!” Huxley carries it… sooty by noon!',
  'Lavinia is grey now from whiskers to toes, a small rainy cloud with a sniff in her nose.',
  '{name} looks from the fire to the far washing line. “He makes things black, and you make them all shine. You can’t share a house, but next door would be fine!”',
  'So Lavinia moves next door, over the lane, with a gate in between and a little bell chain.',
  '“Rub-a-dub, scrub-a-dub, white as the moon!” And huff-a-puff, smudge-a-puff? Still white at noon!',
  '“Some friends,” says Lavinia, “are best living near, not in the same house, but next door, over here.”',
  'Then Lavinia fills up the tub for her friend, and scrubs that big bear from beginning to end.',
  'Up goes the nightcap. The Moon pulls it on, and yawns a big, silvery, sleepy-time yawn.',
  'Goodnight, sooty Huxley, so cozy and dear. Goodnight, spotless Lavinia, ever so near.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'On Cinder Hill, where the coal smoke curls, lives Huxley, the sootiest bear in the world. His house is big. His chairs are bare. Just one big, lonely, sooty bear.',
  'Across the lane, Lavinia the ermine calls out her washtub tune: “Rub-a-dub, scrub-a-dub, white as the moon!” Sheets by the score, and {name} hands pegs at the door.',
  'Huxley comes down with a grin ear to ear. “My house is too big! Come and live with me, dear!” A great big hug, and a squeak: “Oh, please!” A bear-shaped smudge from nose to knees.',
  '“Oh, Huxley,” she says, “that would never go right. You’d blacken whatever I scrub till it’s white.” “Please, just one night?” He looks so blue. “Well,” says Lavinia, “one night will do.”',
  'Up Cinder Hill go the baskets of white, with {name} at the front holding pegs very tight. The walls are black, the floor is too. Lavinia gulps. “I’ll… make do.”',
  'Huxley stirs welcome stew in a pot, so happy, so happy, he sneezes a lot. “ACHOO!” A soot cloud, big and round, floats on the sheets and settles down.',
  '“Rub-a-dub, scrub-a-dub, white as the moon!” “Huff-a-puff, smudge-a-puff, sooty by noon!” She hangs them up high. They go grey as they dry.',
  '“I’m sorry,” says Huxley, and, meaning it so, he hugs her again, from her ears to her toes. Smudge on her apron, smudge on her hat, smudge on the rug and the welcome mat.',
  'Then down from the sky, on a silvery thread, floats the Moon’s own nightcap, for wearing to bed. “Please make it spotless by bedtime,” she calls. “A moon in a grubby cap? No, not at all!”',
  '“Rub-a-dub, scrub-a-dub, white as the moon!” “Let me help!” Huxley carries it… sooty by noon! Paw-prints on the brim. Oh, grim!',
  'Lavinia is grey now from whiskers to toes, a small rainy cloud with a sniff in her nose. Huxley sits down with a sigh. “I smudge,” he sniffs. “I don’t know why.”',
  '{name} looks from the fire to the far washing line, and says, “When you’re apart, both your jobs work fine!” “Live next door,” says {name}. “Close, but not the same!”',
  'So Lavinia moves next door, over the lane, with a gate in between and a little bell chain. A pipe from his fire to her tub brings warm water. Rub-a-dub!',
  '“Rub-a-dub, scrub-a-dub, white as the moon!” And huff-a-puff, smudge-a-puff? Still white at noon! So clean! The whitest the Moon’s ever seen!',
  '“Some friends,” says Lavinia, “are best living near, not in the same house, but next door, over here.” “Still best friends?” Huxley asks with a sigh. “Of course,” says Lavinia. “Neighbors! Hi!”',
  'Then Lavinia fills up the tub for her friend, and scrubs that big bear from beginning to end. Clean as can be… “ACHOO!” Sooty! Hee hee!',
  'Up goes the nightcap. The Moon pulls it on, and yawns a big, silvery, sleepy-time yawn. Huxley’s coal glows in each lamp down the lane. Lavinia’s sheets are all folded again.',
  'Goodnight, sooty Huxley, so cozy and dear. Goodnight, spotless Lavinia, ever so near. Goodnight, gate. Goodnight, copper pipe’s hum. Goodnight, {name}. Sleep has come.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'On Cinder Hill, where the coal smoke curls, lives Huxley, the sootiest bear in the world. His house has ten rooms and a big, empty chair, and nobody in it but one lonely bear.',
  'Across the lane, Lavinia the ermine calls out her washtub tune: “Rub-a-dub, scrub-a-dub, white as the moon!” {name} hands pegs at the Moonbeam Laundry door, where Lavinia scrubs and scrubs sheets by the score.',
  'Huxley comes down with a grin ear to ear. “My house is too big! Come and live with me, dear!” He gives her a hug, a great sooty squeeze, and leaves a bear-shaped smudge from her nose to her knees.',
  '“Oh, Huxley,” she says, “that would never go right. You’d blacken whatever I scrub till it’s white.” “Please, just one night?” Huxley’s eyes look so blue, that Lavinia sighs, “Well… one night will do.”',
  'Up Cinder Hill go the baskets of white, with {name} at the front holding pegs very tight. The walls are all black, and the rugs are black too. Lavinia gulps. “Oh. Well. I’ll make do.”',
  'Huxley stirs welcome stew in a pot, so happy, so happy, he sneezes a lot. “ACHOO!” goes the bear, and a cloud of black soot drifts over the sheets and on Lavinia’s foot.',
  '“Rub-a-dub, scrub-a-dub, white as the moon!” “Huff-a-puff, smudge-a-puff, sooty by noon!” She scrubs them again and she hangs them up high, but the smoke from the fire turns them grey as they dry.',
  '“I’m sorry,” says Huxley, and, meaning it so, he hugs her again, from her ears to her toes. Smudge on her apron and smudge on her hat, smudge on the curtains, the rug and the mat.',
  'Then down from the sky, on a silvery thread, floats the Moon’s own nightcap, for wearing to bed. “Please make it spotless by bedtime,” she calls, “for a moon in a grubby cap won’t shine at all!”',
  '“Rub-a-dub, scrub-a-dub, white as the moon!” “Let me help!” Huxley carries it… sooty by noon! Two big sooty paw-prints are stuck on the brim, and the Moon’s snowy nightcap looks grubby and grim.',
  'Lavinia is grey now from whiskers to toes, a small rainy cloud with a sniff in her nose. And Huxley sits down on the doorstep and sighs, “I don’t mean to smudge,” with a tear in his eyes.',
  '{name} looks from the fire to the far washing line, and says, “When you’re apart, both your jobs work fine!” “Don’t live in one house. Live next door,” says {name}. “Close as a whisker, but not quite the same!”',
  'So Lavinia moves next door, over the lane, with a gate in between and a little bell chain. And a long copper pipe, from his fire to her tub, brings warm, bubbly water, just right for a scrub!',
  '“Rub-a-dub, scrub-a-dub, white as the moon!” And huff-a-puff, smudge-a-puff? Still white at noon! In warm, bubbly water the nightcap gets clean, the whitest white nightcap the Moon has ever seen.',
  '“Some friends,” says Lavinia, “are best living near, not in the same house, but next door, over here.” “Still best friends?” Huxley whispers. “Of course,” she replies. “Two different houses. One friendship. Same size.”',
  'Then Lavinia fills up the tub for her friend, and scrubs that big bear from beginning to end. He’s fluffy and brown and as clean as can be, then “ACHOO!” and he’s sooty again. “Hee hee hee!”',
  'Up goes the nightcap. The Moon pulls it on, and yawns a big, silvery, sleepy-time yawn. Huxley’s warm coal glows in each lamp down the lane, and Lavinia’s sheets are all folded again.',
  'Goodnight, sooty Huxley, so cozy and dear. Goodnight, spotless Lavinia, ever so near. Goodnight to the gate and the copper pipe’s hum. Goodnight, little {name}. Sleep has come.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'On Cinder Hill, where the coal smoke curls, lives Huxley, the sootiest bear in the world. His house has ten rooms and a big, empty chair, and nobody in it but one lonely bear. Huff-a-puff! Not enough.',
  'Across the lane, Lavinia the ermine calls out her washtub tune: “Rub-a-dub, scrub-a-dub, white as the moon!” {name} hands pegs at the Moonbeam Laundry door, where Lavinia scrubs and scrubs sheets by the score. Fold and stack. Not one speck of black.',
  'Huxley comes down with a grin ear to ear. “My house is too big! Come and live with me, dear!” He gives her a hug, a great sooty squeeze, and leaves a bear-shaped smudge from her nose to her knees. Smudge number one has just begun.',
  '“Oh, Huxley,” she says, “that would never go right. You’d blacken whatever I scrub till it’s white.” “Please, just one night?” Huxley’s eyes look so blue, that Lavinia sighs, “Well… one night will do.” Pack the sheets! Pack the treats!',
  'Up Cinder Hill go the baskets of white, with {name} at the front holding pegs very tight. The walls are all black, and the rugs are black too. Lavinia gulps. “Oh. Well. I’ll make do.” Black floor, black door.',
  'Huxley stirs welcome stew in a pot, so happy, so happy, he sneezes a lot. “ACHOO!” goes the bear, and a cloud of black soot drifts over the sheets and on Lavinia’s foot. Smudge number two. What to do?',
  '“Rub-a-dub, scrub-a-dub, white as the moon!” “Huff-a-puff, smudge-a-puff, sooty by noon!” She scrubs them again and she hangs them up high, but the smoke from the fire turns them grey as they dry. Grey, grey, every day.',
  '“I’m sorry,” says Huxley, and, meaning it so, he hugs her again, from her ears to her toes. Smudge on her apron and smudge on her hat, smudge on the curtains, the rug and the mat. Smudge number three. Oh, dearie me.',
  'Then down from the sky, on a silvery thread, floats the Moon’s own nightcap, for wearing to bed. “Please make it spotless by bedtime,” she calls, “for a moon in a grubby cap won’t shine at all!” Big job! Scrub, scrub!',
  '“Rub-a-dub, scrub-a-dub, white as the moon!” “Let me help!” Huxley carries it… sooty by noon! Two big sooty paw-prints are stuck on the brim, and the Moon’s snowy nightcap looks grubby and grim. Smudge number four. Not one more!',
  'Lavinia is grey now from whiskers to toes, a small rainy cloud with a sniff in her nose. And Huxley sits down on the doorstep and sighs, “I don’t mean to smudge,” with a tear in his eyes. “You’re you, and I’m me, too.”',
  '{name} looks from the fire to the far washing line, and says, “When you’re apart, both your jobs work fine!” “Don’t live in one house. Live next door,” says {name}. “Close as a whisker, but not quite the same!” Click goes the gate. Next door is great!',
  'So Lavinia moves next door, over the lane, with a gate in between and a little bell chain. And a long copper pipe, from his fire to her tub, brings warm, bubbly water, just right for a scrub! Ding goes the bell. All is well.',
  '“Rub-a-dub, scrub-a-dub, white as the moon!” And huff-a-puff, smudge-a-puff? Still white at noon! In warm, bubbly water the nightcap gets clean, the whitest white nightcap the Moon has ever seen. Not one spot! Thanks a lot!',
  '“Some friends,” says Lavinia, “are best living near, not in the same house, but next door, over here.” “Still best friends?” Huxley whispers. “Of course,” she replies. “Two different houses. One friendship. Same size.” Side by side, door open wide.',
  'Then Lavinia fills up the tub for her friend, and scrubs that big bear from beginning to end. He’s fluffy and brown and as clean as can be, then “ACHOO!” and he’s sooty again. “Hee hee hee!” Smudge number five. Who minds? Not I!',
  'Up goes the nightcap. The Moon pulls it on, and yawns a big, silvery, sleepy-time yawn. Huxley’s warm coal glows in each lamp down the lane, and Lavinia’s sheets are all folded again. “Rub-a-dub…” “Huff-a-puff…”',
  'Goodnight, sooty Huxley, so cozy and dear. Goodnight, spotless Lavinia, ever so near. Goodnight to the gate and the copper pipe’s hum. Goodnight, little {name}. Sleep has come. Shh… Goodnight.',
];

export default {
  id: 'huxley-sootbottom-needs-a-housemate',
  title: 'Huxley Sootbottom Needs a Housemate (Not That One)',
  mood: 'bedtime',
  genre: 'fablesTogether',
  voice: 'rhyme-chant',
  touches: ['shout-along', 'opposite-pals', 'counting-along'],
  source: {
    tale: 'The Charcoal-Burner And The Fuller',
    origin: "Aesop's Fables (Townsend no. 13)",
  },
  blurb:
    'A big, huggy, sneezy bear who makes coal invites a tiny ermine who washes things white to come and live with him. What could go wrong? (Smudge number one. Smudge number two…) Then the Moon sends down her nightcap to be washed, and {name} has the idea that saves the friendship.',
  lesson:
    'Friends don’t have to live the same way. Some friends are best next door, and that’s still best friends.',
  artStyle:
    'Soft charcoal pencil and white chalk on warm grey paper, with smudgy blacks, glowing chalk whites and just two colors added: the warm orange of firelight and the pale gold of the Moon. The smudges are part of the fun: every bear-shaped smudge Huxley leaves is drawn clearly so children can count them. Cinder Hill is a round hill with a crooked brick hut, a big round chimney puffing curly smoke and a glowing coal oven; across a cobbled lane sits the Moonbeam Laundry, a small white cottage with lines of white sheets and a big wooden washtub. Huxley Sootbottom is a huge, soft, round brown bear covered in soot, with a red spotted hanky always poking out of his dungarees pocket, a big happy grin and a soot cloud that puffs out whenever he sneezes. Lavinia Primwhistle is a tiny, neat white ermine with a black tip on her tail, a pale-blue apron with a peg bag, and a little starched cap; she gets greyer page by page while living with Huxley, then is snowy white again. The Moon is a gentle, sleepy crescent face in the sky with a long white nightcap with a bobble. The child helps with a basket of pegs. Cozy, funny and calm, getting darker and softer on the last pages.',
  scenes: [
    'Cinder Hill at dusk: a huge sooty bear alone at a long table with ten empty chairs, the chimney puffing curly smoke.',
    'Across the lane, a tiny white ermine at a big washtub singing, white sheets on the lines; the child handing her pegs.',
    'Huxley giving Lavinia an enormous hug; a big bear-shaped smudge left on her white apron (smudge one).',
    'Lavinia with her paws on her hips, looking at the smudge; Huxley pleading with big eyes, holding up one finger for one night.',
    'Up the hill: the child leading with the peg basket, baskets of white sheets following into Huxley’s black, sooty house.',
    'Huxley sneezing over a pot of stew; a soot cloud drifting over the white sheets and onto Lavinia’s foot (smudge two).',
    'Lavinia scrubbing at the washtub; the sheets hung by the fire turning grey in the curling smoke.',
    'Huxley hugging Lavinia to say sorry; smudges on her apron, her cap, the rug and the welcome mat (smudge three).',
    'The sleepy Moon lowering her long white nightcap on a silver thread down to the cottage.',
    'Two sooty paw-prints on the brim of the Moon’s nightcap; Huxley holding it with a guilty face (smudge four).',
    'Lavinia, grey from whiskers to toes, like a little rain cloud; Huxley sitting sadly on the doorstep.',
    'The child pointing from the fire to the far-off washing line, with an idea; two houses sketched in chalk in the air.',
    'Two houses side by side with a garden gate and a little bell; a copper pipe running from Huxley’s fire to Lavinia’s washtub.',
    'The Moon’s nightcap glowing white on the washing line; Lavinia and Huxley cheering from their own doorways.',
    'Lavinia and Huxley shaking paws over the gate, one black side and one white side.',
    'Huxley in Lavinia’s washtub, fluffy and clean, then sneezing a big soot cloud (smudge five); everyone laughing.',
    'The Moon pulling on her clean white nightcap and yawning; lamps glowing down the lane.',
    'Night: two cozy houses, two glowing windows, the copper pipe humming, the child asleep on a pile of clean pillows.',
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
      ask: 'It’s moving day! What should {name} pack first: the bag of pegs, or the bubble soap?',
      options: [
        {
          icon: '🧺',
          label: 'The bag of pegs',
          line: '{name} packs the bag of pegs, then the bubble soap too.',
        },
        {
          icon: '🫧',
          label: 'The bubble soap',
          line: '{name} packs the bubble soap, then the bag of pegs too.',
        },
      ],
    },
    {
      afterPage: 12,
      ask: 'There’s a new garden gate between the houses. What color should {name} paint it: sooty black, or snowy white?',
      options: [
        {
          icon: '⚫',
          label: 'Sooty black',
          line: '{name} paints the gate sooty black on Huxley’s side, and white on Lavinia’s.',
        },
        {
          icon: '⚪',
          label: 'Snowy white',
          line: '{name} paints the gate snowy white on Lavinia’s side, and black on Huxley’s.',
        },
      ],
    },
  ],
} satisfies StarterStory;
