import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Beep! Moo!',
  'Sniff, sniff. Hello!',
  'Ready, set, VROOM!',
  'Zoom, zoom, zoom!',
  'Beep! Moo! Zoom!',
  'Uh-oh. A turtle!',
  'STOP! says {name}.',
  'Step… by… step.',
  'Cough. Moo-push!',
  'Last. Oh.',
  'Best Racer: Zinnia!',
  'Beep, says Blitz. Moo!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Zinnia is a little red race car. She’s the fastest car around! But she loves to go slow.',
  'When she goes slow, she can smell the flowers. She can say beep to everyone! {name} helps take care of her.',
  'It’s race day! Blitz is a big silver car. “I never stop!” he says. Ready, set, VROOM!',
  'Off they go! Zinnia is in front of all the other cars. Zoom, zoom, zoom!',
  'She goes past the cows. She says hello, even in a race! “Beep!” says Zinnia. “Moo!” say the cows.',
  'Then she sees Mrs. Puddleford. She’s a turtle, and she’s right in the middle of the road!',
  'Screech! Zinnia stops. {name} jumps out and holds up a hand. “STOP!” Now all the cars stop too.',
  'Mrs. Puddleford walks across. Step… by… step. Then all the other cars zoom off! They go right past Zinnia.',
  'Now Zinnia can’t start. Cough, cough! But the cows come to help their friend. They push and push. Moo-heave! Vroom! Off she goes!',
  'Zinnia comes in last. Blitz wins the race, and he gets the big gold cup.',
  'But there’s one more prize. Everyone picks the best racer. They pick Zinnia! She stopped to help a turtle.',
  'The next day, Blitz drives slow too. “Moo,” says a cow. “Beep,” says Blitz. He likes it!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Zinnia is a little red race car, number seven, and the fastest on Poppyfield Lane. But Zinnia loves the slow lane best. “Beep!” she says. “Moo!” say the cows.',
  'She stops to sniff the poppies. She beeps hello to everyone, so she’s late for everything. {name} is her pit crew and wipes the bugs off her windshield.',
  'Race day! The big silver racer, Blitz, revs his engine. “Zero to sixty! I never, ever stop!” Ready, set, VROOM!',
  'Zinnia zooms out in front, past the barn and over the bridge. Zoom, zoom, zoom! She is as quick as a wink.',
  'Past the cows she goes. “Beep!” says Zinnia, even in a race. “Moo!” say the cows, who know her well.',
  'Then, round the bend, Zinnia sees Mrs. Puddleford the turtle, right in the middle of the road, walking slowly to her pond.',
  'Screech! Zinnia stops. {name} hops out and holds up a hand. “STOP!” Blitz roars up and stops just in time. “Hey!”',
  'Step… by… step. Mrs. Puddleford crosses, slow and steady. One by one, all the other cars zoom past. Vroom, vroom, vroom.',
  'Now Zinnia’s engine is cold. Cough, cough. It won’t start! But the cows she always says hello to lean in and push. Moo-heave! Vroom!',
  'Zinnia crosses the finish line last of all. Blitz gets the shiny gold cup. Everybody is very quiet.',
  'Then the watchers get a vote for Best Racer. The cows, the ducks, the farmer and the scarecrow all shout, “Zinnia!”',
  'The next morning, Blitz drives up slowly. “Can I come in the slow lane?” A cow looks at him. “Moo.” “Beep,” says Blitz, very quietly.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Zinnia is a little red race car, number seven, and the fastest car on Poppyfield Lane. But Zinnia loves the slow lane best. Every morning she putters past the farm. “Beep!” says Zinnia. “Moo!” say the cows.',
  'She stops to sniff the poppies. She beeps hello to every duck, every sheep and the scarecrow. So Zinnia is late for absolutely everything. {name} is her pit crew, and wipes the bugs off her windshield.',
  'Race day! The big silver racer, Blitz, revs his engine and counts his own speed out loud. “Zero to sixty in three seconds! I never, ever stop!” The flag goes up. Ready, set, VROOM!',
  'Zinnia zooms out in front, past the red barn and over the wooden bridge. Zoom, zoom, zoom! When she wants to, Zinnia is as quick as a wink. The crowd cheers. Blitz is right behind her.',
  'Past the cows she goes. “Beep!” says Zinnia, even in the middle of a race, because she always does. “Moo!” say the cows, who know her very well. Blitz doesn’t say hello to anybody.',
  'Then, round the bend, Zinnia sees Mrs. Puddleford the turtle, right in the middle of the road, walking very slowly to her pond. And Blitz is coming round the bend, fast!',
  'Screech! Zinnia stops. {name} hops out, stands beside the turtle and holds up a hand, nice and big. “STOP!” Blitz roars up and squeals to a stop just in time. “Hey! I never stop!”',
  'Step… by… step. Mrs. Puddleford crosses, slow and steady, and {name} walks beside her all the way. One by one, all the other racers zoom past. Vroom, vroom, vroom, vroom.',
  'Now Zinnia’s engine has gone cold. Cough, cough, splutter. It won’t start! But the cows she always says hello to wander over, lean in and push. Moo-heave! Moo-heave! Vroom! She’s going again.',
  'Zinnia crosses the finish line last of all, with a daisy stuck to her bumper. Blitz gets the shiny gold cup. He holds it up high. Then everybody goes very, very quiet.',
  'Because at the Poppyfield race, the watchers get a vote for Best Racer. The cows, the ducks, the farmer, the sheep and even the scarecrow all shout together, “ZINNIA!” The cup is full of flowers.',
  'The next morning, Blitz drives up very slowly. “Can I come in the slow lane with you?” he asks. A cow leans over the fence and looks at him. “Moo.” “Beep,” says Blitz, very quietly. It’s his first hello.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Zinnia is a little red race car, number seven, and the fastest car on all of Poppyfield Lane. But Zinnia loves the slow lane best. Every morning she putters past the farm with her windows down. “Beep!” says Zinnia. “Moo!” say the cows.',
  'She stops to sniff the poppies. She beeps hello to every duck, every sheep and the wobbly scarecrow. So Zinnia is late for absolutely everything, even breakfast. {name} is her pit crew, and wipes the bugs off her windshield.',
  'Race day! The big silver racer, Blitz, revs his engine and counts his own speed out loud, as usual. “Zero to sixty in three seconds! I never, ever stop!” The checkered flag goes up. Ready, set, VROOM!',
  'Zinnia zooms out in front, past the red barn and over the rattly wooden bridge. Zoom, zoom, zoom! When she wants to, Zinnia is as quick as a wink. The crowd cheers and waves. Blitz is right behind her bumper.',
  'Past the cows she goes. “Beep!” says Zinnia, even in the middle of a race, because she always, always does. “Moo!” say the cows, who know her very well. Blitz doesn’t say hello to anybody. He’s much too busy.',
  'Then, round the bend, Zinnia sees Mrs. Puddleford the turtle, right in the middle of the road, walking very slowly to her pond, as she does every single Tuesday. And Blitz is coming round the bend, fast!',
  'Screech! Zinnia stops. {name} hops out, stands beside the turtle and holds up a hand, nice and big. “STOP!” Blitz roars up and squeals to a stop just in time, smoking a little. “Hey! I never stop!”',
  'Step… by… step. Mrs. Puddleford crosses, slow and steady, and {name} walks beside her the whole way, counting each step. One by one, all the other racers zoom past. Vroom, vroom, vroom, vroom.',
  'Now Zinnia’s engine has gone cold. Cough, cough, splutter. It won’t start! But the cows she always says hello to wander over from the field, lean in and push. Moo-heave! Moo-heave! Vroom! She’s going again.',
  'Zinnia crosses the finish line last of all, with a daisy stuck to her bumper and a cow still jogging behind. Blitz gets the shiny gold cup. He holds it up high. Then everybody goes very, very quiet.',
  'Because at the Poppyfield race, the watchers get a vote for Best Racer. The cows, the ducks, the farmer, the sheep and even the scarecrow all shout together, “ZINNIA!” The Best Racer cup is full of poppies.',
  'The next morning, Blitz drives up very slowly. “Can I come in the slow lane with you?” he asks, a bit shy. A cow leans over the fence and looks at him. “Moo.” “Beep,” says Blitz, very quietly. It’s his first hello.',
];

