import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'I am Brisket.',
  'Soft? I’m on it!',
  'My job? Lying.',
  'Hay! Mine!',
  'RUMBLE. Thunder.',
  'Grrr. Mine!',
  'Hello, {name}.',
  'Do I eat hay?',
  'No job? Hmph.',
  'The gate!',
  'Munch, munch.',
  'Thank you, Brisket!',
  'Soft sheep. Mine.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'I am Brisket, the most important dog on the farm.',
  'I have one rule. If it’s soft, I lie on it. I lie on the cat’s bed. Sorry, cat.',
  'Everyone here has a job. The ox pulls the plough. The sheep grow wool. My job is lying down.',
  'Today I find the softest thing ever. It is a big pile of hay! I climb in. It’s mine.',
  'Pemberly the big ox comes in. She worked all morning, and she is hungry. Her tummy goes RUMBLE. “That was thunder,” I say.',
  '“May I please have some hay?” she asks. Hay is her lunch. “Grrr. No! It’s mine!”',
  '{name} comes in with a bucket of water. {name} sees hungry Pemberly, and me on top of her lunch.',
  '“Brisket, do you even eat hay?” asks {name}. No. Yuck. Hay tastes like a broom.',
  'The sheep look over the door. “Brisket has no real job,” they whisper. “He just lies on things.” That makes me sad.',
  '{name} points outside. “The gate blew open! The sheep are getting out!” I leap out of the hay to stop them.',
  'I bring every sheep home safe. While I was gone, Pemberly got to eat the hay. Munch, munch.',
  '“Thank you, Brisket!” says {name}. “You keep us all safe.” So I DO have a real job!',
  'I still have my rule. If it’s soft, I lie on it. And sheep are VERY soft.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'I am Brisket. I am the most important dog on Wobbleford Farm. Nobody told me that. I just know.',
  'I have one rule. If it’s soft, I’m on it. The cat’s bed. The washing basket. The farmer’s best cushion.',
  'Everyone here has a job. Pemberly the ox pulls the plough. The sheep grow wool. My job is lying down.',
  'Today I find the softest thing in the whole barn. A manger full of fresh hay! I climb in. Mine.',
  'Pemberly plods in after a long morning of ploughing. Her tummy goes RUMBLE. “That was thunder,” I say.',
  '“Please may I have some hay, Brisket?” she asks. My bushy eyebrow goes up. “Grrr. I am guarding it.”',
  'Then {name} comes in with a bucket of water and sees the whole thing. RUMBLE goes the thunder again.',
  '“Brisket,” says {name}, “do you even eat hay?” I don’t. Hay tastes like a broom. “That’s not the point.”',
  'The sheep peek over the door. “Brisket hasn’t got a real job,” they whisper. “He just lies on things.” Ouch.',
  'Just then {name} spots something. “The gate blew open! The sheep are trotting off to Squelchy Bog!” I leap out.',
  'Every sheep trots safely back into the field. Behind me I hear munching. Pemberly is eating the hay.',
  '“Thank you, Brisket! You DO have a job. You look after us.” And I didn’t even want that hay. Silly me.',
  'So now I have a real job, and I still keep my rule. If it’s soft, I’m on it. Sheep are very soft.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'I am Brisket. I am small and scruffy, with one bushy eyebrow and a red spotty neckerchief. I am the most important dog on Wobbleford Farm. Nobody told me that. I just know.',
  'I have one rule, and it is a good rule. If it’s soft, I’m on it. The cat’s bed. The washing basket. The farmer’s best cushion. The cat has opinions about this.',
  'Everyone on this farm has a job. Pemberly the ox pulls the plough. The sheep grow wool. The hens lay eggs. My job is lying down. It is harder than it looks.',
  'Today I find the softest thing in the whole barn. A wooden manger, piled high with fresh, crunchy, sweet-smelling hay. I climb in. I turn around three times. Mine.',
  'Then Pemberly plods in. She is enormous and gentle, and she has been ploughing all morning. Her tummy goes RUMBLE. The windows rattle. “That was thunder,” I tell her.',
  '“Please may I have some hay, Brisket?” she asks, very politely. My bushy eyebrow shoots up. “Grrr,” I say. “No. I am guarding it.” Guarding it from what? I am not sure.',
  'Then {name} comes in with a bucket of water. One look tells the whole story: a huge hungry ox, a tiny grumpy dog, and a manger full of hay. RUMBLE goes the thunder.',
  '“Brisket,” says {name}, “do you even eat hay?” I do not. Hay tastes like a broom. “That is not the point,” I say. “What IS the point?” I think hard. I can’t remember.',
  'The sheep peek over the stable door. “Brisket hasn’t got a real job,” they whisper. “The ox ploughs, we make wool, and he just lies on things.” My eyebrow droops. Ouch.',
  'Just then {name} spots something through the window. “Look! The wind blew the gate open, and the sheep are trotting off to Squelchy Bog!” I leap out of the hay so fast it flies everywhere.',
  'Every single sheep trots safely back into the field, clean and dry. I count them twice. Behind me in the barn I hear munching. Pemberly is eating the hay. The thunder stops. Funny, that.',
  '“Thank you, Brisket!” baa the sheep. “You DO have a job. You look after us.” I didn’t even want that hay, I tell them. I just didn’t want anyone else to have it. Silly me.',
  'So now I have a real job, and I still keep my rule. If it’s soft, I’m on it. And it turns out sheep are very, very soft. I am guarding them. From up here.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'I am Brisket. I am small and scruffy, with one bushy eyebrow and a red spotty neckerchief. I am the most important dog on Wobbleford Farm, under the big ringed planet. Nobody told me that. I just know.',
  'I have one rule, and it is an excellent rule. If it’s soft, I’m on it. The cat’s bed. The washing basket. The farmer’s best velvet cushion. The cat has strong opinions about this rule.',
  'Everyone on this farm has a job. Pemberly the ox pulls the plough. The sheep grow wool. The hens lay eggs. My job is lying down on soft things. It is much harder than it looks.',
  'Today I find the softest thing in the whole barn. A wooden manger, piled high with fresh, crunchy, sweet-smelling hay. I climb in. I turn around three times. I flop. Mine. All mine.',
  'Then Pemberly plods in. She is enormous and gentle, with a daisy behind one horn, and she has been ploughing all morning. Her tummy goes RUMBLE. The windows rattle. “That was thunder,” I tell her.',
  '“Please may I have some hay, Brisket?” she asks, very politely. My bushy eyebrow shoots straight up. “Grrr,” I say. “Certainly not. I am guarding it.” Guarding it from what, exactly? I am not sure.',
  'Then {name} comes in with a bucket of water. One look tells the whole story: a huge hungry ox, a tiny grumpy dog, and a manger full of hay in between. RUMBLE goes the thunder, louder.',
  '“Brisket,” says {name}, “do you even eat hay?” I do not. Hay tastes like a broom. “That is not the point,” I say. “Then what IS the point?” I think very hard. I cannot remember the point.',
  'The sheep peek over the stable door. “Brisket hasn’t got a real job,” they whisper. “The ox ploughs, we make wool, the hens lay eggs, and he just lies on things.” My eyebrow droops. That stings.',
  'Just then {name} spots something through the window. “Look! The wind blew the gate open, and the sheep are trotting off towards Squelchy Bog!” I leap out of the hay so fast it flies everywhere.',
  'Every single sheep trots safely back into the field, clean and dry. I count them twice, just to be sure. Behind me in the barn I hear munching. Pemberly is eating the hay. The thunder stops. Funny, that.',
  '“Thank you, Brisket!” baa the sheep. “You DO have a job. You look after us.” I didn’t even want that hay, I tell them. I just didn’t want anyone else to have it. What a silly way to be.',
  'So now I have a real job, and I still keep my rule. If it’s soft, I’m on it. And it turns out sheep are very, very soft. I am guarding them. Carefully. From on top.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'I am Brisket. I am small and scruffy, with one bushy eyebrow and a red spotty neckerchief. I am the most important dog on Wobbleford Farm, under the big ringed planet that hangs over the barn. Nobody told me that. I just know.',
  'I have one rule, and it is an excellent rule. If it’s soft, I’m on it. The cat’s bed. The washing basket. The farmer’s best velvet cushion, still warm. The cat has strong opinions about this rule. I ignore them.',
  'Everyone on this farm has a job. Pemberly the ox pulls the plough. The sheep grow wool. The hens lay eggs, and they are very smug about it. My job is lying down on soft things. It is much harder than it looks.',
  'Today I find the softest thing in the whole barn. A wooden manger, piled high with fresh, crunchy, sweet-smelling hay, like a golden cloud. I climb in. I turn around three times. I flop. Mine. All mine. Every strand.',
  'Then Pemberly plods in. She is enormous and gentle, with a daisy tucked behind one horn, and she has been ploughing since breakfast. Her tummy goes RUMBLE. The windows rattle in their frames. “That was thunder,” I tell her.',
  '“Please may I have some hay, Brisket?” she asks, very politely, the way enormous animals always do. My bushy eyebrow shoots straight up. “Grrr,” I say. “Certainly not. I am guarding it.” Guarding it from what, exactly? I am not sure.',
  'Then {name} comes in with a bucket of water. One look tells the whole story: a huge hungry ox, a tiny grumpy dog, and a manger full of hay in between them. RUMBLE goes the thunder, even louder than before.',
  '“Brisket,” says {name}, “do you even eat hay?” I do not. Hay tastes like a broom that has been left out in the rain. “That is not the point,” I say. “Then what IS the point?” I think very hard. I cannot remember the point.',
  'The sheep peek over the stable door. “Brisket hasn’t got a real job,” they whisper, not quietly enough. “The ox ploughs, we make wool, the hens lay eggs, and he just lies on things.” My eyebrow droops all the way down. That stings.',
  'Just then {name} spots something through the dusty window. “Look! The wind blew the gate open, and the sheep are trotting off towards Squelchy Bog!” I leap out of the hay so fast that it flies everywhere, like golden confetti.',
  'Every single sheep trots safely back into the field, clean and dry and slightly out of breath. I count them twice, just to be sure. Behind me in the barn I hear munching. Pemberly is eating the hay. The thunder stops. Funny, that.',
  '“Thank you, Brisket!” baa the sheep. “You DO have a job. You look after us.” I didn’t even want that hay, I admit. I just didn’t want anyone else to have it. That is a very silly way to be, and I have stopped.',
  'So now I have a real job, and I still keep my rule. If it’s soft, I’m on it. And it turns out sheep are very, very soft, like walking clouds. I am guarding them. Carefully. Extremely carefully. From on top.',
];

