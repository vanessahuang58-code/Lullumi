import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Clip-clop, {name}! Clap!',
  'Teapots! Clank, clank!',
  'Up, Dahlia! Sing!',
  'FREEZE! Boom, boom!',
  'Run? Hee-haw, NO!',
  'PLOP! Sit down.',
  'Why, Dahlia?',
  'Too heavy! Oh…',
  'Thank you, Dahlia!',
  'Hee-haw, YES! Clap!',
  'Goats! PLOP!',
  'Share! Stomp, stomp!',
  'Clip-clop, {name}! Hooray!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  '{name} meets Dahlia. She’s a donkey, and she only walks when somebody sings to her! Clap, clap!',
  'Old Grumbleby wants to go up the hill. He packs a bathtub, a clock and forty teapots! He puts them all on Dahlia.',
  '“Clip-clop, clap-clap, up the hill we go!” sings Grumbleby. Dahlia carries it all. But he never says thank you.',
  'FREEZE! Boom, boom! What’s that? It’s Agathe the goat and her loud band. She wants to take the hill for herself!',
  '“Run, Dahlia, run!” sings Grumbleby. “Will you run?” But Dahlia sings back, “Hee-haw, NO!”',
  'Dahlia sits right down in the grass. PLOP! She won’t move at all.',
  '“Why won’t you run?” asks {name}. “It’s all the same to me,” says Dahlia. “If Agathe gets me, I’ll still have to carry all this heavy stuff!”',
  'Grumbleby looks at Dahlia’s back. The pile is taller than a tree! “Oh dear,” he says. “That’s much too heavy.”',
  'Grumbleby takes off the bathtub. He takes off the clock and the teapots. “Thank you for carrying them, Dahlia,” he says. “I’m sorry.”',
  '“Hee-haw, YES!” Dahlia jumps up. It’s not too heavy now! Clip-clop, up the hill they go!',
  'Boom! Here comes Agathe’s band. But her goats sit down too! PLOP! They have too much to carry, just like Dahlia did.',
  '{name} has an idea. “Let’s all share the hill! And let’s all carry just one little thing.” Stomp, stomp!',
  'Now they march and sing together. “Thank you, Dahlia!” sings {name}. “Hee-haw, YES!” sings Dahlia.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  '{name} meets Dahlia Trotalong, a donkey with daisies braided into a long tail. Dahlia only walks when somebody sings. Clap, clap!',
  'Old Grumbleby Fluster packs everything, just in case: a bathtub, a grandfather clock, forty teapots and a trombone. Clank, clank!',
  'Every morning Grumbleby sings, “Clip-clop, clap-clap, up the hill we go!” Dahlia carries it all. Grumbleby never says thank you.',
  'FREEZE! Boom-boom-boom! Drums over the hill! Bossy Agathe Bossington and her goat band are marching to take Nibbleknoll Hill!',
  '“Run, Dahlia, run!” Grumbleby sings it super fast. “Will you run, Dahlia?” And Dahlia sings back, “Hee-haw, NO!”',
  'Dahlia sits right down in the grass. PLOP! Forty teapots rattle. The little wren in Grumbleby’s beard hides its eyes.',
  '{name} asks, “Why won’t you run?” Dahlia says, “Will Agathe make me carry two bathtubs? No? Then heavy here is heavy there.”',
  'Grumbleby looks up at the wobbly pile on Dahlia’s back. It is taller than a tree. “Oh,” he says quietly. “Oh dear.”',
  'Off come the bathtub, the clock and thirty-nine teapots. Grumbleby carries his own trombone. “Thank you, Dahlia. I’m sorry.”',
  'Dahlia stands up and stretches. “Now THAT makes a difference! Hee-haw, YES!” Clip-clop, clap-clap, up the hill they go!',
  'Boom! Agathe’s band arrives, and then her goats sit down too. PLOP! Each goat is carrying a sofa, a piano and a birdbath.',
  '{name} has an idea. “Share the hill, and share the carrying!” Everybody takes one small thing. Stomp, stomp, wiggle!',
  'Everybody marches and sings, with drums and a trombone. “Thank you, Dahlia!” sings {name}. “Hee-haw, YES!” sings Dahlia.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  '{name} is helping out on Nibbleknoll Hill, under two pink moons. Meet Dahlia Trotalong, a donkey with daisies braided into a long tail. Dahlia only walks when somebody sings. Clap, clap!',
  'Her owner, old Grumbleby Fluster, has a beard so bushy that a wren lives in it. Grumbleby packs everything, just in case: a bathtub, a grandfather clock, forty teapots and a trombone.',
  'Every morning Grumbleby sings, “Clip-clop, clap-clap, up the hill we go!” and Dahlia carries the lot. Grumbleby never says thank you. He just adds one more teapot.',
  'FREEZE! Everybody freeze! Boom-boom-boom! Drums are coming over the hill. It is Agathe Bossington and her marching goat band, and they want Nibbleknoll Hill all for themselves!',
  '“Run, Dahlia, run!” Grumbleby sings it super fast, clapping wildly. “Will you run, Dahlia, will you run?” And Dahlia sings right back, slow and loud, “Hee-haw, NO!”',
  'Dahlia sits down in the grass with a great big PLOP. Forty teapots rattle like a tea party on a trampoline. The little wren in Grumbleby’s beard covers its eyes.',
  '{name} asks, “Dahlia, why won’t you run?” Dahlia flicks an ear. “If Agathe takes the hill, will she make me carry two bathtubs?” “Er, no,” says Grumbleby. “Then heavy here is heavy there.”',
  'Grumbleby looks up at the wobbly pile on Dahlia’s back. It is taller than a tree, with a teapot balanced on top. “Oh,” he says, very quietly. “I never once said thank you.”',
  'Off come the bathtub, the clock and thirty-nine teapots. Grumbleby keeps just one teapot and carries his own trombone. “Thank you, Dahlia,” he says. “I’m sorry it took drums to notice.”',
  'Dahlia stands up and shakes out her mane. “Well, NOW it makes a difference who I walk with. Hee-haw, YES!” Clip-clop, clap-clap, up the hill they go, fast as anything!',
  'Boom! Agathe’s band reaches the top, and then her goats sit down too. PLOP! Each goat is carrying a sofa, a piano and a birdbath. “Will you march?” “Meh-eh-eh, NO!”',
  '{name} has an idea. “Share the hill, and share the carrying!” Agathe goes pink and says thank you to her goats. Everybody takes one small thing. Stomp, stomp, wiggle!',
  'Now everybody marches round Nibbleknoll Hill, drums booming and trombone tooting. “Thank you, Dahlia!” sings {name}. “Hee-haw, YES!” sings Dahlia, and the wren sings too.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  '{name} is helping out on Nibbleknoll Hill, under two pink moons. Meet Dahlia Trotalong, a donkey with daisies braided into a long swishy tail. Dahlia has one rule: no song, no clop. Everybody clap!',
  'Her owner, old Grumbleby Fluster, has a beard so bushy that a wren lives in it. Grumbleby packs everything, just in case: a bathtub, a grandfather clock, forty teapots and a trombone he cannot play.',
  'Every morning Grumbleby sings, “Clip-clop, clap-clap, up the hill we go!” and Dahlia carries the whole lot. Grumbleby never says thank you. He just says, “Faster!” and adds one more teapot.',
  'FREEZE! Everybody freeze! Boom-boom-boom! Drums are rumbling over the hill. It is Agathe Bossington and her marching goat band, and they want Nibbleknoll Hill all for themselves!',
  '“Run, Dahlia, run!” Grumbleby sings it super fast, clapping so wildly his beard flaps. “Will you run, Dahlia, will you run?” And Dahlia sings right back, slow and loud, “Hee-haw, NO!”',
  'Dahlia sits down in the grass with a great big PLOP. Forty teapots rattle like a tea party on a trampoline. The little wren in Grumbleby’s beard peeks out, then covers its eyes.',
  '{name} asks, “Dahlia, why won’t you run?” Dahlia flicks an ear. “If Agathe takes the hill, will she make me carry two bathtubs?” “Er, no,” says Grumbleby. “Then heavy here is heavy there. Why hurry?”',
  'Grumbleby looks up at the wobbly pile on Dahlia’s back. It is taller than a tree, with a teapot balanced on the very top. “Oh,” he says, very quietly. “In all these years, I never once said thank you.”',
  'Off come the bathtub, the grandfather clock and thirty-nine teapots. Grumbleby keeps just one teapot and carries his own trombone. “Thank you, Dahlia,” he says. “I’m sorry it took a drum band to notice.”',
  'Dahlia stands up and shakes out her mane. “Well, NOW it makes a difference who I walk with. Hee-haw, YES!” Clip-clop, clap-clap, up the hill they go, faster than Grumbleby has ever seen.',
  'Boom! Agathe’s band reaches the top, and then her goats sit down too. PLOP! Each goat is carrying a sofa, a piano and a birdbath. “Will you march, goats?” “Meh-eh-eh, NO!”',
  '{name} has an idea. “Share the hill, and share the carrying!” Agathe goes pink to her ears and says thank you to her goats, all eleven of them. Everybody takes one small thing. Stomp, stomp, wiggle!',
  'Now everybody marches round Nibbleknoll Hill, drums booming and trombone tooting badly. “Thank you, Dahlia!” sings {name}. “Hee-haw, YES!” sings Dahlia, and the wren in the beard sings too.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  '{name} is helping out on Nibbleknoll Hill, under two pink moons. Meet Dahlia Trotalong, a donkey with daisies braided into a long swishy tail. Dahlia has one rule, and it never changes: no song, no clop. Everybody clap!',
  'Her owner, old Grumbleby Fluster, has a beard so bushy that a wren lives in it. Grumbleby packs everything, just in case: a bathtub, a grandfather clock, forty teapots and a shiny trombone that he cannot actually play.',
  'Every morning Grumbleby sings, “Clip-clop, clap-clap, up the hill we go!” and Dahlia carries the whole lot, huffing. Grumbleby never says thank you. He just says, “Faster, Dahlia!” and adds one more teapot, just in case.',
  'FREEZE! Everybody freeze! Boom-boom-boom! Drums are rumbling over the hill. It is Agathe Bossington and her marching goat band, tooting and thumping, and they want Nibbleknoll Hill all for themselves!',
  '“Run, Dahlia, run!” Grumbleby sings it super fast, clapping so wildly that his beard flaps and the wren holds on tight. “Will you run, Dahlia, will you run?” And Dahlia sings right back, slow and loud, “Hee-haw, NO!”',
  'Dahlia sits down in the grass with a great big PLOP. Forty teapots rattle like a tea party on a trampoline. The grandfather clock bongs twice, all by itself. The wren in Grumbleby’s beard peeks out, then covers its eyes.',
  '{name} asks, “Dahlia, why won’t you run?” Dahlia flicks an ear. “If Agathe takes the hill, will she make me carry two bathtubs?” “Er, no, just the one,” says Grumbleby. “Then heavy here is heavy there. Why should I hurry?”',
  'Grumbleby looks up, and up, at the wobbly pile on Dahlia’s back. It is taller than a tree, with a teapot balanced on the very top like a cherry. “Oh,” he says, very quietly. “In all these years, I never once said thank you.”',
  'Off come the bathtub, the grandfather clock and thirty-nine teapots. Grumbleby keeps just one teapot and carries his own trombone for the very first time. “Thank you, Dahlia,” he says. “I’m sorry it took a whole drum band to notice.”',
  'Dahlia stands up and shakes out her daisy-braided mane. “Well, NOW it makes a difference who I walk with. Hee-haw, YES!” Clip-clop, clap-clap, up the hill they go, faster than Grumbleby has ever seen a donkey go.',
  'Boom! Agathe’s band reaches the top, and then, one by one, her goats sit down too. PLOP! PLOP! Each goat is carrying a sofa, a piano and a stone birdbath. “Will you march, goats?” calls Agathe. “Meh-eh-eh, NO!”',
  '{name} has an idea. “Share the hill, and share the carrying!” Agathe goes pink right up to her ears and says thank you to her goats, all eleven of them, by name. Then everybody takes just one small thing. Stomp, stomp, wiggle!',
  'Now everybody marches round and round Nibbleknoll Hill, drums booming and trombone tooting terribly. “Thank you, Dahlia!” sings {name}. “Hee-haw, YES!” sings Dahlia, and the little wren in the beard sings loudest of all.',
];

