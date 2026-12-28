import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Hmph. MY tart!',
  'Magnificent slug!',
  'GRRRUMBLE!',
  'Glossy feathers!',
  'Mm-mm.',
  'Psst, says {name}.',
  'Sing, please!',
  'CAAAW! Oops!',
  'Safe!',
  'I’m hungry.',
  'Please?',
  'Share!',
  'Goodnight. Hmph.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  '{name} sits by a tree. Ursula the crow sits in it with a tart. That’s a little pie. A fox walks up. “Hmph! MY tart!” she says.',
  '“What a great moon!” says Orlando the fox. “What a great slug!” The slug, Slimbert, turns pink. “You say that about everything,” says Ursula.',
  'GRRRUMBLE! “What was that?” asks Ursula. It’s Orlando’s tummy! He’s so hungry.',
  '“What pretty feathers you have!” says Orlando. Nobody says nice things to Ursula. She feels so good!',
  '“I hear that you sing so well!” says Orlando. She can’t answer. Her mouth is full of tart. “Mm-mm.”',
  '“He just wants your tart,” whispers {name}. “He told the slug nice things too!” “Mm,” says Ursula.',
  '“Please sing for me!” says Orlando. Nobody ever asked her to sing before! She really wants to.',
  'So she opens her mouth. “CAAAAAW!” It sounds awful! And the tart falls out! Down, down it goes. {name} runs to get it.',
  '{name} catches it! It’s safe! “You said nice things just to get my tart!” says Ursula.',
  '“Yes,” says Orlando. He’s sad. “I had no supper. I didn’t think you would share.” “Did you ask me?” “No.”',
  '“Then ask her nicely,” says {name}. So he does. “Ursula, may I please have some of your tart?” “Yes, you may!”',
  'So they share it. “You don’t really sing well,” says Orlando. “But I liked it!” That’s the truth this time.',
  'Ursula sings them a soft bedtime song. Caw, caw. “Goodnight, {name},” says Orlando. “Hmph! Goodnight,” says Ursula.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Ursula the crow has a blackberry tart for bedtime. A fox strolls up. “Evening, Ursula.” “Hmph. It’s MY tart.”',
  '“Magnificent moons!” says Orlando the fox. “Magnificent slug!” Slimbert the slug goes pink. “You say that about everything,” says Ursula.',
  'GRRRUMBLE. “Thunder?” asks Ursula. “My tummy,” says Orlando. {name}, on the bench below, thinks Orlando missed supper.',
  '“Your feathers are so glossy!” “They stick up like a broom.” “A glossy broom!” Ursula fluffs. Nobody says nice things to her.',
  '“I heard you humming,” says Orlando. “Like a nightingale!” Ursula’s beak is full of tart. “Mm-mm,” she says. (It was her.)',
  '“Orlando called the slug magnificent too,” whispers {name}. “He wants your tart.” Ursula squints. “Mm.” That means “Good point.”',
  '“Please sing one note,” begs Orlando, “finest singer on Larkspur Lane!” Ursula wobbles. Nobody has ever asked her to sing.',
  'Ursula forgets the warning from {name}. She opens her beak wide. “CAAAAAW!” It sounds like a rusty gate. Down falls the tart!',
  'Safe! Orlando’s mouth hangs open. Ursula flaps down. “You only said nice things to get my tart!”',
  'Orlando’s ears droop. “Yes. I missed supper. I didn’t think you’d share.” “Hmph. Did you try asking?” “…No.”',
  '“Ask properly,” says {name}. Orlando takes a breath. “Ursula, may I please have a piece?” “Since you asked properly.”',
  'They share the tart. “Your singing is croaky,” says Orlando. “But I liked it.” Ursula nods. “Honest talk, yes. Sweet talk, no.”',
  'Ursula sings a soft, croaky lullaby. Orlando curls up. {name} yawns. “Goodnight, glossy broom.” “Hmph. Goodnight.”',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Under two small moons, Ursula Scrawkins sits in the pear tree with a blackberry tart for bedtime. A silvery fox strolls up. “Good evening, Ursula.” “Hmph. It’s MY tart.”',
  '“I was admiring the moons,” says Orlando Honeytongue. “Magnificent! And this slug. A magnificent slug!” Slimbert the slug goes pink. “You say that about everything,” says Ursula.',
  'GRRRUMBLE. “Thunder?” asks Ursula. “My tummy,” says Orlando, “clapping for you.” {name}, on the bench below, hears it too. It sounds like a tummy that missed supper.',
  '“Your feathers, Ursula! So glossy!” “They stick up like a broom,” says Ursula. “A glossy broom,” says Orlando. Ursula fluffs. Nobody has said anything nice to her in ages.',
  '“I heard humming from this tree,” sighs Orlando. “Like a nightingale!” Ursula can’t answer. Her beak is full of tart. “Mm-mm,” she says. That means “Not me.” It was her.',
  '{name} whispers, “Orlando called the slug magnificent too. And listen to that tummy! He wants your tart.” Ursula squints down. “Mm,” she says. That means “Good point.”',
  '“If only I could hear one note,” says Orlando, “from the finest singer on Larkspur Lane!” Ursula wobbles on her branch. Nobody has ever, ever asked her to sing.',
  'She forgets the slug. Ursula forgets the warning from {name}. She opens her beak wide. “CAAAAAAW!” It is not a nightingale sound. It is a rusty-gate sound. Down falls the tart!',
  'Safe! Not one crumb lost. Orlando’s mouth hangs open. Ursula flaps down to the bench. “You only said nice things,” she tells him, “to get my tart.”',
  'Orlando’s ears droop. “Yes. The bakery cart closed before I got there, and I didn’t think a grumpy crow would share.” “Hmph,” says Ursula. “Did you try asking?” “…No.”',
  '“Would you share,” asks {name}, “if Orlando asked properly?” Orlando takes a breath. No fancy words. “Ursula, may I please have a piece? I’m hungry.” “Since you asked properly.”',
  'They split the tart in three. “Honest compliment,” says Orlando. “Your singing is croaky. But I’d like to hear it again.” Ursula nods. “Sweet talk for my tart, no. Honest talk, yes.”',
  'So Ursula sings a soft, croaky lullaby. Orlando curls up under the tree, and Slimbert under a leaf. {name} yawns. “Goodnight, Orlando.” “Goodnight, glossy broom.” “Hmph. Goodnight.”',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'On Larkspur Lane, under two small moons, Ursula Scrawkins sits in the pear tree with a blackberry tart for bedtime. A silvery fox in a lavender waistcoat strolls up. “Good evening, Ursula.” “Hmph. It’s MY tart.”',
  '“Tart? I was admiring the moons,” says Orlando Honeytongue. “Magnificent! And this slug. What a magnificent slug.” Slimbert the slug goes pink. “You say that about everything,” says Ursula.',
  'GRRRUMBLE. “Thunder?” asks Ursula. “My tummy,” says Orlando, “clapping for your lovely evening.” {name}, on the bench below, hears it too. It sounds like a tummy that missed its supper.',
  '“And your feathers, Ursula! So glossy!” “They stick up like an old broom,” says Ursula. “A wonderfully glossy broom,” says Orlando. Ursula fluffs. Nobody has said anything nice to her since Tuesday.',
  '“Last night,” sighs Orlando, “I heard humming from this tree. The voice of a nightingale!” Ursula can’t answer properly. Her beak is full of tart. “Mm-mm,” she says. That means “Not me.” It was her.',
  '“Ursula,” says {name} quietly, “Orlando called the slug magnificent too. And his tummy is rumbling. I think he wants your tart.” Ursula squints down. “Mm,” she says, which means, “Good point.”',
  'But Orlando clasps his paws. “If only I could hear one note before bed, from the finest singer on Larkspur Lane!” Ursula wobbles. In her whole life, nobody has ever asked her to sing.',
  'Ursula forgets the slug and the warning from {name}. She opens her beak as wide as it goes. “CAAAAAAW!” It is not a nightingale sound. It is a rusty-gate sound. And down falls the tart.',
  'Safe. Not one crumb lost. Orlando’s mouth hangs open. Ursula flaps down to the bench, feathers sticking up. “You only said nice things,” she tells Orlando, “to get my tart.”',
  'Orlando’s ears droop. “Yes,” he says. “The bakery cart closed before I got there, and I didn’t think a grumpy crow would share.” “Hmph,” says Ursula. “Did you try asking?” “…No.”',
  '“Would you share,” asks {name}, holding the tart, “if Orlando asked properly?” Orlando takes a breath. No fancy words. “Ursula, may I please have a piece? I’m very hungry.” “Since you asked properly.”',
  'They split the tart in three. “Honest compliment,” says Orlando, crumbs on his whiskers. “Your singing is very croaky. But I’d like to hear it again.” Ursula nods. “Sweet talk for my tart, no. Honest talk, yes.”',
  'So Ursula sings, softly, a croaky lullaby. Orlando curls up under the pear tree. Slimbert snuggles under a leaf. {name} yawns. “Goodnight, Orlando.” “Goodnight, glossy broom.” “Hmph,” says Ursula. “Goodnight.”',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'On Larkspur Lane, under two small moons, Ursula Scrawkins sits in the old pear tree with a blackberry tart for her bedtime snack. Below, a silvery fox in a lavender waistcoat strolls up. “Good evening, Ursula.” “Hmph,” says Ursula. “It’s MY tart.”',
  '“Tart? Did I mention a tart?” says Orlando Honeytongue. “I was admiring the moons. Magnificent moons! And this slug. What a magnificent slug.” Slimbert the slug goes pink. “You say that about everything,” says Ursula. “Because everything is magnificent,” says Orlando.',
  'GRRRUMBLE. “Was that thunder?” asks Ursula. “That,” says Orlando, smoothing his waistcoat, “was my tummy, clapping for your lovely evening.” {name}, sitting on the bench beneath the tree, hears it too. It sounds like a tummy that missed its supper.',
  '“And your feathers, Ursula! So glossy!” “They stick up at the back like an old broom,” says Ursula. “A wonderfully glossy broom,” says Orlando. Ursula fluffs. Nobody has called her anything nice since Tuesday. Possibly since last Tuesday.',
  '“And last night,” Orlando sighs, “I heard humming from this very tree. The voice of a nightingale!” Ursula can’t answer properly. Her beak is full of tart. “Mm-mm,” she says. That means “It wasn’t me.” It was absolutely her.',
  '“Ursula,” says {name}, quietly, “Orlando called the slug magnificent too. And his tummy is rumbling. I think he wants your tart.” Ursula squints down at Orlando. “Mm,” she says, which means, “Good point.” She grips the tart a little tighter.',
  'But Orlando clasps his paws. “If only I could hear one single note before bed. Just one. From the finest singer on Larkspur Lane.” Ursula wobbles on her branch. In her whole life, nobody has ever asked her to sing. Not once.',
  'Ursula forgets the slug, the warning from {name}, and the rumbling tummy. She opens her beak as wide as it goes. “CAAAAAAW!” It is not a nightingale sound. It is a rusty-gate sound. And down falls the blackberry tart.',
  'Safe. Not one crumb lost. Orlando’s mouth hangs open. Ursula flaps down to the bench, her feathers sticking up more than ever. “You,” she says to Orlando, “only said nice things to get my tart.”',
  'Orlando’s ears droop. His waistcoat suddenly looks too big for him. “Yes,” he says. “The bakery cart closed before I got there, and I didn’t think a grumpy crow would share.” “Hmph,” says Ursula. “Did you try asking?” “…No.”',
  '{name} holds the tart in the middle. “Would you share it,” asks {name}, “if Orlando asked properly?” Orlando takes a breath. No fancy words this time. “Ursula, may I please have a little piece? I’m very hungry.” Ursula sniffs. “Since you asked properly.”',
  'They split the tart in three. “Honest compliment,” says Orlando, with purple crumbs on his whiskers. “Your singing is very croaky.” “Hmph.” “But I’d like to hear it again.” Ursula nods slowly. “Sweet talk to get my tart, no. Honest talk, yes.”',
  'So Ursula sings, softly this time, a croaky, crackly lullaby. Orlando curls up at the foot of the pear tree. Slimbert the slug snuggles under a leaf. {name} yawns. “Goodnight, Orlando.” “Goodnight, glossy broom.” “Hmph,” says Ursula. “Goodnight.”',
];

