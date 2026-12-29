import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'PRIZE ROSE. Admire!',
  'Dear Petalina: wow!',
  'Nine days. Sorry!',
  'Of course! Kisses!',
  'Ribbons. Mint. Achoo!',
  'Eleven days. Mint?',
  'One petal fell.',
  'Are you OK? —{name}',
  'Bees left! Why?',
  'I stay. Love, Morsley.',
  '{name} will run it!',
  'I wish I were YOU.',
  'Be YOU. Please.',
  'Talk, you two!',
  'TALKING NOW.',
  'Snow. Still red.',
  'I’M BACK!',
  'Admire BOTH!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'There are two flowers in {name}’s garden. Petalina is a pretty red rose. Morsley is tall, and he grows by the shed. He writes a letter to her.',
  '“Dear Petalina, You’re the prettiest flower in the garden! You smell like a birthday. I smell like the shed. Love, Morsley.”',
  'A worm takes the letter. Her name is Augusta. “It took me nine days! I stopped to see my aunties.”',
  '“Dear Morsley, I know you wish you were me! Everyone does. The bees all come to see me! Kisses, Petalina.”',
  '“Dear Petalina, I want to be like you. So I put pink ribbons on. But a bee sniffed me and sneezed! Love, Morsley.”',
  '“That took me eleven days. My aunties say hello! From Augusta the worm.”',
  '“Dear Morsley, One of my petals fell off today. It’s just one. It’s FINE! But I’m a little bit sad. Petalina.”',
  '“Dear Petalina, I found your petal on the ground. Are you okay? Love, {name}.”',
  '“Dear {name}, Three more petals fell off! And now the bees go to see MORSLEY! Petalina.”',
  '“Dear Petalina, My flowers don’t fall off. They stay all summer. That’s why the bees come to me now. It’s the one thing I can do. Morsley.”',
  '“I’m sorry I’m so slow! There was a party,” writes the worm. “I can bring the letters!” writes {name}. “I’m faster!”',
  '“Dear Morsley, Almost all my petals are gone. I was pretty for just one week. Now I wish I were YOU! Petalina.”',
  '“Dear Petalina, I don’t want you to be like me. I like you just the way you are! Love, Morsley.”',
  '“Dear Morsley, Here’s Petalina’s last petal. You can keep it. And you two live right next to each other! Just TALK! Love, {name}.”',
  'The next day, there’s a new sign in the garden. It says, “NO MORE LETTERS. WE’RE TALKING NOW!”',
  '“Dear {name}, It’s snowing. Petalina is asleep under the snow. But I’m still red, and I still have her petal. Love, Morsley.”',
  '“Dear {name}, It’s spring! I’m BACK! I have new petals! Lots of kisses! Love, Petalina.” So her flowers can grow again!',
  '{name} makes a new sign for both of them. “One flower is quick. One flower lasts a long time. They’re both lovely.”',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'A sign on Plot 9 says: “Petalina Blushwood, prize rose. Please admire quietly.” A tiny sign on Plot 11 says: “Morsley. Mind the tassels.”',
  '“Dear Petalina, you are the loveliest thing in the garden. You smell like a birthday. I smell like the shed. Yours, Morsley.”',
  '“Delivered! It took nine days. I went the long way round to visit my aunties. All forty-seven. From Augusta Wriggleton, Underground Post.”',
  '“Darling Morsley, of course you wish you were me. Everyone does! Bees line up to visit. Kisses, Petalina. P.S. Your tassels look like a mop.”',
  '“Dear Petalina, I tried to be like you. I tied pink ribbons on my tassels. I rolled in mint. A bee sniffed me and sneezed. Morsley.”',
  '“Took eleven days. Sorry. My aunties say hello. Also, I read it. Mint? Really? From Augusta, Underground Post.”',
  '“Morsley, darling, a tiny thing happened. One petal fell off. Just one. It’s FINE. Totally fine. Petalina. P.S. It is not fine.”',
  '“Dear Petalina, I found your petal on the path. It still smells like a birthday. Are you OK? Love, {name}.”',
  '“Dear {name}, thank you for the picture. Three more petals fell today. And now the bees are visiting MORSLEY?! Kisses (fewer), Petalina.”',
  '“Dear Petalina, the bees only come because I’m still here. My flowers don’t fall. I last all summer. That’s my one trick. Morsley.”',
  '“Sorry, very slow. Auntie Gladys had a party.” Underneath, in crayon: “I can carry the next letter. I’m faster! {name}.”',
  '“Morsley. Nearly all my petals are on the ground. I was gorgeous for one week. You last and last. I wish I were YOU. Petalina.”',
  '“Dear Petalina, I don’t want you to be me. I want you to be you. I like you best as you. Yours, Morsley.”',
  '“I pressed Petalina’s last petal in this letter, so Morsley can keep it forever. P.S. You two live right next to each other. Just TALK! {name}.”',
  'The next morning, a new sign hangs on the fence: “NO MORE LETTERS. TALKING NOW.” A small note under it says: “What about my aunties? Augusta.”',
  '“Dear {name}, it’s snowing. I’m still red. I’m still here. Petalina is sleeping under the snow. I kept her petal. Yours, Morsley.”',
  '“Dear {name}, I’M BACK! New buds, new petals, same gorgeous me. Kisses, LOTS. Petalina. P.S. Morsley’s tassels look like a VERY nice mop.”',
  'A new sign on Plots 9 and 11: “Please admire BOTH. One is quick and lovely. One is slow and lovely. From Petalina, Morsley and {name}.”',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'A sign on Plot 9 of Starfield Allotments says: “PETALINA BLUSHWOOD, PRIZE ROSE. Please admire quietly.” A small, wonky sign on Plot 11, right next door, says: “Morsley Tasselby. Please mind the tassels.”',
  '“Dear Petalina, you are the loveliest thing in the whole garden. You smell like a birthday party. I smell like the shed. I wish I were you. Yours, Morsley (the tall one by the shed).”',
  '“DELIVERED! Sorry it took nine days. I went the long way round, under the carrots, to visit my aunties. All forty-seven of them. From Augusta Wriggleton, Underground Post.”',
  '“Darling Morsley, of course you wish you were me. Everyone does! Bees line up to visit. I was in a wedding once. Kisses, Petalina. P.S. Your tassels look like a mop. A nice mop.”',
  '“Dear Petalina, I tried to be more like you. I tied pink ribbons on my tassels. I rolled in mint to smell nice. A bee came, sniffed me and sneezed. Yours, Morsley.”',
  '“Delivered. Took eleven days, sorry. My aunties all say hello. Also, I may have read it on the way. Mint? Really? From Augusta, Underground Post.”',
  '“Morsley, darling, a tiny thing happened today. One petal fell off. Just one. It’s FINE. Totally, completely fine. Kisses, Petalina. P.S. It is not fine. P.P.S. Don’t tell the bees.”',
  '“Dear Petalina, I was visiting the allotments and found your petal on the path. It still smells like a birthday. Are you OK? I drew you a picture. Love, {name}.”',
  '“Dear {name}, thank you for the picture. I have pinned it to my stem. Three more petals fell today. And now the bees are visiting MORSLEY?! Kisses (fewer), Petalina.”',
  '“Dear Petalina, the bees only come because I’m still here. I’ve been here since spring, and I’ll be here when the snow comes. My flowers never fall. That’s my one trick. Yours, Morsley.”',
  '“Very slow this time, sorry. Auntie Gladys had a party.” Underneath, in crayon: “Dear Augusta, can I carry the next letter? I’m quite fast. Love, {name}.”',
  '“Morsley. I don’t have many petals left. I was gorgeous for exactly one week. You last and last. I wish I were YOU. Petalina. P.S. No kisses today. Too sad. P.P.S. Delivered in one minute by {name}.”',
  '“Dear Petalina, I don’t want you to be me. I like you best as you, even with no petals. And I like me as me, a bit more now. Yours, Morsley.”',
  '“Dear Morsley, I pressed Petalina’s very last petal inside this letter, so you can keep it forever. P.S. You two live right next to each other. You could just TALK! Love, {name}.”',
  'The next morning, a brand-new sign hangs on the fence between Plot 9 and Plot 11: “NO MORE LETTERS. TALKING NOW.” A tiny note is stuck under it: “But my aunties! Augusta.”',
  '“Dear {name}, it’s snowing on the allotments. I’m still red. I’m still here. Petalina is fast asleep under the snow. I kept her petal in my shed. It still smells a bit like a birthday. Yours, Morsley.”',
  '“Dear {name}, I’M BACK!!! New buds, new petals, same gorgeous me. The bees came back too, but they visit Morsley on Tuesdays. Kisses, LOTS, Petalina. P.S. His tassels look like a very nice mop.”',
  'And a new sign hangs on Plots 9 and 11: “Please admire BOTH. One is quick and lovely. One is slow and lovely. From Petalina, Morsley and {name}.” P.S. “Still delivering, to my aunties. Augusta.”',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'A sign on Plot 9 of Starfield Allotments says: “PETALINA BLUSHWOOD, PRIZE ROSE. Please admire quietly. No sniffing without asking.” A small, wonky sign on Plot 11, right next door, says: “Morsley Tasselby. Please mind the tassels.”',
  '“Dear Petalina, you are the loveliest thing in the whole garden. You smell like a birthday party. I smell like the shed, because I am next to the shed. I wish I were you. Yours, Morsley (the tall one by the shed).”',
  '“DELIVERED! Sorry it took nine days. I went the long way round, under the carrots and past the potatoes, to visit my aunties. All forty-seven of them. From Augusta Wriggleton, Underground Post.”',
  '“Darling Morsley, of course you wish you were me. Everyone does! Bees line up to visit. I was carried at a wedding once. Kisses, kisses, Petalina. P.S. Your tassels look like a mop. A nice mop, darling.”',
  '“Dear Petalina, I tried to be more like you. I tied pink ribbons on my tassels. I rolled in mint so I would smell nice. A bee came over, sniffed me and sneezed three times. Yours, Morsley.”',
  '“Delivered. Took eleven days, sorry. My aunties all say hello. Also, I may have read it on the way. Mint? Really? Mint?? From Augusta Wriggleton, Underground Post.”',
  '“Morsley, darling, a tiny thing happened today. One petal fell off. Just one. It’s FINE. Totally, completely, perfectly fine. Kisses, Petalina. P.S. It is not fine. P.P.S. Please don’t tell the bees.”',
  '“Dear Petalina, I was visiting the allotments and found your petal on the path. It still smells like a birthday. Are you OK? I drew you a picture to cheer you up. Love, {name}.”',
  '“Dear {name}, thank you for the lovely picture. I have pinned it to my stem. Three more petals fell today. And now the bees are visiting MORSLEY?! Morsley! Kisses (fewer), Petalina.”',
  '“Dear Petalina, the bees only come because I’m still here. I’ve been standing here since spring, and I’ll be standing here when the snow comes. My flowers never fall. That’s my one trick. It isn’t very exciting. Yours, Morsley.”',
  '“Very slow this time, sorry. Auntie Gladys had a party. There was cake.” Underneath, in crayon: “Dear Augusta, can I carry the next letter? I’m quite fast, and I don’t have any aunties on the way. Love, {name}.”',
  '“Morsley. I don’t have many petals left. I was gorgeous for exactly one week. You last and last, all summer long. I wish I were YOU. Petalina. P.S. No kisses today. Too sad. P.P.S. Delivered in one minute by {name}.”',
  '“Dear Petalina, I don’t want you to be me. I like you best as you, even with no petals at all. And after all these letters, I like me as me a little bit more, too. Yours, Morsley.”',
  '“Dear Morsley, I pressed Petalina’s very last petal inside this letter, flat and pink, so you can keep it forever. P.S. You two live right next to each other. You could just TALK! Love, {name}.”',
  'The next morning, a brand-new sign hangs on the fence between Plot 9 and Plot 11: “NO MORE LETTERS. TALKING NOW.” A tiny muddy note is stuck under it: “But what about my aunties? Augusta.”',
  '“Dear {name}, it’s snowing on the allotments. I’m still red. I’m still here. Petalina is fast asleep under the snow, getting ready. I kept her petal in my shed. It still smells a little bit like a birthday. Yours, Morsley.”',
  '“Dear {name}, I’M BACK!!! New buds, new petals, same gorgeous me. The bees came back too, but on Tuesdays they visit Morsley, which is only fair. Kisses, LOTS, Petalina. P.S. His tassels look like a very nice mop.”',
  'And a new sign hangs across Plots 9 and 11: “Please admire BOTH. One is quick and lovely. One is slow and lovely. From Petalina, Morsley and {name}.” P.S. “Still delivering, to my aunties. Augusta.”',
];

