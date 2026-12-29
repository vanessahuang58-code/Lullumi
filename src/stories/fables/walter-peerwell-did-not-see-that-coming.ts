import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Here is the Moon Market.',
  'Here is Walter. Trip!',
  'Tomorrow? Rain!',
  '{name} will… yawn!',
  'Your door! Open!',
  'Run, Walter, run.',
  '{name} asks, “Why?”',
  'Nobody knows tomorrow.',
  'Here is the door.',
  'Shh. Dormice.',
  'Tuck, tuck. Curl up.',
  'Goodnight, {name}.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'It’s night, and there’s a market under the moon. Here’s {name}, with a light to hold.',
  'Here’s Walter. He’s a pangolin, an animal with hard scales. He has a tent here. He trips on its rope!',
  'Walter looks in a bowl of water. “I can see tomorrow in here!” he says. He tells a hedgehog, “You’ll find a button.”',
  'Now he looks in the bowl for {name}. He looks for a long time. “I see… a big yawn!”',
  'A little moth flies up to him. “Walter! Your front door is open! Someone is in your bed!”',
  'Walter runs home. He trips on the rope again! Everyone goes with him, to see who’s there.',
  '“You can see tomorrow,” says {name}. “So why didn’t you see THIS?”',
  'Walter stops. “I can’t really see tomorrow,” he says. “Nobody can. I just make a guess.”',
  'Here’s his house. The door is wide open. He forgot to shut it! He was looking up at the stars.',
  'Who’s in his bed? It’s five tiny dormice! They’re all asleep in his slippers. Shh.',
  'Walter isn’t mad. He puts his shawl on them, to keep them warm. Then he curls up in a ball to sleep.',
  'Goodnight, moon. Goodnight, open door. Goodnight, dormice. Goodnight, Walter. Goodnight, {name}.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Here is the Moon Market, glowing under the stars. Here are the lanterns. Here is {name}, holding one up high.',
  'Here is the striped tent of Walter Peerwell, a pangolin in a starry shawl. He trips on his tent rope. Again.',
  'Here is his bowl of moon-water. “I see tomorrow,” he says. “Hedgehog, you will find a button. Goose, it will rain.”',
  'Walter peers into the bowl for {name}, for a long time. “I see… a very big yawn.”',
  'Here comes a little moth, all out of breath. “Mister Peerwell! Your front door is wide open! Somebody is in your bed!”',
  'Here is Walter, running home, shawl flapping. He trips on the tent rope. Here is everybody following, lanterns bobbing.',
  '{name} asks softly, “You can see everybody’s tomorrow. Why couldn’t you see your own tonight?”',
  'Walter stops. “Because nobody can really see tomorrow,” he says. “Not truly. Not even me. I only guess.”',
  'Here is his little round door, wide open. He was looking up at the stars, and forgot to shut it.',
  'Here is his bed. And here, in his two slippers, are five dormice, fast asleep. Tiny snores. Shh.',
  '“I didn’t see you coming,” Walter whispers, and tucks them in with his shawl. Then he curls into a ball.',
  'Goodnight, Moon Market. Goodnight, moon-water. Goodnight, open door. Goodnight, dormice. Goodnight, Walter. Goodnight, {name}.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Here is the Moon Market, glowing under a sky full of stars. Here are the paper lanterns, swaying. Here is the honey-bun stall. And here is {name}, holding a lantern up high.',
  'Here is a striped tent, and Walter Peerwell, a pangolin in a shawl covered in stars. He is always gazing far, far away, so he trips on his own tent rope. Every night.',
  'Here is his bowl of moon-water. “I can see tomorrow,” Walter says grandly. “Hedgehog, you will find a button. Goose, it will rain.” The goose opens her umbrella, just in case.',
  'Walter peers into the shining bowl for {name}, for a long, long time. Everyone holds their breath. “I see…” he says at last, “a very big yawn.”',
  'Here comes a little moth, all out of breath, wings flapping. “Mister Peerwell! Mister Peerwell! Your front door is wide open, and somebody is sleeping in your bed!”',
  'Here is Walter, running home along Lantern Lane with his shawl flapping. He trips on the tent rope, of course. Here is the whole market following, lanterns bobbing in a line.',
  '{name} asks softly, as they hurry, “You can see everybody’s tomorrow. So why couldn’t you see your own front door tonight?” The lanterns go quiet.',
  'Walter stops. He looks down at his feet. “Because nobody can really see tomorrow,” he says. “Not truly. Not even me. I only guess. Nice guesses, but guesses.”',
  'Here is his little round door, wide open to the night. He was looking up at the stars when he left, and he never once looked at the door.',
  'Here is his small bed. Here are his two woolly slippers. And here, inside the slippers, are five dormice, fast asleep and curled like buns. Tiny snores. Shh.',
  '“Well,” Walter whispers, “I didn’t see you coming.” He doesn’t wake them. He tucks his starry shawl over the slippers. Then he curls up into a scaly ball by the fire.',
  'Goodnight, Moon Market. Goodnight, bowl of moon-water. Goodnight, round door, still a little open. Goodnight, five dormice. Goodnight, Walter. Nobody knows tomorrow. Goodnight, {name}.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Here is the Moon Market, glowing under a sky full of stars. Here are the paper lanterns, swaying in the breeze. Here is the honey-bun stall, smelling warm. And here is {name}, holding a lantern up high.',
  'Here is a striped tent, and Walter Peerwell, a pangolin in a shawl covered in stars. He is always gazing far, far away into the future, so he trips over his own tent rope. Every single night.',
  'Here is his bowl of moon-water. “I can see tomorrow,” Walter says grandly. “Hedgehog, you will find a button. Goose, it will rain.” The goose opens her umbrella right away, just in case.',
  'Walter peers into the shining bowl for {name}, for a long, long time. Everybody in the queue holds their breath. “I see…” he says at last, “a very, very big yawn.”',
  'Here comes a little moth, all out of breath, wings flapping like mad. “Mister Peerwell! Mister Peerwell! Your front door is wide open, and somebody is sleeping in your bed!”',
  'Here is Walter, running home along Lantern Lane with his starry shawl flapping behind him. He trips on the tent rope, of course. And here is the whole market following, lanterns bobbing in a long line.',
  '{name} asks softly, as they hurry along, “You can see everybody’s tomorrow. So why couldn’t you see your own front door tonight?” The lanterns go very quiet. Even the moth stops flapping.',
  'Walter stops. He looks down at his feet for the first time all evening. “Because nobody can really see tomorrow,” he says. “Not truly. Not even me. I only guess. Nice guesses, but guesses.”',
  'Here is his little round door, wide open to the night. He was looking up at the stars when he left home, wondering about next week, and he never once looked at the door right in front of him.',
  'Here is his small bed. Here are his two woolly slippers. And here, tucked inside the slippers, are five dormice, fast asleep and curled up like little buns. Tiny snores. Tiny whiskers. Shh.',
  '“Well,” Walter whispers, “I certainly didn’t see you coming.” He doesn’t wake them. He tucks his starry shawl gently over the slippers. Then he curls up into a round, scaly ball by the fire.',
  'Goodnight, Moon Market. Goodnight, bowl of moon-water. Goodnight, round door, still a little bit open. Goodnight, five dormice. Goodnight, Walter. Nobody knows tomorrow, and that’s all right. Goodnight, {name}.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'Here is the Moon Market, glowing softly under a sky full of stars. Here are the paper lanterns, swaying in the evening breeze. Here is the honey-bun stall, smelling warm and sticky. And here is {name}, holding a lantern up high.',
  'Here is a striped tent, and inside it sits Walter Peerwell, a pangolin in a shawl covered in stars. He is always gazing far, far away into the future, so he trips over his own tent rope. Every single night. Without fail.',
  'Here is his bowl of moon-water. “I can see tomorrow,” Walter announces grandly. “Hedgehog, you will find a button. Goose, it will rain.” The goose opens her umbrella straight away, under a perfectly clear sky, just in case.',
  'Walter peers into the shining bowl for {name}, for a long, long time, humming mysteriously. Everybody in the queue holds their breath. “I see…” he says at last, “a very, very big yawn.”',
  'Here comes a little moth, all out of breath, wings flapping like mad. “Mister Peerwell! Mister Peerwell! Your front door is wide open, and somebody is sleeping in your bed! I saw their little feet!”',
  'Here is Walter, running home along Lantern Lane with his starry shawl flapping behind him like a flag. He trips on the tent rope, of course. And here is the whole market following, lanterns bobbing along in a long, wobbly line.',
  '{name} asks softly, as they hurry along, “You can see everybody else’s tomorrow. So why couldn’t you see your own front door tonight?” The lanterns go very quiet. Even the moth stops flapping to listen.',
  'Walter stops. He looks down at his own feet for the first time all evening. “Because nobody can really see tomorrow,” he says. “Not truly. Not even me. I only guess. Nice guesses, mostly. But guesses.”',
  'Here is his little round door, wide open to the night. He was looking up at the stars when he left home, wondering and wondering about next week, and he never once looked at the door right there in front of his nose.',
  'Here is his small bed with the patchwork cover. Here are his two woolly slippers. And here, tucked inside the slippers, are five dormice, fast asleep and curled up like little buns. Tiny snores. Tiny whiskers. Shh.',
  '“Well,” Walter whispers, “I certainly didn’t see you coming.” He doesn’t wake them. He tucks his starry shawl gently over the slippers, like a blanket. Then he curls up into a round, scaly ball by the last glow of the fire.',
  'Goodnight, Moon Market. Goodnight, bowl of moon-water. Goodnight, round door, still a little bit open. Goodnight, five sleeping dormice. Goodnight, Walter. Nobody knows what tomorrow will bring, and that’s all right. Tonight is enough. Goodnight, {name}.',
];

