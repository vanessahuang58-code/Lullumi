import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Pick a tree!',
  'Tallest! Achoo-BOOM!',
  '{name}: “What can it DO?”',
  'Prettiest!',
  'Shiniest!',
  'Pointiest!',
  'What can they DO?',
  'Lumpy olive? Ha!',
  'Olives! Oil!',
  'Lanterns out! Dark!',
  'Squish, squeeze! Glow!',
  'Yum! Achoo-BOOM!',
  '“Useful is best.”',
  'What can YOU do, {name}?',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'The Sky Keepers live in the sky, five in a row. They each want a tree in the woods down below.',
  'Captain Grumbleclap is thunder, so big and so loud. “The TALLEST!” Achoo-BOOM! He’s ever so proud.',
  '“That tree’s very tall, and it’s very big too,” says {name}. “But what, oh what, can it DO?”',
  'The moon wants a tree with white flowers so fine. “It’s the prettiest tree,” she says. “And it’s mine!”',
  'The sun wants a tree with a shine and a glow. “It’s the shiniest tree!” he says. “Look at it, so!”',
  'A snow hare named Frisk hops along in a line. “The POINTIEST!” he says. And he picks out a pine.',
  '“But what can they DO?” {name} asks them once more. “Nothing!” they say. “It’s just looks that they’re for!”',
  'Hazelwyn the owl picks a tree, short and fat. They laugh. “It’s so lumpy! Why did you pick THAT?”',
  '“It’s useful! It helps us! There’s oil for the light. It makes all the lanterns glow brightly at night!” “Pah!” says the thunder. “GRAND trees are the best! A grand one looks fancy, much more than the rest!”',
  'That night, every lantern runs out. Oh no! The woods are so dark! There’s no light and no glow!',
  '{name} and Hazelwyn pick olives and squeeze. Oil comes out! Now the lanterns glow all through the trees!',
  'There’s bread now, and olives for all. What a treat! Achoo-BOOM! says the thunder. “They’re so good to eat!”',
  '“I was wrong,” says the thunder. “I see it now too. Useful is best. It’s the good things you do.”',
  'You may be so tall, or be small, or be new. The best thing about you is what you can DO!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'In Starlit Wood, where three moons glow, down float the Sky Keepers, five in a row. “Let’s each pick a tree!”',
  'Captain Grumbleclap, cloudy and wide, picks the tall oak with a rumble of pride. “The TALLEST!” Achoo-BOOM!',
  '{name} looks up and asks, “Tall and grand and shiny too, but what, oh what, can a tree DO?”',
  'Lady Silverlune, the moon, as thin as a spoon, picks the white-flowered myrtle. “The prettiest tree! It will be mine soon!”',
  'Sunny Dazzleworth, the sun, picks the laurel and glows. “The SHINIEST leaves! A crown for my head and a bow for my toes!”',
  'Frisk Frostwhisker hops in a line and leaves frosty prints by the tall, pointy pine. “The POINTIEST!”',
  '{name} asks again: “Tall and grand and shiny too, but what, oh what, can a tree DO?” “Nothing! They’re for LOOKING at!”',
  'Then Hazelwyn the owl, so quiet and wise, picks the old olive. Everyone laughs. “That LUMPY one?”',
  '“It gives olives to nibble, and oil for the light, so the lanterns can glow in the woods every night.” “Pah!” booms Grumbleclap. “Useful? We want GRAND!”',
  'That night is Lantern Night, but oh, what a fright! The lanterns run dry, and out goes the light! A lantern can’t shine without oil it can burn, and the very last drop has been used in its turn.',
  '{name} and Hazelwyn pick olives, then squish, squish, squeeze! Golden oil fills the lanterns. They glow through the trees!',
  'Bread dipped in oil, and olives to share! Grumbleclap tastes one. Achoo-BOOM! Happy thunder fills the air.',
  '“I was wrong,” rumbles Grumbleclap. “If what we do isn’t useful, being grand is just being proud.”',
  'Now each tree helps! Tall or small, or lumpy too, the best thing is what a tree can DO! And {name} too!',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'In Starlit Wood, where three moons glow, down float the Sky Keepers, five in a row. “Let’s each pick a tree,” says the biggest one, “to look after forever!”',
  'Captain Grumbleclap, cloudy and wide, picks the tall oak with a rumble of pride. “The TALLEST of all!” Then he sneezes. Achoo! Thunder goes BOOM, and the acorns bounce too.',
  '{name} tips back to look all the way up, and asks the big question: “Tall and grand and shiny too, but what, oh what, can a tree DO?” “Do?” booms Grumbleclap. “It’s TALL!”',
  'Lady Silverlune keeps the moon, and today she is thin as a spoon. She picks the sweet myrtle, all white flowers and fine. “The prettiest tree in the wood! And it’s mine.”',
  'Sunny Dazzleworth, who glows when he’s proud, picks the bright laurel and shouts it out loud: “The SHINIEST leaves! A crown for my head!” He glows so bright, the snails go to bed.',
  'Frisk Frostwhisker, a snow hare so fine, leaves frosty footprints right up to the pine. “The POINTIEST top! It points up so far, it could tickle the tummy of every star.”',
  '{name} asks again: “Tall and grand and shiny too, but what, oh what, can a tree DO?” The Keepers all strike a pose. “Nothing! They’re for LOOKING at!”',
  'Then Hazelwyn Quillfeather, owlish and wise, picks the old olive. The Keepers can’t believe their eyes. It’s knobbly and twisty and silvery grey. “That LUMPY old thing?” they all hoot. “No way!”',
  '“It gives olives to nibble, and oil for the light.” “Pah!” booms Grumbleclap. “We don’t pick a tree for being USEFUL. We pick it for being GRAND, and that’s right!”',
  'That night is Lantern Night, but oh, what a fright! The star lanterns splutter, run dry, and go out. The oak cannot help. Nor the myrtle, the laurel, the pine. “Oh dear!” they all shout.',
  '{name} and Hazelwyn pick olives, then squish, squish, squeeze! Golden oil trickles into each lantern, and one by one, they glow again through the trees.',
  'Then it’s bread dipped in oil, and olives to share! Grumbleclap nibbles one. “Oh my!” Achoo-BOOM! Happy little thunder fills the air.',
  '“I was wrong,” rumbles Grumbleclap, soft as a cloud. “Being grand is all right. But if what we do isn’t useful, being grand is just being proud.”',
  'Now the oak gives cool shade, the myrtle feeds bees, the laurel keeps snails dry, the pine holds nests in the breeze. Tall or small, or lumpy too, the best thing is what a tree can DO! And {name}?',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'In Starlit Wood, where three small moons glow, down float the Sky Keepers, five in a row. “Let’s each pick a tree,” booms the biggest one, “to look after forever! Oh, won’t that be fun?”',
  'Captain Grumbleclap, grumbly and wide, a cloud with a beard, picks the oak with great pride. “The TALLEST of all!” Then he sneezes. Achoo! Little thunder goes BOOM, and the acorns bounce too.',
  '{name} tips back to look all the way up, and asks the big question: “Tall and grand and shiny too, but what, oh what, can a tree DO?” “Do?” booms Grumbleclap. “It’s TALL!” Then he sneezes again.',
  'Lady Silverlune keeps the moon, and today she is thin as a silver spoon. She picks the sweet myrtle, all white flowers and fine. “The prettiest tree in the wood! And it’s mine.”',
  'Sunny Dazzleworth, who glows when he’s proud, picks the bright laurel and shouts it out loud: “The SHINIEST leaves! A crown for my head!” He glows so bright, all the snails go to bed.',
  'Frisk Frostwhisker, a snow hare so fine, leaves frosty footprints right up to the pine. “The POINTIEST top! It points up so far, it could tickle the tummy of every star.”',
  '{name} asks again: “Tall and grand and shiny too, but what, oh what, can a tree DO?” The Keepers all strike a pose by their trees. “Nothing! They’re for LOOKING at, if you please!”',
  'Then Hazelwyn Quillfeather, owlish and wise, with a bag full of knitting, picks the olive. The Keepers can’t believe their eyes. It’s knobbly and twisty and silvery grey. “That LUMPY old thing?” they all hoot. “No way!”',
  '“It gives olives to nibble, and oil for the light.” “Pah!” booms Grumbleclap. “We don’t pick a tree for being USEFUL. We pick it for being GRAND, and that’s right!”',
  'That night is Lantern Night, but oh, what a fright! The star lanterns splutter, run dry, and go out. The oak cannot help. Nor the myrtle, the laurel, the pine. “Oh dear! Oh dear!” the Keepers all shout.',
  '{name} and Hazelwyn pick olives by moonlight, then squish, squish, squeeze! Golden oil trickles into each lantern, and one by one, they glow again through the trees.',
  'Then it’s bread dipped in oil, and olives to share! Grumbleclap nibbles one, chews it, and smiles. “Oh my!” Achoo-BOOM! Happy little thunder fills the air.',
  '“I was wrong,” rumbles Grumbleclap, soft as a cloud. “Being grand is all right, and being tall is fine too. But if what we do isn’t useful, being grand is just being proud.”',
  'Now the oak gives cool shade, and the myrtle feeds bees, the laurel keeps snails dry, and the pine holds nests in the breeze. Tall or small, or lumpy too, the best thing is what a tree can DO! And {name}, what can you do?',
];