/** Ages 8-9 challenging. */
const step6: PageTexts = [
  'A sign on Plot 9 of Starfield Allotments says: “PETALINA BLUSHWOOD, PRIZE ROSE. Please admire quietly. No sniffing without asking.” A small, wonky sign on Plot 11, right next door, says: “Morsley Tasselby. Please mind the tassels. Sorry about the tassels.”',
  '“Dear Petalina, you are the loveliest thing in the whole garden, maybe the whole moon. You smell like a birthday party. I smell like the shed, because I am next to the shed. I wish I were you. Yours, Morsley (the tall one by the shed).”',
  '“DELIVERED! Sorry it took nine days. I went the long way round, under the carrots and past the potatoes, to visit my aunties. All forty-seven of them. Every one made me a cup of soil tea. From Augusta Wriggleton, Underground Post.”',
  '“Darling Morsley, of course you wish you were me. Everyone does! Bees line up to visit. I was carried at a wedding once. People take pictures. Kisses, kisses, Petalina. P.S. Your tassels look like a mop. A nice mop, darling.”',
  '“Dear Petalina, I tried to be more like you. I tied pink ribbons on my tassels. I rolled in the mint patch so I would smell nice. A bee came over, sniffed me and sneezed three times, then flew off. Yours, Morsley.”',
  '“Delivered. Took eleven days, sorry. My aunties all say hello, and Auntie Mulch says you should eat more compost. Also, I may have read it on the way. Mint? Really? Mint?? From Augusta Wriggleton, Underground Post.”',
  '“Morsley, darling, a tiny thing happened today. One petal fell off. Just one. It’s FINE. Totally, completely, perfectly fine. Kisses, Petalina. P.S. It is not fine. P.P.S. Please don’t tell the bees. P.P.P.S. Is it noticeable?”',
  '“Dear Petalina, I was visiting the allotments with my bucket and found your petal on the path. It still smells like a birthday. Are you OK? I drew you a picture to cheer you up. Love, {name}.”',
  '“Dear {name}, thank you for the lovely picture. I have pinned it to my stem where everyone can see it. Three more petals fell today. And now the bees are visiting MORSLEY?! Morsley! Of all plants! Kisses (fewer), Petalina.”',
  '“Dear Petalina, the bees only come because I’m still here. I’ve been standing here since spring, and I’ll be standing here when the snow comes. My flowers never fade and never fall. That’s my one trick. It isn’t a very exciting trick. Yours, Morsley.”',
  '“Very slow this time, sorry. Auntie Gladys had a party. There was cake. Soil cake.” Underneath, in crayon: “Dear Augusta, can I carry the next letter? I’m quite fast, and I don’t have any aunties on the way. Love, {name}.”',
  '“Morsley. I don’t have many petals left. I was gorgeous for exactly one week. You last and last, all summer long, right into the frost. I wish I were YOU. Petalina. P.S. No kisses today. Too sad. P.P.S. Delivered in one minute flat by {name}.”',
  '“Dear Petalina, I don’t want you to be me. I like you best as you, even with no petals at all. Quick and lovely is still lovely. And after all these letters, I like me as me a little bit more, too. Yours, Morsley.”',
  '“Dear Morsley, I pressed Petalina’s very last petal inside this letter, flat and pink, so you can keep it forever. P.S. I have noticed something. You two live right next to each other, one fence apart. You could just TALK! Love, {name}.”',
  'The next morning, a brand-new sign hangs on the fence between Plot 9 and Plot 11, in big leafy letters: “NO MORE LETTERS. TALKING NOW.” A tiny muddy note is stuck under it: “But what about my aunties? Augusta.”',
  '“Dear {name}, it’s snowing on the allotments. I’m still red. I’m still here. Petalina is fast asleep under the snow, getting ready for spring. I kept her petal in my shed. It still smells a little bit like a birthday party. Yours, Morsley.”',
  '“Dear {name}, I’M BACK!!! New buds, new petals, same gorgeous me. The bees came back too, but on Tuesdays they visit Morsley, which is only fair. Kisses, LOTS, Petalina. P.S. His tassels look like a very nice mop. The nicest mop.”',
  'And a new sign hangs across Plots 9 and 11: “Please admire BOTH. One is quick and lovely. One is slow and lovely. Everybody is lovely in their own way. From Petalina, Morsley and {name}.” P.S. “Still delivering, to my aunties. Augusta.”',
];

