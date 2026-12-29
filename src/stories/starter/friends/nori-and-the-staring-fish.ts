import type { PageTexts, StarterStory } from '../types';

// Told in an old fairy-tale rhythm (“and the fish, oh, the fish…”), with
// things in threes, and a tiny surprise visitor on the very last page.

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Once, in the icy sea, lived Nori.',
  'Nori had a tusk. The fish stared.',
  'Cod stared. Halibut stared. Herring stared!',
  'A seaweed scarf? It floated off.',
  'An ice hat? It melted.',
  'Swim backwards? Bonk!',
  '{name} came to the ice with Pip.',
  '“Please don’t stare.” “I won’t,” said {name}.',
  'The tusk is a tooth! It feels the water.',
  'Brrr! The herring were lost.',
  '“Help!” Nori felt the water.',
  '“Follow me!”',
  'Out to the open sea! Safe!',
  '“We think your tusk is wonderful!”',
  'Nori held her tusk high.',
  'A unicorn bowed. Goodnight, {name}.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Far away, in a very cold sea, there lived a little narwhal. A narwhal is a kind of whale. Her name was Nori.',
  'Nori had a long, twisty tusk on the front of her head. It looked like a horn. And the fish, oh, the fish: they stared.',
  'Little fish stared at it. Big fish stared at it. Even a thousand silver fish stared, all at once! Nori didn’t like it.',
  'So Nori wanted to hide her tusk. She put a scarf on it, made of seaweed. But the scarf floated away. The fish stared even more.',
  'Then she made a hat out of ice. But the hat melted. Drip, drip! The fish stared even more.',
  'Then she swam backwards, so they couldn’t see it. But she couldn’t see where she was going! Bonk! She hit some ice. And still the fish stared.',
  'One night, {name} and Pip the penguin came to sit on the ice. They saw Nori. She was all alone, and she looked sad.',
  'Nori looked up at them. “Please don’t stare at me,” she said. “I won’t,” said {name}. “But can I ask you something? What is your tusk for?”',
  '“It’s really a very long tooth,” said Nori. “It can feel the water. It tells me if the water is warm or cold.”',
  'That night, it got very cold. More and more of the sea turned to ice. The silver fish were stuck under it! They couldn’t find the way out.',
  '“Help!” they cried. Nori didn’t hide her tusk now. She used it to feel the water. The water was warmer that way. So that was the way out!',
  '“Follow me!” said Nori. All the fish swam behind her in a long, silver line.',
  'They swam out from under the ice, into the open sea. Green and pink lights danced in the sky. All the fish were safe!',
  'The fish looked at her tusk again. “Why do you always stare at me?” asked Nori. “Because your tusk is wonderful!” said a little fish. “We want to touch it!”',
  'So Nori let them touch it, one by one. She didn’t hide her tusk ever again. She held it up high!',
  'Far away on the land, a unicorn saw Nori. The unicorn has a horn too! It bowed its head to say hello. Goodnight, {name}.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Once, in the icy northern sea, where the water is dark and the ice is white, there lived a little narwhal named Nori.',
  'Nori had a tusk, long and twisty, like a seashell spiral. And the fish, oh, the fish: they stared.',
  'The little cod stared. The big halibut stared. And the whole silver school of herring stared, all at once, with a thousand round eyes.',
  'So Nori tried to hide her tusk. First, she wrapped it in a seaweed scarf. But the scarf floated off, and the fish stared even more.',
  'Then she tried an ice hat. But the hat melted, drip, drip, drip, and the fish stared even more.',
  'Then she swam backwards, tusk last. But she bumped into an iceberg, bonk, and the fish, oh, the fish: they stared most of all.',
  'One night, {name} came to the edge of the ice with Pip the penguin to watch the northern lights. And there was Nori, alone, with her tusk tucked down.',
  'Nori peeked up through a hole in the ice. “Please don’t stare,” she said. “I won’t,” said {name}. “But can I ask what your tusk is for?”',
  '“It’s a tooth, really,” said Nori. “A very, very long tooth. And it can feel the water: if it’s warm or cold, salty or fresh.”',
  'That night, the sea grew colder and colder. The ice spread and spread. And the silver herring, the whole school of them, were lost under the ice.',
  '“Help!” cried the herring. Nori did not stop to hide her tusk. She held it out and felt the water. Colder this way. Warmer that way. Open sea, THAT way!',
  '“Follow me!” said Nori. And the herring followed. And the halibut followed. And the little cod followed, all in a long, silver line through the dark.',
  'Out into the open sea they swam, under the green and pink northern lights. Every fish was safe.',
  'Then the fish, oh, the fish: they stared. “Why do you always stare?” asked Nori. “Because we think your tusk is wonderful,” said the little cod. “We wanted to ask if we could touch it.”',
  'So Nori let them, one by one. And from that night on, the fish still stared. But now Nori knew why. And she held her tusk up high.',
  'And far away on the shore, under the dancing lights, a white unicorn with a sunrise mane looked out at the narwhal. One horn bowed to the other. Goodnight, Nori. Goodnight, {name}.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Once, in the icy northern sea, where the water is deep and dark and the ice is white as sugar, there lived a little narwhal named Nori.',
  'Nori had a tusk, long and twisty, spiraled like a seashell, pointing straight out in front of her. And the fish, oh, the fish: they stared.',
  'The little cod stared. The big flat halibut stared. And the whole silver school of herring stared, all at once, with a thousand round, unblinking eyes.',
  'So Nori tried to hide her tusk. First, she wrapped it up in a long seaweed scarf. But the scarf floated away, and the fish stared even more.',
  'Then she tried wearing a hat made of ice. But the hat melted, drip, drip, drip, and the fish stared even more than before.',
  'Then she swam backwards, tusk last, so nobody would see it. But she bumped right into an iceberg, bonk, and the fish, oh, the fish: they stared most of all.',
  'One night, {name} came to the edge of the ice with Pip the penguin to watch the northern lights. And there was Nori, all alone, with her tusk tucked down.',
  'Nori peeked up through a hole in the ice. “Please don’t stare,” she said quietly. “I won’t,” said {name}. “But can I ask what your tusk is for?”',
  '“It’s a tooth, really,” said Nori. “A very, very long tooth. And it can feel the water all around me: whether it’s warm or cold, salty or fresh.”',
  'That night, the sea grew colder and colder. The ice spread and spread across the water. And the silver herring, the whole school of them, were lost under the ice.',
  '“Help!” cried the herring. Nori did not stop to hide her tusk. She held it out and felt the water. Colder this way. Warmer that way. Open sea, THAT way!',
  '“Follow me!” said Nori. And the herring followed. And the halibut followed. And the little cod followed, all in a long, shining silver line through the dark.',
  'Out into the open sea they swam, under the green and pink northern lights that rippled across the sky. Every single fish was safe.',
  'Then the fish, oh, the fish: they stared. “Why do you always stare?” asked Nori. “Because we think your tusk is wonderful,” said the little cod. “We just wanted to ask if we could touch it.”',
  'So Nori let them, one by one, very gently. And from that night on, the fish still stared. But now Nori knew why. And she held her tusk up high.',
  'And far away on the snowy shore, under the dancing lights, a white unicorn with a sunrise mane looked out across the water at the narwhal. One horn bowed to the other. Goodnight, Nori. Goodnight, {name}.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Once, in the icy northern sea, where the water is deep and dark and the ice is white as sugar, there lived a little narwhal named Nori, who was kind and gentle and rather shy.',
  'Nori had a tusk, long and twisty, spiraled like a seashell, pointing straight out in front of her wherever she went. And the fish, oh, the fish: they stared.',
  'The little cod stared. The big flat halibut stared. And the whole silver school of herring stared, all at once, with a thousand round, unblinking eyes, which is a great many eyes.',
  'So Nori tried to hide her tusk. First, she wrapped it up in a long green seaweed scarf. But the scarf floated away on the current, and the fish stared even more.',
  'Then she tried wearing a tall hat carved out of ice. But the hat melted, drip, drip, drip, into the sea, and the fish stared even more than before.',
  'Then she swam backwards, tusk last, so that nobody would see it. But she bumped right into an iceberg, bonk, and the fish, oh, the fish: they stared most of all.',
  'One night, {name} came to the edge of the ice with Pip the penguin to watch the northern lights. And there below the ice was Nori, all alone, with her tusk tucked down.',
  'Nori peeked up through a round hole in the ice. “Please don’t stare,” she said quietly. “I won’t,” said {name}. “But can I ask what your tusk is for? I’ve always wondered.”',
  '“It’s a tooth, really,” said Nori. “A very, very long tooth. And it can feel the water all around me: whether it’s warm or cold, salty or fresh. It’s like having a nose that feels.”',
  'That night, the sea grew colder and colder. The ice spread and spread across the water, closing up the gaps. And the silver herring, the whole school of them, were lost under the ice.',
  '“Help!” cried the herring. Nori did not stop to hide her tusk, not even for a moment. She held it out and felt the water. Colder this way. Warmer that way. Open sea, THAT way!',
  '“Follow me!” said Nori. And the herring followed. And the halibut followed. And the little cod followed, all in a long, shining silver line through the dark, cold water.',
  'Out into the open sea they swam, under the green and pink northern lights that rippled across the sky like ribbons. Every single fish was safe.',
  'Then the fish, oh, the fish: they stared. “Why do you always stare?” asked Nori. “Because we think your tusk is wonderful,” said the little cod. “We were just too shy to ask if we could touch it.”',
  'So Nori let them, one by one, very gently. And from that night on, the fish still stared. But now Nori knew why. And she held her tusk up high, and was not shy about it anymore.',
  'And far away on the snowy shore, under the dancing lights, a white unicorn with a sunrise mane and a glowing horn looked out across the water at the narwhal. One horn bowed to the other. Goodnight, Nori. Goodnight, {name}.',
];

