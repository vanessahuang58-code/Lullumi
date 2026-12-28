import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Step 1: Two mules.',
  'Dunsby and his oats.',
  'Spoons! Oats.',
  'Jingle, jingle! Shh!',
  'This way, {name}!',
  'Masks! Raccoons!',
  'Sticky net! Grab!',
  'Help! Jingle-mmf!',
  '{name} helps. Snip!',
  'Shh. Bells off.',
  'Splish! Shiny spoons.',
  '“Nobody invites us.”',
  'Oat soup!',
  'Come, raccoons!',
  'Soup time!',
  '“Too much jingle.”',
  'Step 8: Share! Ding.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Hi, {name}! This book tells us how to take the Queen’s gold spoons to her. Step 1: Pick two mules. This is Dingleby. She has lots of bells!',
  'And this is Dunsby. He’s plain and quiet. He talks to his bags of oats. “Good morning, bags.”',
  'Step 2: Put things on their backs. Dingleby gets the gold spoons. Dunsby gets the oats. “Just oats,” says Dingleby.',
  'Step 3: Go quietly. Jingle, jingle, jingle! Oh dear. Dingleby’s bells aren’t quiet at all.',
  'Step 4: Take the safe road. “No, it’s too long!” says Dingleby. “Let’s go through Bramble Gulch. More people will see me!” {name} goes first to show the way.',
  'Step 5: Stay away from robbers. Uh-oh! Three faces with masks look out. They’re raccoons!',
  'Splat! They throw a sticky net on Dingleby. They take the gold spoons! They don’t want Dunsby’s oats.',
  'Step 6: Stay calm. But nobody stays calm! “Help!” cries Dingleby. The raccoons run away.',
  '{name} and Dunsby take off the net. “Why did they pick me?” asks Dingleby. “They heard your bells,” says {name}.',
  'So Dingleby takes off all her bells. Now she can be very quiet. Shh! They go after the raccoons.',
  'They find them by the water. The raccoons are washing the spoons! Raccoons love to wash things.',
  '“Why did you take them?” asks {name}. “The Queen has a picnic every year,” says Granny Raccoon. “Nobody ever asks us to come.”',
  '“The Queen will have soup there,” says Dunsby. “It’s made with my oats. That’s why she needs the spoons!”',
  '“Will you come with us?” asks {name}. Granny Raccoon gives the spoons back. “All right,” she says. “We’ll come!”',
  'So they all go to the Queen’s picnic. Everyone eats oat soup with a gold spoon. The raccoons do too!',
  '“I wanted everyone to look at me,” says Dingleby. “But the robbers looked at me too. I was too loud.”',
  'Step 7: Share the soup! Now Dingleby has just one little bell. Ding.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'How to Deliver the Queen’s Golden Spoons. Step 1: Pick two mules. Here is Duchess Dingleby, with fourteen silver bells.',
  'And here is Dunsby Oatley, shaggy and plain. He has named all his oat sacks. “Morning, Oatrina. Morning, Lumpy.”',
  'Step 2: Load them up. Dingleby gets the golden spoons. Dunsby gets the oats. “Oats are just oats,” sniffs Dingleby.',
  'Step 3: Travel quietly. Jingle-jangle! “Ding-ding-Dingleby, the finest mule in Mudwhistle!” sings Dingleby. That is not quietly.',
  '{name} reads the guide. “Step 4: Take the safe road.” “Too long,” says Dingleby. “Bramble Gulch! More people will see me!”',
  'Step 5: Do not attract bandits. Jingle, jingle… Three masked faces peep out. They are raccoons. Raccoons always wear masks.',
  'Splat! A sticky honey net lands on Dingleby. The raccoons grab her jingly chest. Dunsby plods past. “Just oats,” they say.',
  'Step 6: Stay calm. Nobody stays calm. “Help!” wails Dingleby, her bells all gooey. The raccoons scamper off.',
  '{name} and Dunsby unpick the sticky net. “Why me?” sniffs Dingleby. {name} points at Dingleby’s bells. “They followed your jingle.”',
  'This step is not in the guide. Dingleby takes off all fourteen bells. For the first time ever, she is silent. Shh.',
  'They find the raccoons by a stream, washing the spoons. Real raccoons love to dunk things in water. Splish!',
  '“Why did you take them?” asks {name}. “Every year we hear the Queen’s picnic,” sniffs Granny Rummidge. “Nobody invites raccoons.”',
  '“Spoons are no good without soup,” says Dunsby. “And it’s oat soup. My oats!” Oatrina and Lumpy were important after all.',
  'Granny hands back the sparkling clean spoons. “Hmph. I suppose we could come. If there are seconds.”',
  'At the Moon Market, the Queen ladles out oat soup. Everybody gets a golden spoon, raccoons too.',
  '“I jingled so everyone would look at me,” says Dingleby, “and the wrong someone did.” Dunsby nods. “Told you, Oatrina.”',
  'Step 8: Share the soup. That’s the end of the guide. It went nothing like the guide. Dingleby wears one small bell. Ding.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'How to Deliver the Queen’s Golden Spoons, a guide for {name}. Step 1: Pick two mules. Here is Duchess Dingleby, in a purple velvet blanket and fourteen silver bells.',
  'And here is Dunsby Oatley, shaggy, dusty and plain. Dunsby has given every one of his oat sacks a name. “Morning, Oatrina. Morning, Lumpy. Morning, Professor Crumb.”',
  'Step 2: Load them up. Dingleby gets the polished chest of golden spoons for the Queen’s picnic. Dunsby gets the oats. “Oats are just oats,” sniffs Dingleby. Dunsby covers Oatrina’s ears.',
  'Step 3: Travel quietly. Jingle-jangle-jingle! “Ding-ding-Dingleby, the finest mule in Mudwhistle!” sings Dingleby, swishing her tail at every butterfly. That is not quietly.',
  '{name} reads the guide aloud. “Step 4: Take the safe road.” “Far too long,” says Dingleby. “Bramble Gulch is shorter. And more people will see me there!”',
  'Step 5: Do not attract bandits. Jingle, jingle, jingle… The sound bounces all round Bramble Gulch. Three masked faces peep over a rock. They are raccoons. Raccoons always wear masks.',
  'Splat! A sticky honey net drops onto Dingleby. Three raccoons grab her jingly chest. Dunsby plods by with his sacks. The raccoons glance at him. “Pfff. Just oats.”',
  'Step 6: Stay calm. Nobody stays calm. “Help! My bells are gooey!” wails Dingleby, wriggling in the net. The raccoons scamper off with the chest, giggling.',
  '{name} and Dunsby carefully unpick the sticky net. “Why did they pick ME?” sniffs Dingleby. {name} points at Dingleby’s fourteen bells. “They followed your jingle all the way here.”',
  'This step is not in the guide. Dingleby takes off all fourteen bells and tucks them in Dunsby’s saddlebag. For the first time in her whole life, she is silent. Shh. They tiptoe after the raccoons.',
  'They find the raccoons by a stream, dunking the spoons in the water. Real raccoons love to wash things with their clever little paws. Splish! The spoons have never been so shiny.',
  '“Why did you take them?” asks {name}. Granny Rummidge crosses her arms. “Every year we hear the Queen’s picnic from up here. Nobody ever invites raccoons. They say we’re sneaky.”',
  'Dunsby clears his throat. “Spoons are no good without soup. And the Queen’s soup is oat soup. My oats.” He pats his sacks. Oatrina, Lumpy and Professor Crumb were important after all.',
  'Granny hands back the sparkling clean spoons. “Hmph,” she says. “I suppose we could come. If there are seconds.” Nab and Snick are already licking their lips.',
  'At the Moon Market, under a big round daytime moon, the Queen ladles out steaming oat soup. Everybody gets a golden spoon, raccoons too. Granny has seconds. And thirds.',
  '“I jingled so everybody would look at me,” says Dingleby quietly, “and the wrong somebody did.” Dunsby nods and pats a sack. “Told you, Oatrina. Nobody robs the oats.”',
  'Step 8: Share the soup. That is the end of the guide. It went nothing like the guide. Dingleby now wears one small bell, just for herself. Ding.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'How to Deliver the Queen’s Golden Spoons, a guide for {name}. Step 1: Pick two mules. Here is Duchess Dingleby, in a purple velvet blanket, polished hooves and fourteen silver bells.',
  'And here is Dunsby Oatley, shaggy, dusty and perfectly plain. Dunsby has given every one of his oat sacks a name. “Morning, Oatrina. Morning, Lumpy. Morning, Professor Crumb. Sleep well?”',
  'Step 2: Load them up. Dingleby gets the polished chest of golden spoons for the Queen’s Big Soup Picnic. Dunsby gets the oats. “Oats are just oats,” sniffs Dingleby. Dunsby covers Oatrina’s ears.',
  'Step 3: Travel quietly. Jingle-jangle-jingle! “Ding-ding-Dingleby, the finest mule in Mudwhistle!” sings Dingleby, swishing her tail and waving at every butterfly. That is not quietly. That is the opposite of quietly.',
  '{name} reads the guide aloud. “Step 4: Take the safe road.” “Far too long and far too boring,” says Dingleby. “Bramble Gulch is shorter. And more people will see me there!”',
  'Step 5: Do not attract bandits. Jingle, jingle, jingle… The sound echoes round and round Bramble Gulch. Three masked faces peep over a rock. They are raccoons. Raccoons always wear masks.',
  'Splat! A sticky honey net drops right onto Dingleby. Three raccoons grab her jingly chest. Dunsby plods past with his lumpy sacks. The raccoons glance at him. “Pfff. Just oats.”',
  'Step 6: Stay calm. Nobody stays calm. “Help! My bells are all gooey!” wails Dingleby, wriggling and jingle-mmf-ing in the net. The raccoons scamper off with the chest, giggling.',
  '{name} and Dunsby carefully unpick the sticky net, strand by strand. “Why did they pick ME?” sniffs Dingleby. {name} points at Dingleby’s fourteen bells. “They followed your jingle all the way here.”',
  'This step is not in the guide. Dingleby takes off all fourteen bells and tucks them in Dunsby’s saddlebag. For the first time in her whole life, she is completely silent. Shh. They tiptoe after the raccoons.',
  'They find the raccoons by a stream, dunking the spoons in the water. Real raccoons love to wash things with their clever little paws. Splish, splosh! The spoons have never been so shiny.',
  '“Why did you take them?” asks {name}. Granny Rummidge crosses her arms. “Every year we hear the Queen’s picnic from up here. Nobody ever invites raccoons. They all say we’re sneaky. So we got sneaky.”',
  'Dunsby clears his throat. “Spoons are no good without soup. And the Queen’s soup is oat soup. My oats.” He pats his sacks proudly. Oatrina, Lumpy and Professor Crumb were the important ones all along.',
  'Granny hands back the sparkling clean spoons. “Hmph,” she says. “I suppose we could come. If there are seconds.” Her grandchildren, Nab and Snick, are already licking their lips.',
  'At the Moon Market, under a big round daytime moon, the Queen ladles out steaming oat soup. Everybody gets a golden spoon, raccoons too. Granny Rummidge has seconds. And thirds. And a little bit of fourths.',
  '“I jingled so everybody would look at me,” says Dingleby quietly, “and the wrong somebody did.” Dunsby nods and pats a sack. “Told you, Oatrina. Nobody ever robs the oats.”',
  'Step 8: Share the soup. That is the end of the guide. It went absolutely nothing like the guide. Dingleby now wears just one small bell, only for herself. Ding.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'How to Deliver the Queen’s Golden Spoons, a guide for {name}. Step 1: Pick two mules. Here is Duchess Dingleby, in a purple velvet blanket, with polished hooves, a curled fringe and fourteen silver bells.',
  'And here is Dunsby Oatley, shaggy, dusty and perfectly plain. Dunsby has given every one of his oat sacks a name, and he talks to them. “Morning, Oatrina. Morning, Lumpy. Morning, Professor Crumb. Sleep well?”',
  'Step 2: Load them up. Dingleby gets the polished chest of golden spoons for the Queen’s Big Soup Picnic. Dunsby gets the oats. “Oats are just oats,” sniffs Dingleby. Dunsby quickly covers Oatrina’s ears.',
  'Step 3: Travel quietly. Jingle-jangle-jingle! “Ding-ding-Dingleby, the finest mule in Mudwhistle!” sings Dingleby, swishing her tail and waving at every butterfly. That is not quietly. That is the exact opposite of quietly.',
  '{name} reads the guide aloud. “Step 4: Take the safe road.” “Far too long and far too boring,” says Dingleby. “Bramble Gulch is shorter. And there will be more people to admire me there!”',
  'Step 5: Do not attract bandits. Jingle, jingle, jingle… The sound echoes round and round the rocky walls of Bramble Gulch. Three masked faces peep over a boulder. They are raccoons. Raccoons always wear masks.',
  'Splat! A sticky honey net drops right onto Dingleby. Three raccoons grab her jingly chest. Dunsby plods quietly past with his lumpy sacks. The raccoons barely glance at him. “Pfff. Just oats.”',
  'Step 6: Stay calm. Nobody stays calm. “Help! Help! My bells are all gooey!” wails Dingleby, wriggling and jingle-mmf-ing inside the net. The raccoons scamper off up the gulch with the chest, giggling.',
  '{name} and Dunsby carefully unpick the sticky net, strand by gooey strand. “Why did they pick ME?” sniffs Dingleby. {name} points at the fourteen bells. “Because they could hear you coming all the way from the hills.”',
  'This step is not in the guide. Dingleby takes off all fourteen bells and tucks them into Dunsby’s saddlebag. For the first time in her whole life, she is completely silent. Shh. Together they tiptoe after the raccoons.',
  'They find the raccoons beside a stream, dunking the golden spoons in the water. Real raccoons love to wash and feel things with their clever little front paws. Splish, splosh! The spoons have never been so shiny.',
  '“Why did you take them?” asks {name}. Granny Rummidge crosses her arms. “Every year we hear the Queen’s picnic from up here. Nobody ever invites raccoons. They all say we’re sneaky. So we got sneaky.”',
  'Dunsby clears his throat. “Spoons are no good without soup. And the Queen’s soup is oat soup. Made with my oats.” He pats his sacks proudly. Oatrina, Lumpy and Professor Crumb were the important ones all along.',
  'Granny hands back the sparkling clean spoons. “Hmph,” she says. “I suppose we could come along. If there are seconds.” Her grandchildren, Nab and Snick, are already licking their lips and polishing their bowls.',
  'At the Moon Market, under a big round daytime moon, the Queen ladles out steaming oat soup. Everybody gets a golden spoon, raccoons too. Granny Rummidge has seconds. And thirds. And a small, polite bit of fourths.',
  '“I jingled so that everybody would look at me,” says Dingleby quietly, “and the wrong somebody did.” Dunsby nods and pats a sack. “Told you, Oatrina. Nobody ever bothers to rob the oats.”',
  'Step 8: Share the soup. That is the end of the guide, and it went absolutely nothing like the guide. Dingleby now wears just one small bell, not for showing off, only for herself. Ding.',
];

