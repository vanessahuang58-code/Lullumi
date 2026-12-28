import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Hi, Ziggy! Hi, {name}!',
  'Big eagle! Big pumpkin!',
  '“I can do that.”',
  'Pull! Pull! Flump!',
  'Roll, roll… SPLASH!',
  'A cloud? No, a ram!',
  'Hee-hee-HAA! Run!',
  'Stuck! Knitted in!',
  'Heave! Nope!',
  '{name} spots a red thread!',
  'Unwind… free!',
  '“What bird?” “Jackdaw!”',
  '“Come by!” Home!',
  'No flap, no fuss!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  '{name} is on a farm. Here’s Ziggy. He’s a black bird called a jackdaw. He has a very, very long scarf!',
  'Down comes a big eagle. She picks up a giant pumpkin, and she flies away with it!',
  '“I can do that,” says Ziggy. He shrugs. “No flap, no fuss!” That means it’s easy. But is it?',
  'He tries to pick up a turnip. It’s too heavy! Then he trips on his scarf. Flump! “No flap, no fuss.”',
  'He tries a cabbage. It rolls down the hill, and Ziggy rolls too! SPLASH! They land in the pond.',
  'Then he sees a fluffy cloud on the grass. “Clouds aren’t heavy!” But it’s not a cloud. It’s a ram named Clancy! He’s a big sheep.',
  'Ziggy flaps and flaps. It tickles! Clancy laughs, and he runs all around the field with Ziggy on his back.',
  'The long scarf goes around and around, into Clancy’s wool. Now Ziggy is stuck!',
  'The eagle comes back to help. “I’ll pick him up!” She pulls and pulls. But even she can’t lift Clancy!',
  '{name} sees a bit of red thread in the white wool. It’s the end of Ziggy’s scarf! Pull it, and it will come out!',
  'The scarf comes out, more and more. Pop! Ziggy is free! But now his scarf is so tiny.',
  'Two little children look at him. “What kind of bird are you?” they ask. “Are you an eagle?” “No,” says Ziggy. “I’m a jackdaw!”',
  'Oh no, the sheep ran away! But jackdaws can copy voices. Ziggy calls just like the farmer. “Come by!” And they all come home!',
  'Now Ziggy has a new scarf, made from Clancy’s wool. It’s still too long! “No flap, no fuss. I like being me.”',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'On Two-Moon Farm, {name} meets Ziggy Slatewing, the coolest jackdaw around. His scarf is as long as a washing line.',
  'Down swoops Brigadier Maud Talonbury, the strongest eagle on the farm. She grabs a giant pumpkin and flies off with it.',
  'Ziggy watches. “I could do that,” he says. Then he says his little rhyme: “No flap, no fuss. Cool as a cloud.”',
  'First, Ziggy tries to lift a turnip. He flaps and flaps, then trips on his own scarf. Flump. “No flap, no fuss.”',
  'Next, a cabbage. It rolls downhill, and Ziggy rolls too, right into the duck pond. SPLASH! “No flap, no fuss.”',
  'Then Ziggy spots a fluffy cloud in the grass. “Clouds are light!” But it is Clancy the ram, who has never had a haircut.',
  'Ziggy flaps hard. His feathers tickle Clancy. “Hee-hee-HAA!” The ram runs round and round the field, with Ziggy on top.',
  'Round and round goes the long scarf, winding into the wool. When Clancy stops, Ziggy is knitted in tight. Stuck!',
  'Brigadier Maud zooms back. “I’ll lift him!” She heaves and huffs. Nothing. Even an eagle can’t lift Clancy.',
  'Then {name} spots something. One red thread pokes out of the white wool. It is the end of Ziggy’s scarf!',
  'The scarf unwinds, round and round, until Ziggy pops out. Free! His scarf is now as small as a bow tie.',
  'Effie’s little twins peek at him. “What kind of bird are you?” Ziggy smiles. “A jackdaw. Just me.”',
  'Oh no, the sheep ran off in all the fuss! Ziggy copies Effie’s call perfectly: “Come by, come by!” Home they trot.',
  'Gran knits Ziggy a new scarf from Clancy’s wool. It’s still a bit long. “No flap, no fuss. I’m cool being me.”',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'On Two-Moon Farm, {name} meets Ziggy Slatewing, the coolest jackdaw around. Ziggy never hurries. His scarf, knitted by his gran, is as long as a washing line.',
  'Down swoops Brigadier Maud Talonbury, the strongest eagle on the farm, in a stripy sweatband. She grabs the giant prize pumpkin and carries it off to bake a pie.',
  '“Hmm,” says Ziggy. “I could do that.” {name} looks at the tiny jackdaw. “Are you sure?” Ziggy just says his little rhyme: “No flap, no fuss. Cool as a cloud.”',
  'First, Ziggy practises on a turnip. He grabs the leaves and flaps and flaps. The turnip stays put. Then he trips on his long scarf. Flump. “No flap, no fuss.”',
  'Next, Ziggy tries a round cabbage. It rolls downhill, and Ziggy rolls with it, right into the duck pond. SPLASH! A duck stares. “No flap, no fuss,” he burbles.',
  'Then Ziggy spots a big white cloud sitting in the field. “Clouds are light,” he says. “That’s no cloud,” says {name}. It is Clancy Woolhammer, a ram who has never had a haircut.',
  'Ziggy flaps as hard as he can. Clancy does not lift. But the flapping feathers tickle him. “Hee-hee-HAA!” Clancy gallops round and round the field, with Ziggy riding on top.',
  'Round and round goes Ziggy’s long scarf, winding deep into Clancy’s wool. When Clancy finally stops, Ziggy is knitted in tight. “No flap, no fuss,” he hums, a bit smaller.',
  'Effie the shepherd girl comes running with {name}. Then Brigadier Maud zooms back. “Stand aside! I’ll lift him!” She heaves and huffs. Nothing. Even an eagle can’t lift Clancy.',
  '{name} looks very closely at the tangle. There, poking out of the white wool, is one red thread. “That’s the end of the scarf,” says {name}. “If it comes out, Ziggy comes out!”',
  'The scarf unwinds, round and round and round, until Ziggy pops out like a cork. Free! His long scarf is gone. All that’s left is a tiny red bow tie.',
  'Effie’s little twins, Tumpkin and Roddle, peek at the dizzy bird. “What kind of bird are you?” Ziggy thinks. “This morning, I’d have said eagle. Now I’d say… jackdaw.”',
  'Uh-oh. In all the fuss, the sheep wandered off. The Brigadier’s whistle just scares them. But jackdaws are great at copying sounds. Ziggy calls just like Effie: “Come by!” Home they trot.',
  'That night, Gran knits Ziggy a new scarf from Clancy’s fluffy wool, and one for {name} too. Ziggy’s is still a teeny bit long. He hums, “No flap, no fuss. I’m cool being me.”',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'On Two-Moon Farm, under two round moons, {name} meets Ziggy Slatewing, the coolest jackdaw around. Ziggy never hurries. His stripy scarf, knitted by his gran, is as long as a washing line.',
  'Down swoops Brigadier Maud Talonbury, the strongest eagle on the farm, wearing a stripy sweatband and blowing a whistle. PHWEET! She grabs the giant prize pumpkin and carries it off to bake a pie.',
  '“Hmm,” says Ziggy, watching the pumpkin float away. “I could do that.” {name} looks at the small, skinny jackdaw. “Are you sure?” Ziggy just says his little rhyme: “No flap, no fuss. Cool as a cloud.”',
  'First, Ziggy practises on a small turnip. He grabs its leaves and flaps until his feathers fluff. The turnip stays exactly where it is. Then he trips over his own scarf. Flump. “No flap, no fuss.”',
  'Next, Ziggy tries a big round cabbage. It starts to roll downhill, and Ziggy rolls with it, right into the duck pond. SPLASH! Three ducks stare. “No flap, no fuss,” he burbles, wearing pondweed.',
  'Then Ziggy spots a big, fluffy cloud sitting in the long grass. “Clouds are light as air,” he says. “That’s not a cloud,” says {name}. It is Clancy Woolhammer, a very ticklish ram who has never had a haircut.',
  'Ziggy flaps as hard as he can. Clancy does not go up even a little. But the flapping feathers tickle him terribly. “Hee-hee-HAA!” Clancy gallops round and round the field, with Ziggy bouncing on top.',
  'Round and round goes Ziggy’s long, trailing scarf, winding deeper into Clancy’s wool. When Clancy finally stops, puffing, Ziggy is knitted in tight, like a button on a jumper. “No flap… no fuss,” he hums, a bit smaller.',
  'Effie the shepherd girl comes running with {name}. Brigadier Maud zooms back down. “Stand aside! I’ll lift them both!” PHWEET! She heaves and huffs and goes pink. Nothing. Even an eagle can’t lift Clancy.',
  '{name} looks very closely at the big woolly tangle. There, poking out of the white fleece, is one tiny red thread. “That’s the end of the scarf!” says {name}. “If the scarf comes undone, Ziggy comes free!”',
  'The scarf unwinds, round and round and round, for ages, until Ziggy pops out like a cork. Free! While she’s there, Effie gives Clancy his first haircut. And Ziggy’s scarf is now a tiny red bow tie.',
  'Effie’s little twins, Tumpkin and Roddle, peek at the dizzy, woolly bird. “What kind of bird are you?” they ask. Ziggy thinks about it. “This morning, I’d have said an eagle. Now? A jackdaw. Just me.”',
  'Uh-oh. In all the fuss, the whole flock wandered off. The Brigadier’s whistle just makes them run faster. But jackdaws are brilliant at copying sounds, and Ziggy calls exactly like Effie: “Come by, come by!” Home trot the sheep.',
  'That evening, Gran knits Ziggy a new scarf from Clancy’s soft wool, and a matching one for {name}. Ziggy’s is still a teeny bit too long. Of course it is. He hums, “No flap, no fuss. I’m cool being me.”',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'On Two-Moon Farm, under two round moons, {name} meets Ziggy Slatewing, the coolest jackdaw around. Ziggy never hurries and never frets. His stripy scarf, knitted by his gran, is as long as a washing line, and it drags.',
  'Down swoops Brigadier Maud Talonbury, the strongest eagle on the farm, wearing a stripy sweatband and blowing a whistle. PHWEET! She grabs the giant prize pumpkin in her claws and carries it off to her mountain to bake a pie.',
  '“Hmm,” says Ziggy, watching the pumpkin float away over the hills. “I could do that, easy.” {name} looks at the small, skinny jackdaw. “Are you sure?” Ziggy just says his little rhyme: “No flap, no fuss. Cool as a cloud.”',
  'First, Ziggy practises on a small turnip. He grabs its leafy top and flaps until his feathers stick out like a dandelion clock. The turnip does not budge. Then he trips over his own scarf. Flump. “No flap, no fuss.”',
  'Next, Ziggy tries a big round cabbage. It starts to roll down the hill, and Ziggy rolls with it, scarf flapping, right into the duck pond. SPLASH! Three ducks stare. “No flap, no fuss,” he burbles, wearing pondweed like a wig.',
  'Then Ziggy spots a big, fluffy cloud sitting in the long grass, chewing. “Clouds are light as air,” he says. “That’s not a cloud,” says {name}. It is Clancy Woolhammer, a very ticklish ram who has never had a haircut, not once, not ever.',
  'Ziggy flaps as hard as he possibly can. Clancy does not go up, not even a hair. But the flapping feathers tickle him terribly. “Hee-hee-HAA!” Clancy gallops round and round and round the field, with Ziggy bouncing on top like a raisin on a bun.',
  'Round and round goes Ziggy’s long, trailing scarf, winding deeper and deeper into Clancy’s thick wool. When Clancy finally stops, puffing and hiccuping, Ziggy is knitted in tight, like a button on a jumper. “No flap… no fuss,” he hums, a little smaller now.',
  'Effie the shepherd girl comes running with {name}. Brigadier Maud zooms back down from her mountain. “Stand aside! I’ll lift them both!” PHWEET! She heaves and huffs until her face goes pink. Nothing. Not even an eagle can lift Clancy.',
  '{name} gets down low and looks very closely at the big woolly tangle. There, poking out of the white fleece, is one tiny red thread. “That’s the end of Gran’s scarf!” says {name}. “If the scarf comes undone, Ziggy comes free!”',
  'The scarf unwinds, round and round and round, for ages and ages, until Ziggy pops out like a cork. Free! While she’s there, Effie gives Clancy his very first haircut. And Ziggy’s great long scarf is now one tiny red bow tie.',
  'Effie’s little twins, Tumpkin and Roddle, peek out at the dizzy, woolly bird. “What kind of bird are you?” they ask. Ziggy thinks about it for a long, cool moment. “This morning, I’d have said an eagle. Now? A jackdaw. Just me.”',
  'Uh-oh. In all the fuss, the whole flock wandered off over the hill. The Brigadier’s PHWEET just makes them run faster. But real jackdaws are brilliant at copying sounds, and Ziggy calls exactly like Effie: “Come by, come by!” Home trot the sheep.',
  'That evening, under the two moons, Gran knits Ziggy a new scarf from Clancy’s soft wool, and a matching one for {name}. Ziggy’s is still a teeny bit too long. Of course it is. He hums, “No flap, no fuss. Cool as a jackdaw. Cool being me.”',
];

