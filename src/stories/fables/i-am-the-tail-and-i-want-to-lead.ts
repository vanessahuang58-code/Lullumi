import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'I am Tail.',
  'Always last. Hmph.',
  'Tummy? Just blorp.',
  'I lead now!',
  'Backwards. Thistle! Ow!',
  'Splash! Bonk! Oops!',
  'No eyes. Oops.',
  'No walking! Hmph.',
  'Tummy says BLORP.',
  'Wobbly. Floppy. Hmm.',
  'Tummy helps everyone!',
  'Oh. I see.',
  'Sorry, Tummy. Munch.',
  'Last shuts door.',
  'Goodnight, Tail.',
  'Goodnight, {name}. Shh.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'I’m a tail! I’m at the back of a very long bug with lots and lots of feet. So I’m always last.',
  'Head is in the front. Head sees everything first! When Head says something, I hear it last.',
  'Tummy is in the middle. Tummy just lies there and gurgles. Blorp! And Tummy gets all the supper!',
  'It’s time to walk home. “Tonight I want to go first!” I say. “All right,” says Head.',
  'So we walk backwards, with me in front. Bump! I walk right into a plant with thorns. Ow!',
  'Then I walk into a puddle. Splash! Then I hit a snail’s front door. Bonk! Oops!',
  '“Can you see where you’re going?” asks {name}. Um. No. I’m a tail. I don’t have any eyes!',
  'I’m mad. So I say it’s Tummy’s fault for being so heavy! “Stop walking, feet! Tummy won’t get any supper!”',
  'Our supper is right there. It’s a big leaf. But the feet won’t go to it. Tummy goes BLORRP!',
  'Soon the feet feel wobbly. I feel weak too. I can’t even wiggle! What’s wrong with us?',
  '“What does Tummy do with the food?” asks {name}. “I give it to everyone,” says Tummy. “It makes them strong.”',
  'Oh! I need Tummy so that I can wiggle. I need Head to see. We all have a job to do!',
  '“I’m sorry, Tummy,” I say. So Head takes us to supper. Munch, munch! Now we’re all strong again.',
  'Then Head takes us home. I’m the last one in. So I can shut the door! That’s my job.',
  'We curl up to go to sleep, around and around. Now I’m right next to Head!',
  '“Goodnight, Tail,” says Head. I hear it first! Goodnight, Tummy. Goodnight, feet. Goodnight, {name}.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'I am the Tail, the back end of Fitzherbert Longways the millipede. A hundred and twelve feet, and I’m always last.',
  'Head sees everything first. News comes back foot by foot. “Time for home!” reaches me as “Climb a gnome!”',
  'And Tummy? Tummy just lies in the middle, gurgling, and gets ALL the supper. Blorp. Typical.',
  'Tonight, on the way home to Snugstone Burrow, I say, “I want to lead!” Head yawns. “Mm. Go on.”',
  'So I go first. Backwards. Into a thistle. Ow. A message arrives: “Find a scone!” Hmm. “Mind the stone”?',
  'I back into a puddle. Splash! Then a snail’s front door. Bonk! The snail is not pleased. Nor are the feet.',
  '{name} kneels down with a lantern. “Tail, can you see where you’re going?” Um. I have no eyes. Just a bow.',
  'Fine. It’s Tummy’s fault for being so heavy. “Feet!” I shout. “Stop walking! No carrying Tummy to supper!” The feet sit.',
  'The supper leaf is right there. Nobody moves. Tummy rumbles. BLORRP. Head just says, “Mm.”',
  'Soon the feet feel wobbly. My bow droops. I feel floppy. This time the message comes back perfectly: “We’re wobbly.”',
  '{name} asks, “What does Tummy DO with the supper?” And Tummy speaks, slow and deep: “I turn leaves into wiggle-power. For everyone.”',
  'Oh. My wiggle comes from Tummy. And Head sees the thistles I can’t. Everybody has a job. Even the quiet ones.',
  '“Sorry, Tummy,” I say. Head leads us to supper. Munch, munch. Warm wiggle-power fills every foot, right down to me.',
  'Head leads us home. And I find my job: last one in shuts the door. Being last is actually useful.',
  'In Snugstone Burrow, we curl up in a spiral. Guess who ends up next to Head? Me. “Goodnight, Tail,” Head whispers.',
  'No passing back. I heard it first. Goodnight, Tummy. Goodnight, all hundred and twelve feet. Goodnight, {name}. Shh.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'I am the Tail. I am the back end of Fitzherbert Longways, a millipede with a hundred and twelve feet and one red bow. Mine. I am always last.',
  'Head goes first and sees everything first. News is passed back to me, foot by foot. “Time for home!” reached me as “Climb a gnome!” So I climbed one.',
  'And then there’s Tummy. Tummy lies in the middle, gurgling, while the feet carry it about. Tummy gets ALL the supper. Tummy never says a word. Just “blorp.” Typical.',
  'Tonight, on the way home to Snugstone Burrow, I have had enough. “I want to lead!” I announce. Head yawns a long yawn. “Mm. Go on, then.”',
  'So I go first. Backwards. Straight into a thistle. Ow. A message comes from the far end: “Find a scone!” I think it meant “Mind the stone.” Bump.',
  'Then I back into a puddle. Splash. Then into a snail’s front door. Bonk. The snail is not pleased. Neither are the feet. A grumble runs up the line.',
  '{name} kneels down beside us with a little lantern. “Tail, can you actually see where you’re going?” Um. Well. No. I don’t have eyes. I have feelings. And a bow.',
  'Fine. Then it’s Tummy’s fault, for being so heavy and lazy. “Feet!” I shout. “Stop walking! No more carrying Tummy to supper!” The feet all sit down.',
  'The supper leaf is right there, big and green. Nobody moves. Tummy rumbles a long, sad rumble. BLORRRP. Head just says, “Mm.” I fold my bow. I am winning.',
  'But after a while, the feet start to feel wobbly. My bow droops. I feel floppy all over. This time the message comes back perfectly: “We’re wobbly.”',
  '{name} asks a question nobody has asked before. “What does Tummy DO with the supper?” Tummy speaks, slow and deep: “I turn leaves into wiggle-power. For everyone. Even you, Tail.”',
  'Oh. So all my wiggle comes from Tummy. And Head sees the thistles and puddles I can’t. Everybody has a job. Even the quiet one in the middle.',
  '“Sorry, Tummy,” I say. Head leads us to the supper leaf. Munch, munch. Warm wiggle-power fills every foot, down to me. My bow perks up.',
  'Head leads us home, the right way round. And I find my job: the last one in shuts the door. Click. Being last turns out to be quite useful.',
  'Inside Snugstone Burrow, we curl up into a cosy spiral. And guess who ends up right next to Head? Me. “Goodnight, Tail,” Head whispers.',
  'No passing it back. I heard it first. Goodnight, Tummy. Goodnight, all hundred and twelve feet. Goodnight, {name}, with your little lantern. Shh. Last one asleep… is me.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'I am the Tail, the back end of Fitzherbert Longways, a millipede with a hundred and twelve feet and one very nice red bow. The bow is mine. I am always last.',
  'Head goes first and sees everything first. News is passed back to me, foot by foot by foot. Last night “Time for home!” reached me as “Climb a gnome!” So I climbed one.',
  'And then there’s Tummy. Tummy lies in the middle, gurgling, while the feet carry it about. Tummy gets ALL the supper. Tummy never says a word, except “blorp.” Honestly. Typical Tummy.',
  'Tonight, on the long way home to Snugstone Burrow, I have had quite enough. “I want to lead!” I announce. Head yawns a long, slow yawn. “Mm. Go on, then.” Ha! My turn.',
  'So I go first. Backwards. Straight into a thistle. Ow. A message comes from the far end: “Find a scone!” I look everywhere for a scone. I think it meant “Mind the stone.” Bump.',
  'Then I back into a puddle. Splash. Then into a snail’s front door. Bonk. The snail is not pleased. Neither are the feet. A grumble runs all the way up the line, and back.',
  '{name} kneels down beside us with a little lantern. “Tail, can you actually see where you’re going?” Um. Well. No. I don’t have eyes, strictly speaking. I have feelings. And a bow.',
  'Fine. Then it’s Tummy’s fault, for being so heavy and lazy. “Feet!” I shout. “Stop walking! No more carrying Tummy to supper!” The feet like the idea of a rest. They all sit down.',
  'The supper leaf is right there, big and green and juicy. Nobody moves. Tummy rumbles a long, sad rumble. BLORRRP. Head just says, “Mm.” I fold my bow neatly. I am winning.',
  'But after a while, the feet start to feel wobbly. My bow droops. I feel floppy all over, like a wet noodle. And this time the message comes back perfectly, because everybody says it: “We’re wobbly.”',
  '{name} asks a question nobody has ever asked before. “What does Tummy DO with the supper?” And Tummy speaks, slow and deep and rumbly: “I turn leaves into wiggle-power. For everyone. Even you, Tail.”',
  'Oh. Oh dear. So all my wiggle comes from Tummy. And Head sees the thistles and puddles I can’t. Everybody has a job. Even the quiet one in the middle. Especially that one, actually.',
  '“Sorry, Tummy,” I say. Tummy gurgles kindly. Head leads us to the supper leaf. Munch, munch, munch. Warm wiggle-power fills every foot, all the way down to me. My bow perks up.',
  'Head leads us home, the right way round, past the thistle and the puddle. And I find my job: the last one in shuts the door. Click. Being last turns out to be quite useful.',
  'Inside Snugstone Burrow, we curl up into a cosy spiral, round and round. And guess who ends up right next to Head? Me. The last is next to the first. “Goodnight, Tail,” Head whispers.',
  'No passing it back. I heard it first, for once. Goodnight, Tummy. Goodnight, all hundred and twelve feet. Goodnight, {name}, with your little lantern. Shh. The last one asleep… is me.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'Let me introduce myself. I am the Tail, the back end of Fitzherbert Longways, a millipede with a hundred and twelve feet and one very elegant red bow. The bow is mine. I am always last. Always.',
  'Head goes first, so Head sees everything first and smells everything first. News is passed back to me, foot by foot by foot. Last night, “Time for home!” reached me as “Climb a gnome!” So I climbed one. Alone.',
  'And then there’s Tummy. Tummy lies in the middle, gurgling, while the feet carry it about like a royal parcel. Tummy gets ALL the supper. Tummy never says a single word, except “blorp.” Honestly. Typical Tummy.',
  'Tonight, on the long, winding way home to Snugstone Burrow, under the rhubarb, I have had quite enough. “I want to lead!” I announce. Head yawns a long, slow yawn. “Mm. Go on, then.” Ha! My turn at last.',
  'So I go first. Backwards. Straight into a thistle. Ow. A message comes wobbling down from the far end: “Find a scone!” I look everywhere for a scone. I think, now, it meant “Mind the stone.” Bump.',
  'Then I back into a puddle. Splash. Then into a snail’s front door. Bonk. The snail is not pleased, and says so. Neither are the feet. A grumble runs all the way up the line, and all the way back.',
  '{name} kneels down beside us with a little lantern, glowing like a moon. “Tail, can you actually see where you’re going?” Um. Well. No. I don’t have eyes, strictly speaking. I have feelings. And a bow.',
  'Fine. Then it’s all Tummy’s fault, for being so heavy and lazy. “Feet!” I shout. “Stop walking! No more carrying Tummy to supper! Not one step!” The feet do like the idea of a rest. They all sit down at once.',
  'The supper leaf is right there, big and green and juicy, glistening with dew. Nobody moves. Tummy rumbles a long, sad, hollow rumble. BLORRRP. Head just says, “Mm.” I fold my bow neatly. I am definitely winning.',
  'But after a while, the feet start to feel wobbly. My bow droops. I feel floppy all over, like a noodle left in the rain. And this time the message comes back perfectly, because everybody is saying it: “We’re wobbly.”',
  '{name} asks a question nobody has ever asked before. “What does Tummy actually DO with the supper?” And Tummy speaks, slow and deep and rumbly, like a cello: “I turn leaves into wiggle-power. For everyone. Even you, Tail.”',
  'Oh. Oh dear. So all my wiggle, all my swish, comes from Tummy. And Head sees the thistles and puddles that I can’t. Everybody has a job. Even the quiet one in the middle. Especially that one, actually.',
  '“Sorry, Tummy,” I say, and Tummy gurgles kindly. Head leads us to the supper leaf. Munch, munch, munch. Warm wiggle-power fills every foot, one by one, all the way down to me. My bow perks right up.',
  'Head leads us home, the right way round, past the thistle, the puddle and the grumpy snail. And I find my very own job: the last one in shuts the door. Click. Being last turns out to be quite useful.',
  'Inside Snugstone Burrow, we curl up into a cosy spiral, round and round and round. And guess who ends up right next to Head? Me. The very last, beside the very first. “Goodnight, Tail,” Head whispers, sleepily.',
  'No passing it back. I heard it first, for once. Goodnight, Tummy. Goodnight, all hundred and twelve feet. Goodnight, {name}, with your little moon of a lantern. Shh. And the last one asleep… is me.',
];