export default {
  id: 'how-to-deliver-the-queens-golden-spoons',
  title: 'How to Deliver the Queen’s Golden Spoons',
  mood: 'daytime',
  genre: 'fablesTruth',
  voice: 'how-to',
  touches: ['grumpy-heart', 'kind-heroes', 'silly-food'],
  source: { tale: 'The Mules and the Robbers', origin: "Aesop's Fables (Townsend no. 291)" },
  blurb:
    'A step-by-step guide for {name}: take one show-off mule with fourteen bells, one plain mule who talks to his oat sacks, and a chest of golden spoons. Do not jingle through Bramble Gulch. (They jingle through Bramble Gulch.) The raccoons who pop out have a reason, and the soup has a secret.',
  lesson: 'Showing off your treasures can bring you trouble; quiet and humble keeps you safe.',
  artStyle:
    'Bold, flat risograph-style prints in three overlapping inks, sunflower yellow, teal and hot coral, with grainy textures and slightly off-register edges, laid out like an old instruction manual: numbered STEP badges, dotted arrows, little diagrams and a crossed-out step whenever things go wrong. Setting: dusty orange hills, a winding safe road, the narrow rocky Bramble Gulch full of prickly bushes, and the busy Moon Market with striped stalls under a big pale daytime moon. Duchess Dingleby is a tall, glossy grey mule with a purple velvet blanket edged in gold, a curled fringe, polished black hooves, and fourteen silver bells on a strap round her neck; she holds her nose high. Dunsby Oatley is a short, shaggy, dusty brown mule with a wonky ear, a frayed rope halter and kind sleepy eyes, carrying three lumpy burlap oat sacks with faces drawn on them in charcoal: Oatrina (smiley), Lumpy (surprised) and Professor Crumb (with drawn-on spectacles). Granny Rummidge is a stout grey raccoon with the classic black eye mask, a striped tail and a flowery apron with deep pockets; her grandchildren Nab and Snick are small skinny raccoons with oversized paws. The golden spoons are in a polished wooden chest with gold corners. The Queen of the Moon Market is a round, beaming badger in a silver apron with a giant ladle. Everything friendly; the honey net is gooey, never scary.',
  scenes: [
    'An instruction-manual title page: STEP 1 badge, the child holding the guide, Duchess Dingleby posing in purple velvet with fourteen bells, nose in the air.',
    'Dunsby Oatley in a stable doorway, greeting three oat sacks with charcoal faces: Oatrina, Lumpy and Professor Crumb.',
    'STEP 2 diagram: the gold-cornered spoon chest strapped onto Dingleby, plain sacks onto Dunsby; Dunsby covering a sack’s drawn-on “ears” with his hoof.',
    'STEP 3 with a big crossed-out QUIETLY: Dingleby prancing, musical notes and jingle marks everywhere, butterflies fleeing.',
    'A signpost: SAFE ROAD (long, wiggly) and BRAMBLE GULCH (short, prickly); the child reading the guide, Dingleby already turning toward the gulch.',
    'Rocky Bramble Gulch with jingle-echo lines bouncing off the walls; three pairs of masked raccoon eyes peeping over a boulder.',
    'A gooey honey net over Dingleby; raccoons lifting the chest; Dunsby plodding past in the foreground, completely ignored, a raccoon waving him on.',
    'STEP 6 crossed out: Dingleby wriggling, bells glued with honey; the raccoons scampering up the gulch with the chest, tails high.',
    'The child and Dunsby unpicking the sticky net; the child pointing at the fourteen bells; a dotted arrow tracing the sound back over the hills.',
    'A handwritten NOT IN THE GUIDE sticky note: Dingleby putting her bells into Dunsby’s saddlebag; all three tiptoeing, exaggerated quiet steps.',
    'A sunny stream: Granny, Nab and Snick dunking golden spoons in the water; a REAL FACT label about raccoons washing things with their paws.',
    'Granny with crossed arms and a stubborn frown; the child asking; in the background, a faraway picnic with bunting, seen from the hill.',
    'Dunsby standing proud beside his three sacks; a little diagram: oats plus pot equals soup, soup plus spoon equals picnic.',
    'Granny handing back the gleaming spoons with a “hmph”; Nab and Snick licking their lips and polishing wooden bowls.',
    'The Moon Market picnic: the badger Queen ladling oat soup, everyone eating with golden spoons, Granny on her third bowl.',
    'Dingleby, plain without her bells, talking quietly; Dunsby patting Oatrina, whose charcoal face seems to smile.',
    'A final STEP 8 badge: everyone sharing soup at a long table; Dingleby wearing one tiny bell, a small “Ding” floating up; the guide closing.',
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
      ask: 'Bramble Gulch it is. How should {name} lead the way in: over the wobbly bridge, or past the giant cactus?',
      options: [
        {
          icon: '🌉',
          label: 'The wobbly bridge',
          line: '{name} leads them over the wobbly bridge into the gulch.',
        },
        {
          icon: '🌵',
          label: 'The giant cactus',
          line: '{name} leads them past the giant cactus into the gulch.',
        },
      ],
    },
    {
      afterPage: 13,
      ask: 'How should {name} invite the raccoons to the picnic: with a fancy invitation, or just by asking nicely?',
      options: [
        {
          icon: '💌',
          label: 'A fancy invitation',
          line: '{name} writes a fancy invitation on a big leaf.',
        },
        {
          icon: '🙂',
          label: 'Just ask nicely',
          line: '{name} just asks the raccoons, nicely, to come along.',
        },
      ],
    },
  ],
} satisfies StarterStory;
