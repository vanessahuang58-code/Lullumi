import type { PageTexts, StarterStory } from '../types';

// A Learning Nook book about digestion, guided by Gumdrop the koala, a picky
// eater who never goes anywhere without his blanket: koalas eat almost only
// eucalyptus leaves and pick just a few favourite kinds; teeth bite and grind
// food and saliva softens it and starts breaking it down; the tongue tastes
// sweet, salty, sour, bitter and savoury (umami) and pushes food back to be
// swallowed; muscles in the food pipe (oesophagus) squeeze food down, even
// upside down; the stomach churns food with strong juices into a mush for a
// few hours; the long, folded small intestine soaks the goodness into the
// blood through tiny finger-like villi; blood carries it around the body;
// the large intestine soaks up water and the leftovers leave as poo; the
// whole trip takes about a day or more; eating many colours helps; it can
// take many tries to like a new food.
//
// Facts checked against: KidsHealth (Nemours), "Your Digestive System";
// National Institute of Diabetes and Digestive and Kidney Diseases, "Your
// Digestive System & How It Works"; Australian Koala Foundation, "Koala
// diet"; NHS, "Fussy eaters."

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Hi, {name}. I’m Gumdrop. Just leaves, please!',
  'Bite, bite! Chew, chew!',
  'Sweet! Sour! Gulp!',
  'Squeeze, squeeze, down!',
  'Tummy goes slosh!',
  'Long, curly tube!',
  'Goodness goes everywhere!',
  'Poo! Everybody poos!',
  'A rainbow plate!',
  'A tiny new bite! Yum, {name}!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Hi, {name}. I’m Gumdrop the koala. I only like my leaves. Where does food go when we eat it?',
  'First, your teeth bite and chew. Spit makes food soft and squishy.',
  'Your tongue tastes sweet, salty and sour. Then, gulp! You swallow.',
  'Muscles in your food pipe squeeze the food down to your tummy.',
  'Your tummy mixes the food with special juices. Slosh, slosh!',
  'Next, a long, curly tube soaks up all the good stuff from the food.',
  'Your blood takes the good stuff all over your body, to help you grow and play.',
  'The leftovers come out when you poo. Everybody poos!',
  'Foods of every colour help your body in different ways. Yum!',
  'Gumdrop tries a tiny bite of a new leaf. Hey, it’s nice! Try something new, {name}!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Hi, {name}. I’m Gumdrop the koala, and this is my blanket. I’m a picky eater. I only eat my favourite leaves. But I wonder, where does food go when we eat it? Let’s follow it!',
  'The journey starts in your mouth. Your teeth bite and chew the food into little bits. Spit makes it soft and squishy, and starts breaking it down!',
  'Your tongue tastes sweet, salty, sour, bitter and yummy savoury. Then it pushes the food to the back of your mouth, and gulp! You swallow.',
  'The food slides down a tube called the food pipe. Muscles squeeze it down to your tummy, like squeezing toothpaste. They work even if you’re upside down!',
  'Your stomach is a stretchy bag. It squishes the food and mixes it with strong juices until it’s like mushy soup. Slosh, slosh! Rumble!',
  'Next, the mush goes into a long, curly tube called the small intestine. It soaks up all the good stuff from the food, like a sponge.',
  'Your blood carries the good stuff all over your body. It gives you energy to play, helps you grow, and helps you stay well.',
  'The leftovers go into a wider tube, which soaks up water. Then they come out when you poo. Everybody poos, even koalas!',
  'Foods of every colour help your body in different ways: red berries, green peas, orange carrots, yellow bananas. And water helps too!',
  'Gumdrop takes a tiny bite of a new kind of leaf. Hmm... hey, it’s nice! Sometimes new foods take lots of tries. What new food will you try, {name}?',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Hi, {name}. I’m Gumdrop the koala, and this is my blanket. I’m a picky eater. Koalas eat almost only eucalyptus leaves, and I only like my three favourite trees. But I wonder, where does food go after we eat it? Let’s follow a snack on its big journey!',
  'The journey starts in your mouth. Your front teeth bite, and your back teeth grind the food into little bits. Spit, called saliva, makes it soft and squishy, and starts breaking it down before you even swallow!',
  'Your tongue is covered in tiny taste buds. They taste sweet, salty, sour, bitter and yummy savoury. Then your tongue pushes the food to the back of your mouth, and gulp! You swallow.',
  'The food slides down a tube called the food pipe. Its muscles squeeze it down to your tummy, like squeezing toothpaste from the bottom of the tube. They work so well, they’d push food down even if you were upside down!',
  'Your stomach is a stretchy bag, like a balloon. For a few hours, it squishes the food and mixes it with strong juices, until it’s like mushy soup. Slosh, slosh! When your stomach is empty, it can rumble and grumble!',
  'Next, the mush goes into a long, curly tube called the small intestine. In a grown-up, it’s longer than a car! Its walls are covered in tiny fingers that soak up all the good stuff from the food, like a sponge.',
  'Your blood carries the good stuff all over your body. Some gives you energy to run and play, some helps you grow tall and strong, and some helps you fight off colds and stay well.',
  'The leftovers go into a wider tube called the large intestine, which soaks up water. Then they come out when you poo. Everybody poos, even koalas! The whole trip takes about a day, or even longer.',
  'Foods of every colour help your body in different ways: red strawberries, green peas, orange carrots, yellow bananas, brown bread. Eating a rainbow is a good idea. And water helps everything slide along!',
  'Gumdrop holds his blanket and takes a tiny bite of a new kind of leaf. Hmm... hey, it’s nice! Sometimes new foods take lots and lots of tries before we like them, and that’s okay. What new food will you try, {name}?',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Hi, {name}. I’m Gumdrop the koala, and this is my blanket. I’m a picky eater. Koalas eat almost only eucalyptus leaves, and out of hundreds of kinds of eucalyptus trees, I only like my three favourites. But I wonder, where does food go after we eat it? Let’s follow a snack on its big journey!',
  'The journey starts in your mouth. Your front teeth bite, and your back teeth grind the food into little bits. Spit, called saliva, makes it soft and squishy, and starts breaking it down before you even swallow. Your mouth makes lots of saliva every day!',
  'Your tongue is covered in thousands of tiny taste buds. They taste sweet, salty, sour, bitter and yummy savoury, called umami. Your nose helps you taste too! Then your tongue pushes the food to the back of your mouth, and gulp! You swallow.',
  'The food slides down a tube called the food pipe, or oesophagus. Its muscles squeeze it down to your tummy in waves, like squeezing toothpaste from the bottom of the tube. They work so well, they’d push food down even if you were upside down!',
  'Your stomach is a stretchy bag, like a balloon. For a few hours, its strong muscles squish the food and mix it with strong juices, until it’s like mushy soup. Slosh, slosh! When your stomach is empty, it can rumble and grumble to say it’s snack time!',
  'Next, the mush goes into a long, curly tube called the small intestine. In a grown-up, it’s longer than a car, all folded up neatly inside! Its walls are covered in millions of tiny fingers, called villi, that soak up all the good stuff from the food, like a sponge.',
  'Your blood carries the good stuff all over your body. Some gives you energy to run and play, some helps you grow tall and build strong muscles and bones, and some helps you fight off colds and stay well.',
  'The leftovers go into a wider tube called the large intestine, which soaks up water. Then they come out when you poo. Everybody poos, even koalas! The whole trip, from bite to poo, takes about a day, or even longer.',
  'Foods of every colour help your body in different ways: red strawberries, green peas, orange carrots, yellow bananas, purple plums, brown bread and beans. Eating a rainbow is a good idea. And water helps everything slide along!',
  'Gumdrop holds his blanket tight and takes a tiny bite of a new kind of leaf. Hmm... hey, it’s nice! Sometimes new foods take lots and lots of tries before we like them, even ten tries or more, and that’s okay. A tiny bite is brave. What new food will you try, {name}?',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'Hi, {name}. I’m Gumdrop the koala, and this is my blanket. I’m a picky eater. Koalas eat almost only eucalyptus leaves, and out of hundreds of kinds of eucalyptus trees, I only like my three favourites. New foods make my tummy feel wobbly. But I wonder, where does food go after we eat it? Let’s follow a snack on its big journey!',
  'The journey starts in your mouth. Your front teeth bite, and your back teeth grind the food into little bits. Spit, called saliva, makes it soft and squishy, and starts breaking it down before you even swallow. Your mouth makes so much saliva every day, it could fill a few big glasses!',
  'Your tongue is covered in thousands of tiny taste buds. They taste sweet, salty, sour, bitter and yummy savoury, called umami. Your nose helps you taste too, which is why food tastes plain when you have a cold. Then your tongue pushes the food to the back of your mouth, and gulp! You swallow.',
  'The food slides down a tube called the food pipe, or oesophagus. A little flap closes over your windpipe, so food goes the right way. Its muscles squeeze it down to your tummy in waves, like squeezing toothpaste from the bottom of the tube. They work so well, they’d push food down even if you were upside down!',
  'Your stomach is a stretchy bag, like a balloon. For a few hours, its strong muscles squish the food and mix it with strong juices, until it’s like mushy soup. Slosh, slosh! A thick, slimy coating keeps those juices from hurting the stomach itself. When your stomach is empty, it can rumble and grumble to say it’s snack time!',
  'Next, the mush goes into a long, curly tube called the small intestine. In a grown-up, it’s longer than a car, all folded up neatly inside! Its walls are covered in millions of tiny fingers, called villi, that soak up all the good stuff from the food into the blood, like a very fancy sponge.',
  'Your blood carries the good stuff all over your body. Carbohydrates give you energy to run and play, proteins help you grow and build strong muscles, calcium builds strong bones and teeth, and vitamins help you fight off colds and stay well.',
  'The leftovers go into a wider tube called the large intestine, which soaks up water and is home to trillions of tiny helpful germs. Then the leftovers come out when you poo. Everybody poos, even koalas! The whole trip, from bite to poo, takes about a day, or even longer.',
  'Foods of every colour help your body in different ways: red strawberries, green peas, orange carrots, yellow bananas, purple plums, brown bread and beans. Eating a rainbow is a good idea, and so is drinking water, which helps everything slide along!',
  'Gumdrop holds his blanket tight and takes a tiny bite of a new kind of leaf. Hmm... hey, it’s nice! Sometimes new foods take lots and lots of tries before we like them, even ten tries or more, and that’s okay. A tiny bite is a brave bite. What new food will you try, {name}?',
];

