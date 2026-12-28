import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Peep! Shh, {name}!',
  'Forty-eleven sheep…',
  'SWISH! Caught!',
  '“Sing for me!”',
  '“Take my friends!”',
  '“No!” Peep-peep-peep!',
  'Droop. Sorry.',
  '“Why not ask?”',
  '“I’ll ask them.”',
  'Open! Off he goes.',
  'Back, with friends!',
  'Peep-peep-peep! A friend you keep!',
  'Yawn. Snore.',
  'Goodnight, {name}. Peep…',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Pipwick the bird sings a song to the sky. “Shh!” whispers {name}. “It’s late! Oh my!”',
  'A bear’s in his cave, and he can’t get to sleep. His name’s Ottoway. He keeps on counting sheep.',
  'He hears Pipwick singing. He gets a big net. SWISH! He has caught him! Now he’s so upset.',
  '“You’ll sing me to sleep every night!” says the bear. “Every night?” says poor Pipwick. “But that isn’t fair!”',
  '“Let me go, and I’ll bring all my friends after dark! You can catch THEM: the robins, the wrens and the lark!”',
  '“You’d give me your friends? No!” Peep-peep-peep! A friend is a friend you keep!',
  'Pipwick feels bad now. His head’s hanging low. “That was a mean thing to say. Now I know.”',
  '“Why use a net?” asks {name}. “Why not just ask?” “Who sings for a grump?” says the bear. “That’s a hard task.”',
  '“I’m sorry,” says Pipwick. “I won’t trade a friend. But I’ll ask them to sing, if this net can end.”',
  'So the bear lifts the net up, and off Pipwick flies. The bear’s all alone, and he sits there and sighs.',
  'But look! Pipwick’s back, and his friends are all here! “I asked, and they came!” Now they’re all singing near.',
  'They sing a soft song, and {name} hums. Peep-peep-peep! A friend is a friend you keep!',
  'The bear gives a yawn, and his eyes close at last. He’s snoring so softly. The night’s going past.',
  'The birds go to sleep now. Peep-peep-peep. A friend is a friend you keep. Goodnight, {name}.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'In Fernhallow Wood, Pipwick sings to the sky. “Shh,” whispers {name}. “It’s so late! Oh my!”',
  'In a cave lies a bear who just cannot sleep. “Forty-eleven,” grumbles Ottoway, counting his sheep.',
  'He hears Pipwick singing, and grabs his big net. SWISH! Pipwick is caught, as cross as can get.',
  '“Now sing me to sleep every night,” says the bear. “Every night?” squeaks Pipwick. “That isn’t fair!”',
  '“Let me go, and I’ll bring all my friends after dark. Catch the robins, the wrens and my cousin the lark!”',
  '“You’d trade all your friends? Then I can’t trust a peep!” Flitter-flutter, peep-peep-peep! A friend is a friend you keep!',
  'Pipwick goes quiet. His feathers droop low. “That was a mean thing to say. Now I know.”',
  '{name} asks the bear, “Why a net? Why not ask?” “Who sings for a grump?” sighs the bear. “That’s a hard task.”',
  '“I’m sorry,” says Pipwick. “I won’t trade my friends. But open the net, and I’ll ASK them. That mends.”',
  'So Ottoway opens the net. Off Pipwick flies. The bear sits alone, and he sighs big sighs.',
  'But back comes Pipwick, with robins and wrens and a lark! “I asked, and they came!” Little songs in the dark.',
  'They sing a soft song, and {name} hums along: Flitter-flutter, peep-peep-peep! A friend is a friend you keep!',
  'Big Ottoway yawns, and his eyes close at last. He snores a soft snore, and the night drifts past.',
  'The birds tuck in wings, and the lantern glows deep. Flitter-flutter… a friend is a friend you keep. Goodnight, {name}.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'In Fernhallow Wood, Pipwick the partridge sings out with glee: “I’m the best singer from here to the sea!” “Shh,” whispers {name}. “It’s as late as can be.”',
  'In a cave lies a bear who is wide awake. Ottoway grumbles, “For goodness’ sake! Forty-eleven sheep… that’s not right! I can’t sleep a wink tonight!”',
  'He hears Pipwick singing, so loud and so clear. “A singer! Just what I need here!” SWISH goes his net, and, oh yes, Pipwick is caught in a feathery mess.',
  '“Sing me to sleep every night,” says the bear. “Every night?” squeaks Pipwick. “That isn’t fair!” He wriggles with all of his might, but the net holds him tight.',
  'Then Pipwick has a sneaky plan: “Let me go! I’ll bring all I can! The robins, the wrens and my cousin the lark, I’ll lead them into your net after dark!”',
  'But Ottoway frowns. “You’d trade friends to get clear? Then I can’t trust a bird like you, my dear.” Flitter-flutter, peep-peep-peep! A friend is a friend you keep!',
  'Pipwick goes quiet. His feathers droop low. “That was a mean thing to say. Now I know.” He thinks of his friends, who fixed up his nest and shared all their berries. They’re the best.',
  'Then {name} lifts the lantern and asks the bear, “Why use a net? Why not ask?” The bear hangs his head. “Who sings for a grump? That’s a very hard task.”',
  '“I’m sorry,” says Pipwick. “I won’t trade my friends. But open the net, and that’s where it ends. I’ll sing for you, bear, and ask my friends to sing, too.”',
  'So Ottoway opens the net up wide. Out hops Pipwick, and flutters outside. Off through the ferns he goes, out of sight. “Well,” says the bear. “He won’t come tonight.”',
  'But listen! A flutter of wings! Here’s Pipwick, with a choir that sings: three robins, two wrens and a lark with a bow. “I asked them,” says Pipwick. “They said, ‘Let’s go!’”',
  'They sing a soft song, and {name} hums along. The brook hushes down, and the moon bends to hear: Flitter-flutter, peep-peep-peep! A friend is a friend you keep!',
  'Ottoway yawns a great yawn, like a cave. His eyes close, and his paw gives a wave. “No net. Just friends, and a song.” He snores all night long.',
  'The birds tuck their heads under wings, one by one. The lantern glows low, and the singing is done. Flitter-flutter, peep-peep-peep… A friend is a friend you keep. Goodnight, {name}.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'In Fernhallow Wood, when the moon’s riding high, Pipwick the partridge sings loud to the sky: “I’m the best little singer from here to the sea!” “Shh,” whispers {name}. “It’s as late as can be!”',
  'Down the hill, in a cave, lies a bear, wide awake. Big Ottoway grumbles, “Oh, for goodness’ sake! One sheep, two sheep, forty-eleven… not right! I just cannot sleep, not a wink, not tonight!”',
  'Then he hears Pipwick singing, so loud and so clear. “A singer!” says Ottoway. “Just what I need here!” He tiptoes outside with his butterfly net. SWISH! Pipwick is caught, just as cross as can get.',
  '“You’ll sing me to sleep every night,” says the bear. “Every night?” squeaks Pipwick. “That isn’t fair!” He wriggles and flutters with all of his might, but the net holds him snug and tight.',
  'Then Pipwick whispers a sneaky plan: “Let me go, bear, and I’ll bring all I can! The robins, the wrens and my cousin the lark, I’ll lead every one to your net after dark!”',
  'But Ottoway frowns, and he scratches his ear. “You’d trade your friends just to get yourself clear? Then I can’t trust you, awake or asleep!” Flitter-flutter, peep-peep-peep! A friend is a friend you keep!',
  'Pipwick goes quiet. His feathers droop low. “That was a mean thing to say, and I know.” He thinks of his friends, who once fixed up his nest and shared all their berries. They’re simply the best.',
  'Then {name} asks, with the lantern held high, “Why use a net? Why not ask?” The bear gives a sigh. “Who would sing for a grump? I just sit in a slump.”',
  '“I’m sorry,” says Pipwick. “I won’t trade my friends. But open the net, and that’s where it ends. I’ll sing for you, bear, and I’ll ASK my friends, too, if they’d like to sing for you.”',
  'So Ottoway sighs, and he opens it wide. Out hops little Pipwick, and flutters outside. Up, up through the ferns, till he’s gone from the light. The bear sits alone. “Well. He won’t come tonight.”',
  'But listen! A rustle! A flutter of wings! Here’s Pipwick, with a whole choir that sings: three robins, two wrens and a lark with a bow. “I asked them,” says Pipwick. “They all said, ‘Let’s go!’”',
  'They sing in a circle, so soft and so deep, while {name} hums along, as quiet as sleep. The moon bends to hear: Flitter-flutter, peep-peep-peep! A friend is a friend you keep!',
  'Big Ottoway yawns, a great yawn like a cave. His eyes close at last, and his paw gives a wave. “No net,” he murmurs. “Just friends, and a song.” And he snores all the night long.',
  'The birds tuck their heads under wings, one by one. The lantern glows low, and the singing is done. Flitter-flutter, peep-peep-peep… A friend is a friend you keep. Goodnight, Ottoway. Goodnight, {name}.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'In Fernhallow Wood, when the moon’s riding high, a partridge called Pipwick sings loud to the sky: “I’m the best little singer from here to the sea!” And {name}, with a lantern, whispers, “Shh… goodness me, it’s as late as can be!”',
  'Down the hill, in a cave, lies a bear, wide awake. Big Ottoway Honeyhush grumbles, “For goodness’ sake! One sheep, two sheep, forty-eleven… that’s not right! I’ve counted all week, and I can’t sleep tonight!”',
  'Then he hears Pipwick singing, so loud and so clear. “A singer!” says Ottoway. “Just what I need here!” He tiptoes outside with his big butterfly net, and SWISH! Pipwick is caught, just as cross as can get.',
  '“You’ll sing me to sleep every night,” says the bear, “for always and ever, from my big comfy chair.” Pipwick wriggles and flutters with all of his might, but the net holds him snug, and its knots hold him tight.',
  'Then Pipwick whispers a sneaky plan, too: “Let me go, and I’ll bring all my best friends to you! The robins, the wrens, and my cousin the lark, I’ll lead every one to your net, after dark!”',
  'But Ottoway frowns, and he scratches his ear. “You’d trade all your friends just to get yourself clear? That’s a bird I can’t trust, not awake or asleep!” Flitter-flutter, peep-peep-peep! A friend is a friend you keep!',
  'Little Pipwick goes quiet. His feathers droop low. “That was a mean thing to say, and I know.” He thinks of the larks and the wrens and the rest, who once gave him berries and fixed up his nest.',
  'Then {name} lifts the lantern and looks at the bear. “Why use a net? Couldn’t you just ask, with care?” The bear hangs his head. “Who would sing for a grump? I just sit in my cave in a big grumpy slump.”',
  'Then Pipwick sits up, and he fluffs out his chest. “I’m sorry. I won’t trade my friends. They’re the best. But I’ll sing for you, bear, if you open this net, and I’ll ASK them to come. They’re the kindest I’ve met.”',
  'So Ottoway sighs, and he opens it wide. Out hops little Pipwick, and flutters outside. Up, up through the ferns, till he’s gone from the light. The bear sits alone. “Well. He won’t come back tonight.”',
  'But listen! A rustle! A flutter of wings! Here’s Pipwick, and with him, a whole choir that sings: three robins, two wrens, and a lark with a bow. “I asked them,” says Pipwick, “and they all said, ‘Let’s go!’”',
  'They sing in a circle, so soft and so deep, while {name} hums along, as quiet as sleep. The ferns stop their swaying, and the moon bends to hear: Flitter-flutter, peep-peep-peep! A friend is a friend you keep!',
  'Big Ottoway yawns, a great yawn like a cave. His eyes close at last, and his paw gives a wave. “No net,” murmurs Ottoway, “just friends, and a song.” And he snores the soft snore he’s been missing so long.',
  'The birds tuck their heads under wings, one by one. The lantern glows low, and the singing is done. Flitter-flutter, peep-peep-peep… A friend is a friend you keep. Goodnight, Ottoway. Goodnight, Pipwick. Goodnight, {name}.',
];

