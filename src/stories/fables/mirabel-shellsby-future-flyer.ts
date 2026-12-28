import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  '“Teach me to fly!”',
  '“Eat the seeds NOW!”',
  '“Later!” Splash.',
  '“Shell too heavy!”',
  '“Forty feathers!”',
  '“Please listen!”',
  'Green shoots. “Later!”',
  '“ONE ride. Hold tight!”',
  'Up, up! Wobble.',
  'Flap… BUMPF!',
  '“Ground is good.”',
  'A big net. “Later!”',
  '“HELP! Tangled!”',
  '“Mirabel!” says {name}.',
  'Slow… slow… free!',
  '“Sorry, Ploverly.”',
  '“Best untangler!”',
  'Goodnight, {name}.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  '{name} has a tortoise friend, Mirabel. She’s very good at getting knots out. But she wants to fly! She writes, “Dear Eagle, please teach me. Love, Mirabel.”',
  'Ploverly the bird puts up a note. “A lady is planting seeds. They’ll grow into string, and string makes nets. Eat the seeds NOW!”',
  'A net could catch them! But the little birds write back, “Later! We’re playing in the water.” Splash, splash!',
  'The eagle writes back. “Dear Mirabel, your shell is too heavy to fly. You should stay on the ground. From Skyhook.”',
  '“Dear Eagle, I put forty feathers on my shell! {name} counted them. Now can you teach me? Please? Love, Mirabel.”',
  'Ploverly writes to her too. “Please don’t try to fly! And please help me tell the little birds about the seeds.” Mirabel doesn’t listen.',
  'Now the seeds are tall plants. “Pull them up now!” writes Ploverly. The little birds write back, “Later!”',
  'At last, the eagle writes to Mirabel. “Fine. I’ll take you for ONE ride. We’ll go slowly. Hold on tight! Skyhook.”',
  'Up she goes! The eagle holds her, and they fly over the pond. It looks so small down there. Her tummy feels funny.',
  '“Now I’ll fly by myself!” She lets go. Flap, flap… BUMPF! Down she falls. She lands on some soft straw.',
  'She writes, “Dear Eagle, I’m not hurt. But my feathers all fell off. I think I should stay on the ground. Love, Mirabel.”',
  'The lady made string from the plants. Now she puts a big net over her garden. Her sign says, “Birds, stay away!” The little birds say, “Later!”',
  'The next day, there’s a new note. “HELP! The little birds are stuck in the net! They’re upside down! Ploverly.”',
  'The eagle’s feet are too big for those little knots. {name} has an idea. “Mirabel is good at knots!”',
  'Mirabel looks at the knots. She doesn’t rush. Slowly, slowly, she gets them all out, one by one. The birds are free!',
  '“Dear Ploverly, we’re sorry that we said later. Next time you tell us something, we’ll listen NOW! Love, the little birds.”',
  '“Dear Mirabel, you can’t fly. But you’re the best at knots! From Skyhook.” She writes back, “Thank you. I like the ground.”',
  'There’s one last note under the moon. “Goodnight, Mirabel. Goodnight, birds. Goodnight, {name}. Love, Ploverly.”',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Mirabel Shellsby, a small tortoise, untangles knots all day. But she dreams of flying. “Dear Eagle, please teach me to fly! Love, Mirabel.”',
  'Ploverly the swallow pins up a zigzag note: “Mrs Spindlewick is planting flax. Flax grows into string. String makes nets. Eat the seeds NOW!”',
  'The sparrows scribble back: “Later! Busy splashing. Love, the Peep Cousins.” Splash, splash, splash, splash.',
  'A big note blows down from the crag: “Dear Mirabel, tortoise shells are heavy. Tortoises are for the ground. Mind your heads! Skyhook.”',
  '“Dear Eagle, I have stuck forty feathers on my shell. {name} counted them. Please, please, please? Love, Mirabel, Future Flyer.”',
  'Ploverly writes to Mirabel too: “Please don’t try to fly. And please help me tell the sparrows about the flax!” But Mirabel is busy dreaming.',
  'The flax pops up, green and tall. “Pull it up now, while it’s small!” writes Ploverly. The Peep Cousins write back: “Later!”',
  'At last a note comes from the crag: “Fine. ONE ride. Low and slow. Hold on tight! Mind your heads! Skyhook.”',
  'Up goes Mirabel in the eagle’s big gentle talons, high over Pebblepond. The pond looks like a puddle. Her tummy goes wobbly.',
  '“Now I will fly!” Mirabel lets go and flaps her forty feathers. Flap, flap… flutter… BUMPF! She lands in a soft heap of flax straw.',
  '“Dear Eagle, I am not hurt. My feathers are all gone. I think tortoises really are for the ground. Love, Mirabel.”',
  'Mrs Spindlewick spins the flax into string and knots a big net over her peas. Her sign says: “Do not land!” The sparrows: “Later!”',
  'Next morning, Ploverly’s note is very zigzaggy: “HELP! The Peep Cousins landed on the net! They are tangled upside down!”',
  'Skyhook tries, but the knots are too small. “Too fiddly for talons!” Then {name} remembers. “Mirabel is the best untangler at Pebblepond!”',
  'Mirabel looks at the knots. She does not rush. Slowly, slowly, one by one, she untangles every sparrow. Free!',
  '“Dear Ploverly, sorry we said later. Next time you warn us, we will listen NOW. Love, the Peep Cousins (untangled).”',
  '“Dear Mirabel, not built for flying. Built for untangling! Best on the pond.” Mirabel writes back: “Thank you. I like the ground.”',
  'One last note is pinned up by moonlight: “Goodnight, everyone. Goodnight, Mirabel. Goodnight, {name}. Love, Ploverly (not in a hurry).”',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Mirabel Shellsby is a small, patient tortoise who untangles everybody’s knots at Pebblepond. She doesn’t think much of it. She dreams of flying. “Dear Eagle, please teach me to fly! Love, Mirabel.”',
  'Ploverly the swallow pins a zigzag note on the noticeboard: “EVERYONE! Mrs Spindlewick is planting flax. Flax grows into string. String makes nets. Eat the seeds NOW! Ploverly (in a hurry).”',
  'The sparrows scribble back in muddy pawprints and crayon: “Later! Busy splashing. Love, the Peep Cousins.” Splash, splash, splash, splash, splash.',
  'A big note blows down from the crag above the pond: “Dear Mirabel, tortoise shells are heavy. Tortoises are for the ground. Not a good plan! Mind your heads! Captain Skyhook, Sky Taxi.”',
  '“Dear Eagle, I have stuck forty feathers on my shell for practice. {name} counted them twice. Please, please, please? Love, Mirabel Shellsby, Future Flyer.”',
  'Ploverly writes to Mirabel too: “Please don’t try to fly, it isn’t safe. And please help me warn the sparrows about the flax!” But Mirabel is far too busy dreaming of clouds.',
  'The flax pops up in neat green rows. “Pull it up now, while it’s small and easy!” writes Ploverly, very underlined. The Peep Cousins write back: “Later! Love, the Peep Cousins.”',
  'At last a note comes down from the crag: “Fine. ONE ride. Low and slow. Hold on very tight, and do NOT let go. Mind your heads! Captain Skyhook.”',
  'Up goes Mirabel in the eagle’s big gentle talons, high over Pebblepond. The pond looks like a puddle. The trees look like broccoli. Her tummy goes wobbly, then wobblier.',
  '“Now I will fly!” Mirabel lets go and flaps her forty feathers as hard as she can. Flap, flap… flutter… flutter… BUMPF! She lands in a big soft heap of cut flax straw.',
  '“Dear Eagle, I am not hurt at all. My feathers are all gone, though. I should have listened to you. I think tortoises really are for the ground. Love, Mirabel.”',
  'Mrs Spindlewick spins the flax into string and knots a big net over her peas. Her sign says: “NEW NET! Do not land!” The Peep Cousins don’t read it. They just say “Later!”',
  'Next morning, Ploverly’s note is very zigzaggy indeed: “HELP! The Peep Cousins landed on the net! Now they are tangled up, upside down, and very embarrassed!”',
  'Skyhook tries to help, but the knots are tiny and his talons are huge. “Too fiddly for talons!” Then {name} remembers something. “Mirabel is the best untangler at Pebblepond!”',
  'Mirabel looks at the knots. She does not rush. She does not panic. Slowly, slowly, one by one, with her careful little claws, she untangles every single sparrow. Free!',
  '“Dear Ploverly, we are sorry we said later. Next time you warn us, we will listen straight away. Love, the Peep Cousins (untangled, and the right way up).”',
  '“Dear Mirabel, not built for flying, built for untangling! Best on the pond! Captain Skyhook.” Mirabel writes back: “Thank you. I like the ground. Love, Mirabel, Best Untangler.”',
  'One last note is pinned up by moonlight, while Pebblepond goes quiet: “Goodnight, everyone. Goodnight, Mirabel. Goodnight, {name}. Love, Ploverly (not in a hurry for once).”',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Mirabel Shellsby is a small, patient tortoise who untangles everybody’s knots at Pebblepond: fishing lines, kite strings, even a frog’s shoelaces. She doesn’t think much of it. She dreams of flying. “Dear Eagle, please teach me to fly! Love, Mirabel.”',
  'Ploverly the swallow pins a zigzag note on the noticeboard: “EVERYONE! Mrs Spindlewick is planting flax. Flax grows into string. String makes nets. Eat the seeds NOW, while they’re tiny! Ploverly (in a hurry).”',
  'The sparrows scribble back in muddy footprints and purple crayon: “Later! Busy splashing. Love, the Peep Cousins.” Splash, splash, splash, splash, splash, splash, splash.',
  'A big note blows down from the crag above the pond: “Dear Mirabel, tortoise shells are heavy. Tortoises are built for the ground. Not a good plan! Mind your heads! Captain Skyhook, Sky Taxi.”',
  '“Dear Eagle, I have stuck forty feathers on my shell for practice. {name} counted them twice, to be sure. Please, please, please, please? Love, Mirabel Shellsby, Future Flyer.”',
  'Ploverly writes to Mirabel too: “Please don’t try to fly, it really isn’t safe. And please help me warn the sparrows about the flax!” But Mirabel is far too busy dreaming of clouds to read it properly.',
  'The flax pops up in neat green rows. “Pull it up now, while it’s small and easy!” writes Ploverly, underlined three times. The Peep Cousins write back: “Later! Still splashing. Love, the Peep Cousins.”',
  'At last a note comes down from the crag: “Fine. ONE ride. Low and slow. Hold on very tight, and do NOT let go, whatever happens. Mind your heads! Captain Skyhook.”',
  'Up goes Mirabel in the eagle’s big gentle talons, high over Pebblepond. The pond looks like a puddle. The trees look like broccoli. The wind whistles in her forty feathers. Her tummy goes wobbly, then wobblier.',
  '“Now I will fly!” Mirabel lets go and flaps her forty feathers as hard as she can. Flap, flap… flutter… flutter… flop… BUMPF! She lands in a big soft heap of freshly cut flax straw.',
  '“Dear Eagle, I am not hurt at all. My feathers are all gone, though, and there is straw in my ears. I should have listened to you. I think tortoises really are for the ground. Love, Mirabel.”',
  'Mrs Spindlewick spins the flax into string and knots a big net over her peas. Her sign says: “NEW NET! Please do not land!” The Peep Cousins don’t read it. They just say “Later!” and go to sleep.',
  'Next morning, Ploverly’s note is very zigzaggy indeed: “HELP! The Peep Cousins landed on the net! Now they are tangled up, upside down, and extremely embarrassed. Come quickly!”',
  'Skyhook tries to help, but the knots are tiny and his talons are huge. “Too fiddly for talons!” Ploverly’s beak is too quick and pointy. Then {name} remembers something. “Mirabel is the best untangler at Pebblepond!”',
  'Mirabel looks at the knots for a long time. She does not rush. She does not panic. Slowly, slowly, one by one, with her careful little claws, she untangles every single sparrow. Free!',
  '“Dear Ploverly, we are sorry we said later. You warned us when the trouble was small, and we didn’t listen. Next time we will listen straight away. Love, the Peep Cousins (untangled, and the right way up).”',
  '“Dear Mirabel, not built for flying, built for untangling! Best on the pond! Captain Skyhook.” Mirabel writes back, slowly and neatly: “Thank you. I like the ground. Love, Mirabel Shellsby, Best Untangler.”',
  'One last note is pinned up by moonlight, while the reeds go still and the frogs go quiet: “Goodnight, everyone. Goodnight, Mirabel. Goodnight, {name}. Love, Ploverly (not in a hurry, for once).”',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'Mirabel Shellsby is a small, patient tortoise who untangles everybody’s knots at Pebblepond: fishing lines, kite strings, wool, even a frog’s shoelaces. She doesn’t think much of it. What she wants is to fly. “Dear Eagle, please teach me to fly! Love, Mirabel.”',
  'Ploverly the swallow pins a zigzag note on the noticeboard, so fast the pin wobbles: “EVERYONE! Mrs Spindlewick is planting flax. Flax grows into string. String makes nets. Eat the seeds NOW, while they’re tiny! Ploverly (in a hurry).”',
  'The sparrows scribble back in muddy footprints and purple crayon: “Later! Busy splashing. Love, the Peep Cousins.” There are seven Peep Cousins, and all seven of them go splash, splash, splash, all afternoon.',
  'A big note blows down from the crag above the pond, written in huge, swooping letters: “Dear Mirabel, tortoise shells are heavy. Tortoises are built for the ground. Not a good plan! Mind your heads! Captain Skyhook, Sky Taxi.”',
  '“Dear Eagle, I have stuck forty feathers on my shell for practice, with honey. {name} counted them twice, to be sure. Please, please, please, please? Love, Mirabel Shellsby, Future Flyer.”',
  'Ploverly writes to Mirabel too: “Please don’t try to fly, it really isn’t safe. And please help me warn the sparrows about the flax! They listen to you!” But Mirabel is far too busy dreaming of clouds to read it properly.',
  'The flax pops up in neat green rows, like tiny soldiers. “Pull it up now, while it’s small and easy!” writes Ploverly, underlined three times. The Peep Cousins write back: “Later! Still splashing. Love, the Peep Cousins.”',
  'At last a note comes down from the crag, with a sigh you can almost hear: “Fine. ONE ride. Low and slow. Hold on very tight, and do NOT let go, whatever happens. Mind your heads! Captain Skyhook.”',
  'Up goes Mirabel in the eagle’s big gentle talons, high over Pebblepond. The pond looks like a puddle. The trees look like broccoli. The wind whistles through her forty honey-sticky feathers. Her tummy goes wobbly, then wobblier, then wobbliest.',
  '“Now I will fly!” Mirabel lets go and flaps her forty feathers as hard as she possibly can. Flap, flap… flutter… flutter… flop… BUMPF! She lands, unhurt, in a big soft heap of freshly cut flax straw.',
  '“Dear Eagle, I am not hurt at all. My feathers are all gone, though, and there is straw in both my ears. I should have listened to you. I think tortoises really are built for the ground. Love, Mirabel.”',
  'Mrs Spindlewick spins the flax into string and knots a big net to keep the pigeons off her peas. Her sign says: “NEW NET! Please do not land!” The Peep Cousins don’t read it. They just chirp “Later!” and fall asleep.',
  'Next morning, Ploverly’s note is very zigzaggy indeed: “HELP! The Peep Cousins landed on the net in the dark! Now they are tangled up, upside down, and extremely embarrassed. Come quickly! Bring everybody!”',
  'Skyhook tries to help, but the knots are tiny and his talons are enormous. “Too fiddly for talons!” Ploverly’s beak is too quick and pointy, and makes the knots tighter. Then {name} remembers something important. “Mirabel is the best untangler at Pebblepond!”',
  'Mirabel looks at the knots for a long, long time. She does not rush. She does not panic. Slowly, slowly, one by one, with her careful little claws, she untangles every single upside-down sparrow. Free! All seven!',
  '“Dear Ploverly, we are sorry we said later. You warned us while the trouble was still small, and we didn’t listen. Next time we will listen straight away. Love, the Peep Cousins (untangled, and the right way up).”',
  '“Dear Mirabel, not built for flying, built for untangling! Best on the pond! Captain Skyhook.” Mirabel writes back, slowly and neatly: “Thank you. I like the ground after all. Love, Mirabel Shellsby, Best Untangler.”',
  'One last note is pinned up by moonlight, while the reeds go still, the frogs go quiet and seven sparrows snore in a row: “Goodnight, everyone. Goodnight, Mirabel. Goodnight, {name}. Love, Ploverly (not in a hurry, for once).”',
];