/** Ages 8-9 challenging. */
const step6: PageTexts = [
  'Zinnia is a little red race car, number seven, and the fastest car on all of Poppyfield Lane. But Zinnia loves the slow lane best. Every morning she putters past the farm with her windows down, humming. “Beep!” says Zinnia. “Moo!” say the cows, every single time.',
  'She stops to sniff the poppies. She beeps hello to every duck, every sheep and the wobbly scarecrow, whose name is Clarence. So Zinnia is late for absolutely everything, even breakfast. {name} is her pit crew, and wipes the squashed bugs off her windshield.',
  'Race day! The big silver racer, Blitz, revs his engine and counts his own speed out loud, as usual. “Zero to sixty in three seconds! I never, ever, EVER stop!” Nobody asked. The checkered flag goes up. Ready, set, VROOM!',
  'Zinnia zooms out in front, past the red barn and over the rattly wooden bridge. Zoom, zoom, zoom! When she wants to, Zinnia is as quick as a wink. The crowd cheers and waves little flags. Blitz is right behind her bumper, grumbling.',
  'Past the cows she goes. “Beep!” says Zinnia, even in the middle of a race, because she always, always does. “Moo!” say the cows, who know her very well. Blitz doesn’t say hello to anybody. He has never even noticed there are cows.',
  'Then, round the bend, Zinnia sees Mrs. Puddleford the turtle, right in the middle of the road, walking very slowly to her pond, just as she does every single Tuesday. Zinnia knows that, of course. And Blitz is coming round the bend, fast!',
  'Screech! Zinnia stops. {name} hops out, stands beside the turtle and holds up a hand, nice and big. “STOP!” Blitz roars up and squeals to a stop just in time, his tires smoking a little. “Hey! I never stop!” he says. But he has.',
  'Step… by… step. Mrs. Puddleford crosses, slow and steady, and {name} walks beside her the whole way, counting each step out loud. Forty-two steps. One by one, all the other racers zoom past. Vroom, vroom, vroom, vroom. Zinnia doesn’t mind.',
  'Now Zinnia’s engine has gone cold. Cough, cough, splutter. It won’t start! But the cows she always says hello to wander over from the field, lean their big heads in and push. Moo-heave! Moo-heave! Vroom! She’s going again, and they’re cheering.',
  'Zinnia crosses the finish line last of all, with a daisy stuck to her bumper and one cow still jogging cheerfully behind. Blitz gets the shiny gold cup. He holds it up high and beeps for himself. Then everybody goes very, very quiet.',
  'Because at the Poppyfield race, the watchers get a vote for Best Racer. The cows, the ducks, the farmer, the sheep and even Clarence the scarecrow all shout together, “ZINNIA!” The Best Racer cup is full to the brim with poppies.',
  'The next morning, Blitz drives up very slowly. “Can I come in the slow lane with you?” he asks, a little bit shy. A cow leans over the fence and looks at him for a long time. “Moo.” “Beep,” says Blitz, very quietly. It’s his first hello ever.',
];

