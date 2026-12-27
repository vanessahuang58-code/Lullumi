import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Town sleeps. Owls wake.',
  '{name} too. Hush and help!',
  'Zip! Too fast, Pim!',
  'Slow. Shh. Home now.',
  'Blink, blink. Night-light!',
  'Glow. All is well.',
  'A dream is scared.',
  'Just a coat!',
  'Back to bed, dream.',
  'Pink sky. Home.',
  'Owls tuck in. Slow.',
  'Goodnight, {name}. Hoo.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'It’s night. The town is asleep. But the Night Watch Owls wake up! Their job is to help everyone sleep well.',
  '{name} puts on owl pajamas and goes with them. They are Orla, Pim and Wick. They whisper, “Hush and help!”',
  'First, they see a baby hedgehog who is lost. Pim flies to him much too fast! The hedgehog is scared. He curls up into a ball.',
  '“Go slowly, Pim,” whispers Orla. They all sit still and wait. Soon the hedgehog uncurls. He hears his mama, and he runs home to her.',
  'Next, they see a little light in a window. Blink, blink. It’s a child’s night light. It keeps going off and on.',
  'Pim flies there slowly this time. The plug is loose, so {name} pushes it in. Now the light stays on. “All is well. Hoo.”',
  'Next, they see a little dream outside a window. Dreams go to sleeping children at night. But this one is shivering. Something scared it!',
  'Orla looks in the window. There’s a big, dark shape in the room! But it’s only a coat on a hook.',
  '“Look, it’s just a coat,” says {name}. Now the dream isn’t scared. It floats back to the sleeping girl.',
  'The sky turns pink. It’s almost morning. The owls’ job is done.',
  'The owls fly home to their tree. Pim goes the slowest of all. Pim learned to be slow and quiet.',
  '{name} goes home to bed too. “All is well,” whisper the owls. “Goodnight. Hoo.”',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'When the lamps go dim on Pickering Lane and the whole town falls asleep, the Night Watch Owls open their big round eyes.',
  '{name} pulls on owl pajamas with a feathery hood. Roll call, in whispers: Orla, Pim, Wick and {name}. “Hush and help.”',
  'Mission one. Pim, the quickest owl, zips ahead much too fast. Under the hedge, a baby hedgehog named Thimble gets a fright and curls into a prickly ball.',
  '“Slowly, Pim,” whispers Orla. Everyone sits very still. Wick hears Thimble’s mama snuffling by the woodpile, and Thimble uncurls and trots home.',
  'Mission two. Blink, blink, blink. In a little window, a child’s night-light is flickering on and off, on and off.',
  'This time Pim flies slowly, without a sound. {name} finds the loose plug and pushes it in, snug. The night-light glows. “All is well. Hoo.”',
  'Mission three. Outside a bedroom window floats a little dream, pale and shivering. Something inside has given it a fright.',
  'Orla turns her head almost all the way round to look. The scary shape in the corner is just Grandpa’s coat and hat on a hook.',
  '{name} shows the little dream. “See? Only a coat.” The dream sighs and floats back to the sleeping girl’s pillow.',
  'Now the sky goes gray, then pink. A robin on the fence clears its throat, like it’s about to give a speech. The night watch is over.',
  'The owls fly home to the hollow oak and tuck in. Wick. Orla. And Pim, slowest of all, on purpose.',
  'And {name} tucks into bed, owl hood down, as the town wakes up. “All is well,” whisper the owls. “Goodnight. Hoo.”',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'When the lamps go dim on Pickering Lane and the whole town falls asleep, the Night Watch Owls open their big round eyes. Somebody has to keep watch while everyone dreams.',
  '{name} pulls on owl pajamas with a soft feathery hood and climbs up to the hollow oak. Roll call, in whispers: Orla, Pim, Wick and {name}. “Hush and help.”',
  'Mission one. Pim, the quickest owl in town, zips ahead much too fast, wings flapping. Under the hedge, a baby hedgehog named Thimble gets such a fright that she curls into a tight, prickly ball.',
  '“Slowly, Pim,” whispers Orla. Everyone sits very still and waits. Wick hears Thimble’s mama snuffling by the woodpile. Thimble peeks out, uncurls and trots home to her. “All is well. Hoo.”',
  'Mission two. Blink, blink, blink. In a little upstairs window, a child’s night-light is flickering on and off, on and off, like it can’t make up its mind.',
  'This time Pim flies slowly, without a single sound, so nobody wakes. {name} finds the loose plug and pushes it in, gentle and snug. The night-light glows warm and steady. “All is well. Hoo.”',
  'Mission three. Outside a bedroom window floats a little dream, pale and shivering. Something in that room has given it a terrible fright.',
  'Orla turns her head almost all the way round to look inside. The big scary shape in the corner is just Grandpa’s coat and floppy hat, hanging on a hook. Grandpa is visiting.',
  '{name} lets the little dream peek. “See? Only a coat, and a hat.” The dream gives a tiny sigh of relief and floats back to the sleeping girl’s pillow.',
  'Now the sky goes gray, then pale pink, then gold. A robin on the fence clears its throat, like it’s about to give a very long speech. The night watch is over.',
  'The owls fly home to the hollow oak and tuck in, one by one. First Wick. Then old Orla. And last of all comes Pim, slowest of all, on purpose. Their big eyes close, slow, slow.',
  'And {name} creeps home and tucks into bed, owl hood down, just as the town starts waking up. From the oak tree, very softly: “All is well. Goodnight. Hoo.”',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'When the lamps go dim on Pickering Lane and the whole town falls asleep, the Night Watch Owls open their big round eyes. Somebody has to keep watch while everyone else is dreaming.',
  '{name} pulls on owl pajamas with a soft feathery hood and climbs up to the hollow oak at the end of the lane. Roll call, in whispers: Orla, Pim, Wick and {name}. “Hush and help.”',
  'Mission one. Pim, the quickest owl in town, zips ahead much too fast, wings flapping, eager to be first. Under the hedge, a baby hedgehog named Thimble gets such a fright that she curls into a tight, prickly ball.',
  '“Slowly, Pim,” whispers Orla. Everyone sits very still and waits. Wick, who has the best ears, hears Thimble’s mama snuffling by the woodpile. Thimble peeks out, uncurls and trots home to her. “All is well. Hoo.”',
  'Mission two. Blink, blink, blink. In a little upstairs window, a child’s moon-shaped night-light is flickering on and off, on and off, like it can’t quite make up its mind.',
  'This time Pim flies slowly. Owls have soft, fringed feathers, so they can fly without a sound, and nobody wakes. {name} finds the loose plug and pushes it in, snug. The night-light glows steady. “All is well. Hoo.”',
  'Mission three. Outside a bedroom window floats a little dream, pale and shivering like a cold cloud. Something in that room has given it a terrible fright.',
  'Orla turns her head almost all the way round, the way only owls can, to look inside. The big scary shape in the corner is just Grandpa’s coat and floppy hat, hanging on a hook. Grandpa is visiting.',
  '{name} lets the little dream peek through the glass. “See? Only a coat, and a hat.” The dream gives a tiny sigh of relief and floats back to the sleeping girl’s pillow.',
  'Now the sky goes gray, then pale pink, then gold at the edges. A robin on the fence clears its throat, like it’s about to give a very long speech. The night watch is over, and every mission is done.',
  'The owls fly home to the hollow oak and tuck in, one by one. First Wick, ears folded. Then old Orla. And last of all comes Pim, slowest of all, on purpose. Their big eyes close, slow, slow, slow.',
  'And {name} creeps home and tucks into bed, owl hood down, just as the milk van rattles and the town starts waking up. From the oak tree, very softly: “All is well. Goodnight. Hoo.”',
];