export default {
  id: 'walter-peerwell-did-not-see-that-coming',
  title: 'Walter Peerwell Did Not See That Coming',
  mood: 'bedtime',
  genre: 'fablesClever',
  voice: 'hushed-list',
  touches: ['slow-down', 'kind-heroes'],
  source: {
    tale: 'The Prophet',
    origin: 'Aesop’s Fables (Townsend no. 189)',
  },
  blurb:
    'Walter Peerwell the pangolin can see everybody’s tomorrow. He just can’t see his own front door. A soft, smiley goodnight walk through the Moon Market with {name}, ending with five surprise guests asleep in a pair of slippers.',
  lesson:
    'Nobody can truly see tomorrow, so be careful of anyone who says they can, and enjoy tonight.',
  artStyle:
    'Soft, hushed pastel and chalk on dark blue paper, with glowing lantern light painted in warm apricot and honey yellow, like a quiet goodnight book where each page gets a little darker and calmer. Palette of midnight blue, plum, apricot, cream and a few silver stars. Walter Peerwell is a gentle, round-shouldered pangolin with bronze, artichoke-like scales, a long tail and a tiny pointed nose, wearing a deep purple shawl dotted with gold stars; he always gazes upward, and his striped tent rope is always somewhere near his feet. His bowl of moon-water is a wide blue china bowl that reflects the moon. The goose carries a red umbrella under a clear sky. The moth messenger is small and powdery white. The five dormice are honey-brown with round ears and very long fluffy tails, asleep inside two grey woolly slippers. Walter’s home is a little hill-house with a round green door on Lantern Lane.',
  scenes: [
    'The Moon Market at night: rows of paper lanterns, a honey-bun stall, and the child holding a lantern up high.',
    'Walter the pangolin in his starry shawl, gazing at the sky and tripping over his own striped tent rope.',
    'Walter peering into his bowl of moon-water; a hedgehog and a goose in the queue; the goose opening a red umbrella under clear stars.',
    'The child at the front of the queue; Walter peering very seriously into the bowl, the whole queue holding its breath.',
    'A tiny white moth arriving out of breath beside Walter’s ear, pointing a wing toward the hills.',
    'Walter running down Lantern Lane, shawl flapping, mid-trip over the rope; a long wobbly line of lanterns following him.',
    'The child walking beside Walter, asking softly; the lanterns dimmed, the moth hovering still to listen.',
    'Walter stopped on the lane, looking down at his own feet for the first time, a small honest smile.',
    'Walter’s little hill-house with its round green door wide open, stars overhead.',
    'Inside: a small bed with a patchwork cover, and two woolly slippers holding five sleeping dormice curled like buns.',
    'Walter tucking his starry shawl over the slippers, then curled into a scaly ball by the glowing embers.',
    'A quiet goodnight spread: the market lanterns going out one by one, the moon in the bowl, the door ajar, the dormice, Walter asleep, and the child yawning.',
  ],
  text: {
    '2-3': { simple: step1, harder: step2, challenging: step3 },
    '4-5': { simple: step2, harder: step3, challenging: step4 },
    '6-7': { simple: step3, harder: step4, challenging: step5 },
    '8-9': { simple: step4, harder: step5, challenging: step6 },
  },
  choices: [
    {
      afterPage: 3,
      ask: 'What should {name} ask Walter to see in the bowl: tomorrow’s weather, or tomorrow’s breakfast?',
      options: [
        {
          icon: '🌦️',
          label: 'Tomorrow’s weather',
          line: '“What will the weather be tomorrow?” asks {name}.',
        },
        {
          icon: '🥣',
          label: 'Tomorrow’s breakfast',
          line: '“What will I have for breakfast tomorrow?” asks {name}.',
        },
      ],
    },
    {
      afterPage: 9,
      ask: 'How should {name} go in through the open door: on tiptoe, or crawling very quietly?',
      options: [
        {
          icon: '🦶',
          label: 'On tiptoe',
          line: '{name} tiptoes in, as soft as a feather.',
        },
        {
          icon: '🐾',
          label: 'Crawl quietly',
          line: '{name} crawls in, as quiet as a mouse.',
        },
      ],
    },
  ],
} satisfies StarterStory;