export default {
  id: 'orlando-honeytongue-thinks-everything-is-magnificent',
  title: 'Orlando Honeytongue Thinks Everything Is Magnificent',
  mood: 'bedtime',
  genre: 'fablesClever',
  voice: 'pals-dialogue',
  touches: ['grumpy-heart', 'opposite-pals'],
  source: { tale: 'The Fox and the Crow', origin: "Aesop's Fables (Townsend no. 97)" },
  blurb:
    'Orlando the fox thinks the moons are magnificent, the slug is magnificent, and grumpy Ursula’s singing is very, very magnificent (her blackberry tart even more so). {name} spots the rumbling tummy and keeps the tart from hitting the ground, before a croaky lullaby at bedtime.',
  lesson: 'Be careful when someone says sweet things just to get something from you.',
  artStyle:
    'Soft chalk pastel on deep indigo paper, with smudgy edges and gentle glow around the lights, like a quiet evening sketchbook. Palette of midnight blue, plum, lavender, moonlit silver and a warm blackberry purple, with a bakery-lamp amber glow down the lane. Setting: Larkspur Lane at bedtime, a crooked old pear tree with heart-shaped leaves, a green wooden bench beneath it, cottage windows going dark one by one, and two small moons side by side in the sky. Ursula Scrawkins is a scruffy black crow whose head and back feathers stick straight up like an old broom, wearing a too-long red knitted cardigan with one button done up wrong; she frowns a lot and holds a round blackberry tart with a crinkly crust. Orlando Honeytongue is a slim silvery-grey fox with a cream chest, a neat lavender waistcoat that looks baggier when he is sad, and very expressive eyebrows; his tummy rumbles are drawn as little wobbly lines. Slimbert is a small spotted garden slug who turns pink whenever he is praised. The child sits on the bench below. Cosy, funny and sleepy; nothing scary.',
  scenes: [
    'Larkspur Lane at night under two small moons: broom-feathered Ursula in her red cardigan on a pear-tree branch with a blackberry tart; silvery Orlando strolling up below; the child on the bench.',
    'Orlando sweeping a paw toward the moons, then bowing to a tiny slug, Slimbert, who blushes pink; Ursula rolling her eyes.',
    'Big wobbly GRRRUMBLE lines around Orlando’s tummy; Ursula peering at the sky for thunder; the child noticing.',
    'Orlando gesturing at Ursula’s sticking-up feathers; Ursula fluffing them, secretly pleased.',
    'Ursula with her beak full of tart, cheeks puffed, saying “Mm-mm” while a little flashback bubble shows her humming in the tree last night.',
    'The child whispering up the tree and pointing at the pink slug; Ursula squinting suspiciously down.',
    'Orlando clasping his paws dramatically; Ursula wobbling on her branch, touched.',
    'Ursula’s beak wide open in a huge rusty-gate CAAAW; the tart tumbling down through the leaves.',
    'The child catching the tart safely; Orlando’s mouth hanging open; Ursula flapping down to the bench.',
    'Orlando with droopy ears and a suddenly baggy waistcoat; a closed bakery cart with a SHUT sign down the lane.',
    'The child holding the tart between them; Orlando asking plainly, paws together; Ursula sniffing.',
    'All three sharing tart on the bench; purple crumbs on Orlando’s whiskers; Ursula almost smiling.',
    'Ursula singing softly in the tree; Orlando curled at its foot; Slimbert under a leaf; the child yawning under the two moons.',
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
      ask: 'How should {name} warn Ursula: whisper up the tree, or point at Slimbert the slug?',
      options: [
        {
          icon: '🤫',
          label: 'Whisper up the tree',
          line: '{name} whispers up the tree.',
        },
        {
          icon: '🐌',
          label: 'Point at the slug',
          line: '{name} points at Slimbert the slug.',
        },
      ],
    },
    {
      afterPage: 8,
      ask: 'The tart is falling! How should {name} catch it: with two hands, or in a lunchbox?',
      options: [
        {
          icon: '🙌',
          label: 'Two hands',
          line: '{name} holds out two hands. Whump!',
        },
        {
          icon: '🍱',
          label: 'A lunchbox',
          line: '{name} holds out a lunchbox. Whump!',
        },
      ],
    },
  ],
} satisfies StarterStory;
