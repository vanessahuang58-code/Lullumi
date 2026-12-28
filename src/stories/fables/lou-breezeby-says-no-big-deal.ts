import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Easy, breezy, {name}!',
  'SPROING! No big deal.',
  'One, two… seven… GRR!',
  'Comb, comb, comb.',
  'Tweak! PLINK! GRR!',
  'Run, Lou, run!',
  'Zip! In the wall.',
  'BONK!',
  'BONK! BONK! Dizzy.',
  'Plink! Easy, breezy.',
  'Uh-oh. Stuck!',
  '“Get off, pest!”',
  '{name} counts: eight, nine, TEN!',
  'Wiggle… POP! Free!',
  'Messy bull. No big deal.',
  'Plink! Clap, clap!',
  '“Big isn’t everything.”',
  'Easy, breezy, {name}!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'This is Lou, {name}. He’s a mouse, and he never gets mad or scared. He says, “Easy, breezy, no big deal!”',
  'Lou plays a tiny harp. SPROING! A string breaks. “No big deal,” he says. “I just need one long hair to fix it.”',
  'Sir Roderick is a very big bull. When he’s mad, he counts to ten to calm down. But he never gets past seven!',
  'Today is the farm show. {name} combs the bull’s long tail. “Can I have one hair?” asks Lou. The bull isn’t listening. “Mm-hm,” he says.',
  'So Lou pulls out one hair. Ow! “Who did that?” Roderick starts to count. “One, two… seven…” PLINK! goes the harp. “THAT’S IT!”',
  'Roderick runs after Lou, all over the farm! Lou isn’t scared. He just says, “Easy, breezy, no big deal!”',
  'Zip! Lou goes into a tiny hole in a stone wall. A mouse can fit in there. A bull can’t!',
  'BONK! Roderick hits the wall with his head. But it’s made of stone. It doesn’t move at all.',
  'BONK! BONK! He hits it again and again. He won so many ribbons, and they all fall off! Now he’s dizzy.',
  'Lou looks out of the hole, and he plays his harp. That makes Roderick so mad! He sticks his horns in the hole.',
  'Uh-oh! Now his horns are stuck in there! He pulls and he pulls. They won’t come out. And the show starts soon!',
  'Lou wants to help. He wiggles a stone to make the hole bigger. “Go away!” shouts Roderick.',
  '“Roderick, Lou is helping you!” says {name}. “Let’s count to ten, so you can calm down. Seven, eight, nine… TEN!”',
  'He got to ten! Now he’s calm. “Please help me,” he says. {name} and Lou wiggle the stone. POP! He’s out!',
  'Roderick is all dusty, and his ribbons are gone. The show is starting! Lou brushes him off. “No big deal,” says Lou.',
  'At the show, Lou plays his harp. Everyone claps! “That’s MY hair on that harp!” says Roderick. He’s so proud.',
  '“I’m so big, and Lou is so small,” says Roderick. “But he helped me! Being big isn’t everything.”',
  'Now they’re friends. They lie in the sun, and {name} says it with them. “Easy, breezy, no big deal!”',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Meet Lou Breezeby, the calmest mouse at Moonmeadow Farm, {name}. He lies in a sunbeam and says, “Easy, breezy, no big deal!”',
  'Plink, plink… SPROING! The string on his wishbone harp snaps. Lou shrugs. “No big deal. I just need one long, strong hair.”',
  'Over by the barn stands Sir Roderick Rosette, the biggest bull on the farm. When he’s cross, he counts to ten. He never gets past seven.',
  'Today is the Moonmeadow Show. {name} is combing Roderick’s long tail tassel. Lou strolls up. “Mind if I borrow one hair?” “Mm-hm,” says Roderick, not listening.',
  'Tweak! “WHO PLUCKED ME?” Roderick starts counting. “One, two, three, four, five, six, seven…” PLINK! goes the new string. “THAT’S IT!”',
  'Roderick thunders after Lou, past the hens and through the puddles. Lou flip-flops along, saying, “Easy, breezy, no big deal!”',
  'Zip! Lou slips into a tiny hole in the old stone wall, just the right size for a mouse. Not for a bull.',
  'BONK! Roderick butts the wall with his big hard head. The wall does not move. “One, two…” BONK!',
  'BONK! BONK! BONK! Prize ribbons fly off in every direction. Roderick sits down, puffed out and dizzy.',
  'Lou peeks out and plinks his harp. “Easy, breezy.” Roderick snorts and pokes his horns right into the hole.',
  'Uh-oh. Roderick pulls. He tugs. His horns are stuck fast in the wall! And the show starts very soon.',
  'Lou strolls out and starts to wiggle a loose stone beside the horn. “GET OFF ME, you pest!” snorts Roderick.',
  'Lou shrugs and turns to go. But {name} notices. “Roderick, Lou is HELPING you! Let’s count together. Seven… eight… nine… TEN!”',
  'Roderick has never been to ten before. It’s calm there. “Please help,” he says. Lou plays, {name} wiggles, and… POP! Free!',
  'Roderick is dusty and lopsided, with no ribbons left. The show bell rings. Lou dusts him off. “No big deal.”',
  'At the show, Lou plays his wishbone harp, and everyone claps. “That’s MY hair making that music!” Roderick tells the judges.',
  '“I’m the biggest bull here,” Roderick tells {name}, “and that tiny mouse beat me twice. Big isn’t everything. Ten is nice, though.”',
  'Lou and Roderick lie in the sunbeam together, and {name} says it too: “Easy, breezy, no big deal!”',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Meet Lou Breezeby, {name}, the calmest mouse at Moonmeadow Farm. He wears flip-flops made of sunflower seeds, lies in a sunbeam all day and says, “Easy, breezy, no big deal!”',
  'Plink, plink, plink… SPROING! The string on his little wishbone harp snaps right in the middle of his song. Lou just shrugs. “No big deal. I just need one long, strong hair.”',
  'Over by the barn stands Sir Roderick Rosette, the biggest bull on the farm, covered in prize ribbons. When he gets cross, he counts to ten to calm down. He has never once got past seven.',
  'Today is the Moonmeadow Show, and {name} is the show helper, combing Roderick’s long tail tassel. Lou strolls up. “Mind if I borrow one hair?” “Mm-hm,” says Roderick, admiring himself in a bucket.',
  'Tweak! “WHO PLUCKED ME?” bellows Roderick. He starts counting. “One, two, three, four, five, six, seven…” PLINK! goes the shiny new harp string. “THAT’S IT!”',
  'Roderick thunders after Lou, scattering the hens and splashing through every puddle. Lou flip-flops along just ahead, not even hurrying much, saying, “Easy, breezy, no big deal!”',
  'Zip! Lou slips into a tiny hole in the old stone wall, exactly the right size for a mouse and exactly the wrong size for a bull. He settles in. It’s rather cosy.',
  'BONK! Roderick butts the wall with his big hard head. The wall does not move one bit. “One, two, three…” he counts, and then he forgets and goes BONK! again.',
  'BONK! BONK! BONK! Prize ribbons fly off in every direction. Roderick isn’t hurt, but he is puffed out and dizzy, so he sits down with a thump in the dust.',
  'Lou peeks out of his hole and plinks his harp. “Easy, breezy.” Roderick snorts, lowers his head and pokes his horns right into the hole to get him.',
  'Uh-oh. Roderick pulls. He tugs. He wiggles. His horns are stuck fast in the old stone wall! And the Moonmeadow Show starts in a very short time.',
  'Lou strolls out, cool as a cucumber, and starts to wiggle a loose stone beside the horn. “GET OFF ME, you pesky little pest!” snorts Roderick. “I don’t need help from a mouse!”',
  'Lou shrugs and turns to go. But {name} notices what the bull can’t see. “Roderick, Lou is HELPING you! Let’s count together. Seven… eight… nine… TEN!”',
  'Roderick has never been to ten before. It’s calm and quiet there. “Please help, Mr. Breezeby,” he says. Lou plays a slow song, Roderick’s neck goes floppy, {name} wiggles the stone, and… POP! Free!',
  'Roderick is dusty and lopsided, with a crooked tassel and no ribbons left at all. Then the show bell rings. Lou dusts him off with his tail. “Easy, breezy. No big deal.”',
  'At the show, Roderick doesn’t win Grandest Bull. But Lou plays his wishbone harp, everyone claps, and Roderick tells the judges proudly, “That’s MY hair making that music!”',
  '“I’m the biggest bull at Moonmeadow,” Roderick tells {name}, “and that tiny mouse beat me twice: once in the wall, and once by helping. Big isn’t everything. Ten is nice, though.”',
  'Now Lou and Roderick lie in the sunbeam together, the bull with two seed flip-flops balanced on his hooves. {name} says it too: “Easy, breezy, no big deal!”',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Meet Lou Breezeby, {name}, the calmest mouse at Moonmeadow Farm. He wears flip-flops made of sunflower seeds, lies in a sunbeam all day long and says, “Easy, breezy, no big deal!”',
  'Plink, plink, plink… SPROING! The string on his little wishbone harp snaps right in the middle of his favourite song. Lou just shrugs. “No big deal. I only need one long, strong hair.”',
  'Over by the red barn stands Sir Roderick Rosette, the biggest bull on the farm, covered all over in prize ribbons. When he gets cross, he counts to ten to calm down. He has never once got past seven.',
  'Today is the Moonmeadow Show, and {name} is the show helper, combing Roderick’s long tail tassel till it shines. Lou strolls up. “Mind if I borrow one hair?” “Mm-hm,” says Roderick, admiring himself in a bucket.',
  'Tweak! “WHO PLUCKED ME?” bellows Roderick. He starts counting through his teeth. “One, two, three, four, five, six, seven…” PLINK! goes the shiny new harp string. “THAT’S IT!”',
  'Roderick thunders after Lou, scattering the hens and splashing through every single puddle. Lou flip-flops along just ahead, not even hurrying much, saying, “Easy, breezy, no big deal!”',
  'Zip! Lou slips into a tiny hole in the old stone wall, exactly the right size for a mouse and exactly the wrong size for a bull. He settles in and puts his feet up. It’s rather cosy.',
  'BONK! Roderick butts the wall with his big hard head. The wall does not move one bit. “One, two, three, four…” he counts, and then he loses track and goes BONK! again.',
  'BONK! BONK! BONK! Prize ribbons fly off in every direction, and one lands on a surprised hen. Roderick isn’t hurt, but he’s puffed out and dizzy, so he sits down with a thump.',
  'Lou peeks out of his hole and plinks his harp. “Easy, breezy.” Roderick snorts, lowers his head and pokes both horns right into the hole to winkle him out.',
  'Uh-oh. Roderick pulls. He tugs. He wiggles and waggles. His horns are stuck fast in the old stone wall! And the Moonmeadow Show starts in a very short time.',
  'Lou strolls out, cool as a cucumber, and starts to wiggle a loose stone beside the horn. “GET OFF ME, you pesky little pest!” snorts Roderick. “I don’t need help from a mouse!”',
  'Lou shrugs and turns to go. But {name} notices what the bull can’t see from inside a wall. “Roderick, Lou is HELPING you! Let’s count together, all the way. Seven… eight… nine… TEN!”',
  'Roderick has never been to ten before. It’s calm and quiet there. “Please help, Mr. Breezeby,” he mumbles. Lou plays a slow song, Roderick’s stiff neck goes floppy, {name} wiggles the stone, and… POP! Free!',
  'Roderick is dusty and lopsided, with a crooked tassel and not a single ribbon left. Then the show bell rings. Lou dusts him off with the tip of his tail. “Easy, breezy. No big deal.”',
  'At the show, Roderick doesn’t win Grandest Bull. But Lou plays his wishbone harp on the stage, everyone claps along, and Roderick tells the judges proudly, “That’s MY hair making that music!”',
  '“I’m the biggest bull at Moonmeadow,” Roderick tells {name}, “and that tiny mouse beat me twice: once by hiding, and once by helping. Big isn’t everything. Ten is very nice, though.”',
  'Now Lou and Roderick lie in the sunbeam together, the bull with two seed flip-flops balanced on his enormous hooves. {name} says it along with them, and so does a hen: “Easy, breezy, no big deal!”',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'Meet Lou Breezeby, {name}, the calmest mouse at Moonmeadow Farm, where the hay is gold and the moon comes up early. He wears flip-flops made of sunflower seeds, lies in a sunbeam all day long and says, “Easy, breezy, no big deal!”',
  'Plink, plink, plink… SPROING! The string on his little wishbone harp snaps right in the middle of his very favourite song. Lou doesn’t fuss. He just shrugs. “No big deal. All I need is one long, strong, shiny hair.”',
  'Over by the red barn stands Sir Roderick Rosette, the biggest bull on the whole farm, covered from horns to hooves in prize ribbons that jingle when he walks. When he gets cross, he counts to ten to calm down. He has never once got past seven.',
  'Today is the Moonmeadow Show, and {name} is the official show helper, combing Roderick’s long tail tassel until it gleams. Lou strolls up. “Mind if I borrow one hair?” “Mm-hm,” says Roderick, admiring his reflection in a water bucket.',
  'Tweak! “WHO PLUCKED ME?” bellows Roderick, so loudly the weathervane spins. He starts counting through gritted teeth. “One, two, three, four, five, six, seven…” PLINK! goes the shiny new harp string. “THAT’S IT!”',
  'Roderick thunders after Lou, scattering the hens and splashing through every single puddle in the farmyard. Lou flip-flops along just ahead, not even hurrying very much, saying, “Easy, breezy, no big deal!”',
  'Zip! Lou slips into a tiny hole in the old stone wall, exactly the right size for a mouse and exactly the wrong size for a bull. He settles in, leans back and puts his feet up. It’s actually rather cosy in there.',
  'BONK! Roderick butts the wall with his big, hard head. The wall does not move one single bit. “One, two, three, four…” he counts, trying to be calm, and then he loses track completely and goes BONK! again.',
  'BONK! BONK! BONK! Prize ribbons fly off in every direction, and one lands on a very surprised hen, who keeps it. Roderick isn’t hurt, but he’s puffed out and dizzy, so he sits down in the dust with an enormous thump.',
  'Lou peeks out of his hole and plinks his harp. “Easy, breezy.” That does it. Roderick snorts, lowers his great head and pokes both horns right into the hole to winkle that mouse out once and for all.',
  'Uh-oh. Roderick pulls. He tugs. He wiggles and waggles and heaves. His horns are stuck fast in the old stone wall! And the Moonmeadow Show, with all its judges and trophies, starts in a very short time.',
  'Lou strolls out, cool as a cucumber, climbs up and starts to wiggle a loose stone beside the stuck horn. “GET OFF ME, you pesky little pest!” snorts Roderick, without even looking. “I do NOT need help from a mouse!”',
  'Lou shrugs and turns to go. But {name} notices what the bull can’t see with a head stuck inside a wall. “Roderick, Lou is HELPING you! Let’s count together, all the way this time. Seven… eight… nine… TEN!”',
  'Roderick has never been to ten before. It’s calm and quiet there, like a field at dawn. “Please help, Mr. Breezeby,” he mumbles. Lou plays a slow song, Roderick’s stiff neck goes floppy, {name} wiggles the stone, and… POP! Free!',
  'Roderick is dusty and lopsided, with a crooked tassel and not a single ribbon left on him. Then, right on time, the show bell rings. Lou dusts him off with the tip of his tail. “Easy, breezy. Honestly, no big deal.”',
  'At the show, Roderick doesn’t win Grandest Bull for the first time ever. But Lou plays his wishbone harp on the stage, the whole crowd claps along, and Roderick tells the judges proudly, “That’s MY hair making that music, you know!”',
  '“I’m the biggest bull at Moonmeadow,” Roderick admits to {name}, “and that tiny mouse beat me twice: once by hiding, and once by helping when I was rude. Being big isn’t everything. Ten is very nice, though. I may go there more often.”',
  'Now Lou and Roderick lie in the sunbeam together every afternoon, the bull with two sunflower-seed flip-flops balanced on his enormous hooves. {name} says it along with them, and so does the hen in the ribbon: “Easy, breezy, no big deal!”',
];