/** Ages 8-9 challenging. */
const step6: PageTexts = [
  'In Starlit Wood, where three small moons glow, down float the Sky Keepers, five in a row. “Let’s each pick a tree,” booms the biggest one, “to look after forever! Oh, won’t that be fun?” The squirrels sit still and the beetles draw near, for choosing a tree happens just once a year.',
  'Captain Grumbleclap, grumbly and wide, a big cloud with a beard, picks the oak with great pride. “The TALLEST of all, and the tallest is best!” Then he sneezes. Achoo! Little thunder goes BOOM, and the acorns bounce off his chest.',
  '{name} tips back and back to look all the way up, then asks the big question that nobody asked: “Tall and grand and shiny too, but what, oh what, can a tree DO?” “Do?” booms Grumbleclap. “It doesn’t need to DO. It’s TALL!”',
  'Lady Silverlune keeps the moon, so she changes her shape every week, and today she is thin as a silver spoon. She picks the sweet myrtle, all white flowers and fine. “The prettiest tree in the whole wood! And it’s mine.”',
  'Sunny Dazzleworth, who glows when he’s proud, picks the bright laurel and shouts it out loud: “The SHINIEST leaves in the wood! What a tree! I’ll make crowns for my head, and they’ll all be for me!” He glows so bright, the snails go to bed.',
  'Frisk Frostwhisker, a snow hare so fine, leaves a trail of frosty footprints right up to the pine. “The POINTIEST top in the world! It points up so far, it could tickle the tummy of every last star.”',
  '{name} asks again, a little bit louder: “Tall and grand and shiny too, but what, oh what, can a tree DO?” The Keepers all strike a pose by their trees. “Nothing at all! They’re for LOOKING at, if you please!”',
  'Then Hazelwyn Quillfeather, owlish and wise, with a bag full of knitting, picks the olive. The Keepers can’t believe their eyes. It’s knobbly and twisty and silvery grey. “That LUMPY old thing?” they all hoot. “No way!”',
  '“It gives olives to nibble, and oil for the light.” “Pah!” booms Grumbleclap, puffing up. “We don’t pick a tree for being USEFUL, owl. We pick it for being GRAND, and that’s right!” Achoo-BOOM, just to make the point.',
  'That night is Lantern Night, but oh, what a fright! The star lanterns splutter, run dry, and go out, one by one. The oak cannot help. Nor the myrtle, the laurel, the pine. “Oh dear! Oh dear!” the Keepers all shout.',
  '{name} and Hazelwyn pick olives by moonlight, a basketful each, then squish, squish, squeeze! Golden oil trickles into each lantern, and one by one, they glow again, warm and bright, all through the trees.',
  'Then it’s bread dipped in oil, and olives to share, on a picnic rug under the three little moons! Grumbleclap nibbles one, chews it, and smiles. “Oh my!” Achoo-BOOM! Happy little thunder fills the air.',
  '“I was wrong,” rumbles Grumbleclap, soft as a cloud. “Being grand is all right, and being tall is fine too. But if what we do isn’t useful to anyone, being grand is just being proud.” Hazelwyn nods and goes back to her knitting.',
  'Now the oak gives cool shade, and the myrtle feeds bees, the laurel keeps snails dry, and the pine holds nests in the breeze. Tall or small, or lumpy too, the best thing is what a tree can DO! And {name}, what can you do?',
];