/** Ages 8-9 challenging. */
const step6: PageTexts = [
  'Once, in the icy northern sea, where the water is deep and dark and the ice is white as sugar, there lived a little narwhal named Nori, who was kind and gentle and rather shy, and who liked to sing to herself under the ice.',
  'Nori had a tusk, long and twisty, spiraled like a seashell, pointing straight out in front of her wherever she went, as long as she was. And the fish, oh, the fish: they stared.',
  'The little cod stared. The big flat halibut stared. And the whole silver school of herring stared, all at once, with a thousand round, unblinking eyes, which is a very great many eyes to be stared at by.',
  'So Nori tried to hide her tusk. First, she wrapped it up in a long green seaweed scarf, round and round. But the scarf floated away on the current, and the fish stared even more.',
  'Then she tried wearing a tall hat carved out of ice, which she thought looked rather fine. But the hat melted, drip, drip, drip, into the sea, and the fish stared even more than before.',
  'Then she swam backwards, tusk last, so that nobody would see it at all. But she bumped right into an iceberg, bonk, and the fish, oh, the fish: they stared most of all.',
  'One night, {name} came to the edge of the ice with Pip the penguin to watch the northern lights. And there below the ice was Nori, all alone, with her tusk tucked down against her chest.',
  'Nori peeked up through a round hole in the ice. “Please don’t stare,” she said quietly. “I won’t,” said {name}. “But can I ask what your tusk is for? I’ve always wondered about that.”',
  '“It’s a tooth, really,” said Nori. “A very, very long tooth. And it can feel the water all around me: whether it’s warm or cold, salty or fresh, still or moving. It’s like having a nose that feels.”',
  'That night, the sea grew colder and colder. The ice spread and spread across the water, closing up the gaps one by one. And the silver herring, the whole school of them, were lost under the ice.',
  '“Help!” cried the herring, swirling in the dark. Nori did not stop to hide her tusk, not even for a moment. She held it out and felt the water. Colder this way. Warmer that way. Open sea, THAT way!',
  '“Follow me!” said Nori. And the herring followed. And the halibut followed. And the little cod followed, all in a long, shining silver line through the dark, cold water, with Nori in front.',
  'Out into the open sea they swam, under the green and pink northern lights that rippled across the sky like silk ribbons. Every single fish was safe, from the biggest to the smallest.',
  'Then the fish, oh, the fish: they stared. “Why do you always stare?” asked Nori. “Because we think your tusk is wonderful,” said the little cod. “We were just too shy to ask if we could touch it.”',
  'So Nori let them, one by one, very gently. And from that night on, the fish still stared. But now Nori knew why. And she held her tusk up high, and sang under the ice, and was not shy about it anymore.',
  'And far away on the snowy shore, under the dancing lights, a white unicorn with a sunrise mane and a softly glowing horn looked out across the water at the narwhal. One horn bowed to the other. Goodnight, Nori. Goodnight, {name}.',
];