export default {
  id: 'lou-breezeby-says-no-big-deal',
  title: 'Lou Breezeby Says No Big Deal (Sir Roderick Says THAT’S IT)',
  mood: 'daytime',
  genre: 'fablesClever',
  voice: 'cool-and-calm',
  touches: ['small-outsmarts-big', 'grumpy-heart', 'feelings-strategy'],
  source: { tale: 'The Mouse and the Bull', origin: 'Aesop’s Fables (Townsend no. 146)' },
  blurb:
    'A very calm mouse borrows one hair from a very big bull’s tail for his harp, and the bull, who can never count past seven, chases him into a wall and gets his horns stuck. {name} helps him reach ten. Easy, breezy!',
  lesson: 'You don’t have to be the biggest to win, and a cool head beats a hot temper.',
  artStyle:
    'Sunny, bouncy farmyard pictures in chunky cut paper and crayon texture, with visible paper edges and loose scribbled shading, like a collage on a classroom wall. Palette: hay gold, barn red, grass green, sky blue, and lots of bright prize-ribbon colours. Moonmeadow Farm has a red barn with a moon-shaped weathervane, a muddy farmyard with puddles, a flock of brown hens, and an old grey stone wall with one small round mouse hole; a pale daytime moon hangs over the show field with its striped tent and stage. Lou Breezeby is a small sandy-brown mouse with half-closed relaxed eyes, a lazy smile, a pink tail and flip-flops made of striped sunflower seeds; he carries a little harp made from a wishbone with one string. Sir Roderick Rosette is an enormous black bull with a white blaze on his face, short curved horns, a long swishy tail with a fluffy tassel, and a chest covered in round prize ribbons in every colour; little number clouds (1, 2, 3… 7) puff over his head when he counts. In crowd scenes, one brown hen wears a stray blue ribbon from page 9 onward.',
  scenes: [
    'Lou the mouse lying in a sunbeam on a hay bale in seed flip-flops, strumming a wishbone harp, music notes floating; the child waving from the farm gate.',
    'The harp string snapping with a SPROING, a little curl of string in the air, Lou shrugging calmly.',
    'Sir Roderick the huge black bull by the red barn, chest full of prize ribbons, number clouds 1 to 7 puffing over his head and stopping at 7.',
    'The child combing the bull’s long tail tassel on a stool; the bull admiring himself in a water bucket; Lou strolling up with a polite little wave.',
    'Lou plucking one long hair with a tweak, the bull’s eyes popping, number clouds 1 to 7, then a PLINK from the restrung harp.',
    'A wild chase across the farmyard: hens flapping, puddles splashing, Lou flip-flopping calmly ahead, the bull thundering behind.',
    'Lou slipping into a small round hole in the old stone wall; inside, a cosy nook with Lou leaning back, feet up.',
    'The bull butting the wall with a big BONK, the wall unbothered; a number cloud stops at 3.',
    'Ribbons flying off in all directions, one landing on a surprised hen; the bull sitting in the dust, dizzy swirls above his head.',
    'Lou peeking out of the hole plinking his harp; the bull lowering his head and pushing both horns into the hole.',
    'The bull with his horns stuck in the wall, back legs braced, tugging; the show tent visible in the distance.',
    'Lou on top of the wall wiggling a loose stone next to the horn; the bull snorting “Get off!” without looking.',
    'Lou turning to leave; the child pointing at Lou and counting on fingers with the bull, number clouds 8, 9 and a big shiny 10.',
    'Lou playing a slow song, the bull’s neck drooping, the child wiggling the stone; POP! the bull tumbling backwards free.',
    'The bull dusty and lopsided with a crooked tassel and no ribbons; the show bell ringing; Lou dusting him with his tail.',
    'The show stage: Lou playing the wishbone harp, crowd clapping, the bull pointing proudly at the harp string; a goose judge taking notes.',
    'The bull talking to the child, looking humble, a big calm number 10 cloud over his head; Lou in the background tuning the harp.',
    'Lou and the bull lying in the sunbeam together, the bull with two tiny seed flip-flops on his hooves; the child and the ribboned hen singing along.',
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
      ask: 'Which way should {name} cheer Lou to run?',
      options: [
        {
          icon: '🐔',
          label: 'Past the hens',
          line: 'Lou flip-flops past the hens. Cluck! Easy, breezy.',
        },
        {
          icon: '💧',
          label: 'Through the puddles',
          line: 'Lou flip-flops through the puddles. Splish! Easy, breezy.',
        },
      ],
    },
    {
      afterPage: 13,
      ask: 'What song should {name} ask Lou to play for the stuck bull?',
      options: [
        {
          icon: '🌙',
          label: 'A sleepy song',
          line: '“A sleepy song, please,” says {name}. Lou tunes the harp.',
        },
        {
          icon: '🐄',
          label: 'A cow song',
          line: '“A cow song, please,” says {name}. Lou tunes the harp.',
        },
      ],
    },
  ],
} satisfies StarterStory;
