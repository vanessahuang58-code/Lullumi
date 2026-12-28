import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Hard hat on, {name}! Pencil?',
  'Scraaape! Hi, worm!',
  'The cab spins round!',
  'Down first. Then up!',
  'Rumble! Push, Boris!',
  'Wide tracks. No sinking!',
  'A map of a building!',
  'Up, up, Tallulah!',
  'Heavy back. No tipping!',
  'Arm out! Stop, Tallulah!',
  'Beep, beep, beep!',
  'Lunch! Who does what?',
  'Spin, Pepita, spin!',
  'Press! Glooop!',
  'First brick. Tap, tap.',
  'Cover the crack! Tap!',
  'Next: walls! Windows! Roof!',
  'Pencil! Behind your ear!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Today {name} goes to see some big machines. Marisol builds things here. She gives {name} a hard hat. “Now, where’s my pencil?” she says.',
  'This is Dolores. She’s a digger! How does she dig? She bends her long arm. Scraaape! Up comes some dirt. And a very surprised worm!',
  'How can her arm be so strong? It has tubes full of oil. The oil pushes the arm out and back.',
  '“Why do we need a big hole?” asks {name}. “We’re making a building,” says Marisol. “A building needs strong feet under the ground. So first we dig down. Then we build up!”',
  'This is Boris. He’s a bulldozer! He pushes the dirt. But he doesn’t have round wheels. He has long, wide tracks. Why?',
  'Boris is very heavy, and the ground is muddy. His wide tracks keep him on top of the mud, so he won’t sink!',
  '“How do you know where everything goes?” asks {name}. Marisol opens a big paper. It’s a plan! It’s a drawing of the building. It shows the doors, the walls and the windows.',
  'This is Tallulah. She’s a very tall crane! She lifts heavy things way up high. Why doesn’t she fall over?',
  'She has big, heavy blocks on her other side. It works like a seesaw. Both sides are heavy, so she stays up!',
  'Tallulah’s driver sits way up high. It’s too loud to hear anyone! So a helper on the ground talks with hands. One arm out, hand down. That means stop! {name} does it too.',
  'Beep, beep, beep! What’s that? Boris is backing up. The beeps tell everyone to get out of the way.',
  'It’s lunchtime! {name} meets the builders. One builder makes things from wood. One puts in the pipes for water. One puts in the wires for lights. They all work together!',
  'This is Pepita. She mixes concrete. It’s like thick mud that dries as hard as a rock! She keeps spinning, so it stays soft.',
  'Now {name} gets to push the big green button! Glooop! Out comes all the gray concrete!',
  'Marisol puts down some sticky stuff to hold the bricks. Then {name} puts down the very first brick! Tap, tap. Soon there’s a long row of them.',
  'Now for the next row! {name} wants to put a brick right on top of another one. “Not there,” says Marisol. “Put it over the crack between two bricks. Then the bricks hold on to each other. The wall is strong!”',
  '“What comes next?” asks {name}. “First the walls,” says Marisol. “Then the windows. Then the roof, to keep out the rain. And at the very end, lots and lots of shelves!”',
  '“This will be a new library!” says Marisol. “But where’s my pencil?” {name} laughs. It’s behind her ear!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Field trip day! Marisol the builder gives {name} a hard hat and a clipboard, then pats every pocket. “Has anyone seen my pencil?”',
  'QUESTION ONE: How does an excavator dig? Dolores bends her long arm. Scraaape! Up comes dirt and one very surprised worm.',
  'ANSWER: Strong tubes full of oil push her arm in and out, like big metal muscles. And her cab can spin all the way around!',
  '“Why dig a hole if you want to build something tall?” asks {name}. “Good one!” says Marisol. “A building needs strong feet under the ground, so it won’t sink or tip. First we go down. Then we go up!”',
  'QUESTION TWO: Why does a bulldozer have long, flat tracks, not wheels? Boris the bulldozer pushes a dirt hill through the mud. Rumble!',
  'ANSWER: Wide tracks spread his heavy weight out, like snowshoes, so he doesn’t sink into the mud.',
  '“How do you know where everything goes?” asks {name}. Marisol unrolls a big sheet of paper. It’s a plan, a drawing that works like a map. It shows every wall, door and window before they’re even there!',
  'QUESTION THREE: Why doesn’t a tall crane tip over? Tallulah the tower crane lifts a heavy bundle of steel beams, way up over the trees.',
  'ANSWER: Heavy concrete blocks on her back end balance the load, like a seesaw. Up, up, up go the beams!',
  'Tallulah’s driver sits so high up that nobody can hear a shout. So a helper on the ground uses hand signals. One arm straight out with the hand flat means STOP. {name} tries it too.',
  'BEEP, BEEP, BEEP! Boris is backing up. Machines beep in reverse, because the driver can’t see behind. So everyone knows to step away.',
  'TWEET! Lunch! {name} sits with the builders. Rosa is a carpenter, and she builds with wood. Sam is a plumber, and puts in the water pipes. Jun is an electrician, and puts in the wires for the lights.',
  'QUESTION FOUR: Why does the cement mixer spin? Pepita turns and turns, so her concrete stays soft and mixed. If she stopped, it would get hard as rock!',
  'Now {name} gets to press the big green button, with Marisol’s hand right beside. GLOOOP! Gray concrete pours out!',
  'Marisol spreads mortar, the sticky paste that holds bricks together, like frosting. {name} sets the very first brick down, and taps it straight. Tap, tap.',
  'QUESTION FIVE: Why don’t bricks sit in straight piles? ANSWER: Each brick sits on top of the crack between two others. That way they all hold on to each other, and the wall is strong.',
  '“What happens next?” asks {name}. “The walls go up,” says Marisol. “Then the floors, the windows, and a roof to keep out the rain. Last of all come the shelves. Hundreds of shelves!” Shelves? What for?',
  '“This will be our new library!” says Marisol. “Now, where’s my pencil?” {name} points. It was behind her ear all along!',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Field trip day! Marisol the builder gives {name} a yellow hard hat, an orange vest and a clipboard of questions. Then she pats every pocket. “Has anyone seen my pencil? I lose one every day.”',
  'QUESTION ONE: How does an excavator dig? Dolores the excavator bends her long arm, down, down, into the ground. Scraaape! Up comes a bucket of dirt and one very surprised worm.',
  'ANSWER: Her arm has three parts: the boom, the stick and the bucket. Strong tubes full of oil push them in and out. And her cab can spin all the way around!',
  '“Why dig down if you want to build up?” asks {name}. Marisol grins. “Good question! A building needs strong feet under the ground, so it won’t sink or lean.” First down, then up. {name} writes it on the clipboard.',
  'QUESTION TWO: Why does a bulldozer have tracks, not wheels? Boris the bulldozer pushes a whole hill of dirt with his big flat blade. Rumble, rumble!',
  'ANSWER: Wide tracks spread his heavy weight over lots of ground, like snowshoes in the snow. So Boris doesn’t sink into the squishy mud.',
  '“How does everybody know where to put things?” asks {name}. Marisol unrolls a big sheet of paper. It’s a plan, a kind of map for a building that isn’t there yet. Every machine and every builder follows the same plan.',
  'QUESTION THREE: Why doesn’t a tall crane tip over? Tallulah the tower crane reaches high above the site and lifts a bundle of steel beams.',
  'ANSWER: Heavy concrete blocks sit on the back end of her arm. They balance the load, like a seesaw. Up, up, up go the beams, steady as can be!',
  'Tallulah’s driver sits in a little cab, way up in the sky, and the site is too noisy for shouting. So a helper on the ground uses a radio and hand signals. One arm straight out, palm down, swinging back and forth, means STOP! {name} practices until Marisol says, “You’re hired.”',
  'BEEP, BEEP, BEEP! Boris is backing up. Big machines beep when they go in reverse, so everyone knows to step out of the way.',
  'TWEET! Lunchtime! {name} sits on a stack of planks with the builders and asks what everyone does. Rosa is a carpenter, so she works with wood. Sam is a plumber, and puts in the pipes that carry water. Jun is an electrician, and puts in the wires that carry power.',
  'QUESTION FOUR: Why does the cement mixer spin? Pepita turns and turns her big striped drum, so the concrete inside stays soft and mixed, not hard and lumpy.',
  'Now {name} gets to press the big green button, with Marisol’s hand right beside it. GLOOOP! Gray concrete pours down the chute into the ground.',
  'Marisol spreads sticky mortar like frosting on a cake. {name} sets the very first brick down on top, and taps it straight with a handle. Tap, tap.',
  'QUESTION FIVE: Why aren’t bricks stacked in straight piles? ANSWER: A straight pile can wobble and split. So each brick sits across the crack between the two bricks below. Try it with your blocks at home, both ways, and give each wall a gentle push.',
  '“What happens after today?” asks {name}. “It takes a lot of days,” says Marisol. “Up go the walls. Then the floors and the windows, and a roof to keep the rain out. Pipes and wires hide inside the walls. And last of all, shelves. Hundreds and hundreds of shelves!” {name} stops writing. Shelves?',
  '“This will be our new library!” says Marisol. “I should write today’s date… now where’s my pencil?” {name} points. It was tucked behind her ear the whole time! All four machines beep with laughter.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Field trip day! Marisol the builder gives {name} a yellow hard hat, an orange vest and a clipboard of questions. “Hats keep heads safe,” she says. Then she pats every pocket. “Has anyone seen my pencil? I lose one every single day.”',
  'QUESTION ONE: How does an excavator dig? Dolores the excavator bends her long arm, down, down, down, into the ground. Scraaape! Up comes a bucket full of dirt, pebbles and one very surprised worm.',
  'ANSWER: Her arm has three parts: the boom, the stick and the bucket. Strong tubes full of oil push them in and out, like muscles. And her cab can spin all the way around in a circle!',
  '“Why dig down if you want to build up?” asks {name}. Marisol grins. “Good question! A building needs strong feet under the ground, so it won’t sink or lean.” {name} peeks over the fence. The dirt has stripes, like a cake: dark soil on top, then sandy brown, then hard gray clay. First down, then up. {name} writes it on the clipboard.',
  'QUESTION TWO: Why does a bulldozer have tracks, not wheels? Boris the bulldozer pushes a whole hill of dirt with his big flat blade, smoothing the ground. Rumble, rumble!',
  'ANSWER: Wide tracks spread his heavy weight over lots of ground, like snowshoes in deep snow. So Boris can roll right over the squishy mud without sinking in.',
  '“How does everybody know where to put things?” asks {name}. Marisol unrolls a big sheet of paper. It’s a plan, a kind of map for a building that isn’t there yet. This line is a wall. This curve is a door swinging open. Every machine and every builder follows the same plan.',
  'QUESTION THREE: Why doesn’t a tall crane tip over? Tallulah the tower crane reaches high above the whole site, higher than the trees, and lifts a bundle of steel beams.',
  'ANSWER: Heavy concrete blocks sit on the short back end of her arm. They balance the load on the front, like a seesaw. Up, up, up go the beams, steady as can be!',
  'Tallulah’s driver sits in a little cab, way up in the sky, and the site is too noisy for shouting. So a helper on the ground uses a radio and hand signals. One arm straight out, palm down, swinging back and forth, means STOP! A finger pointing up and circling means LIFT. {name} practices until Marisol says, “You’re hired.”',
  'BEEP, BEEP, BEEP! Boris is backing up. Big machines beep when they go in reverse, because the driver can’t easily see behind. Everyone knows to step out of the way.',
  'TWEET! Lunchtime! {name} sits on a stack of planks with the builders and asks what everyone does. Rosa is a carpenter, so she works with wood. Sam is a plumber, and puts in the pipes that carry water. Jun is an electrician, and puts in the wires that carry power. “Nobody can build a building alone,” says Rosa.',
  'QUESTION FOUR: Why does the cement mixer spin? Pepita turns and turns her big striped drum, so the concrete inside stays soft and mixed. If it stopped, it could start to harden!',
  'Now {name} gets to press the big green button, with Marisol’s hand right beside it. GLOOOP! Gray concrete pours down the chute into the ground, to make a strong base.',
  'Marisol spreads sticky mortar like frosting on a cake. {name} sets the very first brick down on top, and taps it straight with the handle of a trowel. Tap, tap. Perfect.',
  'QUESTION FIVE: Why aren’t bricks stacked in straight piles? ANSWER: A straight pile can wobble and split. So each brick sits across the crack between the two bricks below. Then every brick helps to hold its neighbors. Try it with your blocks at home, both ways, and give each wall a gentle push.',
  '“What happens after today?” asks {name}. “It takes a lot of days,” says Marisol. “Up go the walls. Then the floors and the windows, and a roof to keep the rain out. Pipes and wires hide inside the walls. Then paint, and doors that don’t squeak. And last of all, shelves. Hundreds and hundreds of shelves!” {name} stops writing. Shelves?',
  '“This will be our new library!” says Marisol. “I must write down today’s date… now where is my pencil?” {name} points and grins. It was tucked behind her ear the whole time! Dolores, Boris, Tallulah and Pepita beep with laughter.',
];