/** Ages 8-9 challenging. */
const step6: PageTexts = [
  'When the lamps go dim on Pickering Lane and the whole town falls asleep, the Night Watch Owls open their big round eyes. Somebody has to keep watch while everyone else is dreaming, and tonight that somebody includes {name}.',
  '{name} pulls on owl pajamas with a soft feathery hood and climbs up to the hollow oak at the end of the lane. Roll call, in whispers: Orla, the oldest. Pim, the quickest. Wick, the best listener. And {name}. “Hush and help.”',
  'Mission one. Pim, the quickest owl in town, zips ahead much too fast, wings flapping, eager to be first as always. Under the hedge, a baby hedgehog named Thimble gets such a fright that she curls into a tight, prickly ball and won’t budge.',
  '“Slowly, Pim,” whispers Orla. “Fast is for mice. Kind is slow.” Everyone sits very still and waits. Wick hears Thimble’s mama snuffling by the woodpile. Thimble peeks out, uncurls and trots home to her. “All is well. Hoo.”',
  'Mission two. Blink, blink, blink. In a little upstairs window, a child’s moon-shaped night-light is flickering on and off, on and off, like it can’t quite make up its mind whether to shine.',
  'This time Pim flies slowly. Owls have soft, fringed edges on their feathers, so they can fly without a sound, and nobody wakes. {name} finds the loose plug and pushes it in, gentle and snug. The night-light glows steady again. “All is well. Hoo.”',
  'Mission three. Outside a bedroom window floats a little dream, pale and shivering like a cold cloud, with nowhere to go. Something in that room has given it a terrible fright, and it won’t go back in.',
  'Orla turns her head almost all the way round, the way only owls can, to look inside. And the big scary shape looming in the corner? It’s just Grandpa’s coat and floppy hat, hanging together on a hook. Grandpa is visiting for the week.',
  '{name} lets the little dream peek through the glass. “See? Only a coat, and a hat. Nothing to be afraid of.” The dream gives a tiny sigh of relief and floats back to the sleeping girl’s pillow, light as a feather.',
  'Now the sky goes gray, then pale pink, then gold at the edges. A robin on the fence clears its throat, like it’s about to give a very long speech. The night watch is over, and every mission is done, softly and well.',
  'The owls fly home to the hollow oak and tuck in, one by one. First Wick, ears folded. Then old Orla, with one long yawn. And last of all comes Pim, slowest of all, on purpose, wings wrapped tight. Their big eyes close, slow, slow, slow.',
  'And {name} creeps home and tucks into bed, owl hood down, just as the milk van rattles past and the town starts waking up. From the oak tree comes one last whisper, very soft and very sleepy: “All is well. Goodnight. Hoo.”',
];