export default {
  id: 'i-am-the-tail-and-i-want-to-lead',
  title: 'I Am the Tail, and I Want to Lead (Blorp)',
  mood: 'bedtime',
  genre: 'fablesTogether',
  voice: 'wry-first-person',
  touches: ['grumpy-heart', 'objects-with-feelings', 'slow-down'],
  source: {
    tale: 'The Snake’s Tail and Head + The Belly and the Members',
    origin: 'Aesop’s Fables (two fables woven together)',
  },
  blurb:
    'The Tail of Fitzherbert Longways the millipede is always last, always gets the news wrong and is fed up with the lazy Tummy. Tonight it leads the way home. Backwards. Into a thistle. {name} brings a lantern and the right question.',
  lesson:
    'Every part of a team has a job, even the quiet one in the middle, and things go best when each one does its own.',
  artStyle:
    'Soft, cosy bedtime art in chalk pastel and watercolour on warm cream paper, seen from a millipede’s low eye level in a night-time back garden: giant rhubarb leaves like umbrellas, a mossy stone rockery with a round wooden leaf-door (Snugstone Burrow), dew drops, a single cross thistle, a puddle holding the moon, and a snail’s shell house with a tiny knocker. Palette of deep indigo, moss green, rhubarb pink and lantern gold, getting dimmer and softer toward the end. Fitzherbert Longways is a long, glossy chestnut-brown millipede drawn as a gentle curve across each page, with a hundred and twelve tiny pale feet (the feet often wear little expressions, passing messages along with cupped hands). Head is at the front: round, sleepy-eyed, with two soft feelers and a calm half-smile. Tummy is the plump middle section, a slightly rounder, warmer brown, with a little gurgle mark beside it. The Tail, our narrator, is the thin pointed back end wearing a large, very proud red bow that perks up or droops with its mood. The child holds a small glowing jar lantern and kneels in pyjamas on the damp grass.',
  scenes: [
    'Fitzherbert the millipede curving across a moonlit garden path; at the far end, the Tail shows off its big red bow, looking proud and a bit put out.',
    'Head at the front sniffing a flower; a line of tiny feet passing a message back with cupped hands; the Tail perched on top of a garden gnome, alone.',
    'Tummy in the middle, plump and content, being carried along by the feet; a little BLORP drawn beside it; the Tail glaring.',
    'Under the rhubarb leaves at dusk: the Tail raising itself like a hand, announcing; Head mid-yawn.',
    'The millipede going backwards, the Tail bumping into a thistle; a garbled message arriving at the Tail as a speech bubble with a scone in it.',
    'The Tail splashing into a moon puddle, then bonking a snail’s shell door; a cross snail leaning out of its shell; the feet grumbling.',
    'The child kneeling with a glowing jar lantern, peering at the Tail, which has no eyes, only its bow.',
    'The Tail giving orders; all hundred and twelve feet sitting down at once, looking pleased to rest; Tummy looking worried.',
    'A big dewy supper leaf just out of reach; the whole millipede sitting still; Tummy’s sad BLORRRP; the Tail’s bow folded neatly.',
    'The feet wobbly and wilting, the bow drooping, the millipede sagging like a noodle; one clear message bubble passing along: “We’re wobbly.”',
    'The child asking, lantern raised; Tummy speaking for the first time, deep and warm, a soft glow inside it.',
    'The Tail looking back along the whole body, seeing Head, Tummy and the feet as a team, bow tilted in thought.',
    'The millipede munching the supper leaf; a warm golden glow travelling from Tummy along the feet to the Tail; the bow springing up.',
    'Head leading home the right way round past the thistle and snail; the Tail pulling the round leaf-door shut with a click.',
    'Inside Snugstone Burrow: the millipede curled in a perfect spiral, the Tail tucked right beside Head; Head whispering goodnight.',
    'The spiral asleep under a moss blanket edge, the bow resting on top; the child’s lantern glowing softly through the little round window.',
  ],
  text: {
    '2-3': { simple: step1, harder: step2, challenging: step3 },
    '4-5': { simple: step2, harder: step3, challenging: step4 },
    '6-7': { simple: step3, harder: step4, challenging: step5 },
    '8-9': { simple: step4, harder: step5, challenging: step6 },
  },
  choices: [
    {
      afterPage: 7,
      ask: 'How should {name} help the Tail with no eyes: hold the lantern closer, or offer to show the way?',
      options: [
        {
          icon: '🏮',
          label: 'Lantern closer',
          line: '{name} holds the lantern closer. It doesn’t help. I am still a tail.',
        },
        {
          icon: '👉',
          label: 'Show the way',
          line: '{name} offers to show the way. No, thank you. I am in charge.',
        },
      ],
    },
    {
      afterPage: 11,
      ask: 'What should {name} say to Tummy: “Thank you, Tummy,” or “Wow”?',
      options: [
        {
          icon: '💛',
          label: 'Thank you, Tummy',
          line: '“Thank you, Tummy,” says {name}. Tummy goes a soft, happy pink.',
        },
        {
          icon: '😮',
          label: 'Wow',
          line: '“Wow,” says {name}. Tummy goes a soft, happy pink.',
        },
      ],
    },
  ],
} satisfies StarterStory;