/** Ages 8-9 challenging. */
const step6: PageTexts = [
  'Field trip day! Marisol the builder gives {name} a yellow hard hat, a bright orange vest, and a clipboard full of questions. “Hats keep heads safe,” she says. Then she pats every pocket, twice. “Has anyone seen my pencil? I lose one every single day.”',
  'QUESTION ONE: How does an excavator dig? Dolores the excavator bends her long, jointed arm, down, down, down, into the ground. Scraaape! Up comes a bucket full of dirt, pebbles and one surprised worm!',
  'ANSWER: Her arm has three parts: the boom, the stick and the bucket. Strong tubes full of oil push them in and out, working like muscles. And her cab can spin all the way around in a circle!',
  '“Why dig down if you want to build up?” asks {name}. Marisol grins. “Good question! A building needs strong feet under the ground, so it won’t sink or lean.” {name} peeks over the fence. The dirt has stripes, like a cake: dark soil on top, then sandy brown, then hard gray clay. First down, then up. {name} writes it on the clipboard, and draws the cake, too.',
  'QUESTION TWO: Why does a bulldozer have tracks, not wheels? Boris the bulldozer pushes a whole hill of dirt with his big flat blade, smoothing the ground until it is flat as a table. Rumble, rumble!',
  'ANSWER: Wide tracks spread his heavy weight over lots of ground, like snowshoes in deep snow. Wheels would press down in one small spot. So Boris can roll right over squishy mud without sinking in.',
  '“How does everybody know where to put things?” asks {name}. Marisol unrolls a big sheet of paper. It’s a plan, a kind of map for a building that isn’t there yet. This line is a wall. This curve is a door swinging open. Every machine and every builder follows the same plan. “If we didn’t,” says Marisol, “the bathroom might end up on the roof.”',
  'QUESTION THREE: Why doesn’t a tall crane tip over? Tallulah the tower crane reaches high above the whole site, higher than the tallest trees, and gently lifts a bundle of long steel beams.',
  'ANSWER: Heavy concrete blocks, called counterweights, sit on the short back end of her arm. They balance the load on the front, like a seesaw. Up, up, up go the beams, steady as can be!',
  'Tallulah’s driver sits in a little cab, way up in the sky, and the site is too noisy for shouting. So a helper on the ground uses a radio and hand signals. One arm straight out, palm down, swinging back and forth, means STOP! A finger pointing up and circling means LIFT. {name} practices until Marisol says, “You’re hired.” A pigeon on the fence stops, too, just to be safe.',
  'BEEP, BEEP, BEEP! Boris is backing up. Big machines beep when they go in reverse, because the driver can’t easily see what’s behind. Everyone on the site knows that sound means step out of the way.',
  'TWEET! Lunchtime! {name} sits on a stack of planks with the builders and asks what everyone does. Rosa is a carpenter, so she works with wood. Sam is a plumber, and puts in the pipes that carry water. Jun is an electrician, and puts in the wires that carry power. “Nobody can build a building alone,” says Rosa. “Nobody can eat this sandwich alone, either,” says Sam, and breaks it in two.',
  'QUESTION FOUR: Why does the cement mixer spin? Pepita turns and turns her big striped drum, so the concrete inside, made of cement, sand, small stones and water, stays soft and mixed. If it stopped, it could start to harden!',
  'Now {name} gets to press the big green button, with Marisol’s hand right beside it, just in case. GLOOOP! Gray concrete pours down the chute into a deep trench, to make a strong base called a foundation.',
  'Marisol spreads sticky mortar like frosting on a cake. {name} sets the very first brick down on top, checks the little bubble in the level, and taps the brick straight with the handle of a trowel. Tap, tap. Perfect.',
  'QUESTION FIVE: Why aren’t bricks stacked in straight piles? ANSWER: A straight pile can wobble and split. So each brick sits across the crack between the two bricks below. Then every brick helps to hold its neighbors. Try it with your blocks at home, both ways, and give each wall a gentle push. You’ll see which one Marisol would pick.',
  '“What happens after today?” asks {name}. “It takes a lot of days,” says Marisol. “Up go the walls. Then the floors and the windows, and a roof to keep the rain out. Pipes and wires hide inside the walls. Then paint, and doors that don’t squeak. And last of all, shelves. Hundreds and hundreds of shelves!” {name} stops writing. Shelves? What kind of building needs that many shelves?',
  '“This will be our new library!” says Marisol. “I must write down today’s date… now where is my pencil?” {name} points and grins. It was tucked behind her ear the whole time! Dolores, Boris, Tallulah and Pepita beep with laughter, and {name} writes one last question: “When can I borrow a book?”',
];

