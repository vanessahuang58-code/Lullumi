import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Me. So clear!',
  'Frogs. Fish. Moon.',
  'Too small! Sulk.',
  'Big Ned!',
  'Swish! Gone.',
  'WHOMP! Rude!',
  'Sneeze! Quack!',
  'Stop! WHOMP.',
  '{name} watches.',
  'Sit still, Ned.',
  'Fidget. Crumbs.',
  'Clear again!',
  'Hello, fish.',
  'It fits!',
  'Shh. Dragonfly.',
  'First prize!',
  'Clear for all.',
  'Night, {name}.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'I’m Glimmerpool. I’m a pond. My water is so clear that you can see all the way down! Look at me, {name}!',
  'Frogs live in me, and ducks swim on me. A big gold fish lives in me too. His name is Marmaduke.',
  'The Moon looks at herself in my water, like a mirror. She tries on dresses. None of them fit her.',
  'Here comes Big Ned. He’s a bear, and he can’t sit still. He never waits for anything!',
  'Ned wants to catch Marmaduke, and win a prize at the big fish show. But Marmaduke sees him. Swish! He hides.',
  'So Ned hits my water with a paddle. WHOMP! WHOMP! He wants to scare the fish out. Now I’m all mud!',
  'The frogs sneeze. The ducks bump into things. The Moon can’t see herself. Nobody likes it.',
  '“Stop!” they all shout. “I have to hit the water to catch a fish!” says Ned. WHOMP!',
  '{name} sits by me and watches. When Ned stops, the mud goes down to the bottom. Then I’m a little clearer!',
  '“The fish hides when you hit the water,” says {name}. “Sit still, and wait.” “I can’t sit still!” says Ned.',
  'But he tries. He sits down. He wiggles. He eats a bun, and the crumbs fall in my water.',
  'Slowly, slowly, all the mud goes down to the bottom. Now I’m clear again. Hello, pretty me!',
  'Marmaduke comes up to eat the crumbs. He’s so close! But Ned doesn’t grab him. He just smiles. “Hello,” he says.',
  'The Moon looks at herself in my water again. “Oh! Now I can see! This dress fits me!”',
  'A bug with pretty wings lands on Ned’s nose. That’s because he’s so still! He likes being still now.',
  'Ned doesn’t take Marmaduke to the show. He asks the judges to come here! And Marmaduke wins the prize, right at home!',
  'I like it when people look at me. But I’m not clear just for that. I’m clear so that everyone can live here.',
  'Goodnight, Moon. Goodnight, Ned. Goodnight, {name}. And I’m still the prettiest pond!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'I am Glimmerpool, the clearest pond in Dimpledew. You can see right to my bottom. Hello, {name}. Admire me.',
  'Frogs live in me. Ducks paddle on me. And deep down lives Old Marmaduke, a golden fish with noodly whiskers.',
  'Every evening the Moon tries on dresses in me. Mother Dusk sews them. None fit. “You keep changing, dear!”',
  'Here comes Big Ned Whompley, a bear with crumbs in his beard and a paddle. Ned never waits for anything.',
  'Ned wants Marmaduke for the Biggest Fish Show. He leans over me. But in me, fish see everything. Swish! Gone.',
  '“Right,” says Ned. He lifts his paddle. WHOMP! He hits me. Rude! WHOMP! WHOMP! Now I am brown mud.',
  'The frogs sneeze. The ducks bump into things. The Moon, up early in her new dress, can’t see herself.',
  '“Stop muddling our pond!” everyone shouts. “If I don’t muddle it, I’ll never catch a thing!” says Ned. WHOMP.',
  '{name} sits on my bank and watches. When Ned whomps, the fish dive. When he stops, the mud sinks a little.',
  '“The fish hide when you whomp,” {name} says. “Sit still, and let the water come clear.” “Still? I don’t DO still!”',
  'But Ned sits. He fidgets. He hums. He eats a honey bun. Crumbs fall into me. I did not ask for crumbs.',
  'Slowly, slowly, the mud sinks. I can see my pebbles again. My lily pads. Me. Oh, hello, gorgeous.',
  'Up comes Old Marmaduke for the crumbs, right to Ned’s toes. Ned does not grab. “Oh. Hello,” he whispers.',
  'The Moon peeps into me. In clear water, her shape fits exactly. “A dress that fits!” “Water always fits you, dear.”',
  'A dragonfly lands on Ned’s nose, because he is so still. Nobody breathes. Ned is smiling.',
  'Ned brings the judges here instead. Three badgers. Clipboards. Marmaduke wins Biggest Fish, right at home!',
  'I thought I was clear so everyone could look at me. Really, I’m clear so everyone can live here, together.',
  'Tonight the Moon wears me. Ned sits still. Goodnight, {name}. I am still the clearest pond. I just say it less.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'I am Glimmerpool, the clearest pond in all of Dimpledew. You can see right down to my bottom. Hello, {name}. Go on, admire me. Everyone does. I’ll wait.',
  'Frogs live in me. Ducks paddle on me. And deep down, under my best lily pad, lives Old Marmaduke, a golden fish with long noodly whiskers and a very wise face.',
  'Every evening, the Moon comes to try on dresses in me. Her mother, Mother Dusk, sews them. None of them fit. Too big. Too small. “You keep changing shape, dear!”',
  'And here comes Big Ned Whompley, a bear with honey-bun crumbs in his beard, a net and a paddle. Ned never waits for anything. He eats his toast before it’s toasted.',
  'Ned wants Marmaduke for the Biggest Fish Show at the fair. “Just to show the judges!” He leans over me. But in me, fish can see everything. Swish! Marmaduke is gone.',
  '“Right,” says Ned. He lifts his paddle. WHOMP! He hits me. How rude! WHOMP! WHOMP! He stirs up all my mud. Now I am brown. I can’t even see myself. Worst day ever.',
  'The frogs sneeze. The ducks bump into each other. The deer can’t drink. And the Moon, up early in the afternoon sky in her new dress, can’t see herself at all. “Ahem!”',
  '“Stop muddling our pond!” everyone shouts. Ned shouts back, “But if I don’t muddle it, I’ll never catch a thing! In clear water, fish see me coming!” WHOMP.',
  '{name} sits on my bank and watches carefully. When Ned whomps, every fish dives to the bottom. But when Ned stops for a breath, the mud sinks, and a golden flicker comes up.',
  '“The fish hide because you whomp,” {name} explains. “If you sit still, the water will come clear, and they’ll come up.” Ned stares. “Still? Me? I don’t DO still!”',
  'But Ned sits. He fidgets. He taps his paws. He hums. He eats a honey bun, and crumbs fall all over me. I did not ask for crumbs. I am a very clean pond.',
  'Slowly, slowly, the mud sinks down. Bit by bit, I can see my pebbles again, and my lily pads, and my reeds. And me. Oh, hello, gorgeous. I missed you.',
  'Up comes Old Marmaduke for the crumbs, gold and gleaming, right to Ned’s toes. Ned does not grab. He does not whomp. “Oh. Hello,” he whispers, in a very small bear voice.',
  'The Moon peeps into me. In my clear water, her reflection fits her exactly. “A dress that fits!” she cries. Mother Dusk smiles. “Water fits you thin or round, dear. Every night.”',
  'A dragonfly lands right on Ned’s nose, because he is so very still. Nobody breathes. Ned has never been this still in his whole life. And he is smiling.',
  'Then Ned has a good idea. He brings the judges to Marmaduke instead. Three badgers. Three clipboards. Old Marmaduke wins Biggest Fish, right here at home! The rosette goes on my reed.',
  'I always thought I was clear so everyone could look at me. Turns out I’m clear so frogs can swim, deer can drink, fish can feel safe, and everyone can see each other.',
  'Tonight, the Moon wears me like a dress. Ned sits very still. Goodnight, frogs. Goodnight, {name}. I am still the clearest pond in Dimpledew. I just say it less. A bit less.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'I am Glimmerpool, the clearest pond in all of Dimpledew. You can see right down to my bottom, every pebble. Hello, {name}. Go on, admire me. Everyone does. Take your time. I’ll wait.',
  'Frogs live in me. Ducks paddle on me. And deep down, under my very best lily pad, lives Old Marmaduke, a golden fish as big as a pillow, with long noodly whiskers and a very wise face.',
  'Every evening, the Moon comes to try on dresses in me. Her mother, Mother Dusk, sews them from the night sky. None of them fit. Too big. Too small. “You keep changing shape, dear!” The Moon sulks.',
  'And here comes Big Ned Whompley, a bear with honey-bun crumbs in his beard, a net and a paddle. Ned never waits for anything. He eats his toast before it’s toasted. He opens his presents in the shop.',
  'Ned wants Marmaduke for the Biggest Fish Show at the fair. “Just to show the judges, then straight back!” He leans over me. But in me, fish can see everything. Swish! Marmaduke is gone.',
  '“Right,” says Ned. He lifts his paddle. WHOMP! He hits me. How rude! WHOMP! WHOMP! He stirs up all my mud from the bottom. Now I am brown and gloopy. I can’t even see myself. Worst day ever.',
  'The frogs sneeze. The ducks bump into each other. The deer can’t drink. And the Moon, who came up early in the afternoon sky to see her new dress, can’t see herself at all. “Ahem!” she says.',
  '“Stop muddling our pond!” everyone shouts. Ned shouts back, “But if I don’t muddle it, I’ll never catch a thing! In clear water, the fish see me coming!” And WHOMP goes the paddle again.',
  '{name} sits on my bank and watches very carefully. When Ned whomps, every fish dives to the bottom. But when Ned stops to catch his breath, the mud sinks a little, and a golden flicker comes up.',
  '“The fish hide because you whomp,” {name} explains. “If you sit still, the water will come clear, and they’ll come up all by themselves.” Ned stares. “Still? Me? I don’t DO still!”',
  'But Ned sits down. He fidgets. He taps his paws. He hums a bit. He eats a honey bun, and crumbs fall all over me. I did not ask for crumbs. I am a very clean pond, thank you.',
  'Slowly, slowly, the mud sinks back down where it belongs. Bit by bit, I can see my pebbles again, and my lily pads, and my reeds. And me. Oh, hello, gorgeous. I really missed you.',
  'Up comes Old Marmaduke for the crumbs, gold and gleaming, right up to Ned’s toes. Ned does not grab. He does not whomp. “Oh. Hello,” he whispers, in a very small voice for such a big bear.',
  'The Moon peeps into me. In my clear water, her reflection fits her exactly, not too big, not too small. “A dress that fits!” she cries. Mother Dusk smiles. “Water fits you thin or round, dear. Every night.”',
  'A dragonfly lands right on the end of Ned’s nose, because he is so very still. Nobody breathes. Not the frogs, not the ducks, not {name}. Ned has never been this still in his life. And he is smiling.',
  'Then Ned has a good idea. He brings the judges to Marmaduke instead. Three badgers. Three clipboards. Lots of nodding. Old Marmaduke wins Biggest Fish, right here at home! The rosette goes on my reed.',
  'I always thought I was clear so everyone could look at me. Turns out I’m clear so the frogs can swim, the deer can drink, the fish can feel safe, and everyone can see each other. Including me.',
  'Tonight, the Moon wears me like a silver dress. Ned sits very still on my bank. Goodnight, frogs. Goodnight, {name}. I am still the clearest pond in Dimpledew. I just say it less. A bit less.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'I am Glimmerpool, the clearest pond in all of Dimpledew. You can see right down to my bottom, every single pebble. Hello, {name}. Go on, admire me. Everyone does. Take your time, honestly. I’ll wait. I’m very good at being looked at.',
  'Frogs live in me. Ducks paddle on me. And deep down, under my very best lily pad, lives Old Marmaduke, a golden fish as big as a pillow, with long noodly whiskers and a very wise face. He doesn’t say much. He doesn’t need to.',
  'Every evening, the Moon comes to try on dresses in me. Her mother, Mother Dusk, sews them from scraps of night sky. None of them fit. Too big on Monday. Too small by Friday. “You keep changing shape, dear!” The Moon sulks behind a cloud.',
  'And here comes Big Ned Whompley, a large brown bear with honey-bun crumbs in his beard, a net over one shoulder and a paddle under his arm. Ned never waits for anything. He eats his toast before it’s toasted. He opens his presents in the shop.',
  'Ned wants Marmaduke for the Biggest Fish Show at the fair. “Just to show the judges, then straight back, promise!” He leans over me. But in clear water like mine, fish can see everything coming. Swish! Marmaduke is gone.',
  '“Right,” says Ned. He lifts his paddle. WHOMP! He hits me. How incredibly rude! WHOMP! WHOMP! He stirs up all my mud from the bottom. Now I am brown and gloopy and lumpy. I can’t even see myself. Worst day ever, honestly.',
  'The frogs sneeze. The ducks bump into each other. The deer can’t drink. And the Moon, who came up early in the afternoon sky to see her brand-new dress, can’t see herself at all. “Ahem!” she says, very pointedly.',
  '“Stop muddling our pond!” everyone shouts. Ned shouts back, “But if I don’t muddle it, I’ll never catch a single thing! In clear water, the fish see me coming a mile off!” And WHOMP goes the paddle again.',
  '{name} sits on my bank and watches very carefully, chin in hands. When Ned whomps, every fish dives straight to the bottom. But when Ned stops to catch his breath, the mud sinks a little, and a golden flicker comes up.',
  '“The fish hide because you whomp,” {name} explains. “If you sit still, the mud will sink, the water will come clear, and they’ll come up all by themselves.” Ned stares, horrified. “Still? Me? I don’t DO still!”',
  'But Ned sits down. He fidgets. He taps his paws. He hums a bit. He counts his claws. He eats a honey bun, and crumbs fall all over me. I did not ask for crumbs. I am a very clean pond, thank you very much.',
  'Slowly, slowly, the mud sinks back down where it belongs. Bit by bit, I can see my pebbles again, and my lily pads, and my reeds swaying. And me. Oh, hello, gorgeous. I really, truly missed you.',
  'Up comes Old Marmaduke for the crumbs, gold and gleaming, right up to Ned’s toes. Ned does not grab. He does not whomp. “Oh. Hello,” he whispers, in a very small voice for such a very big bear. Marmaduke blinks back.',
  'The Moon peeps into me. In my clear, still water, her reflection fits her exactly, not too big and not too small. “A dress that fits!” she cries. Mother Dusk smiles. “Water fits you thin or round, my dear. Every single night.”',
  'A dragonfly lands right on the end of Ned’s nose, because he is so very still. Nobody breathes. Not the frogs, not the ducks, not {name}. Ned has never been this still in his entire life. And he is smiling, very slightly.',
  'Then Ned has a good idea, his first slow one. He brings the judges to Marmaduke instead. Three badgers. Three clipboards. A great deal of nodding. Old Marmaduke wins Biggest Fish, right here at home! The rosette goes on my reed.',
  'I always thought I was clear so everyone could look at me. Turns out I’m clear so the frogs can swim, the deer can drink, the fish can feel safe, a moon can find a dress, and everyone can see each other. Including me.',
  'Tonight, the Moon wears me like a silver dress. Ned sits very still on my bank, with no paddle. Goodnight, frogs. Goodnight, Ned. Goodnight, {name}. I am still the clearest pond in Dimpledew, of course. I just say it less. A bit less.',
];