export default {
  id: 'ziggy-slatewing-stays-cool-mostly',
  title: 'Ziggy Slatewing Stays Cool (Mostly)',
  mood: 'daytime',
  genre: 'fablesYourself',
  voice: 'cool-and-calm',
  touches: ['shout-along', 'oops-to-wow'],
  source: { tale: 'The Eagle and the Jackdaw', origin: "Aesop's Fables (Townsend no. 259)" },
  blurb:
    'An eagle lifts a giant pumpkin, so Ziggy the very cool jackdaw decides to lift something too. A turnip (no). A cabbage (SPLASH). A fluffy cloud that turns out to be a ticklish ram. No flap, no fuss, say it with {name}!',
  lesson: 'You don’t have to be an eagle. Be the very best you.',
  artStyle:
    'Loose, sunny ink-and-wash with soft crayon texture and lots of white paper, like a sketchbook found on a farm gate. Two-Moon Farm sits under a pale blue sky with two round daytime moons, one cream and one peach; rolling green hills, a muddy duck pond with three judgy white ducks, a vegetable patch and a stone barn. Palette: grass green, pumpkin orange, slate grey, cream and one bright pop of tomato red. Ziggy Slatewing is a small, skinny slate-grey jackdaw with pale silver-blue eyes, half-closed and relaxed, always chewing a grass stalk, wearing an enormously long red-and-cream striped scarf that trails far behind him on every page (with one red thread at the very end); at the end it is a tiny red bow tie, then a new cream scarf that is still slightly too long. Brigadier Maud Talonbury is a big, broad golden eagle in a red-and-white striped sweatband with a silver whistle on a cord. Clancy Woolhammer is a ram so fluffy he looks like a cumulus cloud with four little black legs and two curly horns poking out; after his haircut he is neat and very pleased. Effie is a cheerful shepherd girl with a crook and wellies; her twins Tumpkin and Roddle are small, round and curious. Gran is a grey jackdaw with knitting needles.',
  scenes: [
    'Two-Moon Farm under two daytime moons: the child meets Ziggy the jackdaw leaning on a fence post, chewing a grass stalk, his scarf trailing all the way across the page.',
    'Brigadier Maud the eagle in her sweatband swooping down and lifting a giant prize pumpkin, blowing her whistle; farm animals gasping.',
    'Ziggy watching the pumpkin fly off, eyes half-closed and relaxed; the child looking doubtfully at how tiny he is.',
    'Ziggy flapping at a turnip that does not move, then lying flat on his back after tripping on his scarf.',
    'Ziggy and a cabbage rolling down the hill into the duck pond, SPLASH; three ducks staring; Ziggy with pondweed on his head.',
    'A huge fluffy white shape in the grass, which Ziggy thinks is a cloud; the child pointing at its little black legs and horns.',
    'Ziggy flapping on top of Clancy the ram; Clancy laughing helplessly and galloping in circles, the scarf whirling behind.',
    'Clancy stopped, puffing; the long scarf wound round and round into his fleece; only Ziggy’s head and beak poking out.',
    'Effie and the child running up; the eagle tugging with all her might, face pink; Clancy not budging, still chewing.',
    'The child crouching close, spotting one tiny red thread sticking out of the white fleece.',
    'The scarf unravelling in loops across the field; Ziggy popping out like a cork; Effie trimming Clancy; Ziggy wearing a tiny red bow tie.',
    'The little twins Tumpkin and Roddle peeking out at the dizzy, woolly jackdaw.',
    'The flock scattering away from the eagle’s whistle; Ziggy on a gatepost calling exactly like Effie; the sheep trotting home.',
    'Evening under two moons: Gran knitting a new cream scarf from Clancy’s wool, a matching one on the child; Ziggy’s new scarf still trailing a bit too long.',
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
      ask: 'Ziggy wants to lift the fluffy “cloud”! How should he try, {name}: grab with his feet, or hug with his wings?',
      options: [
        {
          icon: '🦶',
          label: 'Grab with feet',
          line: 'Ziggy grabs a big bunch of fluff with both feet.',
        },
        {
          icon: '🪽',
          label: 'Hug with wings',
          line: 'Ziggy hugs the fluff with both wings.',
        },
      ],
    },
    {
      afterPage: 10,
      ask: 'How should {name} undo the scarf: pull the red thread, or ask Clancy to spin backwards?',
      options: [
        {
          icon: '🧶',
          label: 'Pull the red thread',
          line: '{name} pulls the red thread, gently, gently.',
        },
        {
          icon: '🔄',
          label: 'Clancy spins back',
          line: '“Spin backwards, please!” says {name}, and Clancy spins.',
        },
      ],
    },
  ],
} satisfies StarterStory;
