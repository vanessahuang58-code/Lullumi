import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Arf! Lifeguard seals!',
  '{name} gets a whistle!',
  'Ball! Toot-toot! Stop!',
  'Doodle zooms. Got it!',
  'Uh-oh! Waves! Castle!',
  'Up high! Pat, pat!',
  'Ooh, shiny! Doodle?',
  'A sleepy turtle!',
  'Toot! Step back.',
  'A path of shells.',
  'Plod, plod. Splash!',
  'Toot-toot-toot! All clear!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Three seals sit up high at the beach. They are Skipper, Toots and Doodle. They’re lifeguards! They keep everyone safe. Arf!',
  'They give {name} a whistle. {name} can be a lifeguard too! “Seal Safety Says: swim between the flags!” That’s where the seals can see you.',
  'A beach ball blows out into the sea. A little girl runs after it. That’s not safe! Toot-toot!',
  '“Seal Safety Says: let the ball go, and tell a lifeguard!” The girl stops. Doodle swims out and gets the ball for her.',
  'Uh-oh! The twins made a sandcastle. But the waves are getting closer and closer. They will wash it away!',
  '“Seal Safety Says: build up high, where the sand is dry!” So they all make a new castle, far from the waves.',
  'Doodle loves shiny things. Now Doodle sees something shiny in the grass. Is it a toy? No! It’s a turtle’s shell!',
  'It’s Hattie, a big sea turtle. She wants to go back to the sea. But there are too many people around her. She’s scared to move.',
  '“Seal Safety Says: give turtles space!” So everyone takes big steps back.',
  '{name} and the seals make a path in the sand for her. They put shells on both sides. It goes right down to the water.',
  'The turtle walks down the path, very slowly. Plod, plod, plod. Splash! She’s in the sea! Off she swims.',
  'The sun goes down. {name} blows the whistle three times. Toot-toot-toot! That means everyone is safe.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'At Sunny Cove, three seals sit on the red lifeguard tower: Skipper, who is very serious; Toots, who is very loud; and Doodle, who gets distracted by anything shiny.',
  'Skipper gives {name} a silver whistle and a white stripe of sunscreen on the nose. “One toot means look. Two toots mean help. Seal Safety Says: swim between the flags!”',
  'Mission one! A red beach ball blows out to sea, and a little girl splashes after it. {name} blows hard. Toot-toot! Help!',
  '“Seal Safety Says: if your ball floats away, let it go and tell a lifeguard!” Doodle, who loves anything round, zooms out and balances it home on her nose.',
  'Mission two! The tide is creeping up the beach, and the waves are lapping at the twins’ tall sandcastle. Uh-oh!',
  '“Seal Safety Says: build up high, where the sand is dry!” Everyone carries the shells and flags up the beach and builds a brand-new castle. Pat, pat, pat!',
  'Then Doodle stops. “Ooh, shiny!” Skipper sighs. But Doodle isn’t looking at a bottle cap this time. It’s a turtle shell, glinting in the dune grass.',
  'Mission three! A big, sleepy sea turtle named Hattie needs to get back to the sea. But people are crowding around, and she won’t move.',
  '“Seal Safety Says: give turtles space, and never pick them up!” Everyone steps back, nice and quiet, to watch.',
  '{name} and the seals smooth a clear path down the sand and line it with seashells, all the way to the water.',
  'Plod, plod, plod. Hattie walks slowly down the shell path. The first wave touches her flippers. Splash! Off she swims.',
  'At sunset, {name} blows three toots: Toot-toot-toot! All clear! And Skipper says, very seriously, “Good job, Doodle. Keep getting distracted.”',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'At Sunny Cove, three seals sit on the red lifeguard tower: Skipper, who is very serious and wears a tiny visor; Toots, who is very loud; and Doodle, who gets distracted by anything shiny at all.',
  'Skipper gives {name} a silver whistle and a white stripe of sunscreen right down the nose. “One toot means look. Two toots mean help. Three toots mean all clear. And Seal Safety Says: swim between the flags!”',
  'Mission one! A red beach ball blows out to sea on the wind, and a little girl splashes after it, deeper and deeper. {name} takes a big breath and blows hard. Toot-toot! Help!',
  '“Seal Safety Says: if your ball floats away, let it go and tell a lifeguard!” Doodle, who loves anything round almost as much as anything shiny, zooms out and balances it home on her nose.',
  'Mission two! The tide is creeping up the beach, little by little, and the waves are lapping at the twins’ tall sandcastle, with its flags and seashell windows. Uh-oh!',
  '“Seal Safety Says: build up high, where the sand is dry!” Everyone carries the shells and flags up the beach and builds a brand-new castle. Seal flippers make excellent sand patters. Pat, pat, pat!',
  'Then Doodle stops. “Ooh, shiny!” Skipper sighs a very long sigh. But Doodle isn’t looking at a bottle cap or a spoon this time. It’s a turtle shell, glinting in the dune grass.',
  'Mission three! A big, sleepy sea turtle named Hattie has been resting in the dunes and needs to get back to the sea. But people are crowding around, pointing, and she won’t budge.',
  '“Seal Safety Says: give turtles lots of space, and never, ever pick them up!” Everyone steps back, nice and quiet, to watch from a kind distance.',
  '{name} and the seals smooth a clear path down the sand, filling in the holes and footprints, and line it with seashells, all the way down to the water.',
  'Plod, plod, plod. Hattie walks slowly down the shell path, taking her time. The first wave touches her flippers, and she lifts her head. Splash! Off she swims into the blue.',
  'At sunset, {name} blows three toots: Toot-toot-toot! All clear! And Skipper straightens that tiny visor and says, very seriously, “Good job, Doodle. Please keep getting distracted.”',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'At Sunny Cove, three seals sit on the red lifeguard tower: Skipper, who is very serious and wears a tiny visor; Toots, who is very, very loud; and Doodle, who gets distracted by anything shiny at all, even a wet pebble.',
  'Skipper gives {name} a silver whistle and a white stripe of sunscreen right down the nose. “One toot means look. Two toots mean help. Three toots mean all clear. And Seal Safety Says: always swim between the flags!”',
  'Mission one! A red beach ball blows out to sea on the wind, and a little girl splashes after it, deeper and deeper into the waves. {name} takes a big breath and blows as hard as possible. Toot-toot! Help!',
  '“Seal Safety Says: if your ball floats away, let it go and tell a lifeguard!” Doodle, who loves anything round almost as much as anything shiny, zooms out like a torpedo and balances it home on her nose.',
  'Mission two! The tide is creeping up the beach, little by little, the way tides do, and the waves are lapping at the twins’ tall sandcastle, with its paper flags and seashell windows. Uh-oh!',
  '“Seal Safety Says: build up high, where the sand is dry!” Everyone carries the shells and flags up the beach and builds a brand-new castle, even taller. Seal flippers make excellent sand patters. Pat, pat, pat!',
  'Then Doodle stops in the middle of everything. “Ooh, shiny!” Skipper sighs a very long sigh. But Doodle isn’t looking at a bottle cap or a lost spoon this time. It’s a turtle shell, glinting in the dune grass.',
  'Mission three! A big, sleepy sea turtle named Hattie has been resting in the dunes and needs to get back to the sea. But people are crowding around her, pointing and chattering, and she won’t budge an inch.',
  '“Seal Safety Says: give turtles lots of space, and never, ever pick them up!” Everyone steps back, nice and quiet, to watch from a kind distance. Even Toots manages to whisper.',
  '{name} and the seals smooth a clear path down the sand, filling in the holes and footprints and moving a lost flip-flop, and line it with seashells, all the way down to the water.',
  'Plod, plod, plod. Hattie walks slowly down the shell path, taking her time, the way turtles do. The first wave touches her flippers, and she lifts her head. Splash! Off she swims into the blue.',
  'At sunset, {name} blows three toots: Toot-toot-toot! All clear! And Skipper straightens that tiny visor and says, very seriously, “Good job, Doodle. Please, keep getting distracted.” Doodle doesn’t hear. She’s found a shiny shell.',
];

