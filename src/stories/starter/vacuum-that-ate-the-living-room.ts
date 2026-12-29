import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Tidy time, {name}!',
  'Slurp! Crumbs!',
  'Slurp! Socks!',
  'Slurp! Sofa!',
  'Run, Lumi!',
  'Out the door!',
  'To the bakery!',
  'Home? Home?',
  'Click. Home!',
  'BURP! A sock!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Grandpa has a new robot vacuum named Gobbles. It cleans the floor all by itself. {name}, Lumi and Dream turn it on. Beep!',
  'Slurp! Gobbles eats all the crumbs. “Good job!” says Grandpa.',
  'But it doesn’t stop! It eats the socks. Slurp! It eats the toys. Slurp!',
  'It eats the pillows and the rug. Then it eats the whole sofa! Now Grandpa has to sit on the floor!',
  'Next, it wants to eat Lumi’s fluffy tail! “Not my tail!” yells Lumi. Run!',
  'Now it zooms out the door. It eats the leaves. It eats a flowerpot too! Slurp!',
  'It goes down the street to the bakery. Oh no! It will eat all the cakes!',
  '{name} listens. Gobbles is saying something. “Beep! Home? Beep! Home?” It isn’t bad. It’s just lost! It can’t find its home, so it can’t stop.',
  'Gobbles has a little home where it goes to rest. {name} looks for it. It’s under a blanket! {name} pulls off the blanket, and Gobbles rolls right in. Click! “Home!”',
  'Now Gobbles is happy. BURP! Out comes everything it ate! Out come the toys, the rug and the sofa. And there’s an old sock that Grandpa lost long ago!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Grandpa has a new robot vacuum called Gobbles. It cleans the floor all by itself. {name}, Lumi the fox and Dream the bunny switch it on. Beep!',
  'Slurp! Gobbles eats all the crumbs under the table. “Good job!” says Grandpa.',
  'But it doesn’t stop! It eats the socks, the blocks and the cat’s ball. Slurp, slurp, slurp! It’s getting greedy!',
  'Then it eats the cushions, the rug and the whole sofa! Grandpa is left sitting on the floor.',
  'Next it chases Lumi’s fluffy tail around and around the room. “Not my tail!” yelps Lumi.',
  'Gobbles zooms out of the door, slurping up leaves, a flowerpot and a garden gnome. Slurp!',
  'Now it’s heading down the street to the bakery, with its brushes spinning. “Stop that vacuum!” It will eat all the cakes!',
  '{name} listens. Under all the slurping, Gobbles is beeping a sad little beep: “Home? Home? Home?” It isn’t being bad. It’s lost! It can’t find its home, so it can’t stop.',
  'Robot vacuums have a little home where they rest. Gobbles’s home is hidden under a blanket! {name} pulls the blanket off. Gobbles rolls on. Click! “Home!”',
  'Gobbles sighs and BURPS out everything, even the sofa! Plus a sock Grandpa lost ten years ago!',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Grandpa has a brand-new robot vacuum. It’s round and shiny, with blinking eyes, and it’s called Gobbles. {name}, Lumi the fox and Dream the bunny press the big button. Beep boop!',
  'Gobbles whirs across the floor. Slurp! It gobbles up all the crumbs under the kitchen table, every last one. “Good job, Gobbles!” says Grandpa, putting his feet up.',
  'But Gobbles doesn’t stop. Slurp! It eats the socks on the floor. Slurp! It eats the building blocks. Slurp! It eats the cat’s favorite ball. The cat is not impressed.',
  'Then Gobbles eats the sofa cushions, the big rug and, somehow, the whole sofa. SSSLURP! Grandpa is left sitting on the floor in surprise, still holding his cup of tea.',
  'Next, Gobbles spots Lumi’s big fluffy tail and chases it around and around the room. “Not my tail! Not my tail!” yelps Lumi, leaping onto the bookshelf.',
  'Gobbles zooms out of the front door, slurping up leaves, a flowerpot, a garden gnome and the welcome mat. The neighbors stare. “Is that vacuum eating your garden?”',
  'Now it’s heading down the street toward the bakery, brushes spinning, eyes flashing. The baker is just putting out a fresh tray of cakes. “Stop that vacuum!” everyone shouts.',
  '{name} chases after it and listens carefully. Under all the slurping, Gobbles is beeping a sad little beep: “Home? Home? Home?” It’s not greedy. It’s lost!',
  '{name} races back inside. Gobbles’s charging home is hidden under a pile of blankets! {name} pulls them off. Gobbles zooms back, rolls onto it and goes, “Click! Home!”',
  'Gobbles gives a happy sigh, then a giant BURP! Out comes everything: the crumbs, socks, blocks, ball, rug, sofa and gnome. Plus a striped sock that Grandpa lost ten years ago!',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Grandpa has a brand-new robot vacuum. It’s round and shiny, with blinking blue eyes, and it’s called Gobbles. {name}, Lumi the fox and Dream the bunny press the big green button. Beep boop! Gobbles wakes up.',
  'Gobbles whirs across the kitchen floor. Slurp! It gobbles up all the crumbs under the table, every last one, even the sticky ones. “Good job, Gobbles!” says Grandpa, putting his feet up on the stool.',
  'But Gobbles doesn’t stop. Slurp! It eats the socks on the floor. Slurp! It eats the building blocks. Slurp! It eats the cat’s favorite jingly ball. The cat gives Gobbles a very hard stare.',
  'Then Gobbles eats the sofa cushions, the big round rug and, somehow, the entire sofa. SSSSLURP! Grandpa is left sitting on the floor in surprise, still holding his cup of tea perfectly level.',
  'Next, Gobbles spots Lumi’s big fluffy tail and chases it around and around the room, faster and faster. “Not my tail! Not my tail!” yelps Lumi, leaping up onto the bookshelf just in time.',
  'Gobbles zooms out of the front door and down the path, slurping up leaves, a flowerpot, a garden gnome and the welcome mat. The neighbors stare over the fence. “Is that vacuum eating your garden?”',
  'Now it’s heading down the street toward the bakery, brushes spinning, eyes flashing. The baker is just putting out a fresh tray of cream cakes. “Stop that vacuum!” everyone shouts, running after it.',
  '{name} catches up with it and listens very carefully. Under all the slurping and whirring, Gobbles is beeping a sad little beep: “Home? Home? Home?” It isn’t greedy at all. It’s lost, and it’s looking for home!',
  '{name} races back inside. Gobbles’s charging home is hidden under a big pile of blankets on the floor! {name} pulls them off. Gobbles zooms all the way back, rolls onto it and goes, “Click! Home!”',
  'Gobbles gives a long, happy sigh, then a giant BURP! Out comes everything: the crumbs, socks, blocks, ball, rug, sofa, flowerpot and gnome. Plus a striped sock that Grandpa lost ten whole years ago!',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'Grandpa has a brand-new robot vacuum. It’s round and shiny, with blinking blue eyes and a little antenna, and it’s called Gobbles. {name}, Lumi the fox and Dream the bunny press the big green button together. Beep boop! Gobbles wakes up and looks around.',
  'Gobbles whirs across the kitchen floor. Slurp! It gobbles up all the crumbs under the table, every last one, even the sticky jam ones. “Good job, Gobbles!” says Grandpa, putting his feet up on the stool with a satisfied sigh.',
  'But Gobbles doesn’t stop. Slurp! It eats the socks on the floor. Slurp! It eats the building blocks. Slurp! It eats the cat’s favorite jingly ball. The cat gives Gobbles a very long, very hard stare from the windowsill.',
  'Then Gobbles eats the sofa cushions, the big round rug and, somehow, the entire sofa, which really shouldn’t fit. SSSSLURP! Grandpa is left sitting on the floor in surprise, still holding his cup of tea perfectly level.',
  'Next, Gobbles spots Lumi’s big fluffy tail and chases it around and around the room, faster and faster, brushes whirring. “Not my tail! Not my tail!” yelps Lumi, leaping up onto the bookshelf just in time.',
  'Gobbles zooms out of the front door and down the path, slurping up leaves, a flowerpot, a garden gnome and the welcome mat. The neighbors stare over the fence with their mouths open. “Is that vacuum eating your garden?”',
  'Now it’s heading down the street toward the bakery, brushes spinning, eyes flashing, antenna wobbling. The baker is just putting out a fresh tray of cream cakes. “Stop that vacuum!” everyone shouts, running after it in a long line.',
  '{name} catches up with it and listens very carefully. Under all the slurping and whirring, Gobbles is beeping a sad little beep, over and over: “Home? Home? Home?” It isn’t greedy at all. It’s lost, and it’s been eating everything while looking for home!',
  '{name} races back inside. Gobbles’s charging home is hidden under a big pile of blankets on the living-room floor! {name} pulls them off. Gobbles zooms all the way back up the street, rolls onto it and goes, “Click! Home!”',
  'Gobbles gives a long, happy sigh, then an absolutely enormous BURP! Out comes everything: the crumbs, socks, blocks, ball, rug, sofa, flowerpot and gnome. Plus a striped sock that Grandpa lost ten whole years ago, which he is very pleased to see.',
];

