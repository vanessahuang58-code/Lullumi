import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'I am a pumpkin. Lumpy.',
  'Round ones get picked.',
  'Not me. One, two, three…',
  'Plan A: suck in.',
  'Plan B: push-ups.',
  'Gourdon is round.',
  'Here they come!',
  '“…eleven,” I say.',
  'Hello, {name}.',
  '“This one!”',
  'Paint, paint. A face!',
  'Picked. Bumps and all.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Hi! I’m a pumpkin. I live on a farm. I’m not round like the other pumpkins. I have lots of bumps!',
  'Every fall, people come to the farm to pick a pumpkin and take it home. They always pick the round ones.',
  'Nobody ever picks me. When I feel sad, I count my bumps. I have eleven. Counting helps.',
  'This year, I have a plan! Plan A: I hold my breath and pull my bumps in. Mmmmf! Pop! They come right back out.',
  'Plan B: I do push-ups to get smooth and strong. But pumpkins don’t have arms! It took me a week to do one.',
  'Plan C: I sit next to Gourdon. He’s the roundest pumpkin here. Maybe I will look round too! No. I just look bumpier.',
  'Today is Saturday. Here come the people! I’m so nervous. So I count my bumps out loud. “One, two, three…”',
  '“…nine, ten, eleven!” A kid hears me and stops. It’s {name}!',
  '{name} sits down and looks at my bumps. {name} looks for a long, long time.',
  '“I want this one!” says {name}. “Look! This bump is a nose. These two are eyebrows. It already has a face!” Me? You picked ME?',
  '{name} takes me home and paints a face on my bumps. It’s the funniest face ever!',
  'Now I sit by {name}’s front door. Everyone smiles at me. I have eleven bumps, and I love every one!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'I am a pumpkin. Row nine, Dunnock Farm. I am not round. I am lumpy. Bumpy. One bump looks like a nose.',
  'Every October, people come to the patch with wagons. They pick the round ones. Every. Single. Year. I have counted.',
  'Not me. “Ooh, lumpy,” they say, and walk on. When I feel small, I count my bumps. One, two… eleven. Better.',
  'This year, I have a plan. Plan A: suck in my bumps. I hold my breath for one whole day. Pop. Still bumpy.',
  'Plan B: push-ups, to get smooth and strong. Pumpkins do not have arms. It took me all week. I did one.',
  'Plan C: sit next to Gourdon, the roundest pumpkin in row nine. Maybe I will look round too. I do not.',
  'Saturday. The wagons roll in. Gourdon gets picked first, of course. I get nervous. I count my bumps. Out loud.',
  '“…nine, ten, eleven.” A kid stops at row nine. A kid who heard counting. That kid is {name}. Uh-oh.',
  '{name} squats down and looks at me. At my nose bump. My two eyebrow bumps. My chin bump. For a long time.',
  '“This one!” says {name}. “Look, it already has a face!” Me? Picked? I forget to count. I forget everything.',
  'At home, {name} does not carve. {name} paints. A big grin under the nose bump. Surprised eyebrows on the eyebrow bumps.',
  'Now I sit on a porch on Bramwell Street with the funniest face around. Eleven bumps. Eleven good things. Picked. Bumps and all.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'I am a pumpkin. Row nine, Dunnock Farm. Let me be honest with you. I am not round. I am lumpy. I am bumpy. One of my bumps looks exactly like a nose. I did not ask for that.',
  'Every October, people come to the patch pulling little red wagons. And every October, they pick the round ones. Every. Single. Year. I know, because I have counted. I count everything.',
  'Not me. “Ooh, lumpy,” they say, and walk right on by. When that happens, I have a trick. I count my bumps, slowly. One, two, three… all the way to eleven. Then I feel a bit better.',
  'This year, I have a plan. Plan A: suck in my bumps. I hold my breath for one whole day, cheeks puffed, very serious. Then, pop. All my bumps come back. Plus, I think, a new one.',
  'Plan B: push-ups, to get smooth and strong. Here is the thing about pumpkins. We do not have arms. I used my vine. It took me the whole week. I did one push-up. One. I am proud of it.',
  'Plan C: sit very close to Gourdon, the roundest pumpkin in all of row nine. Maybe some of his roundness will rub off. Gourdon is kind about it. But it does not rub off. I checked.',
  'Saturday. The wagons roll in. The scarecrow, who is scared of crows, hides behind his own hat. Gourdon gets picked first, of course. I get so nervous that I start counting my bumps. Out loud.',
  '“…nine, ten, eleven.” A kid stops right at row nine, looking for the counting voice. This kid has muddy boots and a wagon. This kid is {name}. Uh-oh. I hold very still. I try to look round.',
  '{name} squats down and looks at me. Really looks. At my nose bump. At my two eyebrow bumps. At my bumpy chin. For a long, long time. I stop counting. I stop breathing. Pumpkins can do that.',
  '“This one!” says {name}. “Look, it already has a face!” Me? Picked? First I forget to count. Then I forget my own name. I don’t have a name. But if I did, I would forget it.',
  'At home, {name} does not carve me. {name} paints. A huge grin right under my nose bump. Two surprised eyebrows on my eyebrow bumps. A dimple on my chin bump. It is the funniest face I have ever seen.',
  'Now I sit on the porch on Bramwell Street, and people stop on the sidewalk and laugh, the good kind. Even Gourdon, two porches down, says “Ooh.” I count my bumps. Eleven good things. Picked. Bumps and all.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'I am a pumpkin. Row nine, Dunnock Farm. Let me be honest with you, because you seem nice. I am not round. I am lumpy. I am bumpy. One of my bumps looks exactly like a nose. I did not ask for that.',
  'Every October, people come to the patch pulling little red wagons. And every October, they pick the round ones. Every. Single. Year. I know this for a fact, because I have counted. I count everything. It helps.',
  'Not me. “Ooh, lumpy,” they say, and walk right on by. When that happens, I have a trick. I count my bumps, slowly, one at a time. One, two, three… all the way to eleven. Then I feel a bit better.',
  'This year, I have a plan. Plan A: suck in my bumps. I hold my breath for one whole day, cheeks puffed, very serious. Then, pop. All my bumps come back at once. Plus, I think, a brand-new one.',
  'Plan B: push-ups, to get smooth and strong. Here is the thing you need to know about pumpkins. We do not have arms. I used my vine. It took me the whole week. I did one push-up. One. I am very proud of it.',
  'Plan C: sit very close to Gourdon, the roundest pumpkin in all of row nine. Maybe some of his roundness will rub off on me. Gourdon is kind about it. He even scoots over. But it does not rub off. I checked twice.',
  'Saturday. The wagons roll in. The scarecrow, who is scared of crows, hides behind his own hat. Gourdon gets picked first, of course, with a little cheer. I get so nervous that I start counting my bumps. Out loud.',
  '“…nine, ten, eleven.” A kid stops right at row nine, looking around for the counting voice. This kid has muddy boots, a red wagon and a very serious face. This kid is {name}. Uh-oh. I hold very still. I try to look round.',
  '{name} squats down and looks at me. Really looks. At my nose bump. At my two eyebrow bumps. At my bumpy, lumpy chin. For a long, long time. I stop counting. I stop breathing. Pumpkins can do that, you know.',
  '“This one!” says {name}. “Look, it already has a face!” Me? Picked? First I forget to count. Then I forget my own name. I don’t actually have a name. But if I did, I would definitely forget it.',
  'At home, {name} does not carve me. {name} paints. A huge grin right under my nose bump. Two very surprised eyebrows on my eyebrow bumps. A little dimple on my chin bump. It is the funniest face I have ever seen. And it is mine.',
  'Now I sit on the porch on Bramwell Street, and people stop on the sidewalk to laugh, the good kind of laugh. Even Gourdon, two porches down, says “Ooh.” I count my bumps. Eleven good things. Picked. Bumps and all.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'I am a pumpkin. Row nine, Dunnock Farm, third from the fence. Let me be honest with you, because you seem nice. I am not round. I am lumpy. I am bumpy. One of my bumps looks exactly like a nose. I did not ask for that. Nobody asked me.',
  'Every October, people come to the patch pulling little red wagons and holding warm cider. And every October, they pick the round ones. Every. Single. Year. I know this for a fact, because I have counted. I count everything. It helps me think.',
  'Not me. “Ooh, lumpy,” they say, and walk right on by, wagon wheels squeaking. When that happens, I have a trick. I count my bumps, slowly, one at a time. One, two, three… all the way to eleven. Then I feel a bit steadier inside.',
  'This year, I have a plan. Plan A: suck in my bumps. I hold my breath for one whole day, cheeks puffed, extremely serious. A ladybug asks if I am okay. Then, pop. All my bumps come back at once. Plus, I think, a brand-new one.',
  'Plan B: push-ups, to get smooth and strong. Here is the thing you need to know about pumpkins. We do not have arms. I used my vine. It took me the entire week and a lot of grunting. I did one push-up. One. I am very proud of it.',
  'Plan C: sit very close to Gourdon, the roundest pumpkin in all of row nine. Maybe some of his roundness will rub off on me. Gourdon is kind about it. He even scoots over to make room. But it does not rub off. I checked twice, then once more.',
  'Saturday. The wagons roll in. The scarecrow, who is secretly scared of crows, hides behind his own hat. Gourdon gets picked first, of course, with a little cheer. I get so nervous that I start counting my bumps. Not in my head this time. Out loud.',
  '“…nine, ten, eleven.” A kid stops right at row nine, looking around for the counting voice. This kid has muddy boots, a red wagon and a very serious face, like a judge at a pie contest. This kid is {name}. Uh-oh. I hold very still. I try to look round.',
  '{name} squats down and looks at me. Really looks. At my nose bump. At my two eyebrow bumps. At my bumpy, lumpy, knobbly chin. For a long, long time. I stop counting. I stop breathing. Pumpkins can do that for ages, you know. We are very good at it.',
  '“This one!” says {name}. “Look, it already has a face!” Me? Picked? First I forget to count. Then I forget my own name. I don’t actually have a name. But if I did have one, I would definitely have forgotten it, right then, in row nine.',
  'At home, {name} does not carve me. {name} paints. A huge, goofy grin right under my nose bump. Two very surprised eyebrows on my eyebrow bumps. A little dimple on my chin bump. It is the funniest face I have ever seen. And it is completely mine.',
  'Now I sit on the porch on Bramwell Street, and people stop on the sidewalk to laugh, the good, warm kind of laugh. Even Gourdon, two porches down, says “Ooh.” I count my bumps, slowly. Eleven good things. I got picked. Bumps and all. Especially the bumps.',
];

