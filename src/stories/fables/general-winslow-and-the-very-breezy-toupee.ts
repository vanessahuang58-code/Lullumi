import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Winslow. Cool as snow.',
  'Splat! Mice lose.',
  'Ta-ra, ta-RA!',
  'Big flags!',
  'Hello, {name}!',
  'Off flies Reginald!',
  'Ha ha! Cool as snow.',
  'Run, mice!',
  'THUNK! Stuck!',
  'Splat! Cool as snow.',
  '{name}: “Flags off!”',
  'Pop! Pop! Pop!',
  'Tiny doors!',
  'Surprise, weasels!',
  'Cocoa for all!',
  'Cool, cool, cool as snow.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Winslow is a mouse. He has no hair, so he wears a fluffy wig. He’s always calm. “Cool as snow,” he says.',
  'Every winter, the mice and the weasels have a snowball fight. The weasels always win. Splat!',
  'This time, the mice pick three generals. A general is a leader. There’s Winslow. There’s Jitterella. There’s Pomeroy, who hums “Ta-ra, ta-RA!”',
  '“Leaders should be easy to see!” says Pomeroy. So they each put a tall flag on their back.',
  '{name} comes to make snowballs for the mice. “Hurry!” says Jitterella. “We have lots of time,” says Winslow.',
  'Here we go! WHOOSH! The wind blows off Winslow’s wig. It lands right on a weasel’s nose!',
  'The weasels laugh and laugh. Is Winslow sad? No! He laughs too. “Cool as snow,” he says.',
  '“Ta-ra, ta-RA!” says Pomeroy. Oops! Now the weasels know where they are! “Run to the fort!” says Jitterella.',
  'The fort has one tiny door. The mice run in. But the three leaders have big flags on. THUNK! THUNK! THUNK!',
  'They’re stuck in the door! Splat, splat! Snowballs hit them from behind. Winslow just smiles. “Cool as snow.”',
  '“Your flags are too big for the door!” says {name}. “Take them off!” “Never!” says Pomeroy. He wants to look important.',
  'Winslow takes off his flag. Pop! He’s in! Pop! Jitterella is in too. Then Pomeroy takes his off. Pop!',
  '“Mice are so small,” says {name}. “You can go where weasels can’t!” So they dig a tunnel under the snow.',
  'The mice pop up all around the weasels! “Surprise!” The weasels didn’t see them coming!',
  'Nobody loses this time. The mice and the weasels are the same! They all drink cocoa together.',
  '“It’s good to laugh when silly things happen,” says Winslow. {name} says it with him. “Cool, cool, cool as snow!”',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Winslow Wintergreen is the calmest mouse on Frostpeak. He is bald, so he wears a fluffy toupee called Reginald.',
  'Every winter the mice lose the Great Snowball Showdown. Splat! Winslow wipes his whiskers. “Cool, cool, cool as snow.”',
  'The mice choose three generals: calm Winslow, twitchy Jitterella, and Pomeroy, who hums his own trumpet tune. “Ta-ra, ta-RA!”',
  '“Generals must be SEEN!” says Pomeroy. So each one gets a tall flag on a pole, strapped to their back.',
  '{name} comes to be the snowball maker. “Plenty of time,” says Winslow, pouring cocoa. “Four minutes!” squeaks Jitterella.',
  'The game begins! An icy gust lifts Reginald off Winslow’s head and drops him on the weasel captain’s nose.',
  'The weasels howl with laughter. Winslow pats his shiny head and laughs too. “Cool, cool, cool as snow.”',
  '“Ta-ra, ta-RA!” Pomeroy’s tune gives them away. The weasels charge with snowballs. “Retreat!” squeaks Jitterella. “Into the fort!”',
  'The fort has one small round door. The other mice zip through. Then THUNK! THUNK! THUNK! Three flags jam it.',
  'Splat! Snowballs bounce off three stuck bottoms. Pomeroy wails. Winslow just smiles. “Cool, cool, cool as snow.”',
  'Because Winslow stays calm, {name} can think. “Your flags are too wide for the door! Take them off!” “Never!” cries Pomeroy.',
  'Winslow unbuckles his flag and pops through. Jitterella pops through. At last Pomeroy grumbles, “Hmph,” and tumbles into the cocoa.',
  '“I was so busy looking important, I forgot to be useful,” sighs Pomeroy. {name} asks, “What are mice good at?”',
  'Squeezing through tiny places! Mice tunnel under the snow and pop up everywhere. “Surprise!” The weasels gasp.',
  'It’s a draw! Everyone shares cocoa and toasts marshmallows on the banner poles. Reginald becomes a cosy bird’s nest.',
  '“Show-off things can get you stuck,” says Winslow, “and laughing at yourself keeps you warm.” Everyone says, “Cool, cool, cool as snow.”',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'High on Frostpeak, under three tiny moons, lives Winslow Wintergreen, the calmest mouse around. His head is bald as a pebble, so he wears a fluffy thistledown toupee called Reginald.',
  'Every winter, the mice play the weasels in the Great Snowball Showdown, and every winter the mice lose. Splat! Splat! Winslow wipes his whiskers. “Cool, cool, cool as snow.”',
  '“We need generals!” the mice grumble. So they choose three: calm Winslow, twitchy Major Jitterella with her nine maps, and Brigadier Pomeroy, who hums his own trumpet tune. “Ta-ra, ta-RA!”',
  '“Generals must be SEEN,” says Pomeroy. So each general gets a tall banner pole strapped to their back, with a flag on top. Pomeroy’s is tallest. Winslow’s wobbles. “Cool as snow.”',
  'Then {name} arrives, wrapped up warm, to be the official snowball maker. Winslow’s flag is still blank. “Plenty of time,” he says, pouring cocoa. “Four minutes!” squeaks Jitterella.',
  'The Showdown begins! Then an icy gust swoops down the mountain, lifts Reginald off Winslow’s head and drops him, flump, on the nose of Slinka Snowbody, the weasel captain.',
  'The weasels howl with laughter. Pomeroy gasps. But Winslow pats his shiny head and chuckles. “That fluff ran away from a dandelion first. Why would it stay with me?” “Cool, cool, cool as snow.”',
  'Then Pomeroy forgets himself. “Ta-ra, ta-RA!” The weasels hear him and charge with armfuls of snowballs. “Retreat!” squeaks Jitterella, waving map number seven. “Everybody into the snow fort!”',
  'The snow fort has one small round door. The other mice zip through, easy as anything. Then THUNK! Pomeroy’s banner pole jams across it. THUNK! Jitterella. THUNK! Winslow. All three, stuck.',
  'Splat! Splat! Soft snowballs bounce off three stuck bottoms. “Catastrophe!” wails Pomeroy. “Not on my maps!” wails Jitterella. Winslow just smiles at the moons. “Cool, cool, cool as snow.”',
  'Because Winslow is so calm, {name} can think. “Your flags are the problem! They’re too wide for the door. Take them off!” “Never!” cries Pomeroy. “Then nobody will know I’m important!”',
  'Winslow unbuckles his banner. “A general isn’t a flag, old chap,” he says, and pops through. Jitterella pops through too. Pomeroy waits for one more splat, then grumbles, “Hmph,” and tumbles in, right into the cocoa pot.',
  'Pomeroy drips cocoa and sighs. “I was so busy looking important, I forgot to be useful.” {name} has an idea. “What are mice best at?” “Squeezing through tiny places,” says Winslow.',
  'Round two! No banners, just mice. They scurry through secret tunnels under the snow. Pomeroy hums a soft “Ta-ra, ta-RA,” and fifty mice pop up everywhere at once. “Where did they all come from?” gasps Slinka.',
  'For the first time ever, the Showdown is a draw. Everyone shares cocoa and toasts marshmallows on the old banner poles. Slinka hands back Reginald, but Winslow tucks him into a chilly bird’s nest instead.',
  '“Show-off things can get you stuck,” says Winslow, his bald head shining under three moons, “and a good laugh at yourself keeps you warm.” {name} sips cocoa, and everyone says, “Cool, cool, cool as snow.”',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'High on Frostpeak, under three tiny moons, lives Winslow Wintergreen, the calmest mouse in Burrow Row. His head is bald as a pebble, so he wears a fluffy thistledown toupee called Reginald.',
  'Every winter, the mice play the weasels in the Great Snowball Showdown, and every winter the mice lose. Weasels grow white coats in winter, so they vanish against the snow. Splat! Winslow wipes his whiskers. “Cool, cool, cool as snow.”',
  '“We need generals!” the mice grumble. So they choose three: calm Winslow, twitchy Major Jitterella Twitchett with her nine maps, and Brigadier Pomeroy Crumblecheek, who hums his own trumpet tune wherever he goes. “Ta-ra, ta-RA!”',
  '“Generals must be SEEN,” announces Pomeroy, polishing a medal shaped like a cheese. So each general gets a tall banner pole strapped to their back, with a flag on top. Pomeroy’s is tallest, with tassels. Winslow’s wobbles. “Cool as snow.”',
  'Then {name} arrives, wrapped up warm, to be the official snowball maker. Winslow’s flag is still blank. “Plenty of time,” says Winslow, pouring {name} a cocoa. “Four minutes!” squeaks Jitterella.',
  'The Showdown begins! Mice charge out, flags flapping. Then an icy gust swoops down the mountain, lifts Reginald off Winslow’s head and drops him, flump, on the nose of Slinka Snowbody, captain of the weasels.',
  'Everyone freezes. The weasels howl with laughter. Pomeroy gasps, “Disgraceful!” But Winslow pats his shiny head and chuckles. “That fluff ran away from a dandelion first. Why would it stay with me?” “Cool, cool, cool as snow.”',
  'Then Pomeroy forgets himself. “Ta-ra, ta-RA!” The weasels hear exactly where the generals are and charge with armfuls of snowballs. “Retreat!” squeaks Jitterella, flapping map number seven. “Plan B! Everybody into the snow fort!”',
  'The snow fort has one small round door. The other mice zip through it, easy as anything. Then Pomeroy dives. THUNK! His banner pole jams across the doorway. Jitterella dives. THUNK! Winslow dives. THUNK! Three generals, stuck tight.',
  'Splat! Splat! Soft snowballs bounce off three stuck mouse bottoms. “Catastrophe!” wails Pomeroy. “This is not on any of my maps!” wails Jitterella. Winslow, squashed in the middle, just smiles at the moons. “Cool, cool, cool as snow.”',
  'Because Winslow stays so calm, {name} can think. {name} looks at the tiny door, then up at the wide flags. “Your banners are too big for the door! Take them off!” “Never!” cries Pomeroy. “Then nobody will know I’m important!”',
  'Winslow unbuckles his banner. “A general isn’t a flag, old chap,” he says, and pops through. Jitterella pops through too. Pomeroy holds on for one more splat. Then, with a grumpy “Hmph,” he unbuckles and tumbles in, straight into the cocoa pot.',
  'Pomeroy sits there, dripping cocoa, and sighs. “I was so busy looking important, I forgot to be useful.” {name} has an idea. “What are mice best at?” “Squeezing through tiny places,” says Winslow slowly. “Exactly,” says {name}.',
  'Round two! No banners this time, just mice. They scurry through secret tunnels under the snow. Pomeroy gives the signal, a soft “Ta-ra, ta-RA,” and fifty mice pop up everywhere at once.',
  'For the first time ever, the Great Snowball Showdown is a draw. Everybody, weasels too, shares cocoa by the fort, toasting marshmallows on the old banner poles. Slinka hands back Reginald, but Winslow tucks him into a chilly little bird’s nest instead.',
  '“Show-off things can get you stuck,” says Winslow, his bald head shining under three moons, “and a good laugh at yourself keeps you warm.” {name} sips cocoa, and everyone says, “Cool, cool, cool as snow.”',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'High on Frostpeak, under three tiny moons, lives Winslow Wintergreen, the calmest mouse in Burrow Row. His head is bald as a pebble, so he wears a fluffy thistledown toupee called Reginald. He sips pine-needle cocoa and says, “Cool, cool, cool as snow.”',
  'Every winter, the mice play the weasels in the Great Snowball Showdown, and every winter the mice lose. Weasels grow pure white coats in winter, so they vanish against the snow. Splat! Splat! Winslow wipes his whiskers. “Cool, cool, cool as snow.”',
  '“We need generals!” the mice grumble. “Important ones!” So they choose three: calm Winslow, twitchy Major Jitterella Twitchett with her nine maps, and Brigadier Pomeroy Crumblecheek, who hums his own trumpet fanfare wherever he goes. “Ta-ra, ta-RA!”',
  '“Generals must be SEEN,” announces Pomeroy, polishing a medal shaped like a wedge of cheese. So each general gets a tall banner pole strapped to their back, with a flag flapping on top. Pomeroy’s is tallest, with tassels. Winslow’s wobbles. “Cool as snow.”',
  'Then {name} arrives, wrapped up warm, to be the official snowball maker. Winslow’s flag is still blank. “Plenty of time,” says Winslow, pouring {name} a cocoa. “The Showdown starts in four minutes!” squeaks Jitterella. “I have a chart!”',
  'The Showdown begins! Mice charge out, flags flapping. Then an icy gust swoops down the mountain, lifts Reginald clean off Winslow’s head, flutters him over the snowfield and drops him, flump, on the nose of Slinka Snowbody, captain of the weasels.',
  'Everyone freezes. The weasels howl with laughter. Pomeroy gasps, “Disgraceful!” But Winslow pats his shiny head and chuckles. “That fluff already ran away from a dandelion. Why would it stay with me?” Then he says, “Cool, cool, cool as snow.”',
  'Then Pomeroy forgets himself. “Ta-ra, ta-RA!” Now the weasels know exactly where the generals are, and they charge with armfuls of snowballs. “Retreat!” squeaks Jitterella, flapping map number seven. “Plan B! Everybody into the snow fort, quick!”',
  'The snow fort has one small round door. The plain mice zip through it, easy as anything. Then Pomeroy dives. THUNK! His banner pole jams across the doorway. Jitterella dives after him. THUNK! Then Winslow. THUNK! Three generals, stuck tight, flags waggling.',
  'Splat! Splat! Soft snowballs bounce off three stuck mouse bottoms. “This is a catastrophe!” wails Pomeroy. “This is not on any of my maps!” wails Jitterella. Winslow, squashed in the middle, just smiles up at the moons. “Cool, cool, cool as snow.”',
  'Because Winslow is so calm, {name} can think. {name} looks at the tiny door, then up at the great wide flags. “Your banners are the problem! They’re too big for the door. Take them off!” “Never!” cries Pomeroy. “Then nobody will know I’m important!”',
  'Winslow unbuckles his banner. “A general isn’t a flag, old chap,” he says, and pops through. Jitterella unbuckles hers and pops through too. Pomeroy holds on for one more snowball. Splat. Then, with a grumpy “Hmph,” he unbuckles and tumbles in, straight into the cocoa pot.',
  'Pomeroy sits there, dripping cocoa, and sighs. “I was so busy looking important, I forgot to be useful.” {name} has an idea. “What are mice best at?” “Squeezing through tiny places,” says Winslow, slowly, the way he does everything. “Exactly,” says {name}.',
  'Round two! No banners this time, just mice. They scurry through secret tunnels under the snow. Pomeroy gives the signal, a soft and very proud “Ta-ra, ta-RA,” and fifty mice pop up everywhere at once.',
  'For the first time ever, the Great Snowball Showdown is a draw. Everybody, weasels too, shares cocoa by the fort, toasting marshmallows on the old banner poles. Slinka hands back Reginald, but Winslow tucks him into a chilly little bird’s nest instead. “He was never really mine.”',
  '“Show-off things can get you stuck,” says Winslow, his bald head shining under three moons, “and a good laugh at yourself keeps you warm.” Pomeroy hums the quietest fanfare in the world. {name} sips cocoa, and everyone says, “Cool, cool, cool as snow.”',
];

