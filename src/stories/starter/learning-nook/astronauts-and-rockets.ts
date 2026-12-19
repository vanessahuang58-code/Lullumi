import type { PageTexts, StarterStory } from '../types';

// A Learning Nook book about astronauts and rockets, guided by Merlin the
// eagle, who loves plans, checklists and being in charge: rockets push hot gas
// down to go up, very fast; Yuri Gagarin was the first person in space (1961)
// and Valentina Tereshkova the first woman (1963); astronauts train for years,
// even underwater; the International Space Station circles Earth about every
// 90 minutes, so the crew sees about 16 sunrises a day; everything floats,
// so astronauts sleep in bags tied to the wall, eat tortillas instead of
// crumbly bread, exercise about two hours a day and recycle their water;
// people from many countries work together, like Mae Jemison; and new
// rockets are getting ready to go back to the Moon.
//
// Facts checked against: NASA, "International Space Station Facts and
// Figures," "Living in Space" and "Astronaut Requirements"; NASA, "Yuri
// Gagarin," "Valentina Tereshkova" and "Mae C. Jemison" biographies; NASA
// Space Place, "How do rockets work?"; NASA, "Artemis."

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Hi, {name}! I’m Merlin. Plans!',
  'Fire down! Rocket up!',
  'The first space people!',
  'Practice! Splash!',
  'A house in space!',
  'Float, float!',
  'Space snacks!',
  'Stretch! Strong!',
  'Friends work together!',
  'Blast off, {name}!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Hi, {name}! I’m Merlin the eagle. To fly to space, you need a plan. And I LOVE plans!',
  'A rocket pushes hot fire down, so it zooms up. Super, super fast!',
  'Yuri was the first person in space. Valentina was the first woman in space!',
  'Astronauts practise for years, even underwater in giant pools!',
  'Astronauts live in a space station that goes around Earth. They see sixteen sunrises a day!',
  'In space, everything floats! Astronauts sleep in sleeping bags tied to the wall.',
  'Astronauts eat tortillas, not bread, so no crumbs float away!',
  'Astronauts exercise every day to keep their bones and muscles strong.',
  'Astronauts from lots of countries work together, like a team.',
  'Make a plan, practise hard, work together, and maybe one day... blast off, {name}!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Hi, {name}! I’m Merlin the eagle, keeper of the Big Book of Plans. I can fly high, but not as high as space. To get there, you need a rocket, a team and a very good plan. My favourite things!',
  'A rocket burns fuel and pushes hot gas down, very hard. That pushes the rocket up! It has to go about 17,000 miles an hour to stay in space.',
  'In 1961, Yuri Gagarin became the first person to fly into space. Two years later, Valentina Tereshkova became the first woman in space!',
  'Astronauts practise for years. They study, fly jets and even train underwater in giant pools, because floating in water is a bit like floating in space.',
  'Astronauts live on the International Space Station, a big flying home that zooms around Earth every hour and a half. They see about sixteen sunrises every day!',
  'In space, everything floats: water, pencils and astronauts! They sleep in sleeping bags tied to the wall, so they don’t drift away.',
  'Astronauts eat food from pouches. They eat tortillas instead of bread, because bread crumbs would float into everything!',
  'Floating is easy on muscles and bones, so astronauts exercise about two hours every day, on special machines with straps.',
  'Astronauts from many countries live and work together. Mae Jemison, a doctor, became the first Black woman in space. Soon, new rockets will go back to the Moon!',
  'Make a plan, practise hard and work as a team. That’s how people reach space. Maybe one day you’ll fly there too, {name}. Ten, nine, eight... blast off!',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Hi, {name}! I’m Merlin the eagle, keeper of the Big Book of Plans. I can fly very high, higher than the clouds. But not as high as space. To get there, you need a rocket, a team and a very, very good plan, with checklists. My favourite things! Today, I’m in charge. Mostly.',
  'A rocket burns lots of fuel and pushes hot gas down, very, very hard. And when something pushes down that hard, the rocket gets pushed up! To stay up in space without falling back, it has to go about 17,500 miles an hour. That’s faster than a bullet!',
  'In 1961, a Russian pilot named Yuri Gagarin became the first person ever to fly into space, going once around the whole Earth. Two years later, Valentina Tereshkova became the first woman in space. She circled Earth 48 times!',
  'Becoming an astronaut takes years of practice. Astronauts study science, fly jets, learn to fix machines and even train underwater in giant pools, because floating in water is a bit like floating in space. And they follow checklists for everything. I approve!',
  'Since the year 2000, astronauts have lived on the International Space Station, a big flying home as long as a football field. It zooms around Earth about every 90 minutes, so the crew sees about sixteen sunrises and sixteen sunsets every single day!',
  'On the space station, everything floats: water, pencils, toothbrushes and astronauts! They sleep in sleeping bags tied to the wall, so they don’t drift around and bump into things. There’s no up or down.',
  'Astronauts eat food from pouches and cans, and add water to dried food. They eat tortillas instead of bread, because bread crumbs would float into eyes and machines. Even salt and pepper come as liquid!',
  'Floating is easy on muscles and bones, so they can get weak. That’s why astronauts exercise about two hours every day, on treadmills and bikes with straps to hold them down. They even clean and reuse almost all their water. Every drop counts!',
  'Astronauts from many countries live and work together in space, as one team. Mae Jemison, a doctor and dancer, became the first Black woman in space in 1992. And new rockets are getting ready to take astronauts back to the Moon!',
  'Make a plan, practise hard and work together as a team. That’s how people reach space. Maybe one day you’ll fly there too, {name}. I’ll write it in my Big Book of Plans. Ready? Ten, nine, eight, seven, six, five, four, three, two, one... blast off!',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Hi, {name}! I’m Merlin the eagle, keeper of the Big Book of Plans. I can fly very high, higher than the clouds, higher than the mountains. But not as high as space, where there’s no air to flap in. To get there, you need a rocket, a team and a very, very good plan, with checklists. My favourite things! Today, I’m in charge. Mostly.',
  'A rocket burns lots of fuel and pushes hot gas out of the bottom, very, very hard. And when something pushes down that hard, the rocket gets pushed up, like a balloon zooming away when you let it go! To stay up in space without falling back, it has to go about 17,500 miles an hour, much faster than a bullet.',
  'In 1961, a Russian pilot named Yuri Gagarin became the first person ever to fly into space, going once around the whole Earth in less than two hours. Two years later, Valentina Tereshkova, who had loved skydiving, became the first woman in space. She circled Earth 48 times!',
  'Becoming an astronaut takes years of practice. Astronauts study science, fly jets, learn to fix machines and speak other languages, and even train underwater in giant pools, because floating in water is a bit like floating in space. And they follow careful checklists for everything. I approve!',
  'Since the year 2000, astronauts have lived on the International Space Station, a big flying home and science lab about as long as a football field. It zooms around Earth about every 90 minutes, so the crew sees about sixteen sunrises and sixteen sunsets every single day!',
  'On the space station, everything floats, because everything is falling around Earth together: water, pencils, toothbrushes and astronauts! They sleep in sleeping bags tied to the wall, so they don’t drift around and bump into things. There’s no up or down, so you can sleep standing up!',
  'Astronauts eat food from pouches and cans, and add water to dried food. They eat tortillas instead of bread, because bread crumbs would float into eyes and machines. Even salt and pepper come as liquid, and drinks are sipped through a straw from a bag, or a floating ball of juice!',
  'Floating is easy on muscles and bones, so they can get weak. That’s why astronauts exercise about two hours every day, on treadmills and bikes with straps and bungees to hold them down. They even clean and reuse almost all their water, including sweat. Every drop counts!',
  'Astronauts from many countries live and work together in space, as one team. Mae Jemison, a doctor, engineer and dancer, became the first Black woman in space in 1992. Today, new rockets and spaceships are getting ready to take astronauts back to the Moon, and maybe one day to Mars!',
  'Make a plan, practise hard and work together as a team. That’s how people reach space. Maybe one day you’ll fly there too, {name}. I’ll write it in my Big Book of Plans, right at the top, underlined twice. Ready? Ten, nine, eight, seven, six, five, four, three, two, one... blast off!',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'Hi, {name}! I’m Merlin the eagle, keeper of the Big Book of Plans. I can fly very high, higher than the clouds, higher than the mountains. But not as high as space, where there’s no air to flap in. To get there, you need a rocket, a team and a very, very good plan, with checklists, and checklists for the checklists. My favourite things! Today, I’m in charge. Mostly. Fine, we’re in charge together.',
  'A rocket burns lots of fuel and pushes hot gas out of the bottom, very, very hard. And when something pushes down that hard, the rocket gets pushed up, like a balloon zooming away when you let it go! To stay up in space without falling back, it has to go about 17,500 miles an hour, sideways, so it keeps falling around the Earth instead of into it. That’s what being in orbit means.',
  'In 1961, a Russian pilot named Yuri Gagarin became the first person ever to fly into space, going once around the whole Earth in less than two hours. Two years later, Valentina Tereshkova, who had loved skydiving, became the first woman in space. She circled Earth 48 times, more than all the American astronauts before her put together!',
  'Becoming an astronaut takes years of practice. Astronauts study science, fly jets, learn to fix machines, speak other languages and practise spacewalks underwater in giant pools, because floating in water is a bit like floating in space. And they follow careful checklists for everything, because in space, a small mistake can be a big problem. I approve!',
  'Since the year 2000, astronauts have lived on the International Space Station without a break. It’s a big flying home and science lab about as long as a football field, built by many countries together. It zooms around Earth about every 90 minutes, so the crew sees about sixteen sunrises and sixteen sunsets every single day!',
  'On the space station, everything floats, because everything is falling around Earth together: water, pencils, toothbrushes and astronauts! They sleep in sleeping bags tied to the wall, so they don’t drift around and bump into air vents. There’s no up or down, so you can sleep standing up, or upside down, or sideways. It’s all the same.',
  'Astronauts eat food from pouches and cans, and add water to dried food. They eat tortillas instead of bread, because bread crumbs would float into eyes and machines. Even salt and pepper come as liquid, and drinks are sipped through a straw from a bag. If you squeeze some out, it floats as a wobbly ball of juice you can gulp from the air!',
  'Floating is easy on muscles and bones, so they can get weak, like a bear after a long winter. That’s why astronauts exercise about two hours every day, on treadmills and bikes with straps and bungees to hold them down. They even clean and reuse almost all their water, including sweat and breath. Every drop counts, and nobody complains. Much.',
  'Astronauts from many countries live and work together in space, as one team, even when their countries don’t always agree back home. Mae Jemison, a doctor, engineer and dancer, became the first Black woman in space in 1992. Today, new rockets and spaceships are getting ready to take astronauts back to the Moon, and maybe one day all the way to Mars!',
  'Make a plan, practise hard and work together as a team. That’s how people reach space. Maybe one day you’ll fly there too, {name}. I’ll write it in my Big Book of Plans, right at the top, underlined twice, with a gold star. Ready? Ten, nine, eight, seven, six, five, four, three, two, one... blast off!',
];