export default {
  id: 'pumpkin-who-wanted-to-be-picked',
  title: 'The Pumpkin Who Wanted to Be Picked',
  mood: 'daytime',
  genre: 'seasons',
  voice: 'wry-first-person',
  touches: ['objects-with-feelings', 'feelings-strategy'],
  blurb:
    'A lumpy, bumpy pumpkin in row nine tells us, honestly, why it never gets picked, and about its three terrible plans to look round. Then {name} hears it counting its bumps.',
  lesson: 'The things that make you different can be the very best things about you.',
  artStyle:
    'Warm, wry autumn art in thick gouache and colored pencil with a slightly scratchy, hand-made texture: a pumpkin patch at Dunnock Farm with numbered rows, a split-rail fence, red wagons, cider cups, a nervous scarecrow hiding behind his straw hat, and a big sky of October blue. The narrator is a lumpy, bumpy, slightly greenish-orange pumpkin with eleven clear bumps, one shaped like a nose, two like eyebrows and one like a chin, and expressive little eyes that do all the acting; Gourdon is a perfectly round, glossy, friendly pumpkin. The final pages show the bumpy pumpkin painted (not carved) with a goofy grin and surprised eyebrows on a porch on Bramwell Street. Pumpkin orange, rust, mustard, barn red and sky blue.',
  scenes: [
    'Close-up of the lumpy, bumpy pumpkin in row nine, looking at the reader; one bump very nose-like.',
    'Families with red wagons picking only round pumpkins; the bumpy one watching.',
    'The bumpy pumpkin counting its bumps with little number tags, one to eleven.',
    'The pumpkin holding its breath, cheeks puffed; a ladybug looking worried.',
    'The pumpkin doing a single push-up with its curly vine, sweating.',
    'The bumpy pumpkin squeezed next to Gourdon, the roundest pumpkin, who kindly scoots over.',
    'Wagons rolling in; the scarecrow hiding behind his hat from a crow; Gourdon picked with a cheer.',
    'The child with muddy boots and a red wagon stopping at row nine, hearing counting.',
    'The child squatting down, studying the pumpkin’s nose, eyebrow and chin bumps.',
    'The child lifting the bumpy pumpkin high: “This one!”',
    'The child painting a goofy grin and surprised eyebrows around the bumps; no carving.',
    'The painted pumpkin on a porch on Bramwell Street; passersby laughing; Gourdon two porches down.',
  ],
  text: {
    '2-3': { simple: step1, harder: step2, challenging: step3 },
    '4-5': { simple: step2, harder: step3, challenging: step4 },
    '6-7': { simple: step3, harder: step4, challenging: step5 },
    '8-9': { simple: step4, harder: step5, challenging: step6 },
  },
  choices: [
    {
      afterPage: 8,
      ask: 'How should {name} say hello to the bumpy pumpkin?',
      options: [
        {
          icon: '👋',
          label: 'A little wave',
          line: '{name} gives me a little wave. Nobody has ever waved at me before.',
        },
        {
          icon: '🔢',
          label: 'Count along',
          line: '“Eleven,” says {name}, counting along. Nobody has ever counted with me before.',
        },
      ],
    },
    {
      afterPage: 10,
      ask: 'What color should {name} paint the pumpkin’s grin?',
      options: [
        {
          icon: '⚫',
          label: 'Big and black',
          line: '{name} picks the black paint, the boldest one. I try very hard not to wiggle.',
        },
        {
          icon: '💛',
          label: 'Bright yellow',
          line: '{name} picks the yellow paint, like a glow. I try very hard not to wiggle.',
        },
      ],
    },
  ],
} satisfies StarterStory;