export default {
  id: 'vacuum-that-ate-the-living-room',
  title: 'The Vacuum That Ate the Living Room',
  mood: 'daytime',
  genre: 'funny',
  blurb:
    'Grandpa’s new robot vacuum, Gobbles, slurps up the crumbs. Then the socks. Then the sofa! Then it zooms outside, gobbling the garden gnome, and heads straight for the bakery!',
  lesson:
    'Someone behaving strangely might just be lost; listening closely helps you find out why.',
  artStyle:
    'Zany fever-dream picture-book art with exaggerated scale and speed lines: a cozy cluttered living room, a small round shiny robot vacuum with blinking blue eyes and a little antenna slurping up crumbs, socks, blocks, a cat’s ball, cushions, a rug and impossibly a whole sofa, Grandpa sitting on the floor holding his tea level, a fox leaping onto a bookshelf to save a fluffy tail, the vacuum zooming down a storybook street slurping a garden gnome and welcome mat toward a bakery with cream cakes, a charging dock hidden under blankets, a giant burp sending everything flying back, plus a striped sock. Warm homey colors, shiny silver and bakery pastels. Lumi is a small orange fox with a softly glowing tail, Dream a white bunny. Silly and clear.',
  scenes: [
    'A cozy living room; the child, Lumi the orange fox and Dream the white bunny pressing the button on a shiny round robot vacuum; Grandpa watching.',
    'Gobbles slurping up crumbs under the kitchen table; Grandpa putting his feet up.',
    'Gobbles slurping socks, blocks and the cat’s ball; the cat staring.',
    'Gobbles slurping the cushions, rug and whole sofa; Grandpa on the floor holding his tea.',
    'Gobbles chasing Lumi’s fluffy tail; Lumi leaping onto a bookshelf.',
    'Gobbles zooming down the garden path slurping a gnome and the welcome mat; neighbors staring.',
    'Gobbles racing toward the bakery; a crowd chasing; the baker with cream cakes.',
    'The child listening to Gobbles beeping sadly “Home?”',
    'The child pulling blankets off the charging dock; Gobbles clicking home.',
    'A giant burp: everything flying back out, including an old striped sock; Grandpa delighted.',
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
      ask: 'What should {name} save from Gobbles: Dream’s carrot, or Grandpa’s slippers?',
      options: [
        {
          icon: '🥕',
          label: 'Dream’s carrot',
          line: '{name} snatches Dream’s carrot just in time. But Gobbles is still hungry!',
        },
        {
          icon: '🥿',
          label: 'Grandpa’s slippers',
          line: '{name} grabs Grandpa’s slippers just in time. But Gobbles is still hungry!',
        },
      ],
    },
    {
      afterPage: 6,
      ask: 'How should {name} chase Gobbles down the street: on a scooter, or running super fast?',
      options: [
        {
          icon: '🛴',
          label: 'On a scooter',
          line: '{name} zooms after Gobbles on a scooter. Whizz!',
        },
        {
          icon: '🏃',
          label: 'Super fast running',
          line: '{name} runs super fast after Gobbles, arms pumping. Zoom!',
        },
      ],
    },
  ],
} satisfies StarterStory;