export default {
  id: 'dear-petalina-love-from-the-tall-one-by-the-shed',
  title: 'Dear Petalina, Love From the Tall One by the Shed',
  mood: 'daytime',
  genre: 'fablesYourself',
  voice: 'letters',
  touches: ['opposite-pals', 'objects-with-feelings'],
  source: { tale: 'The Rose and the Amaranth', origin: "Aesop's Fables (Townsend no. 283)" },
  blurb:
    'A dramatic prize rose and a shy, mop-tasselled amaranth write letters across one garden fence, carried by a worm who stops at all forty-seven aunties on the way. {name} has a faster idea.',
  lesson: 'Some lovely things are quick and some last long, so be glad to be the kind you are.',
  artStyle:
    'Pressed-flower collage picture-book art: real-looking pressed petals and leaves, torn kraft paper, lined notebook scraps, postage-stamp edges and handwriting in different inks, all on a soft linen background in rose pink, crimson, sage green and earthy brown. Every page shows the letter or sign itself, large, with a small window of the garden around it. Starfield Allotments sit on a gentle moon hillside with a big blue planet in the sky and a wooden fence between Plot 9 and Plot 11. Petalina Blushwood is a big, frilly, pink rose with a dramatic face among her petals, curly leaf arms and a ribbon-tied label reading “1st Prize”; her letters are on pink scented paper with lipstick-style kisses. Morsley Tasselby is a tall, lanky amaranth with long, droopy, deep-crimson tassels hanging like a mop, a shy face near the top, standing beside a lopsided green shed; he writes in neat pencil on brown paper or a big leaf. Augusta Wriggleton is a pink earthworm with a tiny leather satchel and a postal cap badge pinned to her middle, always popping up from the soil. Funny, warm and gentle, nothing sad left unresolved.',
  scenes: [
    'Two signs: a fancy painted one on Plot 9 by the frilly pink rose, a small wonky one on Plot 11 by the tall, tasselled amaranth beside a shed; they are clearly a fence apart.',
    'Morsley’s first pencil letter; behind it, Morsley peeking shyly over the fence at Petalina.',
    'Augusta the worm popping out of the soil with a satchel, a long dotted tunnel behind her looping past forty-seven little worm doors.',
    'Petalina’s pink, scented letter covered in kiss marks; bees queuing politely by her.',
    'Morsley with pink ribbons tied on his tassels and a mint leaf stuck to him; a bee sneezing.',
    'Augusta’s muddy postal note; Augusta reading a letter with raised eyebrows.',
    'Petalina’s wobbly-handwriting letter; one pink petal lying on the path; Petalina pretending to look calm.',
    '{name}’s note in bright crayon with a drawing of a smiling rose, the petal held carefully.',
    'Petalina’s letter with fewer kisses; the bees all buzzing around Morsley instead, who looks embarrassed.',
    'Morsley’s calm pencil letter; Morsley standing tall and steady through sun and rain in little side pictures.',
    'Augusta’s party-cake-stained note and {name}’s crayon message underneath; a worm party with tiny hats glimpsed underground.',
    '{name} running between the two plots with a letter in hand, one second hand of a clock showing a single minute; Petalina with nearly bare stems.',
    'Morsley’s gentle letter; Morsley leaning kindly over the fence.',
    'A letter with a real-looking pressed pink petal inside it; {name}’s crayon P.S. with a big arrow pointing at the fence.',
    'The leafy “NO MORE LETTERS. TALKING NOW.” sign; Petalina and Morsley chatting over the fence; Augusta’s tiny sad note.',
    'Snowy allotments: Morsley still red in the snow; a small mound where Petalina sleeps; the pressed petal pinned up inside the shed.',
    'Spring: Petalina in full bloom, a big excited pink letter; bees with a little rota sign saying “Tuesdays: Morsley”.',
    'The final shared sign across both plots, with Petalina, Morsley and {name} smiling together; Augusta waving from her hole with her satchel.',
  ],
  text: {
    '2-3': { simple: step1, harder: step2, challenging: step3 },
    '4-5': { simple: step2, harder: step3, challenging: step4 },
    '6-7': { simple: step3, harder: step4, challenging: step5 },
    '8-9': { simple: step4, harder: step5, challenging: step6 },
  },
  choices: [
    {
      afterPage: 1,
      ask: 'What should Morsley write his first letter on, {name}: brown paper or a big leaf?',
      options: [
        {
          icon: '📜',
          label: 'Brown paper',
          line: 'Morsley writes on brown paper, in careful pencil.',
        },
        {
          icon: '🍃',
          label: 'A big leaf',
          line: 'Morsley writes on a big green leaf, in careful pencil.',
        },
      ],
    },
    {
      afterPage: 8,
      ask: 'What should {name} draw to cheer up Petalina: a big sun or a smiling bee?',
      options: [
        {
          icon: '☀️',
          label: 'A big sun',
          line: '{name} draws a big yellow sun and posts it.',
        },
        {
          icon: '🐝',
          label: 'A smiling bee',
          line: '{name} draws a smiling bee and posts it.',
        },
      ],
    },
  ],
} satisfies StarterStory;