export default {
  id: 'night-watch-owls',
  title: 'The Night Watch Owls',
  mood: 'bedtime',
  genre: 'heroes',
  voice: 'rescue-mission',
  touches: ['kind-heroes', 'rescue-team', 'slow-down'],
  blurb:
    'While the town sleeps, {name} puts on owl pajamas and joins the Night Watch Owls for three gentle missions, and a speedy little owl learns to slow down.',
  lesson: 'The kindest help is often slow and quiet.',
  artStyle:
    'Hushed, velvety night art in ink and soft blue-black wash with warm amber lamp glows, like a quiet lullaby book: a sleepy town street called Pickering Lane with crooked chimneys and round upstairs windows, a hollow oak at the end of the lane, a woodpile, a garden hedge. The owls are round and fluffy: Orla is a big, old, cream-and-brown owl with pale feather “spectacles”; Pim is small, speckled and always leaning forward; Wick is a gray owl with tall ear tufts. {name} wears gray owl pajamas with a feathery hood. Thimble is a tiny hedgehog; the little dream is a pale, cloud-soft wisp with sleepy eyes. Calm, cozy, nothing scary; the final pages fade from night blue to dawn pink.',
  scenes: [
    'A sleeping town at night; owls opening big round eyes in a hollow oak.',
    '{name} in owl pajamas at a whispered roll call with three owls.',
    'Pim zipping ahead too fast; a baby hedgehog curled into a ball under a hedge.',
    'Everyone sitting still; Thimble uncurling and trotting to her mama by the woodpile.',
    'A moon-shaped night-light flickering in a small upstairs window.',
    'Pim gliding slowly; {name} pushing in the plug; the night-light glowing steady.',
    'A pale little dream shivering outside a bedroom window.',
    'Orla turning her head right round; Grandpa’s coat and floppy hat on a hook.',
    'The little dream floating back to a sleeping girl’s pillow.',
    'Dawn turning the sky pink; a robin on a fence clearing its throat.',
    'Three owls tucked in the hollow oak, Pim last, eyes closing.',
    '{name} asleep in bed, owl hood down, morning light at the window.',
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
      ask: 'What should {name} bring on the night watch: a tiny lantern, or a warm scarf?',
      options: [
        {
          icon: '🏮',
          label: 'A tiny lantern',
          line: '{name} brings a tiny lantern, glowing low.',
        },
        {
          icon: '🧣',
          label: 'A warm scarf',
          line: '{name} brings a warm scarf, soft and snug.',
        },
      ],
    },
    {
      afterPage: 7,
      ask: 'How should {name} calm the little dream: hum a lullaby, or blow a gentle kiss?',
      options: [
        {
          icon: '🎵',
          label: 'Hum a lullaby',
          line: '{name} hums a soft lullaby. The dream stops shivering.',
        },
        {
          icon: '😘',
          label: 'Blow a kiss',
          line: '{name} blows a gentle kiss. The dream stops shivering.',
        },
      ],
    },
  ],
} satisfies StarterStory;