export default {
  id: 'excavator-field-trip',
  title: 'The Excavator Field Trip',
  mood: 'daytime',
  genre: 'learn',
  voice: 'curious-why',
  touches: ['ask-why', 'vehicles-with-faces'],
  blurb:
    'With a hard hat and a clipboard full of questions, {name} visits a building site with Marisol the builder, meets four friendly machines, presses the big green button and lays the first brick of a brand-new library.',
  lesson: 'Big things get built one question and one brick at a time.',
  artStyle:
    'Bold, dusty-bright crayon and gouache art with thick textured strokes, like a sunny afternoon on a real building site: rust-orange dirt, blue sky, chain-link fence with a FUTURE LIBRARY sign. The machines have soft friendly faces in their windows and grilles: Dolores, a yellow excavator with a long jointed arm; Boris, a sturdy orange bulldozer with wide tracks; Tallulah, a tall red tower crane with gray counterweight blocks; Pepita, a cement mixer with a turquoise-and-white striped drum. Marisol is a cheerful builder with a long dark braid under a white hard hat, a reflective vest, and a pencil tucked behind one ear that she never notices. Each question appears in a clipboard box with a checkmark. Palette: construction yellow, safety orange, sky blue and concrete gray.',
  scenes: [
    'Marisol handing {name} a hard hat, a vest and a clipboard.',
    'Dolores the excavator scooping a bucket of dirt.',
    'A diagram of the boom, stick and bucket; the cab spinning around.',
    'A deep, wide hole with striped layers of soil; Marisol and {name} looking in from behind a safety fence.',
    'Boris the bulldozer pushing a hill of dirt with his blade.',
    'Boris’s wide tracks rolling over squishy mud.',
    'Marisol unrolling a big blue-lined building plan on a table; {name} pointing at a tiny drawn door.',
    'Tallulah the tower crane lifting steel beams high in the sky.',
    'Counterweight blocks balancing the crane like a seesaw.',
    'A worker on the ground signaling to the crane with one arm stretched out, {name} copying the pose.',
    'Boris backing up with beep lines; everyone stepping aside.',
    'Builders sharing lunch on a stack of planks: a carpenter, a plumber and an electrician with their tools; {name} among them.',
    'Pepita the mixer turning her striped drum.',
    '{name} pressing the big green button; concrete pouring down the chute.',
    '{name} setting the first brick on mortar, tapping it straight.',
    'Rows of bricks in a zigzag overlapping pattern, {name} setting one across a crack.',
    'Marisol sketching in the air what comes next: floors, windows, a roof and tall shelves drawn in dotted lines around {name}.',
    'All four machines beeping hooray beside the FUTURE LIBRARY sign.',
  ],
  text: {
    '2-3': { simple: step1, harder: step2, challenging: step3 },
    '4-5': { simple: step2, harder: step3, challenging: step4 },
    '6-7': { simple: step3, harder: step4, challenging: step5 },
    '8-9': { simple: step4, harder: step5, challenging: step6 },
  },
  choices: [
    {
      afterPage: 1,
      ask: 'Marisol’s pencil is lost! Which one should {name} lend her: red or green?',
      options: [
        {
          icon: '🖍️',
          label: 'Red pencil',
          line: '{name} lends Marisol a red pencil and keeps one to write answers.',
        },
        {
          icon: '✏️',
          label: 'Green pencil',
          line: '{name} lends Marisol a green pencil and keeps one to write answers.',
        },
      ],
    },
    {
      afterPage: 14,
      ask: 'Which brick should {name} lay first: a red one or a speckled one?',
      options: [
        {
          icon: '🧱',
          label: 'A red brick',
          line: '{name} picks a bright red brick, warm from the sun.',
        },
        {
          icon: '🪨',
          label: 'A speckled brick',
          line: '{name} picks a speckled brick, rough and heavy.',
        },
      ],
    },
  ],
} satisfies StarterStory;
