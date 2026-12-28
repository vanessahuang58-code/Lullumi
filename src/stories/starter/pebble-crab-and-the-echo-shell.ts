import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Polish, polish, plum!',
  '{name} finds a shell.',
  'Gulls! BOOM! Hide!',
  'A seal! BOOM! Hide!',
  'A lobster! BOOM! Hide!',
  'Everyone hides.',
  'Nib is lonely.',
  '“COME AND SHARE!”',
  'It’s tiny Nib!',
  'Snip, snip. Fair shares!',
  '“THANK YOU, NIB!”',
  'Big voice, small crab.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Nib is a tiny crab. He finds a big purple plum on the beach. He rubs it until it shines. “It’s mine!” he says.',
  '{name} is here for a picnic. {name} gives Nib a curly shell. When you talk in it, your voice sounds HUGE!',
  'Two birds see the shiny plum. “Give us that!” Nib talks in the shell. “NO!” It goes BOOM! “Who has that big, deep voice?” The birds are scared, and they fly away!',
  'Then a seal wants the plum. BOOM! “Who has that big, deep voice?” She hides!',
  'Then a big lobster wants the plum. BOOM! “Who has that big, deep voice?” He hides too!',
  'Now everyone is hiding. They’re all scared of the voice. And they’re all hungry.',
  'Nib has his plum. But nobody will play with him now. He is lonely. “Use the shell to say something kind,” says {name}.',
  'So Nib says in the shell, “COME OUT, EVERYONE! COME AND SHARE!”',
  'They all come out to look. Where is the giant? There is no giant! The big voice is tiny little Nib!',
  'Nib cuts the plum into slices. Now everyone gets some, and he has friends to eat with!',
  'The lobster wants to try the shell. “THANK YOU, NIB!” BOOM!',
  'So if you hear a big, deep voice at the beach, don’t be scared. It’s just Nib, calling his friends!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Down on Crumple Cove, where the rock pools shine, a tiny crab named Nib found a fat purple plum. He polished it till it shone. “Mine!”',
  '{name} found a curly pink shell and gave it to Nib. “Talk inside it,” said {name}. Nib’s little voice came out HUGE!',
  'Two gulls saw the shine from the sky. “Give us that plum!” Nib boomed in the shell, “NO!” “Who’s that voice so big and deep?” Away they flapped.',
  'Then a seal flopped up the rocks. “That plum is mine!” BOOM went the shell. “Who’s that voice so big and deep?” She hid.',
  'Then came a lobster, big and boastful. “I’m the biggest in the bay!” BOOM! “Who’s that voice so big and deep?” He hid too!',
  'Now the gulls, the seal and the lobster were all hiding, and all of their tummies were rumbling.',
  'Nib looked at his plum. It was too quiet with no one to play. “Use the shell to say something kind,” said {name}.',
  'So Nib held up the shell and boomed, “COME OUT, EVERYONE! THERE’S PLENTY TO SHARE!”',
  'Out they peeped. And the giant with the big, deep voice? It was a crab the size of a button!',
  'Nib snipped the plum into slices, measuring twice so every slice was fair. {name} shared the picnic too.',
  'The lobster asked to try the shell. He took a big breath and boomed, “THANK YOU, NIB!”',
  'Now, if you hear a voice so big and deep on Crumple Cove, it’s only Nib, calling his friends to lunch.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Down on Crumple Cove, where the rock pools gleam, a little crab named Nib found a fat purple plum that had rolled from a picnic. He polished it with his claw until it shone like a lamp.',
  '{name} found a curly shell with a pink spiral band. “Talk into it,” said {name}. Nib whispered, “Hello,” and the shell boomed, “HELLO-O-O!”',
  'Two gulls saw the shine from the sky. “Give us that plum!” Nib boomed in the shell, “THAT’S MY PLUM!” The gulls flapped away: “Who’s that voice so big and deep? Hide! Hide!”',
  'Next flopped a seal, all whiskers and yawn. “That plum is mine now.” BOOM! “NO, IT ISN’T!” She slid off fast. “Who’s that voice so big and deep? Hide! Hide!”',
  'Then came a lobster, enormous and proud. “I’m the biggest in the bay!” BOOM! “I’M BIGGER!” The lobster went pale. “Who’s that voice so big and deep? Hide! Hide!”',
  'Now the gulls hid in the seaweed, the seal in a crack and the lobster in a sand bucket, claws sticking up like flowers. All their tummies grumbled. “There’s a giant out there!”',
  'Nib looked at his plum. It was awfully quiet with no one to play. “This plum is too big for one crab.” {name} tapped the shell. “Then say so!”',
  'So Nib lifted the shell and boomed, “COME OUT, EVERYONE! THERE’S PLENTY TO SHARE!” Whispers came back: “Who’s that voice so big and deep? Let’s peep!”',
  'Out came the gulls, the seal and the lobster. And the giant? A crab the size of a button, holding a shell! “It was YOU?” laughed the lobster.',
  'Nib snipped up the plum, measuring twice, so every slice was exactly the same. Then {name} added the picnic, and the gulls flapped applause.',
  'The lobster borrowed the shell and boomed the kindest big words he could find: “THANK YOU, NIB! SORRY FOR BEING SO GRABBY!”',
  'So if you hear a big, deep voice on Crumple Cove, don’t hide. It’s only Nib, calling, “LUNCH!” And everyone comes with a leap.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Down on Crumple Cove, where the rock pools gleam, a little pebble crab found a lunch like a dream: a fat purple plum from a picnic up high. Nib polished and polished till it shone like a lamp.',
  '{name} was digging nearby and found a curly shell with a pink spiral band. “Talk into this,” said {name}, “and you’ll sound like a whale!” Nib whispered, “Hello.” The shell boomed, “HELLO-O-O!”',
  'Two gulls spied the shine and swooped from the sky. “Little crab, step aside!” Nib ducked in the shell and boomed, “THAT’S MY PLUM!” The gulls flapped in a panic: “Who’s that voice so big and deep? Hide! Hide! Away we creep!”',
  'Next flopped a seal, all whiskers and yawn. “That plum is mine from now on.” Nib boomed, “NO, IT ISN’T!” and she slid away fast. “Who’s that voice so big and deep? Hide! Hide! Away we creep!”',
  'Then clattered a lobster, enormous and proud. “I’m the biggest in the bay. Hand it here!” Nib boomed, “I’M BIGGER!” The lobster went pale. “Who’s that voice so big and deep? Hide! Hide! Away we creep!”',
  'Now gulls in the seaweed, a seal in a crack and a lobster in a sand bucket, claws up like a bunch of flowers, who wouldn’t come back. Their tummies all grumbled. They whispered, “Oh dear! There’s a giant out there!”',
  'Nib looked at his plum. It was awfully quiet with no one to play. “This plum is too big for one crab,” he said. {name} tapped the curly shell. “Then let the shell help you say so!”',
  'So Nib took a breath, lifted the shell, and boomed, “COME OUT, EVERYONE! THERE’S PLENTY TO SHARE!” Whispers came back: “Who’s that voice so big and deep? Shall we look? Just one small peep?”',
  'Out peeped the gulls. Out wiggled the seal. Out crept the lobster. And there stood the giant: a crab the size of a button, holding a shell! “It was YOU?” laughed the lobster.',
  'Nib snipped up the plum and measured each slice twice (he was that sort of crab), one for each beak, each flipper and claw. Then {name} added the picnic, and the gulls flapped applause.',
  'The lobster asked, “May I try?” He held up the shell and boomed the biggest kind words he could find: “THANK YOU, NIB! AND SORRY FOR BEING SO GRABBY!”',
  'So if you hear a big voice on Crumple Cove, shout it with me: “Who’s that voice so big and deep?” It’s Nib, calling, “LUNCH!” And everyone comes with a leap.',
];