export default {
  id: 'pipwick-pennyroyal-sings-for-a-grump',
  title: 'Pipwick Pennyroyal Sings for a Grump (Peep-Peep-Peep!)',
  mood: 'bedtime',
  genre: 'fablesTogether',
  voice: 'rhyme-chant',
  touches: ['shout-along', 'grumpy-heart', 'slow-down'],
  source: { tale: 'The Partridge and the Fowler', origin: 'Aesop’s Fables (Townsend no. 293)' },
  blurb:
    'A sleepless bear nets a show-off partridge to sing him lullabies forever, so the partridge offers to swap in all his friends instead. Big mistake. {name} brings a lantern and one good question, and everyone shouts the chorus: a friend is a friend you keep!',
  lesson: 'Never trade away your friends to get yourself out of trouble.',
  artStyle:
    'Soft, velvety pastel and chalk on deep blue paper, with glowing lantern light and gentle moonlight, in midnight blue, moss green, fern gold and berry red, set in Fernhallow Wood: tall curling ferns, a babbling brook, mossy stones and a round cave mouth on a hillside, with a huge low moon and a faint ringed planet. Ottoway Honeyhush is an enormous shaggy brown bear with droopy tired eyes, dark rings under them, a patchwork quilt round his shoulders and a long-handled butterfly net with a wooden hoop; he counts on his claws and gets it wrong. Pipwick Pennyroyal is a small round grey-and-chestnut partridge with an orange face, a puffed-out chest and a tiny red feather that sticks straight up on his head like a conductor’s baton. His friends: three robins, two wrens, and a lark wearing a little blue bow. The child carries a round paper lantern. Each page has a small row of fern-leaf notes for the chorus, which glows brighter whenever the refrain comes.',
  scenes: [
    'Moonlit Fernhallow Wood: Pipwick on a mossy stone singing at the top of his voice, feather up; the child with a lantern, finger to lips.',
    'Inside a round cave: Ottoway wide awake under his quilt, counting sheep on his claws, sheep-shaped clouds muddled above his head.',
    'Ottoway tiptoeing out of the cave with a big butterfly net; SWISH, Pipwick caught inside, furious.',
    'Pipwick wriggling in the net while Ottoway settles into a big comfy chair, quilt and all.',
    'Pipwick whispering behind his wing, sneaky-eyed; tiny robins, wrens and a lark drawn in a thought bubble walking into the net.',
    'Ottoway frowning and scratching his ear; the chorus notes glowing.',
    'Pipwick drooping in the net, a memory picture of friends sharing berries and patching his nest.',
    'The child holding up the lantern, talking to the bear; the bear hanging his head, slumped at the cave mouth.',
    'Pipwick sitting up tall and puffing out his chest, saying sorry.',
    'Ottoway opening the net wide; Pipwick fluttering off into the ferns; the bear alone and sad.',
    'Out of the dark: Pipwick returning with three robins, two wrens and a lark with a blue bow.',
    'The birds singing in a circle around the bear, the child humming, the moon leaning low, the brook calm.',
    'Ottoway asleep at last in his comfy chair, one paw waving, the butterfly net leaning forgotten.',
    'Birds tucked up along the bear’s chair and the cave ledge, heads under wings; the lantern glowing low; the child yawning.',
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
      ask: 'What should Pipwick try first, {name}: a wiggle or a sweet little song?',
      options: [
        { icon: '🪶', label: 'A wiggle', line: 'Wiggle, wiggle… still stuck.' },
        { icon: '🎶', label: 'A sweet song', line: 'Tweedle-dee… still stuck.' },
      ],
    },
    {
      afterPage: 11,
      ask: 'How should {name} join in the lullaby: hum it or whisper it?',
      options: [
        { icon: '🎵', label: 'Hum it', line: '{name} hums along, so soft and so sleepy.' },
        { icon: '🤫', label: 'Whisper it', line: 'Psst-psst-psst…' },
      ],
    },
  ],
} satisfies StarterStory;
