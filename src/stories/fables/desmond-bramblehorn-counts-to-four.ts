import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Flowers, {name}!',
  'Flop! Stamp! One, two, three, four.',
  'RUMBLE! Run!',
  'A cave! BONK!',
  'Chomp! Stamp! Four.',
  'Climb! Stamp! Four.',
  'Not you. The storm!',
  'BOOM! Eek!',
  'Say it, {name}!',
  'Sorry, Dez.',
  'Rainbow flowers!',
  'Happy birthday, Auntie!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Dez is a big bull. It’s Auntie Moo’s birthday, so he’s making a bouquet for her. That’s a bunch of flowers. {name} holds the ribbon.',
  'One flower flops over. Dez gets mad! But he knows what to do. He stamps his foot and counts. “One, two, three, four.”',
  'RUMBLE! It starts to rain. {name} and Dez run up the mountain to find a dry place.',
  'They find a little cave. Three little goats live in it. BONK, BONK, BONK! They bump their heads on Dez. That’s how goats say hello!',
  'The goats start to eat Auntie Moo’s flowers! Dez gets mad. He stamps his foot and counts. “One, two, three, four.”',
  'The goats climb all over him. “You’re a mountain!” they say. They pull his tail! Dez stamps and counts one more time.',
  '“Why don’t you just leave?” asks a goat. “It’s raining so hard,” says Dez. “I have to stay until it stops.”',
  'BOOM! That’s thunder! The goats jump and hide under Dez’s tummy. They’re shaking. They were scared of the storm all along!',
  '“Dez, teach them your trick!” says {name}. They all stamp their feet. “One, two, three, four!” Now they’re not so scared.',
  '“We’re sorry we were mean,” say the goats. “You were wet and sad, and we made it worse.” “Thank you,” says Dez.',
  'The rain stops. The goats know where to find more flowers! They pick new ones for Auntie Moo. They only eat a few.',
  'Auntie Moo loves her flowers! One goat eats her birthday card. Dez stamps, counts to four, and laughs. Happy birthday!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'In Buttercrumb Meadow, Dez the big bull is making a birthday bouquet for Auntie Moo. Every flower must face just so. {name} holds the ribbon.',
  'A daisy flops. Dez feels cross! So he says his little rhyme: “When I’m cross and want to roar, I stamp one hoof and count to four!”',
  'He fussed so long that he missed the clouds. RUMBLE! Rain pours down! {name} and Dez run up the mountain path.',
  'A little cave! Dez squeezes in. Three goat kids, Zig, Zag and Zibbet, jump up. BONK! BONK! BONK! That’s goat for hello.',
  'The goats nibble his bouquet. Chomp! Dez feels cross. “When I’m cross and want to roar, I stamp one hoof and count to four.”',
  'They climb on his back. “Look, a mountain!” They tug his tail. Dez stamps and counts again: “One, two, three, four.”',
  'Zibbet eats the best rose. “You could just leave,” Zig giggles. Dez looks at the rain. “I’m not staying for you. I’m staying because of that storm.”',
  'BOOM! The thunder crashes. The goats squeal and dive under Dez’s tummy. {name} sees them shaking. They were scared all along!',
  '{name} says, “Dez, teach them your rhyme!” So they all stamp: “When I’m scared and want to roar, I stamp one hoof and count to four!”',
  'The goats hang their heads. “Sorry we teased you when you were wet and sad.” Dez nods. “Never poke someone on a bad day.”',
  'The rain stops. A rainbow! The goats know where the best mountain flowers grow. The new bouquet is even better, just a little nibbled.',
  'Auntie Moo loves it! At the party, Zibbet nibbles the birthday card. Dez stamps, counts to four, and laughs. Happy birthday!',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'In Buttercrumb Meadow, Desmond Bramblehorn, the biggest bull for miles, is making a birthday bouquet for Auntie Moo. Every flower must face just so. {name} holds the ribbon and waits.',
  'A daisy flops over. Dez feels hot and cross! So he says his little rhyme: “When I’m cross and want to roar, I stamp one hoof and count to four!” Better.',
  'He fussed so long he never noticed the purple clouds. RUMBLE! Rain pours down! Dez tucks the bouquet under his chin. {name} and Dez gallop up the mountain path.',
  'A cave! It is very small, and Dez is very big, but he squeezes in. Three goat kids leap up: Zig, Zag and Zibbet. BONK! BONK! BONK! That’s goat for hello.',
  '“Our cave!” say the goats, and they nibble his bouquet. Chomp! Dez feels the cross coming. “When I’m cross and want to roar, I stamp one hoof and count to four.”',
  'They climb up his back. “Look, a mountain!” They tug his daisy chain and call him Big Soggy Bull. Dez stamps and counts through his teeth: “One. Two. Three. Four.”',
  'Zibbet eats the very best rose. “You could just leave,” Zig giggles. Dez looks at the rain. “I’m not staying because of you three. I’m staying because of that storm.”',
  'BOOM! Thunder crashes overhead. The goats squeal and dive under Dez’s tummy, ears flat. {name} notices them shaking. All that teasing was because they were scared too!',
  '{name} has an idea. “Dez, teach them your rhyme!” So everyone stamps: “When I’m scared and want to roar, I stamp one hoof and count to four!”',
  '“Sorry we teased you when you were already wet and sad,” says Zig. Dez nods. “It’s never kind to poke someone having a bad day. Be their shelter instead.”',
  'The rain stops, and a rainbow pops out. The goats know where the best mountain flowers grow. The new bouquet is even better than the old one. Only a little nibbled.',
  'Auntie Moo loves it! The goats come to the party too. Zibbet nibbles the birthday card. Dez feels cross… then stamps, counts to four, and laughs. Happy birthday, Auntie Moo!',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'In Buttercrumb Meadow, Desmond Bramblehorn, the biggest bull for miles, is making a birthday bouquet for Auntie Moo. Every single flower must face just so. {name} holds the ribbon and waits. And waits.',
  'A daisy flops over. Dez feels hot and cross! So he says his little rhyme: “When I’m cross and want to roar, I stamp one hoof and count to four. One, two, three, four!” Better.',
  'He fussed for so long that he never noticed the purple clouds. RUMBLE! Rain pours down! Dez tucks the bouquet under his chin. Then {name} and Dez gallop up the mountain path.',
  'A cave! It is very small, and Dez is very big, but he squeezes in. Three goat kids leap up: Zig, Zag and little Zibbet. BONK! BONK! BONK! That’s how goats say hello.',
  '“Our cave!” say the goats, and they nibble his bouquet. Chomp, chomp! Dez feels the cross coming. “When I’m cross and want to roar, I stamp one hoof and count to four.”',
  'They climb up his back. “Look, a mountain!” They tug the daisy chain on his horn. They call him Big Soggy Bull. Dez stamps and counts again, through his teeth: “One. Two. Three. Four.”',
  'Zibbet eats the very best rose. “You could just leave,” Zig giggles. Dez looks out at the rain. “I’m not staying because of you three. I’m staying because of that storm.”',
  'BOOM! The thunder crashes right overhead. The goats squeal and dive under Dez’s tummy, all six ears flat. {name} notices them shaking. All that teasing was because they were scared too!',
  '{name} has an idea. “Dez, teach them your rhyme!” So everyone stamps together: “When I’m scared and want to roar, I stamp one hoof and count to four. One, two, three, four!”',
  'The goats hang their heads. “Sorry we teased you when you were already wet and sad,” says Zig. Dez nods. “It’s never kind to poke someone who’s having a bad day. Be their shelter instead.”',
  'The rain stops, and a rainbow pops out. The goats know where the best mountain flowers grow, right up on the tippy-top rocks. The new bouquet is even better than the old one. Only a little nibbled.',
  'Auntie Moo loves it! The goats come to the party too. Zibbet nibbles the birthday card. Dez feels the cross coming… stamps, counts to four, and laughs instead. Happy birthday, Auntie Moo!',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'In Buttercrumb Meadow, Desmond Bramblehorn, the biggest, shaggiest bull for miles, is making a birthday bouquet for Auntie Moo. Every single flower must face just so, like a choir. {name} holds the ribbon and waits. And waits. And waits.',
  'A daisy flops over. Dez feels hot and cross, right up to his horns! So he says his little rhyme: “When I’m cross and want to roar, I stamp one hoof and count to four. One, two, three, four!” Much better.',
  'He fussed for so long that he never noticed the purple clouds piling up. RUMBLE! Rain pours down! Dez tucks the bouquet safely under his chin. Then {name} and Dez gallop up the steep mountain path.',
  'A cave! It is very small, and Dez is very big, but he squeezes in, nose first. Three goat kids leap up: Zig, Zag and little Zibbet. BONK! BONK! BONK! That’s how goats say hello. Ouch.',
  '“Our cave!” say the goats, and they start nibbling his bouquet. Chomp, chomp, chomp! Dez feels the cross coming. “When I’m cross and want to roar, I stamp one hoof and count to four.”',
  'They scramble up his back. “Look, a mountain!” They tug the daisy chain on his horn. They call him Big Soggy Bull and bounce on his head. Dez stamps and counts again, through his teeth: “One. Two. Three. Four.”',
  'Zibbet eats the very best rose, petal by petal. “You could just leave,” Zig giggles. Dez looks out at the pouring rain. “I’m not staying because of you three. I’m staying because of that storm.”',
  'BOOM! The thunder crashes right overhead. The goats squeal and dive under Dez’s warm tummy, all six ears flat. {name} notices them shaking like leaves. All that teasing was because they were scared too!',
  '{name} has an idea. “Dez, teach them your rhyme!” So everyone stamps together, big hooves and tiny hooves: “When I’m scared and want to roar, I stamp one hoof and count to four. One, two, three, four!”',
  'The goats hang their heads. “Sorry we teased you when you were already wet and sad,” says Zig. Dez nods slowly. “It’s never kind to poke someone who’s having a bad day. Be their shelter instead.”',
  'The rain stops, and a rainbow pops out over the peaks. The goats know where the best mountain flowers grow, right up on the tippy-top rocks. The new bouquet is even better than the old one. Only a little bit nibbled.',
  'Auntie Moo loves it! The goats come to the party too. Zibbet nibbles the birthday card. Dez feels the cross coming… then he stamps, counts to four, and laughs instead. Happy birthday, Auntie Moo!',
];