/** Ages 8-9 challenging. */
const step6: PageTexts = [
  'Down on Crumple Cove, where the rock pools gleam, a little pebble crab found a lunch like a dream: a plum, fat and purple, rolled down from a picnic up high. Nib polished it, polished it, polished it more, till it shone like a lamp on the Crumple Cove shore.',
  '{name} was nearby, digging moats in the sand, and found a curly shell with a pink spiral band. “Talk into this,” said {name}, “and you’ll sound like a whale!” Nib whispered, “Hello,” and the whisper set sail: “HELLO-O-O!”',
  'Two gulls saw it shine from the clouds, and they dived with their beaks open wide. “A plum!” they both squawked. “Little crab, step aside!” Nib ducked in the shell and he boomed, “THAT’S MY PLUM!” The gulls flapped in a panic: “Who’s that voice so big and deep? Hide! Hide! Away we creep!”',
  'Next flopped a seal, all whiskers and yawn. “That plum,” she said sweetly, “is mine from now on.” Nib boomed in the shell, “NO, IT ISN’T, YOU KNOW!” and the seal slid away to the rock pools below. “Who’s that voice so big and deep? Hide! Hide! Away we creep!”',
  'Then clattered a lobster, enormous and proud, with claws like two shovels and talk twice as loud. “I’m the biggest in all of the bay. Hand it here!” Nib boomed, “I’M BIGGER!” The lobster went pale with fear. “Who’s that voice so big and deep? Hide! Hide! Away we creep!”',
  'Now gulls in the seaweed, a seal in a crack, a lobster in a sand bucket, claws up like a bunch of flowers, who wouldn’t come back. Their tummies all grumbled. They whispered, “Oh dear! There’s a giant out there, and its lunch is right here.”',
  'Nib looked at his plum. Nib looked at the bay. It was awfully quiet with no one to play. “This plum is too big for one crab,” he said low. {name} tapped the curly shell. “Then let the shell help you say so!”',
  'So Nib took a breath, and he lifted the shell, and he boomed out the kindest big words he could tell: “COME OUT, EVERYONE! THERE’S PLENTY TO SHARE!” And whispers came back from here, there and everywhere: “Who’s that voice so big and deep? Shall we look? Just one small peep?”',
  'Out peeped the gulls. Out wiggled the seal. Out crept the lobster to see what was real. And there stood the giant, all puffed up with pride: a crab the size of a button, with a shell by his side! “It was YOU?” laughed the lobster.',
  'Nib snipped up the plum with his fussy small claws, and he measured each slice twice, because fair is fair, one for each beak, and for flippers and claws. Then {name} spread out the picnic, the whole bag of it, and the gulls flapped their wings in a happy applause.',
  'When the crumbs were all gone, the lobster asked, “May I try?” He held up the shell, gave a sniff and a sigh, and boomed out the biggest kind words he could find: “THANK YOU, NIB! AND SORRY FOR BEING SO GRABBY!” The seal clapped. The gulls didn’t mind.',
  'So if you’re on Crumple Cove when the tide’s going out, and you hear a big voice and you’re not sure what it’s about, just shout it with me: “Who’s that voice so big and deep?” It’s Nib, calling, “LUNCH!” And everyone comes with a leap. (Unless he sneezes. Then the whole cove jumps.)',
];