export default {
  id: 'nori-and-the-staring-fish',
  title: 'Nori and the Staring Fish',
  mood: 'bedtime',
  genre: 'friends',
  blurb:
    'Nori the narwhal tries everything to hide her long, twisty tusk from the staring fish. Then {name} asks what it’s for, and one cold night her tusk is exactly what the lost fish need.',
  lesson:
    'The thing that makes you different can be a gift, and people may stare because they think it’s wonderful.',
  artStyle:
    'Deep, glowing arctic-sea picture-book art in soft watercolour and ink, in the Lullumi Storybook Galaxy look (Night mode), like an old fairy tale. Nori is a small, pale grey-blue narwhal with soft speckles and a long, pearly, spiraled tusk. Rich dark-blue water under white sea ice, round breathing holes, icebergs, a silver school of herring with big round eyes, a little cod and a flat halibut. Green and pink northern lights rippling above. The child and Pip (a small penguin in a red bow tie) at the ice edge. On the last page only, tiny on a far snowy shore: a white unicorn with a pink-gold sunrise mane and a softly glowing horn.',
  scenes: [
    'Nori swimming alone under white sea ice.',
    'Nori’s long spiral tusk; fish staring from all sides.',
    'A thousand round herring eyes staring at once.',
    'Nori’s seaweed scarf floating away.',
    'Nori’s ice hat melting, drip, drip.',
    'Nori swimming backwards into an iceberg.',
    'The child and Pip at the ice edge under the northern lights.',
    'Nori peeking up through a hole in the ice.',
    'Nori explaining her tusk, little ripple lines around its tip.',
    'The sea freezing over; the herring lost under the ice.',
    'Nori holding out her tusk, feeling the water.',
    'A long silver line of fish following Nori through the dark.',
    'Fish swimming out into the open sea under the lights.',
    'The little cod asking to touch the tusk.',
    'Nori proudly holding her tusk high.',
    'A tiny unicorn on a far shore bowing to the narwhal.',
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
      ask: 'How should {name} say hello to Nori: tap gently on the ice, or sing a little hello song?',
      options: [
        {
          icon: '🧊',
          label: 'Tap on the ice',
          line: '{name} tapped gently on the ice: tap, tap, tap.',
        },
        {
          icon: '🎵',
          label: 'Sing hello',
          line: '{name} sang a little hello song, soft and low.',
        },
      ],
    },
    {
      afterPage: 12,
      ask: 'How can {name} help from up on the ice: shine a lantern down, or cheer them on with Pip?',
      options: [
        {
          icon: '🏮',
          label: 'Shine a lantern',
          line: '{name} shone a lantern down through the ice to light their way.',
        },
        {
          icon: '📣',
          label: 'Cheer with Pip',
          line: '{name} and Pip cheered from the ice: “Keep going! You can do it!”',
        },
      ],
    },
  ],
} satisfies StarterStory;
