import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Plod. Hop. Skip, {name}!',
  'HONK! Hmmmm.',
  'SPLAT! Jam ear!',
  'Boing, boing! Hmmmm.',
  'Crack! Sniff, sniff…',
  'A BEAR!',
  'ZOOM! Up a tree.',
  'Flump. Still, still.',
  'Sniff… sniff…',
  'SLURP!',
  'Whisper, whisper. Stomp.',
  'Slide. “What did he say?”',
  '“Friends stay.” Droop.',
  '“Sorry, Dumbleby.”',
  '“Really?” “Yum, jam!”',
  'Jam stall! Stay!',
  'Plod, hop, skip. Together!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  '{name} walks to the fair with two friends. Pockett is a quokka. He’s small, and he hops. Dumbleby is a tapir. He’s big and slow, with a long nose.',
  'Pockett likes to be silly. HONK! He squeezes Dumbleby’s long nose. Dumbleby doesn’t mind. He just hums. Hmmmm.',
  'SPLAT! Pockett puts jam on Dumbleby’s ear. “It’s an earring!” he laughs. Dumbleby just hums. Hmmmm.',
  'Boing, boing! Pockett jumps on Dumbleby’s back. “Friends stay together,” says Dumbleby. “Yep!” says Pockett.',
  'They walk into a dark wood. Crack! What was that? Sniff, sniff, sniff. Something big is coming!',
  'It’s a BEAR! He’s big and shaggy, and he has an apron on. Sniff, sniff, sniff!',
  'ZOOM! Pockett runs up a tree. He doesn’t wait for his friends! And Dumbleby is too big to climb.',
  'So Dumbleby lies down flat. Flump! He stays very still, like a log. {name} stays very still too.',
  'Stomp, stomp. The bear comes close. Sniff, sniff. He puts his nose right by Dumbleby’s ear!',
  'SLURP! He licks the jam off the ear! It tickles. But Dumbleby doesn’t move at all.',
  'Then the bear whispers something in his ear. And he walks away. Stomp, stomp.',
  'Pockett slides down the tree. “Phew! What did the bear say to you?” he asks.',
  '“He said that a real friend doesn’t run up a tree and leave you,” says Dumbleby. Now Pockett feels bad.',
  '“I’m sorry, Dumbleby,” he says. “I was scared, so I ran.” “We can be scared together,” says Dumbleby.',
  '“What did the bear REALLY say?” asks {name}. Dumbleby smiles. “He said, ‘Thank you for the jam!’”',
  'They get to the fair. Look! The bear is there, and he’s selling jam! Pockett is scared. But this time, he stays.',
  'Then they all go home together. HONK! goes Pockett. Hmmmm, goes Dumbleby. Friends stay together!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Plod, plod goes Dumbleby the tapir. Hop, hop goes Pockett the quokka. Skip, skip goes {name}. Off to the Wobbleweed Fair!',
  'HONK! Pockett honks Dumbleby’s long, wiggly nose. Butterflies fly off it. Dumbleby just hums, “Hmmmm.” He is very patient.',
  'SPLAT! Pockett dabs strawberry jam on Dumbleby’s ear. “A jam earring! Hee hee!” Dumbleby hums, “Hmmmm.” Nobody has a napkin.',
  'Boing, boing! Pockett bounces on Dumbleby’s back. “Friends stay together on a trip,” hums Dumbleby. “Yep, yep!” says Pockett. Boing!',
  'Into Fiddlefern Wood. It’s dark and leafy. CRACK! A twig snaps. Sniff, sniff, sniff. Something big is coming.',
  'A BEAR! A huge, shaggy bear in a stripy, jam-splodged apron, his big nose going sniff, sniff, sniff!',
  'ZOOM! Pockett shoots up the nearest tree, all by himself. He doesn’t look back. Dumbleby is far too big to climb.',
  'Flump! Dumbleby lies down flat, still as a log. Not one wiggle. Butterflies land on him. {name} keeps very still too.',
  'Stomp, stomp. The bear comes closer. Sniff… sniff… His big wet nose goes right up to Dumbleby’s jammy ear.',
  'SLURP! The bear licks the jam right off. Dumbleby doesn’t giggle. Dumbleby doesn’t twitch. Very good, Dumbleby.',
  'Then the bear leans down and whispers something in Dumbleby’s ear. Mumble, mumble. And off he stomps, humming.',
  'Wheee! Pockett slides down the tree, grinning. “Phew! Hee hee! Dumbleby, what did the bear whisper to you?”',
  'Dumbleby stands up slowly. “He said: a real friend doesn’t zoom up a tree and leave you behind.” Pockett’s grin droops.',
  '“Sorry, Dumbleby,” says Pockett in a tiny voice. “I got scared and just ran.” “Everyone gets scared. Friends get scared together.”',
  '{name} asks, “Dumbleby, what did the bear REALLY whisper?” Dumbleby’s nose wiggles. “He said, ‘Thank you for the jam.’”',
  'At the fair, there’s a jam stall. Behind it: the bear! Pockett gulps. But this time, Pockett stays right beside Dumbleby.',
  'Home they go. Plod, hop, skip, all together. HONK! goes Pockett, gently. “Hmmmm,” hums Dumbleby, smiling. Butterflies land on everyone.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Plod, plod goes Dumbleby Ploddington, the big tapir. Hop, hop goes Pockett Grinwhistle, the small, grinning quokka. Skip, skip goes {name}. Off they go to the Wobbleweed Fair!',
  'HONK! Pockett honks Dumbleby’s long, wiggly nose, like a bicycle horn. Three butterflies fly off it. Dumbleby just hums, low and slow: “Hmmmm.” Dumbleby is the most patient tapir there is.',
  'SPLAT! Pockett dabs a blob of strawberry jam on Dumbleby’s ear. “Look! A jam earring! Hee hee hee!” Dumbleby hums, “Hmmmm.” Nobody has brought a napkin.',
  'Boing, boing, boing! Pockett bounces on Dumbleby’s round back like a trampoline. “Friends always stay together on a trip,” hums Dumbleby. “Yep, yep, yep!” says Pockett. Boing!',
  'Into Fiddlefern Wood. It’s dark and leafy and very quiet. CRACK! A twig snaps. Sniff, sniff, sniff. Something big is coming through the ferns. Something with a nose.',
  'A BEAR! A huge, shaggy brown bear in a stripy, jam-splodged apron, carrying a basket. His big nose goes sniff, sniff, sniff, sniff! Pockett’s grin vanishes.',
  'ZOOM! Pockett shoots up the nearest tree, all by himself, quick as a squirrel. He doesn’t look back once. Dumbleby is far too big and round to climb anything.',
  'Flump! Dumbleby lies down flat, still as a log. Not one wiggle. Not one hum. He is so still that the butterflies come back and land on him. {name} keeps very still too.',
  'Stomp, stomp, stomp. The bear comes closer. Sniff… sniff… sniff… His big wet nose goes all over Dumbleby, and stops right at Dumbleby’s sticky, jammy ear.',
  'SLURP! The bear licks the jam right off. Dumbleby doesn’t giggle. Dumbleby doesn’t twitch. Not even his wiggly nose. Very, very good, Dumbleby.',
  'Then the bear leans down close and whispers something in Dumbleby’s ear. Mumble, mumble, mumble. And off he stomps through the ferns, humming a happy tune.',
  'Wheee! Pockett slides down the tree trunk, grinning again. “Phew! That was close! Hee hee! Dumbleby, what did that bear whisper in your ear?”',
  'Dumbleby stands up slowly and brushes off the leaves. “He said: a real friend doesn’t zoom up a tree and leave you all alone.” Pockett’s big grin droops.',
  '“Sorry, Dumbleby,” says Pockett in a tiny voice. “I got scared and I just ran.” Dumbleby hums. “Everybody gets scared. Friends get scared together, side by side.”',
  '{name} looks at Dumbleby’s clean ear and asks, “Dumbleby, what did the bear REALLY whisper?” Dumbleby’s nose wiggles. “He said, ‘Thank you for the jam. Delicious.’”',
  'At the fair, there’s a jam stall with a stripy roof. Behind it: the bear! Pockett gulps. But this time he doesn’t zoom. He stays right beside Dumbleby, holding on tight.',
  'The bear gives them a jar. Home they go: plod, hop, skip, all together. HONK! goes Pockett, gently. “Hmmmm,” hums Dumbleby, smiling. Butterflies land on everyone.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Plod, plod goes Dumbleby Ploddington, the big, round tapir. Hop, hop goes Pockett Grinwhistle, the small, grinning quokka. Skip, skip goes {name}. Off they all go to the Wobbleweed Fair!',
  'HONK! Pockett honks Dumbleby’s long, wiggly nose, like a bicycle horn. Three butterflies fly off it. Dumbleby just hums, low and slow: “Hmmmm.” Dumbleby is the most patient tapir in the whole world.',
  'SPLAT! Pockett dabs a big blob of strawberry jam on Dumbleby’s ear. “Look! A jam earring! Hee hee hee!” Dumbleby hums, “Hmmmm.” Nobody has brought a napkin. That will matter later.',
  'Boing, boing, boing! Pockett bounces on Dumbleby’s round back like a trampoline. “Friends always stay together on a trip,” hums Dumbleby. “Yep, yep, yep!” says Pockett, not really listening. Boing!',
  'Into Fiddlefern Wood. It’s dark and leafy and very, very quiet. CRACK! A twig snaps. Sniff, sniff, sniff. Something big is coming through the ferns. Something heavy. Something with an enormous nose.',
  'A BEAR! A huge, shaggy brown bear in a stripy, jam-splodged apron, carrying a basket. His big nose goes sniff, sniff, sniff, sniff! Pockett’s grin vanishes completely. Gulp.',
  'ZOOM! Pockett shoots up the nearest tree, all by himself, quick as a squirrel. He doesn’t look back once. Dumbleby is far too big and round to climb anything at all.',
  'Flump! Dumbleby lies down flat, still as a log. Not one wiggle. Not one hum. He is so still that the butterflies come back and land on him, one, two, three. {name} keeps very still too.',
  'Stomp, stomp, stomp. The bear comes closer. Sniff… sniff… sniff… His big wet nose snuffles all over Dumbleby, and then stops right at Dumbleby’s sticky, jammy, strawberry ear.',
  'SLURP! The bear licks the jam right off. Dumbleby doesn’t giggle. Dumbleby doesn’t twitch. Not even the tip of his wiggly nose. It tickles terribly. Very, very, very good, Dumbleby.',
  'Then the bear leans down close and whispers something in Dumbleby’s ear. Mumble, mumble, mumble. And off he stomps through the ferns, swinging his basket and humming a happy tune.',
  'Wheee! Pockett slides down the tree trunk, grinning again as if nothing happened. “Phew! That was close! Hee hee! Hey, Dumbleby, what did that big bear whisper in your ear?”',
  'Dumbleby stands up slowly and brushes off the leaves. “He said: a real friend doesn’t zoom up a tree and leave you all alone with a bear.” Pockett’s big grin droops.',
  '“Sorry, Dumbleby,” says Pockett in a tiny, tiny voice. “I got scared and I just ran.” Dumbleby hums kindly. “Everybody gets scared. But friends get scared together, side by side.”',
  '{name} looks at Dumbleby’s clean ear and asks, “Dumbleby, what did the bear REALLY whisper?” Dumbleby’s nose wiggles. “He said, ‘Thank you for the jam. Delicious. A bit more sugar next time.’”',
  'At the fair, there’s a jam stall with a stripy roof. Behind it: the bear! Pockett gulps. But this time he doesn’t zoom anywhere. He stays right beside Dumbleby, holding on tight.',
  'The bear gives them a free jar. Home they go: plod, hop, skip, all together. HONK! goes Pockett, very gently. “Hmmmm,” hums Dumbleby, smiling. Butterflies land on everyone, even the bear.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'Plod, plod goes Dumbleby Ploddington, the big, round, patient tapir. Hop, hop goes Pockett Grinwhistle, the small, grinning, cheeky quokka. Skip, skip goes {name}. Off they all go over the bumpy green hills to the Wobbleweed Fair, where there are pies and kites!',
  'HONK! Pockett honks Dumbleby’s long, wiggly nose, just like a bicycle horn. Three butterflies flutter off it. Dumbleby just hums, low and slow: “Hmmmm.” Dumbleby is the most patient tapir in the whole wide world. Pockett is not the most patient quokka.',
  'SPLAT! Pockett dabs a big blob of strawberry jam on Dumbleby’s ear. “Look! A jam earring! So fancy! Hee hee hee!” Dumbleby hums, “Hmmmm.” Nobody has brought a napkin. Not one. That will matter a lot later.',
  'Boing, boing, boing! Pockett bounces on Dumbleby’s round back like a trampoline. “Friends always stay together on a trip, no matter what,” hums Dumbleby, wobbling. “Yep, yep, yep!” says Pockett, not really listening at all. Boing!',
  'Into Fiddlefern Wood. It’s dark and leafy and very, very quiet. CRACK! A twig snaps. Sniff, sniff, sniff. Something big is pushing through the ferns. Something heavy. Something humming. Something with an enormous nose.',
  'A BEAR! A huge, shaggy brown bear in a stripy, jam-splodged apron, carrying a wicker basket. His big black nose goes sniff, sniff, sniff, sniff! Pockett’s grin vanishes completely, for the very first time ever. Gulp.',
  'ZOOM! Pockett shoots up the nearest tree, all by himself, quick as a squirrel. He doesn’t look back once, not even to check. Dumbleby is far too big and round to climb anything at all. He has tried. It went badly.',
  'Flump! Dumbleby lies down flat on the ground, still as a log. Not one wiggle. Not one hum. He is so still that the butterflies come back and land on him, one, two, three. {name} keeps very still too, right beside Dumbleby.',
  'Stomp, stomp, stomp. The bear comes closer. Sniff… sniff… sniff… His big wet nose snuffles all over Dumbleby, from tail to toes, and then stops right at Dumbleby’s sticky, jammy, strawberry ear. The sniffing gets louder. And louder.',
  'SLURP! The bear licks the jam right off with one long lick. Dumbleby doesn’t giggle. Dumbleby doesn’t twitch. Not even the tip of his wiggly nose. It tickles terribly. Very, very, very good, Dumbleby.',
  'Then the bear leans down close and whispers something in Dumbleby’s ear. Mumble, mumble, mumble. And off he stomps through the ferns, swinging his wicker basket, jars clinking, and humming a happy, wobbly tune.',
  'Wheee! Pockett slides down the tree trunk, grinning again as if nothing happened. “Phew! That was close! Good thing I’m so speedy! Hee hee! Hey, Dumbleby, what did that big bear whisper in your ear?”',
  'Dumbleby stands up slowly and brushes off the leaves and the butterflies. “He said: a real friend doesn’t zoom up a tree and leave you all alone with a bear.” Pockett’s big grin droops right down, and so do his round ears.',
  '“Sorry, Dumbleby,” says Pockett in a tiny, tiny voice. “I got scared and I just ran. I didn’t even think.” Dumbleby hums kindly. “Everybody gets scared. But friends get scared together, side by side.”',
  '{name} looks at Dumbleby’s clean ear and asks, “Dumbleby, what did the bear REALLY whisper?” Dumbleby’s nose wiggles and twitches. “He said, ‘Thank you for the jam. Delicious. A bit more sugar next time.’”',
  'At the fair, there’s a jam stall with a stripy roof. Behind it, in his apron: the bear! Pockett gulps. But this time he doesn’t zoom anywhere. He stays right beside Dumbleby, holding on tight to his leg.',
  'The bear gives them a free jar of strawberry jam. Home they go: plod, hop, skip, all together. HONK! goes Pockett, very gently, and only once. “Hmmmm,” hums Dumbleby, smiling. Butterflies land on everyone, even the bear, who waves.',
];