export default {
  id: 'general-winslow-and-the-very-breezy-toupee',
  title: 'General Winslow and the Very Breezy Toupee',
  mood: 'daytime',
  genre: 'fablesYourself',
  voice: 'cool-and-calm',
  touches: ['shout-along', 'grumpy-heart', 'oops-to-wow'],
  source: {
    tale: 'The Mice and the Weasels + The Bald Knight',
    origin: "Aesop's Fables (two fables woven together)",
  },
  blurb:
    'The mice of Frostpeak keep losing the Great Snowball Showdown, so they pick three generals with enormous banner poles. Then the wind steals General Winslow’s thistledown toupee, the poles meet a very small door, and {name} spots what mice are actually good at. Cool, cool, cool as snow.',
  lesson: 'Show-off things can get you stuck, and it’s okay to laugh at yourself.',
  artStyle:
    'Chunky linocut-style prints with soft chalk pastel colour rubbed over the top, on speckled grey-blue paper, like a wintry print shop: bold black outlines, visible carving marks, snow drawn as white chalk dots. Palette of ice blue, pine green, cocoa brown, cranberry red and creamy white, with three tiny pale moons always hanging in the sky above Frostpeak, a round snowy mountain with little burrow doors and a snow fort that has one small round doorway. Winslow Wintergreen is an old grey mouse with a completely bald, shiny pink head, droopy white whiskers, half-closed relaxed eyes and a long cranberry-red knitted waistcoat; on his head sits Reginald, a puffy white thistledown toupee like a dandelion clock, until page 6, after which his head shines bare. He always holds a chipped green cocoa mug that steams. Major Jitterella Twitchett is a skinny tan mouse with huge jittery ears, a satchel bursting with rolled-up maps and a pencil-drawn chart she waves about. Brigadier Pomeroy Crumblecheek is a round, puffed-out brown mouse with a bristly ginger moustache, a chest of tiny medals (one shaped like a cheese wedge) and cheeks that inflate when he hums his fanfare. Each general wears a tall pine-twig banner pole strapped to the back: Pomeroy’s the tallest, with gold tassels; Jitterella’s covered in arrows; Winslow’s leaning and wobbly. Slinka Snowbody is a long, bendy, pure-white winter weasel with a black tail tip and a cheeky grin, leading a team of white weasels who are nearly invisible against the snow except for their black tail tips and eyes. No one is ever hurt: snowballs burst into soft puffs.',
  scenes: [
    'Frostpeak under three tiny moons: Winslow outside his burrow in a red waistcoat with the white puffball toupee Reginald on his head, sipping from a steaming green mug, eyes half closed.',
    'A snowy field where only black tail tips and eyes show the white weasels; the mice splattered with snow; Winslow calmly wiping his whiskers.',
    'The mice voting by holding up acorns; Jitterella with maps spilling from her satchel; Pomeroy puffing his cheeks to hum, a little musical note above him.',
    'The three generals with tall banner poles strapped on: Pomeroy’s towering with gold tassels, Jitterella’s covered in arrows, Winslow’s leaning like a tired tree.',
    'The child, bundled in a hat and mittens, beside a neat pyramid of snowballs, taking a cocoa from Winslow; Jitterella in the background frantically pointing at a chart.',
    'A gust lifting Reginald off Winslow’s head; the toupee drifting over the field like a dandelion seed and landing on Slinka’s nose, Slinka cross-eyed.',
    'Everyone frozen mid-throw, weasels rolling with laughter, Pomeroy aghast, Winslow patting his shiny bald head and laughing hardest of all.',
    'Pomeroy humming with his cheeks puffed, a big “Da-da-DAAA!” in the air; white weasels turning toward the sound with armfuls of snowballs; Jitterella waving a map.',
    'The snow fort’s small round door with three banner poles jammed across it like a gate: three generals stuck, bottoms out, flags waggling; plain mice peeking from inside.',
    'Soft snowballs bursting into puffs on three stuck bottoms; Pomeroy and Jitterella wailing; Winslow serene, looking up at the three moons.',
    'Close-up of the child pointing from the tiny door to the wide banners; Pomeroy clinging to his tasselled pole with an outraged face.',
    'Winslow unbuckling and popping through; Jitterella following; Pomeroy tumbling in headfirst and landing in a big cocoa pot with a brown splash.',
    'Inside the cosy fort, Pomeroy sitting in the cocoa pot with a cocoa moustache over his ginger one; the child and Winslow leaning over a map of tiny tunnels.',
    'A cutaway of the snowfield showing tunnels underneath; fifty mice popping out of little holes around baffled white weasels; Pomeroy humming the signal.',
    'Mice and weasels together round a small fire, marshmallows on the old banner poles; Winslow placing Reginald gently into a bird’s nest as a fluffy lining, a small bird delighted.',
    'Evening glow on Frostpeak: Winslow’s bald head shining under the three moons, everyone with cocoa mugs raised, Pomeroy humming very softly, the child singing along.',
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
      ask: 'What should {name} paint on General Winslow’s flag: a steaming cocoa mug, or a big snowflake?',
      options: [
        {
          icon: '☕',
          label: 'A cocoa mug',
          line: '{name} paints a steaming cocoa mug on the flag. Perfect!',
        },
        {
          icon: '❄️',
          label: 'A snowflake',
          line: '{name} paints a big snowflake on the flag. Perfect!',
        },
      ],
    },
    {
      afterPage: 13,
      ask: 'Where should {name} and the mice dig their secret tunnel: under the weasels’ snowman, or under their sledge?',
      options: [
        {
          icon: '⛄',
          label: 'Under the snowman',
          line: 'So the mice dig a secret tunnel right under the weasels’ snowman.',
        },
        {
          icon: '🛷',
          label: 'Under the sledge',
          line: 'So the mice dig a secret tunnel right under the weasels’ sledge.',
        },
      ],
    },
  ],
} satisfies StarterStory;