export default {
  id: 'pebble-crab-and-the-echo-shell',
  title: 'The Pebble Crab and the Echo Shell',
  mood: 'daytime',
  genre: 'funny',
  voice: 'rhyme-chant',
  touches: ['small-outsmarts-big', 'shout-along'],
  blurb:
    'Tiny crab Nib finds a curly shell that makes his voice sound enormous, and soon the greedy gulls, a sly seal and a boastful lobster all think a sea giant is guarding his plum. Shout the big, deep chorus with {name}!',
  lesson: 'A big voice is best used for kind, sharing words.',
  artStyle:
    'Sunny seaside picture-book art in chunky gouache over a sandy paper texture, with the bounce of a read-aloud classic: a pebbly cove with turquoise rock pools, ribbons of green seaweed, a striped picnic blanket on the dunes. Nib is a pebble-grey crab no bigger than a button, with round black eyes on stalks and one claw always raised; the echo shell is a curly cream shell with a pink spiral band, drawn with comic sound-lines pouring out. Two scruffy white gulls with yellow beaks, a plump speckled grey seal with long whiskers, and a huge blue-brown lobster who puffs out his chest. Big hand-lettered BOOM words in the sky. Warm, funny and safe, never scary.',
  scenes: [
    'Tiny pebble-grey Nib hugging a fat purple plum by a turquoise rock pool.',
    '{name} kneeling in the sand, holding out a curly pink-banded shell to Nib.',
    'Nib booming into the shell; two gulls flapping off in a flurry of feathers.',
    'A speckled seal sliding away into a rock pool, whiskers twitching.',
    'A huge boastful lobster turning pale as BOOM letters fill the sky.',
    'Gulls in seaweed, a seal in a crack, a lobster in a red sand bucket.',
    'Nib alone with the plum on a quiet beach, {name} tapping the shell.',
    'Nib holding up the shell, big kind words in rainbow letters.',
    'Everyone peeping out to find the giant is a button-sized crab.',
    'Nib snipping the plum into slices on the striped picnic blanket.',
    'The lobster booming “THANK YOU” into the shell while the seal claps.',
    'Sunset on Crumple Cove, everyone running to lunch at Nib’s call.',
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
      ask: 'What should {name} and Nib shout into the shell first: a big HELLO, or a big ROAR?',
      options: [
        {
          icon: '👋',
          label: 'A big HELLO',
          line: '“HELLO!” The shell booms like thunder.',
        },
        {
          icon: '🦁',
          label: 'A big ROAR',
          line: '“ROAR!” The shell booms like thunder.',
        },
      ],
    },
    {
      afterPage: 9,
      ask: 'What should {name} share from the picnic: crunchy crackers, or juicy grapes?',
      options: [
        {
          icon: '🍘',
          label: 'Crunchy crackers',
          line: '{name} opens a box of crunchy crackers.',
        },
        {
          icon: '🍇',
          label: 'Juicy grapes',
          line: '{name} opens a bag of juicy green grapes.',
        },
      ],
    },
  ],
} satisfies StarterStory;
