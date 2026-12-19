import type { PageTexts, StarterStory } from '../types';

// A Learning Nook book about the brain, guided by Homer the otter, whose busy
// brain jumps from idea to idea: the brain sits inside the skull, a bony
// helmet, and is soft, floating in a cushion of fluid; it is made of billions
// of nerve cells called neurons that send messages; messages travel along
// nerves and the spinal cord, some faster than a race car; the big wrinkly
// top part (cerebrum) handles thinking, words, imagining, moving and the
// senses; the cerebellum at the back helps balance; the brainstem runs
// breathing and the heartbeat without you thinking; practice makes
// connections stronger; the brain uses about a fifth of the body's energy;
// sleep helps it store memories; we dream while asleep.
//
// Facts checked against: KidsHealth (Nemours), "Your Brain & Nervous System";
// National Institute of Neurological Disorders and Stroke, "Brain Basics: Know
// Your Brain"; Society for Neuroscience, BrainFacts.org; Britannica, "human
// nervous system."

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Hi, {name}! I’m Homer! Ooh, a shell!',
  'My brain! In my head!',
  'Zip, zip! Messages!',
  'Hot! Ouch! Quick!',
  'Think! Talk! Pretend!',
  'Wobble... balance!',
  'Breathe in, breathe out!',
  'Try again! Stronger!',
  'Yum! Drink! Sleep!',
  'Sweet dreams, {name}!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Hi, {name}! I’m Homer the otter. My brain is SO busy! Fish! Shells! Ooh, what’s that?',
  'Your brain lives inside your head. Your hard skull keeps it safe, like a helmet.',
  'Your brain sends tiny messages all over your body. Zip, zip!',
  'Touch something hot? Ouch! Your brain tells your hand to move, super fast!',
  'The big top part of your brain helps you think, talk, pretend and move.',
  'A little part at the back helps you balance, like standing on one foot!',
  'Another part keeps you breathing, all by itself, even when you sleep.',
  'When you practise, your brain gets better and better. Try again!',
  'Your brain loves water, good food, playing and sleep.',
  'At night your brain tidies up the day and makes dreams. Sweet dreams, {name}!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Hi, {name}! I’m Homer the otter. My brain is SO busy! Fish! Shells! Ooh, a bubble! Wait, what was I saying? Oh yes! What’s inside my head? Let’s find out!',
  'Your brain lives inside your head. It’s soft, a bit like jelly, and it floats in a little cushion of water. Your hard skull keeps it safe, like a helmet.',
  'Your brain is the boss of your body. It’s made of billions of tiny cells called neurons. They send messages to each other. Zip, zip, zip!',
  'Messages zoom from your brain, down your back, to your fingers and toes, and back again. Touch something hot? Ouch! Your hand moves away super fast!',
  'The big wrinkly top part of your brain helps you think, talk, remember, pretend and move. It also makes sense of what you see, hear and touch.',
  'A little part at the back of your brain helps you balance. It helps you stand on one foot, ride a bike, or float on your back like me!',
  'Another part, at the bottom, keeps you breathing and keeps your heart beating, all by itself. You don’t even have to think about it!',
  'When you practise something, the paths in your brain get stronger, like a trail in the grass. Mistakes help you learn too. Try again!',
  'Your brain uses lots of energy. It needs water, good food, fresh air, playing and lots of sleep to work its best.',
  'At night, while you sleep, your brain tidies up the day and keeps what you learned. It makes dreams too! Sweet dreams, {name}!',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Hi, {name}! I’m Homer the otter. My brain is SO busy! Fish! Shells! Ooh, a bubble! Did you know otters hold hands when they sleep? Wait, what was I saying? Oh yes! What’s inside my busy head? Let’s find out!',
  'Your brain lives inside your head. It’s soft, a bit like jelly or tofu, and it floats in a little cushion of liquid. Your hard, bony skull keeps it safe, like a helmet. That’s why we wear real helmets on bikes too!',
  'Your brain is the boss of your body. It’s made of billions of tiny cells called neurons, more than all the people in the world! They pass messages to each other like a giant game of telephone. Zip, zip, zip!',
  'Messages zoom from your brain, down a long cord inside your backbone, along nerves to your fingers and toes, and back again. Some zoom faster than a race car! Touch something hot? Ouch! Your hand jumps away before you even think.',
  'The big, wrinkly top part of your brain helps you think, talk, remember, imagine and move. It also makes sense of what you see, hear, smell, taste and touch. Busy, busy!',
  'A little part tucked in at the back of your brain helps you balance and move smoothly. It helps you stand on one foot, ride a bike, catch a ball, or float on your back like me!',
  'The part at the very bottom, joined to your backbone, keeps you breathing and keeps your heart beating, all day and all night. You never have to remember to do it!',
  'When you practise something, the paths between your neurons get stronger, like a trail in the grass that gets clearer each time you walk it. Mistakes help you learn too. That’s your brain growing!',
  'Your brain is small, but it uses about a fifth of your body’s energy! It needs water, good food, fresh air, playing and lots of sleep to work its best.',
  'At night, while you sleep, your brain tidies up the day and saves what you learned, like putting toys back on the shelf. It makes dreams too! Sweet dreams, {name}. My busy brain is finally sleepy.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Hi, {name}! I’m Homer the otter. My brain is SO busy! Fish! Shells! Ooh, a bubble! Did you know otters hold hands when they sleep, so they don’t float away? Wait, what was I saying? Oh yes! What’s inside my busy head? Let’s find out, one thing at a time!',
  'Your brain lives inside your head. It’s soft, a bit like jelly or tofu, and it floats in a little cushion of liquid that keeps it from bumping. Your hard, bony skull keeps it safe, like a helmet. That’s why we wear real helmets on bikes and scooters too!',
  'Your brain is the boss of your body. It’s made of billions of tiny cells called neurons, more than all the people in the world! They pass messages to each other with tiny zaps of electricity and chemicals, like a giant game of telephone. Zip, zip, zip!',
  'Messages zoom from your brain, down the spinal cord inside your backbone, along nerves to your fingers and toes, and back again. Some zoom faster than a race car! Touch something hot? Ouch! Your hand jumps away before you even think. That’s called a reflex.',
  'The big, wrinkly top part of your brain is called the cerebrum. It helps you think, talk, remember, imagine and move. It also makes sense of what you see, hear, smell, taste and touch. The left side even moves the right side of your body, and the right side moves the left!',
  'A little part tucked in at the back is called the cerebellum. It helps you balance and move smoothly. It helps you stand on one foot, ride a bike, catch a ball, or float on your back like me!',
  'The part at the very bottom, joined to your spinal cord, is called the brainstem. It keeps you breathing, keeps your heart beating and helps you swallow, all day and all night. You never have to remember to do it!',
  'When you practise something, the paths between your neurons get stronger, like a trail in the grass that gets clearer each time you walk it. Mistakes help you learn too, because they show your brain a new way to try. That’s your brain growing!',
  'Your brain is small, but it uses about a fifth of your body’s energy! It needs water, good food, fresh air, moving, playing and lots of sleep to work its best. A tired brain is a grumpy brain.',
  'At night, while you sleep, your brain tidies up the day and saves what you learned, like putting toys back on the right shelf. It makes dreams too! Sweet dreams, {name}. My busy brain is full of ideas, and now it’s finally sleepy.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'Hi, {name}! I’m Homer the otter. My brain is SO busy! Fish! Shells! Ooh, a bubble! Did you know otters hold hands when they sleep, so they don’t float away? Wait, what was I saying? Oh yes! My brain jumps around like a fish in a net. What’s really inside my busy head? Let’s find out, one thing at a time!',
  'Your brain lives inside your head. It’s soft, a bit like jelly or tofu, and it floats in a little cushion of liquid that keeps it from bumping. Your hard, bony skull keeps it safe, like a helmet. That’s why we wear real helmets on bikes and scooters too. A grown-up’s brain weighs about as much as a pineapple!',
  'Your brain is the boss of your body. It’s made of billions of tiny cells called neurons, many more than all the people in the world! They pass messages to each other with tiny zaps of electricity and chemicals, like a giant game of telephone. Zip, zip, zip!',
  'Messages zoom from your brain, down the spinal cord inside your backbone, along nerves to your fingers and toes, and back again. Some zoom faster than a race car! Touch something hot? Ouch! Your hand jumps away before you even think. That’s called a reflex, and it’s your body’s way of keeping you safe.',
  'The big, wrinkly top part of your brain is called the cerebrum. It helps you think, talk, remember, imagine and move. It also makes sense of what you see, hear, smell, taste and touch. Here’s a funny thing: the left side moves the right side of your body, and the right side moves the left!',
  'A little part tucked in at the back is called the cerebellum, which means little brain. It helps you balance and move smoothly, without wobbling. It helps you stand on one foot, ride a bike, catch a ball, or float on your back like me!',
  'The part at the very bottom, joined to your spinal cord, is called the brainstem. It keeps you breathing, keeps your heart beating and helps you swallow and sneeze, all day and all night. You never have to remember to do it, even when your brain is busy with a hundred other things!',
  'When you practise something, the paths between your neurons get stronger, like a trail in the grass that gets clearer each time you walk it. Mistakes help you learn too, because they show your brain a new way to try. Scientists say your brain keeps changing and growing your whole life!',
  'Your brain is small, but it uses about a fifth of your body’s energy! It needs water, good food, fresh air, moving, playing and lots of sleep to work its best. A tired brain is a grumpy brain, and a thirsty brain is a foggy one.',
  'At night, while you sleep, your brain tidies up the day and saves what you learned, like putting toys back on the right shelf. It makes dreams too! Sweet dreams, {name}. My busy brain is full of ideas, and that’s a good thing. Now it’s finally sleepy.',
];