export default {
  id: 'i-am-glimmerpool-and-big-ned-whomped-me',
  title: 'I Am Glimmerpool, and Big Ned WHOMPED Me',
  mood: 'daytime',
  genre: 'fablesTogether',
  voice: 'wry-first-person',
  touches: ['objects-with-feelings', 'slow-down'],
  source: {
    tale: 'The Fisherman Who Beat the Water + The Moon and Her Mother',
    origin: 'Aesopic tradition (two fables woven together)',
  },
  blurb:
    'Glimmerpool is the clearest, most admirable pond in Dimpledew, and will tell you so, until Big Ned the bear whomps it into mud to catch a fish. Now nobody can see anything, least of all the Moon in her new dress. Can {name} get an impatient bear to sit still?',
  lesson:
    'Don’t muddy things up for everyone just to get your own way. Be patient, and let things come clear.',
  artStyle:
    'Luminous, watery picture-book art in loose watercolour with fine pen-and-ink lines and lots of reflections, seen mostly from the pond’s point of view at water level: Glimmerpool is a round pond in Dimpledew, ringed with reeds and lily pads, with a little face drawn in the ripples (two bright ripple-eyes and a ripple-mouth that pouts, smirks or gasps) and see-through water showing every pebble at the start, then thick swirly chocolate-brown mud, then clear again. Palette of glassy aqua, lily green, honey gold and mud brown, with lilac evening light at the end. Big Ned Whompley is a huge, shaggy brown bear with honey-bun crumbs stuck in his beard, a patched yellow fishing vest, a long-handled net and a wide wooden paddle; he is always mid-fidget. Old Marmaduke is a pillow-sized golden carp with long noodly whiskers and calm, wise eyes. The Moon is a pale, round-faced moon with a little pout, wearing ill-fitting dresses of night-sky fabric (too baggy, too tight) until she sees her reflection fit perfectly; Mother Dusk is a soft lilac cloud with a sewing basket and a tape measure. Frogs, ducks, a deer and three badger judges with clipboards react in the background.',
  scenes: [
    'Glimmerpool from just above the water: perfectly clear down to every pebble, a smug ripple-face, the child kneeling on the bank looking in.',
    'Under the water: frogs, ducks’ feet paddling, and Old Marmaduke the pillow-sized golden carp with noodly whiskers under a lily pad.',
    'The Moon trying on a baggy night-sky dress over the pond, Mother Dusk the lilac cloud holding a tape measure and sighing.',
    'Big Ned Whompley the shaggy bear stomping up with a net and paddle, crumbs in his beard, eating untoasted bread.',
    'Ned leaning over the clear pond; Marmaduke seeing him clearly and flicking away under a lily pad.',
    'WHOMP: Ned’s paddle smacking the water, mud swirling up; the pond’s ripple-face scrunched in outrage.',
    'Brown pond: frogs sneezing, ducks bumping, a deer looking sadly at the water, the afternoon Moon squinting down in her new dress.',
    'Everyone shouting at Ned from the bank; Ned waving his paddle and shouting back.',
    'The child on the bank, chin in hands, watching the mud settle and a golden flicker rise when Ned pauses.',
    'The child explaining; Ned looking horrified at the word still.',
    'Ned sitting and fidgeting on the bank, tapping, humming, honey-bun crumbs raining onto the water.',
    'The mud slowly sinking, pebbles and lily pads appearing; the pond’s ripple-face admiring itself.',
    'Old Marmaduke rising to nibble crumbs at Ned’s toes; Ned frozen, whispering hello.',
    'The Moon’s reflection fitting perfectly in the clear water like a silver dress; the Moon delighted; Mother Dusk smiling.',
    'A dragonfly landing on the end of Ned’s nose; everyone holding their breath; Ned smiling.',
    'Three badger judges with clipboards at the pond; Marmaduke with a rosette pinned on a reed beside him.',
    'The clear pond full of life: frogs swimming, a deer drinking, fish and ducks, everyone seeing each other.',
    'Evening: the Moon reflected in the still pond, Ned sitting quietly with no paddle, the child waving goodnight.',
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
      ask: 'What should {name} say to Big Ned first: “Please stop whomping!” or “Want to try a trick?”',
      options: [
        {
          icon: '✋',
          label: 'Please stop whomping',
          line: '“Please stop whomping!” calls {name}.',
        },
        {
          icon: '💡',
          label: 'Try a trick?',
          line: '“Want to try a trick?” asks {name}.',
        },
      ],
    },
    {
      afterPage: 11,
      ask: 'How can {name} help Ned wait: count the bubbles together, or hum very, very quietly?',
      options: [
        {
          icon: '🫧',
          label: 'Count bubbles',
          line: '{name} and Ned count bubbles. One… two… three…',
        },
        {
          icon: '🎵',
          label: 'Hum quietly',
          line: '{name} and Ned hum, very, very quietly.',
        },
      ],
    },
  ],
} satisfies StarterStory;