export default {
  id: 'pockett-grinwhistle-goes-up-dumbleby-goes-flat',
  title: 'Pockett Grinwhistle Goes Up, Dumbleby Goes Flat',
  mood: 'daytime',
  genre: 'fablesTogether',
  voice: 'mischief',
  touches: ['cheeky-and-patient', 'opposite-pals'],
  source: { tale: 'The Bear and the Two Travelers', origin: "Aesop's Fables (Townsend no. 38)" },
  blurb:
    'HONK! SPLAT! Boing! Pockett the quokka pranks patient Dumbleby the tapir all the way to the fair, jam earring included. Then a bear snuffles out of the ferns, Pockett zooms up a tree, and {name} stays right beside Dumbleby to find out what the bear whispers.',
  lesson: 'A true friend stays beside you when things get scary.',
  artStyle:
    'Bouncy, rubbery cartoon art in thick crayon lines and bright flat watercolor, with big sound words drawn right into the pictures (HONK, SPLAT, SLURP), on rolling green hills and into a deep, feathery fern wood, then a bunting-strung country fair. Palette: fern greens, strawberry red, sunny yellow and soft brown. Dumbleby Ploddington is a huge, round, black-and-white tapir with a long, wiggly, honkable nose, tiny calm eyes and a little brown satchel, usually with butterflies resting on him. Pockett Grinwhistle is a small, fluffy, brown quokka with a gigantic grin, round ears and springy feet, always mid-bounce. The bear is an enormous, shaggy brown bear in a stripy red-and-white apron splodged with jam, carrying a wicker basket of jam jars, more nosy than scary. Silly, warm and friendly.',
  scenes: [
    'Dumbleby the big tapir plodding, Pockett the quokka hopping and the child skipping over green hills toward a fair.',
    'Pockett honking Dumbleby’s long nose like a horn; butterflies flying off; Dumbleby humming calmly.',
    'Pockett dabbing strawberry jam on Dumbleby’s ear; a jam earring; the child searching pockets for a napkin.',
    'Pockett bouncing on Dumbleby’s back like a trampoline; Dumbleby wobbling and humming.',
    'Dark, leafy Fiddlefern Wood; a snapping twig; a big shadow behind the ferns.',
    'A huge shaggy bear in a jam-splodged stripy apron with a basket, nose sniffing.',
    'Pockett zooming up a tree with speed lines, not looking back; Dumbleby far too round to climb.',
    'Dumbleby lying flat as a log with butterflies landing on him; the child lying very still beside him.',
    'The bear’s big wet nose snuffling right up to Dumbleby’s jammy ear.',
    'SLURP! The bear licking the jam off; Dumbleby’s eyes squeezed, trying not to giggle.',
    'The bear whispering into Dumbleby’s ear, then stomping off humming, basket swinging.',
    'Pockett sliding down the tree trunk, grinning, asking what the bear said.',
    'Dumbleby standing and brushing off leaves; Pockett’s grin drooping.',
    'Pockett saying sorry in a tiny voice; Dumbleby’s nose curling kindly around him.',
    'The child asking what the bear really said; Dumbleby’s nose wiggling with a grin.',
    'A jam stall with a stripy roof and the bear behind it; Pockett holding tight to Dumbleby’s leg.',
    'All three walking home with a jar of jam; Pockett giving one gentle honk; butterflies on everyone.',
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
      ask: 'Which way to the fair should {name} lead: through the tall ferns, or over the stepping-stones?',
      options: [
        {
          icon: '🌿',
          label: 'Through the ferns',
          line: '{name} leads the way through the tall ferns. Swish, swish!',
        },
        {
          icon: '🪨',
          label: 'Over stepping-stones',
          line: '{name} leads the way over the stepping-stones. Hop, hop!',
        },
      ],
    },
    {
      afterPage: 7,
      ask: 'How should {name} help Dumbleby: hold Dumbleby’s big hoof, or whisper “Shh, be a log”?',
      options: [
        {
          icon: '🤝',
          label: 'Hold Dumbleby’s hoof',
          line: '{name} holds Dumbleby’s big hoof tight and doesn’t let go.',
        },
        {
          icon: '🤫',
          label: 'Whisper “be a log”',
          line: '{name} whispers, “Shh, Dumbleby. Be a log.”',
        },
      ],
    },
  ],
} satisfies StarterStory;