export default {
  id: 'the-big-food-journey',
  title: 'The Big Food Journey',
  mood: 'daytime',
  genre: 'learnBody',
  blurb:
    'Gumdrop the koala only likes his favourite leaves, so he and {name} follow a snack on its big journey: chomping teeth, tasting tongue, a squeezy food pipe, a sloshing stomach, a long curly tube, and out the other end. Then it’s time for one tiny, brave new bite.',
  lesson:
    'True facts: koalas eat almost only eucalyptus leaves and choose a few favourite species; teeth bite and grind food and saliva starts digestion; taste buds sense sweet, salty, sour, bitter and umami, and smell helps taste; the oesophagus squeezes food down in waves (it works even upside down); the stomach churns food with strong juices for a few hours; the small intestine is longer than a car in adults and absorbs nutrients through villi; blood carries nutrients around the body; the large intestine absorbs water and leftovers leave as poo; digestion takes about a day or more; eating many colours helps; new foods may take many tries to like.',
  artStyle:
    'Cheerful, cosy body-science picture-book art in watercolour and ink, in the Lullumi Storybook Galaxy look (Day mode), with an orchard palette: eucalyptus green, koala grey, berry red, carrot orange and banana yellow, with a little leafy border. Gumdrop is a round grey koala with fluffy ears and a big soft nose, always holding a small patchwork blanket. The food journey is drawn like a friendly theme-park ride for a tiny apple slice with a smiling face, never gory: a mouth with tidy teeth, a tongue with taste-bud dots, a slide-tube food pipe, a balloon-like stomach with bubbles, a long curly slide tube, little delivery trucks in the blood, a wide tube and a little toilet with a wink. The pages end with a rainbow plate and Gumdrop nibbling a new leaf.',
  scenes: [
    'Gumdrop the koala in a eucalyptus tree hugging his blanket, shaking his head at a plate of new food; the child beside the tree.',
    'A friendly mouth with tidy teeth chomping a smiling apple slice into little bits, saliva bubbles around it.',
    'A tongue covered in taste-bud dots tasting sweet, salty and sour, with little labels of a strawberry, a pretzel and a lemon.',
    'A tiny apple-slice friend sliding down a twisty food-pipe slide, walls gently squeezing like a toothpaste tube.',
    'A stretchy balloon-like stomach sloshing with bubbly juice, the food turning to mushy soup.',
    'A long, curly slide tube with tiny soft fingers along its walls catching little sparkles of goodness.',
    'Little delivery trucks in a red blood river carrying energy, building blocks and shields to a running, growing child.',
    'A wide tube squeezing out water drops, and a little toilet with a wink and the words "Everybody poos!" in a speech bubble.',
    'A rainbow plate of red strawberries, green peas, orange carrots, yellow bananas, purple plums and brown bread.',
    'Gumdrop holding his blanket and nibbling a new kind of leaf with a surprised smile; the child taking a tiny bite of a new food.',
  ],
  text: {
    '2-3': { simple: step1, harder: step2, challenging: step3 },
    '4-5': { simple: step2, harder: step3, challenging: step4 },
    '6-7': { simple: step3, harder: step4, challenging: step5 },
    '8-9': { simple: step4, harder: step5, challenging: step6 },
  },
  choices: [
    {
      afterPage: 3,
      ask: 'What should {name} taste: something sour like a lemon, or something sweet like a strawberry?',
      options: [
        {
          icon: '🍋',
          label: 'Sour lemon',
          line: '{name} tastes a lemon. Pucker! So sour! Then, gulp, down it goes.',
        },
        {
          icon: '🍓',
          label: 'Sweet strawberry',
          line: '{name} tastes a strawberry. Mmm, so sweet! Then, gulp, down it goes.',
        },
      ],
    },
    {
      afterPage: 9,
      ask: 'Which new food should {name} try a tiny bite of: a green pea, or an orange carrot?',
      options: [
        {
          icon: '🫛',
          label: 'Green pea',
          line: '{name} takes a tiny, brave bite of a green pea. Gumdrop watches, then reaches for a new leaf.',
        },
        {
          icon: '🥕',
          label: 'Orange carrot',
          line: '{name} takes a tiny, brave crunch of carrot. Gumdrop watches, then reaches for a new leaf.',
        },
      ],
    },
  ],
  voice: 'pals-dialogue',
  touches: ['silly-food', 'feelings-strategy', 'tiny-world'],
} satisfies StarterStory;