export default {
  id: 'my-busy-brain',
  title: 'My Busy Brain',
  mood: 'daytime',
  genre: 'learnBody',
  blurb:
    'Homer the otter’s brain jumps from shells to fish to bubbles, so he and {name} take a tour of the brain, one thing at a time: the bony helmet, billions of message-sending neurons, super-fast reflexes, the balance helper, practice paths and the dreams it makes at night.',
  lesson:
    'True facts: the brain is soft and protected by the skull and a cushion of fluid; it is made of billions of neurons that send electrical and chemical messages; messages travel through the spinal cord and nerves, and reflexes happen before you think; the cerebrum handles thinking, language, memory, movement and the senses, and each side controls the opposite side of the body; the cerebellum helps balance and coordination; the brainstem controls breathing and heartbeat automatically; practice strengthens connections; the brain uses about 20% of the body’s energy; sleep helps store memories, and we dream while asleep.',
  artStyle:
    'Bright, bubbly body-science picture-book art in watercolour and ink, in the Lullumi Storybook Galaxy look (Day mode, ending at bedtime), with a sea-and-spark palette: sea teal, otter brown, soft lilac, sunny yellow and pink, with a little zig-zag message border. Homer is a playful sea otter with sparkly eyes, always holding a shell, with little thought bubbles popping around his head. The brain is drawn soft, friendly and simple, like a cosy pink cloud with gentle wrinkles, never gory. The pages show Homer surrounded by thought bubbles, a brain safe inside a helmet-like skull, tiny sparkly neurons passing notes, a zip of light racing to a hand near a warm mug, a wrinkly top part full of pictures and words, Homer floating on his back balancing a shell, a calm breathing part like a little engine, a grass trail getting clearer, a picnic and water, and Homer asleep floating on his back, dreaming.',
  scenes: [
    'Homer the otter on a rocky seashore, surrounded by thought bubbles of fish, shells and bubbles; the child laughing beside him.',
    'A simple friendly brain, soft like a pink cloud, tucked safely inside a skull shaped like a helmet.',
    'Tiny sparkly neurons holding hands and passing glowing notes along, like a game of telephone.',
    'A zip of light racing from the brain to a hand that jumps back from a steaming mug.',
    'The wrinkly top part of the brain filled with little pictures: words, a painting, a memory, a dancing child.',
    'Homer floating on his back balancing a shell on his tummy; the child standing on one foot by the sea.',
    'A calm little engine at the bottom of the brain gently puffing breath and heartbeats, even while someone sleeps.',
    'A trail through tall grass getting clearer each time the child walks it with Homer.',
    'A seaside picnic with water, fruit and sandwiches, and a cosy nap blanket.',
    'Homer and the child fast asleep under the stars, a soft dream cloud floating overhead.',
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
      ask: 'Time for a balance test! Should {name} stand on one foot, or float like an otter?',
      options: [
        {
          icon: '🦩',
          label: 'One foot',
          line: '{name} stands on one foot like a flamingo. Wobble... steady! And all the while, breathing goes on by itself.',
        },
        {
          icon: '🦦',
          label: 'Float like Homer',
          line: '{name} floats on the water beside Homer. Steady! And all the while, breathing goes on by itself.',
        },
      ],
    },
    {
      afterPage: 8,
      ask: 'What should {name} practise to make a new brain path: a new song, or a cartwheel?',
      options: [
        {
          icon: '🎵',
          label: 'A new song',
          line: '{name} sings the new song again and again. It gets easier every time! Now that busy brain needs a snack.',
        },
        {
          icon: '🤸',
          label: 'A cartwheel',
          line: '{name} tries a cartwheel, then another, and another. It gets easier every time! Now that busy brain needs a snack.',
        },
      ],
    },
  ],
  voice: 'curious-why',
  touches: ['ask-why', 'oops-to-wow', 'talks-to-reader'],
} satisfies StarterStory;