export default {
  id: 'brisket-is-guarding-the-hay',
  title: 'Brisket Is Guarding the Hay (He Doesn’t Even Like Hay)',
  mood: 'daytime',
  genre: 'fablesTogether',
  voice: 'wry-first-person',
  touches: ['grumpy-heart', 'shout-along'],
  source: { tale: 'The Dog in the Manger', origin: "Aesop's Fables (Townsend no. 34)" },
  blurb:
    'Brisket the scruffy farm dog has one rule: if it’s soft, he’s on it. So when he flops in the hay and won’t let a very hungry ox have any, the thunder gets louder and louder, until {name} asks the question nobody has dared to ask.',
  lesson: 'Don’t keep something you can’t use just so nobody else can have it.',
  artStyle:
    'Bold risograph-print picture book, with grainy two-colour overprints in tomato red, mustard yellow and teal on warm cream paper, chunky shapes and slightly off-register edges that make everything feel cheerful and handmade. Wobbleford Farm is a red barn under a huge pale ringed planet in a daytime sky, with a dusty window, a wooden manger and a field that slopes down to the brown, bubbly Squelchy Bog. Brisket is a small, scruffy, wiry terrier-ish dog, mostly mustard with a teal-grey patch over his back, one enormous bushy eyebrow (always on his left) that shoots up, droops or wobbles with his mood, and a red neckerchief with white spots. Pemberly is a huge, gentle, cream-coloured ox with soft brown eyes, curved horns and a white daisy behind her left horn; whenever her tummy rumbles, little zigzag lines shake the windows. The sheep are round, fluffy and teal-shadowed, with skinny black legs, always peeking in a nosy row. The cat is a thin, unimpressed black cat with a tomato-red collar. Dry, funny and warm: the pictures often show what Brisket won’t admit.',
  scenes: [
    'Brisket the scruffy dog with his bushy eyebrow and spotty neckerchief standing proudly in front of the red barn under a ringed planet.',
    'Brisket asleep on the cat’s bed, in the washing basket and on a velvet cushion, while the thin black cat glares.',
    'A row of farm jobs: Pemberly pulling the plough, sheep being woolly, hens on eggs, and Brisket lying flat with his eyes shut.',
    'Brisket turning around three times in a manger piled high with golden hay, looking delighted.',
    'Huge Pemberly with a daisy behind her horn plodding in; zigzag rumble lines rattle the window; Brisket points at the sky.',
    'Pemberly asking politely; tiny Brisket in the hay with his eyebrow shot up, growling, paws spread over the hay.',
    'The child in the doorway with a bucket of water, taking in the huge ox, the tiny dog and the full manger.',
    'The child crouching to ask; Brisket with a little thought bubble of a broom, looking puzzled.',
    'A nosy row of sheep peeking over the stable door, whispering behind their hooves; Brisket’s eyebrow drooping.',
    'Through the window, the gate swinging open and sheep trotting towards Squelchy Bog; Brisket leaping out in a burst of hay.',
    'Brisket herding the last sheep through the gate; inside the barn, Pemberly happily munching the hay.',
    'The sheep cheering Brisket; Pemberly with a mouthful of hay giving a grateful nod; Brisket’s eyebrow wobbling with pride.',
    'Brisket lying contentedly on top of a fluffy sheep in the field, keeping watch, with the child laughing by the gate.',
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
      ask: 'How should {name} talk to grumpy Brisket: kneel down and ask nicely, or hold out a bone?',
      options: [
        {
          icon: '🙂',
          label: 'Ask nicely',
          line: '{name} kneels down by the manger, nice and polite.',
        },
        {
          icon: '🦴',
          label: 'Hold out a bone',
          line: '{name} holds out a bone. I pretend not to see it.',
        },
      ],
    },
    {
      afterPage: 10,
      ask: 'How should Brisket bring the sheep home: one giant WOOF, or a zig-zag run? Help {name} choose!',
      options: [
        {
          icon: '📣',
          label: 'One giant WOOF',
          line: '“WOOF!” I bark, my biggest bark ever.',
        },
        {
          icon: '⚡',
          label: 'Zig-zag run',
          line: 'I zig and I zag, fast as a sneeze.',
        },
      ],
    },
  ],
} satisfies StarterStory;