export default {
  id: 'race-car-that-loved-the-slow-lane',
  title: 'The Race Car That Loved the Slow Lane',
  mood: 'daytime',
  genre: 'robots',
  voice: 'vehicle-friends',
  touches: ['vehicles-with-faces', 'slow-down'],
  blurb:
    'Zinnia is the fastest race car on Poppyfield Lane, but she’d rather sniff poppies and beep hello to the cows. In the big race, {name} helps her stop for a turtle, and the cows return the favor.',
  lesson: 'Slowing down to help is never a waste: friends you greet help you back.',
  artStyle:
    'Bright, chunky country-road picture-book art in thick gouache with soft pencil lines, like a classic farm-and-truck book: rolling green hills, a red barn, a rattly wooden bridge, fields of red poppies and daisies, black-and-white cows leaning over a fence, ducks, sheep and a wobbly scarecrow in a patched hat. Zinnia is a small, round, cherry-red race car with a big white number seven, headlight eyes and a friendly grille smile; Blitz is a long, shiny silver racer with a pointy nose and a slightly sulky face. Mrs. Puddleford is a small olive-green turtle with a mossy shell. The child wears pit-crew overalls and carries a sponge. Warm, gentle and cheerful, nothing scary.',
  scenes: [
    'Zinnia puttering past the farm, beeping at cows leaning over the fence.',
    'Zinnia sniffing poppies; the child wiping her windshield with a sponge.',
    'The starting line: Blitz revving, the checkered flag going up.',
    'Zinnia zooming over a wooden bridge in the lead.',
    'Zinnia beeping hello to the cows mid-race.',
    'Mrs. Puddleford the turtle in the middle of the road round a bend.',
    'The child holding up a hand; Blitz screeching to a stop.',
    'The child walking beside the turtle as other racers zoom past.',
    'Cows pushing Zinnia to get her engine going again.',
    'Zinnia crossing the line last with a daisy on her bumper.',
    'The cows, ducks, farmer and scarecrow cheering; a cup full of poppies.',
    'Blitz shyly beeping at a cow over the fence.',
  ],
  text: {
    '2-3': { simple: step1, harder: step2, challenging: step3 },
    '4-5': { simple: step2, harder: step3, challenging: step4 },
    '6-7': { simple: step3, harder: step4, challenging: step5 },
    '8-9': { simple: step4, harder: step5, challenging: step6 },
  },
  choices: [
    {
      afterPage: 2,
      ask: 'What should {name} give Zinnia for race day?',
      options: [
        {
          icon: '🧽',
          label: 'A shiny polish',
          line: '{name} polishes Zinnia until she shines like a cherry.',
        },
        {
          icon: '🌼',
          label: 'A daisy sticker',
          line: '{name} sticks a daisy sticker on Zinnia’s door, for luck.',
        },
      ],
    },
    {
      afterPage: 7,
      ask: 'How should {name} help Mrs. Puddleford across?',
      options: [
        {
          icon: '🚶',
          label: 'Walk beside her',
          line: '“I’ll walk right beside you,” {name} tells the turtle.',
        },
        {
          icon: '🔢',
          label: 'Count her steps',
          line: '“Let’s count your steps together,” {name} tells the turtle.',
        },
      ],
    },
  ],
} satisfies StarterStory;