/** Ages 8-9 challenging. */
const step6: PageTexts = [
  'At Sunny Cove, three seals sit on the red lifeguard tower: Skipper, who is very serious and wears a tiny visor; Toots, who is very, very loud; and Doodle, who gets distracted by anything shiny at all, even a wet pebble or a sweet wrapper.',
  'Skipper gives {name} a silver whistle and a white stripe of sunscreen right down the nose, same as his. “One toot means look. Two toots mean help. Three toots mean all clear. And Seal Safety Says: always swim between the flags, where we can see you!”',
  'Mission one! A red beach ball blows out to sea on the wind, and a little girl splashes after it, deeper and deeper into the waves. {name} takes a big breath, stands tall on the tower, and blows as hard as possible. Toot-toot! Help!',
  '“Seal Safety Says: if your ball floats away, let it go and tell a lifeguard!” Doodle, who loves anything round almost as much as anything shiny, zooms out like a torpedo and balances it all the way home on her nose.',
  'Mission two! The tide is creeping up the beach, little by little, the way tides always do, and the waves are lapping at the twins’ tall sandcastle, with its paper flags, its seashell windows and its seaweed drawbridge. Uh-oh!',
  '“Seal Safety Says: build up high, where the sand is dry!” Everyone carries the shells and flags up the beach, past the line of wet sand, and builds a brand-new castle, even taller. Seal flippers make excellent sand patters. Pat, pat, pat!',
  'Then Doodle stops in the middle of everything. “Ooh, shiny!” Skipper sighs a very long, very serious sigh. But Doodle isn’t looking at a bottle cap or a lost spoon this time. It’s a turtle shell, glinting in the tall dune grass.',
  'Mission three! A big, sleepy sea turtle named Hattie has been resting in the warm dunes and now needs to get back to the sea. But people are crowding around her, pointing and chattering, and she won’t budge an inch.',
  '“Seal Safety Says: give turtles lots of space, and never, ever pick them up!” Everyone steps back, nice and quiet, to watch from a kind distance. Even Toots, who has never whispered in his life, manages a whisper.',
  '{name} and the seals smooth a clear path down the sand, filling in the holes and footprints and moving a lost purple flip-flop out of the way, then line it with seashells, all the way down to the water.',
  'Plod, plod, plod. Hattie walks slowly down the shell path, taking her time, the way turtles always do. The first wave touches her flippers, and she lifts her head and sniffs the salty air. Splash! Off she swims into the deep blue.',
  'At sunset, {name} blows three toots: Toot-toot-toot! All clear! And Skipper straightens that tiny visor and says, very seriously, “Good job, Doodle. Please, keep getting distracted.” But Doodle doesn’t hear a word. She’s found a shiny shell.',
];