export default {
  id: 'astronauts-and-rockets',
  title: 'Astronauts and Rockets',
  mood: 'daytime',
  genre: 'learnSpace',
  blurb:
    'Merlin the eagle loves plans, and nothing needs a better plan than going to space! {name} learns how rockets work, meets the first people in space, and finds out how astronauts float, sleep, eat tortillas and exercise on a space station that sees sixteen sunrises a day.',
  lesson:
    'True facts: rockets push hot gas down to go up and must reach about 17,500 mph to orbit; Yuri Gagarin was the first person in space (1961), Valentina Tereshkova the first woman (1963), Mae Jemison the first Black woman (1992); astronauts train for years, even underwater; people have lived on the International Space Station since 2000; it orbits about every 90 minutes (about 16 sunrises a day); astronauts float, sleep in tethered bags, eat tortillas, exercise about 2 hours a day and recycle water; new rockets will return people to the Moon.',
  artStyle:
    'Bright, gentle science picture-book art in watercolour and ink, in the Lullumi Storybook Galaxy look (Day mode, ending with a launch at sunset), with a space-mission palette: rocket white, flame orange, sky blue, deep space navy and starry gold, with a little countdown-number border. Merlin is a proud brown eagle with a white head, a starry purple wizard hat and a big leather Big Book of Plans under one wing; he holds a clipboard checklist and points importantly. The pages show a tall rocket with flame pushing down, Yuri Gagarin and Valentina Tereshkova in their old space suits, astronauts training underwater in a big pool, the International Space Station over the curved Earth with many sunrises, astronauts floating and sleeping in bags on the wall, floating tortillas and a ball of juice, an astronaut exercising with straps, a smiling team of astronauts from many countries, and a rocket launching. Peaceful.',
  scenes: [
    'Merlin the eagle in his wizard hat holding a long checklist and his Big Book of Plans; the child in a toy astronaut helmet.',
    'A tall white rocket blasting off, hot flame pushing down and the rocket zooming up; a balloon zooming beside it.',
    'Yuri Gagarin in an old orange space suit and Valentina Tereshkova in her helmet, smiling, with Earth below.',
    'Astronauts in suits practising underwater in a big pool, bubbles rising; Merlin ticking his checklist.',
    'The International Space Station over the curved blue Earth, with a row of little sunrises along the edge.',
    'Astronauts floating inside the space station, one asleep in a sleeping bag tied to the wall, a pencil drifting by.',
    'A floating tortilla, food pouches and a wobbly ball of orange juice; the child catching it with a straw.',
    'An astronaut running on a treadmill held down by bungee straps; the child doing star jumps beside.',
    'A smiling team of astronauts from many countries floating together, Mae Jemison among them; a new rocket and the Moon in the window.',
    'Merlin and the child counting down at sunset as a rocket launches, “Blast off!” written in stars.',
  ],
  text: {
    '2-3': { simple: step1, harder: step2, challenging: step3 },
    '4-5': { simple: step2, harder: step3, challenging: step4 },
    '6-7': { simple: step3, harder: step4, challenging: step5 },
    '8-9': { simple: step4, harder: step5, challenging: step6 },
  },
  choices: [
    {
      afterPage: 5,
      ask: 'On the space station, {name} gets a turn at the big window. What should {name} look at: Earth, or the stars?',
      options: [
        {
          icon: '🌍',
          label: 'Earth',
          line: '{name} looks down at Earth: blue seas, white clouds, and a sunrise. Wow!',
        },
        {
          icon: '✨',
          label: 'The stars',
          line: '{name} looks out at the stars: so many, and none of them twinkling. Wow!',
        },
      ],
    },
    {
      afterPage: 7,
      ask: 'Snack time in space! Which should {name} pick: a tortilla with peanut butter, or a floating ball of juice?',
      options: [
        {
          icon: '🌯',
          label: 'A tortilla',
          line: '{name} rolls up a tortilla with peanut butter. Not one crumb floats away!',
        },
        {
          icon: '🧃',
          label: 'A juice ball',
          line: '{name} squeezes out a wobbly ball of juice and gulps it from the air. Gulp!',
        },
      ],
    },
  ],
  voice: 'argues-with-reader',
  touches: ['talks-to-reader', 'counting-along', 'you-can-be'],
} satisfies StarterStory;