export default {
  id: 'desmond-bramblehorn-counts-to-four',
  title: 'Desmond Bramblehorn Counts to Four (Again)',
  mood: 'daytime',
  genre: 'fablesKindness',
  voice: 'feelings-song',
  touches: ['grumpy-heart', 'feelings-strategy', 'shout-along'],
  source: { tale: 'The Bull and the Wild Goats', origin: 'Aesopic tradition' },
  blurb:
    'Desmond Bramblehorn has made the most perfect birthday bouquet in the world, until a thunderstorm squeezes him into a cave full of bonking, nibbling goat kids. Luckily he has a rhyme for that. Several times.',
  lesson: 'Never tease someone who is already having a hard day. Be their shelter instead.',
  artStyle:
    'Chunky textured gouache with visible brushstrokes and soft crayon outlines, warm meadow yellows and greens turning to stormy plum and slate, then washed bright with a rainbow at the end. Buttercrumb Meadow sits at the foot of Crumblecrag Mountain, a tall lumpy mountain with a zigzag path and a small round cave lined with straw. Desmond “Dez” Bramblehorn is an enormous, shaggy, rust-brown bull with curly fur, wide cream horns with a daisy chain looped on the left horn, big gentle eyes, and a fussy little frown when a flower is out of place; when he sings his counting song, he lifts one front hoof high and his cheeks puff out. His bouquet is wrapped in a long blue ribbon. The goat kids are small and springy: Zig is white with a black zigzag stripe, Zag is black with a white zigzag stripe, and little Zibbet is all ginger with one floppy ear and a flower petal almost always stuck to her lip. Auntie Moo is a round, cream-colored cow in a pearl necklace. Each time the song comes, show tiny musical notes and four little counting dots.',
  scenes: [
    'Buttercrumb Meadow: Dez fussing over a huge bouquet, turning each flower; the child holding a blue ribbon; purple clouds creeping in at the edge.',
    'One daisy flopped over; Dez with one hoof raised, cheeks puffed, singing; four counting dots in the air.',
    'Heavy rain; Dez galloping up the zigzag mountain path with the bouquet under his chin, the child running alongside.',
    'Dez squeezed into the tiny cave, his back end sticking out in the rain; three goat kids bonking him hello.',
    'The goats nibbling the bouquet; Dez with hoof raised and eyes squeezed shut, counting.',
    'Goats climbing all over Dez’s back and head, one swinging from the daisy chain on his horn.',
    'Zibbet chewing a rose petal by petal and staring at Dez; Dez looking out at the pouring rain.',
    'A flash of thunder outside; three goats huddled under Dez’s tummy, ears flat; the child noticing them shaking.',
    'Everyone in the cave stamping one hoof together, big and tiny, singing with little notes and counting dots.',
    'The goat kids hanging their heads; Zibbet politely spitting out a petal; Dez nodding gently.',
    'A rainbow over the peaks; the goats on tippy-top rocks passing mountain flowers down to Dez and the child.',
    'Auntie Moo’s birthday party in the meadow, the new bouquet on the table, Zibbet nibbling the card, Dez laughing, the cake wobbling.',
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
      ask: 'The bouquet needs one more flower. Should {name} add a big yellow sunflower or a tiny blue bellflower?',
      options: [
        {
          icon: '🌻',
          label: 'Big sunflower',
          line: '{name} adds a big yellow sunflower. Dez turns it just so.',
        },
        {
          icon: '💙',
          label: 'Tiny bellflower',
          line: '{name} adds a tiny blue bellflower. Dez turns it just so.',
        },
      ],
    },
    {
      afterPage: 8,
      ask: 'The goats are shaking. How should {name} help them feel safe: hold their little hooves, or hum a soft tune?',
      options: [
        {
          icon: '🤝',
          label: 'Hold their hooves',
          line: '{name} holds three tiny, trembly hooves.',
        },
        {
          icon: '🎵',
          label: 'Hum a soft tune',
          line: '{name} hums a soft little tune, and the shaking slows.',
        },
      ],
    },
  ],
} satisfies StarterStory;