export default {
  id: 'dahlia-trotalong-will-not-budge',
  title: 'Dahlia Trotalong Will Not Budge (Hee-Haw, NO!)',
  mood: 'daytime',
  genre: 'fablesKindness',
  voice: 'sing-along',
  touches: ['grumpy-heart', 'shout-along', 'dance-break'],
  source: { tale: 'The Ass and the Old Shepherd', origin: 'Aesop’s Fables (Townsend no. 178)' },
  blurb:
    'Old Grumbleby Fluster piles forty teapots on Dahlia the donkey and never says thank you. So when the drums come over the hill and he begs her to run, Dahlia has just one answer. Sing it with {name}: Hee-haw, NO!',
  lesson:
    'Be kind and say thank you to your helpers every day, not only when you need them, and they will want to stick by you.',
  artStyle:
    'Bright, rhythmic picture-book art in cut-paper collage with gouache details and visible scissor edges, like a folk-music poster: Nibbleknoll Hill is a round green hill with stripy fields, two pink moons hanging in a pale lilac daytime sky, and little musical notes drawn as floating paper confetti whenever someone sings. Palette of meadow green, poppy red, butter yellow and lilac. Dahlia Trotalong is a soft grey donkey with a cream nose, big expressive eyes, long ears and a long tail braided with white daisies, wearing an orange patchwork saddle quilt with seven pockets. Old Grumbleby Fluster is a skinny, stooped old shepherd with a huge white bushy beard in which a tiny brown wren lives in a nest (it peeks out, hides or sings on most pages), a green waistcoat and patched blue trousers. The pile on Dahlia is always the same: a white claw-foot bathtub, a grandfather clock, a tower of mismatched teapots and a brass trombone. Agathe Bossington is a tall, brisk woman in a red drum-major jacket with gold buttons and a big bass drum strapped to her front; her band is eleven shaggy white goats with small drums, each loaded with a sofa, a little piano and a stone birdbath. Joyful, musical, never scary.',
  scenes: [
    'Nibbleknoll Hill under two pink moons: the child clapping beside Dahlia, the grey donkey with a daisy-braided tail; paper music notes in the air.',
    'Old Grumbleby with the wren peeking from his beard, piling a bathtub, a grandfather clock, a tower of teapots and a trombone onto Dahlia.',
    'Grumbleby singing and striding ahead while Dahlia trudges uphill under the enormous wobbly pile; Grumbleby adding one more teapot on top.',
    'Everyone frozen mid-step, the child too; over the hilltop, the tips of drumsticks and goat horns, and big BOOM letters.',
    'Grumbleby clapping wildly, beard flapping, the wren clinging on; Dahlia singing back with a huge open mouth: Hee-haw, NO!',
    'Dahlia sitting in the grass with a PLOP, teapots bouncing in the air; the wren covering its eyes with its wings.',
    'The child asking Dahlia face to face; Dahlia flicking one ear; a thought bubble of a donkey carrying two bathtubs, crossed out.',
    'Grumbleby craning his neck up at the pile, as tall as a tree, one teapot perched on top like a cherry.',
    'Grumbleby lifting things off, a heap of bathtub, clock and teapots in the grass; Grumbleby holding the trombone and one teapot, saying sorry.',
    'Dahlia trotting uphill fast and happy, daisies flying from her tail; Grumbleby puffing after her with the trombone; the child clapping.',
    'Agathe in her red drum-major jacket reaching the top; her eleven goats sitting down PLOP under sofas, pianos and birdbaths.',
    'The child pointing out the plan; Agathe blushing pink, thanking her goats; everyone picking up one small thing each.',
    'A parade around the hill: goats with drums, Grumbleby tooting the trombone badly, Dahlia clip-clopping, the child marching, the wren singing.',
  ],
  text: {
    '2-3': { simple: step1, harder: step2, challenging: step3 },
    '4-5': { simple: step2, harder: step3, challenging: step4 },
    '6-7': { simple: step3, harder: step4, challenging: step5 },
    '8-9': { simple: step4, harder: step5, challenging: step6 },
  },
  choices: [
    {
      afterPage: 6,
      ask: 'Dahlia has sat down! How should {name} find out why: sing the question, or ask very politely?',
      options: [
        {
          icon: '🎵',
          label: 'Sing the question',
          line: '{name} sings it, bouncy and loud: “Dahlia, Dahlia, why, oh why?”',
        },
        {
          icon: '🙏',
          label: 'Ask very politely',
          line: '{name} bows a little and asks very politely.',
        },
      ],
    },
    {
      afterPage: 11,
      ask: 'Now the goats won’t march either! What should {name} suggest: share the hill, or share the carrying?',
      options: [
        {
          icon: '⛰️',
          label: 'Share the hill',
          line: '“Let’s share the hill!” says {name}.',
        },
        {
          icon: '🧺',
          label: 'Share the carrying',
          line: '“Let’s share the carrying!” says {name}.',
        },
      ],
    },
  ],
} satisfies StarterStory;