export default {
  id: 'lifeguard-seals',
  title: 'The Lifeguard Seals',
  mood: 'daytime',
  genre: 'heroes',
  voice: 'rescue-mission',
  touches: ['rescue-team', 'kind-heroes'],
  blurb:
    '{name} joins the Lifeguard Seals at Sunny Cove with a silver whistle, saving a beach ball, a sandcastle and a sleepy sea turtle, and learning beach safety along the way.',
  lesson: 'Staying safe at the beach means watching, sharing space and asking for help.',
  artStyle:
    'Breezy, sun-washed beach art in bright gouache with sandy speckled texture and bold shapes, in turquoise, coral red, lemon yellow and warm sand: a curved cove with a red wooden lifeguard tower, red-and-yellow swim flags, striped umbrellas, grassy dunes, a tall sandcastle with paper flags and seashell windows. The seals are sleek and round: Skipper is gray with a tiny red visor and a white sunscreen stripe on his nose; Toots is a big brown seal with a whistle on a cord; Doodle is a small spotted seal, always looking at something shiny. Hattie is a large, calm green sea turtle with a barnacled shell. {name} wears a red lifeguard shirt, a silver whistle and a stripe of sunscreen. Sunny, safe, funny and full of beach details.',
  scenes: [
    'Three seals on a red lifeguard tower at Sunny Cove.',
    'Skipper giving {name} a whistle and a stripe of sunscreen; swim flags behind.',
    'A red beach ball floating out; {name} blowing the whistle.',
    'Doodle zooming out and balancing the ball on her nose.',
    'Waves lapping at a tall sandcastle with paper flags.',
    'Everyone building a new castle high on dry sand, seals patting with flippers.',
    'Doodle staring at something shiny in the dune grass; Skipper sighing.',
    'A big sleepy sea turtle in the dunes with people crowding around.',
    'Everyone stepping back quietly, Toots whispering behind a flipper.',
    'A smooth path lined with seashells leading to the water.',
    'Hattie the turtle reaching the waves and swimming away.',
    'Sunset: {name} blowing three toots; Doodle holding up a shiny shell.',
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
      ask: 'What should {name} wear on lifeguard duty: a floppy sun hat, or a red visor?',
      options: [
        {
          icon: '👒',
          label: 'Floppy sun hat',
          line: '{name} puts on a floppy sun hat. Sun-safe!',
        },
        {
          icon: '🧢',
          label: 'A red visor',
          line: '{name} puts on a red visor, just like Skipper. Sun-safe!',
        },
      ],
    },
    {
      afterPage: 8,
      ask: 'How should {name} help Hattie: blow one long toot, or wave the red flag?',
      options: [
        {
          icon: '📣',
          label: 'One long toot',
          line: '{name} blows one long toot. Everyone looks!',
        },
        {
          icon: '🚩',
          label: 'Wave the flag',
          line: '{name} waves the red flag. Everyone looks!',
        },
      ],
    },
  ],
} satisfies StarterStory;