export default {
  id: 'mirabel-shellsby-future-flyer',
  title: 'Mirabel Shellsby, Future Flyer (Forty Feathers and One Big BUMPF)',
  mood: 'bedtime',
  genre: 'fablesCareful',
  voice: 'letters',
  touches: ['small-outsmarts-big', 'oops-to-wow'],
  source: {
    tale: 'The Tortoise and the Eagle + The Swallow and the Other Birds (the flax seeds)',
    origin: "Aesop's Fables (two fables woven together)",
  },
  blurb:
    'Mirabel the tortoise sticks forty feathers on her shell and begs the eagle for a flying lesson, while a swallow in a hurry pins up warnings nobody reads. It takes one big BUMPF, one very tangled net and {name} to remind everyone what Mirabel is truly brilliant at.',
  lesson:
    'Listen when a friend warns you, while trouble is still small, and be proud of the things you are good at.',
  artStyle:
    'Cosy cut-paper collage with torn tissue, string and pencil-crayon details, like a scrapbook: every page shows a pinned note, a crag note or a sign on the wooden Pebblepond noticeboard beside the picture. Pebblepond is a round reedy pond with lily pads, a crooked noticeboard on a post, a rocky crag above with an eagle’s nest, and Mrs Spindlewick’s cottage garden with a pea patch, a spinning wheel and a field of blue-flowered flax. Palette of mossy greens, flax blue, straw gold and dusky plum, deepening to inky navy with a big cream moon by the end. Mirabel Shellsby is a small olive-green tortoise with a domed honey-brown shell, kind dark eyes and a tiny pencil on a string round her neck; for a while she has forty mismatched feathers stuck on her shell. Captain Skyhook is a large, friendly bald-ish brown eagle with a white head, a bright yellow beak and an old leather sky-taxi badge on a strap; his notes are huge and swooping. Ploverly Dartwing is a slim, glossy blue-black swallow with a rusty-red face and a forked tail, always mid-dash; her notes are zigzaggy and underlined. The seven Peep Cousins are round brown sparrows, often wet. Mrs Spindlewick is a stout grey badger in a flowery apron.',
  scenes: [
    'Mirabel the tortoise untangling a kite string for a duckling, gazing up at the sky; her note pinned on the board.',
    'Ploverly the swallow pinning a zigzag note; behind her, Mrs Spindlewick the badger sowing flax seeds in her garden.',
    'The seven Peep Cousins splashing in the pond, ignoring the note; their muddy crayon reply pinned up.',
    'A huge swooping note floating down from the crag; Captain Skyhook peering over the edge of his nest.',
    'Mirabel with forty mismatched feathers stuck on her shell; the child counting them on fingers.',
    'Ploverly handing Mirabel a note while Mirabel stares dreamily at clouds, not reading it.',
    'Neat rows of green flax shoots; Ploverly’s underlined note; sparrows splashing, waving “Later!”',
    'A note from the crag that says ONE ride; Mirabel hugging it; Skyhook looking resigned.',
    'Skyhook carrying Mirabel gently high over Pebblepond; the pond like a puddle, trees like broccoli; Mirabel’s cheeks green.',
    'Mirabel flapping her feathers in mid-air, feathers floating off, then landing BUMPF in a soft golden heap of flax straw.',
    'Mirabel in the straw heap with straw in her ears, writing a slow, honest note; feathers scattered around.',
    'Mrs Spindlewick at her spinning wheel, then a big string net over the pea patch with a “Do not land!” sign; sleepy sparrows not reading it.',
    'Morning: seven sparrows tangled upside down in the net, looking very embarrassed; Ploverly’s zigzag HELP note.',
    'Skyhook’s huge talons fumbling with tiny knots; the child pointing towards Mirabel with a bright idea.',
    'Mirabel calmly untangling knot after knot with her little claws; sparrows popping free one by one.',
    'A note from the Peep Cousins, the right way up now, handing their sorry note to Ploverly.',
    'Skyhook’s big note and Mirabel’s neat reply side by side on the board; Mirabel smiling, feet firmly on the ground.',
    'Pebblepond by moonlight: the noticeboard with one last goodnight note, seven sparrows asleep in a row, Mirabel tucked into her shell, the child waving goodnight.',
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
      ask: 'The eagle says no. How should {name} help Mirabel ask again: stick on more feathers, or draw a picture of Mirabel flying?',
      options: [
        {
          icon: '🪶',
          label: 'More feathers',
          line: '{name} helps stick on more feathers, very neatly.',
        },
        {
          icon: '🖍️',
          label: 'Draw a picture',
          line: '{name} draws Mirabel flying, with a big smile.',
        },
      ],
    },
    {
      afterPage: 14,
      ask: 'Mirabel is very slow! How should {name} get Mirabel to the net: in a wheelbarrow, or carried very carefully?',
      options: [
        {
          icon: '🛒',
          label: 'In a wheelbarrow',
          line: '{name} wheels Mirabel over, bumpety-bump.',
        },
        {
          icon: '🤲',
          label: 'Carry carefully',
          line: '{name} carries Mirabel over, very carefully.',
        },
      ],
    },
  ],
} satisfies StarterStory;