export default {
  id: 'captain-grumbleclap-picks-the-tallest-tree',
  title: 'Captain Grumbleclap Picks the Tallest Tree',
  mood: 'daytime',
  genre: 'fablesYourself',
  voice: 'rhyme-chant',
  touches: ['shout-along', 'grumpy-heart', 'ask-why'],
  source: {
    tale: 'The Trees Under the Protection of the Gods',
    origin: 'Aesop’s Fables (Townsend no. 273)',
  },
  blurb:
    'Five Sky Keepers each pick a tree to look after: the tallest, the prettiest, the shiniest, the pointiest… and one wise owl picks a lumpy olive. Only {name} keeps asking the big shout-along question: what can a tree DO? Then the lanterns go out on Lantern Night.',
  lesson: 'Being useful matters more than looking grand.',
  artStyle:
    'Bright risograph-style prints with grainy textures, slightly offset colors and bold flat shapes, like a lively screen-printed picture book. Palette: fluorescent pink, teal, sunflower yellow, olive green and deep night blue, with gold for lantern light. Starlit Wood is a wood of very different trees on a hilltop under three small moons, with round paper star lanterns hanging from a long line. Captain Grumbleclap is a huge grey-white cloud with a big curly beard, bushy frowning eyebrows and small stormy feet; when he sneezes, tiny zigzag thunder bolts and bouncing acorns pop out. Lady Silverlune is a pale silver moon-lady who is a thin crescent shape in this book, with a long trailing veil of starlight. Sunny Dazzleworth is a round, beaming yellow sun-keeper with sun-ray hair who glows brighter (shown by extra rays) whenever he is pleased with himself, often wearing a laurel crown. Frisk Frostwhisker is a white snow hare with blue-tipped ears who leaves sparkly frost pawprints. Hazelwyn Quillfeather is a small brown owl with big round amber eyes, a patchwork knitting bag and two knitting needles poking out. The olive tree is knobbly, twisty and silvery green with dark olives.',
  scenes: [
    'Five Sky Keepers floating down in a row into Starlit Wood under three small moons; the child watching with squirrels.',
    'Captain Grumbleclap hugging the tall oak, mid-sneeze, thunder zigzags and acorns bouncing everywhere.',
    'The child tipped right back looking up the oak, the refrain in big bouncy letters; Grumbleclap puffed up.',
    'Thin crescent Lady Silverlune twirling beside a myrtle covered in white flowers.',
    'Sunny Dazzleworth in a laurel crown, glowing so brightly that snails are pulling their shells shut.',
    'Frisk the snow hare beside a tall pointy pine, a trail of frosty pawprints behind; the pine tip tickling a star.',
    'All four Keepers striking grand poses by their trees; the child asking the refrain again, louder.',
    'Hazelwyn the owl patting a knobbly, twisty olive tree; the other Keepers hooting with laughter.',
    'Hazelwyn holding up an olive and a little oil lamp; Grumbleclap booming “Pah!” with a tiny thunder puff.',
    'Lantern Night: the star lanterns spluttering out one by one; the Keepers in the dark, only their eyes showing.',
    'The child and Hazelwyn squeezing olives into a bowl; golden oil poured into the lanterns; lights glowing again.',
    'A picnic rug under the three moons: bread, olives and oil; Grumbleclap smiling mid-sneeze with happy thunder.',
    'Grumbleclap looking sheepish and soft; Hazelwyn calmly knitting beside him.',
    'Daytime: bees at the myrtle, snails under laurel leaves, nests in the pine, everyone resting in the oak’s shade, the olive full of fruit; the child shouting the new refrain.',
  ],
  text: {
    '2-3': { simple: step1, harder: step2, challenging: step3 },
    '4-5': { simple: step2, harder: step3, challenging: step4 },
    '6-7': { simple: step3, harder: step4, challenging: step5 },
    '8-9': { simple: step4, harder: step5, challenging: step6 },
  },
  choices: [
    {
      afterPage: 9,
      ask: 'Grand or useful? What does {name} think is best?',
      options: [
        { icon: '👑', label: 'Grand is best!', line: '“Grand is best!” says {name}… or is it?' },
        { icon: '🫒', label: 'Useful is best!', line: '“Useful is best!” says {name}.' },
      ],
    },
    {
      afterPage: 10,
      ask: 'The lanterns are out! What should {name} do?',
      options: [
        { icon: '🦉', label: 'Ask Hazelwyn', line: '“Hazelwyn, help!” calls {name}.' },
        { icon: '🧺', label: 'Pick olives', line: '{name} runs to the olive tree.' },
      ],
    },
  ],
} satisfies StarterStory;
