import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Tilly! No problem!',
  'A broken bus. Hook!',
  'A tractor. Hook!',
  'A bike. Hook!',
  'A scooter. Hook!',
  'Ducks?! Quack!',
  'Pull, Tilly, pull!',
  'Stuck. Oh dear.',
  '“I need help.”',
  'Everyone, push!',
  'Up, up… TOP!',
  'Hooray, Tilly! Hooray, {name}!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Tilly is a little tow truck. She has a strong hook, and she pulls cars that are stuck. She always says, “No problem!”',
  'Bertram the bus is on his way to the fair on the hill. But he broke down! “No problem!” says Tilly. She hooks him on.',
  'Wellington the tractor has a flat tire. “Can you pull me too?” he asks. “No problem!” says Tilly.',
  'Clink! Here’s a bike called Spoke. His chain fell off. “Can you pull me too?” “No problem!” says Tilly.',
  '“My wheels are tired,” says Whizzy the scooter. “Can you pull me too?” “No problem!”',
  'Then a mother duck and her babies climb on. “We’re not broken,” she says. “We just want a ride.” “…No problem!”',
  'Tilly pulls them all up the big hill. It’s a very long line! “Pull, Tilly, pull!” shouts {name}.',
  'But in the middle of the hill, Tilly stops. It’s too heavy! Her wheels spin and spin. “No pro… no…”',
  '“It’s okay to ask for help, Tilly,” says {name}. Tilly takes a big breath. “I… need help,” she says.',
  'So everybody gets off. They all go to the back of the line and push. Even the ducks! Push! Push!',
  '“Pull, Tilly, pull! Push, everyone, push!” Up, up, up they go… to the TOP!',
  'At the fair, Tilly gets a blue ribbon. “Next time, I will ask for help sooner,” she says. Hooray, Tilly! Hooray, {name}!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Tilly is the littlest tow truck in town. She has a strong hook, a yellow light, and one favorite thing to say: “No problem!”',
  'Ring, ring! Bertram the bus has broken down on the way to the fair on top of Dandelion Hill. “No problem!” Hook on!',
  'Then Wellington the tractor rolls up with a flat tire. “Can I hitch on?” “No problem!” So Tilly pulls the bus, and the bus pulls the tractor.',
  'Clink! Spoke the bicycle’s chain falls off. “No problem!” Tilly pulls the bus, the bus pulls the tractor, and the tractor pulls the bike.',
  'Whizzy the scooter sighs, “My wheels are tired.” “No problem!” The bus, the tractor, the bike… and now the scooter.',
  'Then a mother duck and five ducklings climb on. “We’re not broken,” says Mother Duck. “We just like the look of it.” “…No problem!”',
  'Up Dandelion Hill they go: Tilly, the bus, the tractor, the bike, the scooter and six ducks. “Pull, Tilly, pull!” cheers {name}.',
  'Halfway up, Tilly slows. Her wheels spin. Her little engine puffs. “No pro…” she gasps. “No… prob…”',
  '“Tilly,” says {name} softly, “it’s okay to say it.” Tilly takes a deep breath. “I… need help.”',
  'Everybody gets off. The passengers, the farmer, the ducks and {name} line up behind the long, long line. Ready? PUSH!',
  '“Pull, Tilly, pull! Push, everyone, push!” Wheels turn. Feet stomp. Ducks waddle. Up, up, up… TOP!',
  'At the fair, Tilly wins a blue ribbon for the Biggest Little Pull. “Next time,” she says, “I’ll ask for help sooner.” Hooray, {name}!',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Tilly is the littlest tow truck in town. She has a strong hook, a yellow light on top, and one favorite thing to say, whatever anyone asks: “No problem!”',
  'Ring, ring! Bertram the bus has broken down on the way to the Summer Fair on top of Dandelion Hill. He’s full of grandmas. “No problem!” says Tilly. Hook on!',
  'Then Wellington the tractor rolls up with a flat tire. “Can I hitch on too?” “No problem!” So Tilly pulls the bus, and the bus pulls the tractor.',
  'Clink! Spoke the bicycle’s chain falls off. “No problem!” So Tilly pulls the bus, and the bus pulls the tractor, and the tractor pulls the bike.',
  'Whizzy the scooter sighs, “My wheels are so tired.” “No problem!” So Tilly pulls the bus, the bus pulls the tractor, the tractor pulls the bike, and the bike pulls the scooter.',
  'Then a mother duck and five ducklings hop on the scooter. “We’re not broken,” says Mother Duck. “We just like the look of it.” Tilly gulps. “…No problem!”',
  'Up Dandelion Hill they go: Tilly, the bus, the tractor, the bike, the scooter and six ducks in a row. It’s very steep. “Pull, Tilly, pull!” cheers {name} from Tilly’s cab.',
  'Halfway up, Tilly slows down. Her wheels spin. Her little engine puffs and huffs. “No pro…” she gasps. “No… prob…” She can’t even finish it.',
  '“Tilly,” says {name} softly, “you don’t have to say no problem. It’s okay to say it.” Tilly takes a big, deep breath. “I… need… help.”',
  'Everybody gets off. The grandmas, the farmer, the cyclist, Mother Duck, five ducklings and {name} line up behind the long, long line. “Ready?” says {name}. “PUSH!”',
  '“Pull, Tilly, pull! Push, everyone, push!” Wheels turn. Feet stomp. Grandmas grunt. Ducklings waddle as hard as they can. Up, up, up, up… TOP!',
  'At the fair, Tilly wins a blue ribbon for the Biggest Little Pull. And now, when anyone asks, she says, “No problem… with a little help!” Hooray, Tilly! Hooray, {name}!',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Tilly is the littlest tow truck in town. She has a strong hook, a yellow light on top, and one favorite thing to say, whatever anyone asks her, big or small: “No problem!”',
  'Ring, ring! Bertram the bus has broken down on the way to the Summer Fair on top of Dandelion Hill. He’s full of grandmas with picnic baskets. “No problem!” says Tilly. Hook on!',
  'Then Wellington the tractor rolls up with a flat tire. “Excuse me, can I hitch on too?” “No problem!” So Tilly pulls the bus, and the bus pulls the tractor. Rumble, rumble.',
  'Clink, clank! Spoke the bicycle’s chain falls off. “No problem!” So Tilly pulls the bus, and the bus pulls the tractor, and the tractor pulls the bike. Tilly’s engine hums a little higher.',
  'Whizzy the scooter sighs, “My wheels are so tired.” “No problem!” So Tilly pulls the bus, the bus pulls the tractor, the tractor pulls the bike, and the bike pulls the scooter.',
  'Then a mother duck and five ducklings hop onto the scooter. “We’re not broken, dear,” says Mother Duck. “We just like the look of it.” Tilly gulps. “…No problem!”',
  'Up Dandelion Hill they go: Tilly, the bus, the tractor, the bike, the scooter and six ducks in a row. It is very, very steep. “Pull, Tilly, pull!” cheers {name}, riding in Tilly’s cab.',
  'Halfway up, Tilly slows right down. Her wheels spin. Her little engine puffs and huffs and wheezes. “No pro…” she gasps. “No… prob…” She can’t even finish it.',
  '“Tilly,” says {name} softly, patting the dashboard, “you don’t have to say no problem every time. It’s okay to say it.” Tilly takes a big, deep breath. “I… need… help.”',
  'Everybody gets off. The grandmas, the farmer, the cyclist, Mother Duck, five ducklings and {name} all line up behind the long, long line. “Ready?” calls {name}. “One, two, three… PUSH!”',
  '“Pull, Tilly, pull! Push, everyone, push!” Wheels turn. Feet stomp. Grandmas grunt. Ducklings waddle as hard as five ducklings can. Up, up, up, up… TOP! Everyone cheers.',
  'At the fair, Tilly wins a blue ribbon for the Biggest Little Pull. The ducks ride the carousel. And now, when anyone asks Tilly, she says, “No problem… with a little help!” Hooray, {name}!',
];

/** Ages 8-9 challenging. */
const step6: PageTexts = [
  'Tilly is the littlest tow truck in town. She has a strong silver hook, a yellow light on top, and one favorite thing to say, whatever anyone asks her, big or small or much too big: “No problem!”',
  'Ring, ring! Bertram the bus has broken down on the way to the Summer Fair on top of Dandelion Hill. He’s full of grandmas with picnic baskets and one very large cake. “No problem!” says Tilly. Hook on!',
  'Then Wellington the tractor rolls up with a flat tire and a hopeful face. “Excuse me, can I hitch on too?” “No problem!” So Tilly pulls the bus, and the bus pulls the tractor. Rumble, rumble.',
  'Clink, clank! Spoke the bicycle’s chain falls off in the middle of the road. “No problem!” So Tilly pulls the bus, and the bus pulls the tractor, and the tractor pulls the bike. Tilly’s engine hums a little higher.',
  'Whizzy the scooter sighs, “My wheels are so tired, and it’s such a long way.” “No problem!” So Tilly pulls the bus, the bus pulls the tractor, the tractor pulls the bike, and the bike pulls the scooter.',
  'Then a mother duck and five ducklings hop onto the scooter, single file. “We’re not broken, dear,” says Mother Duck. “We just like the look of it.” Tilly gulps a very big gulp. “…No problem!”',
  'Up Dandelion Hill they go: Tilly, the bus, the tractor, the bike, the scooter and six ducks in a row. It is very, very, VERY steep. “Pull, Tilly, pull!” cheers {name}, riding up front in Tilly’s cab.',
  'Halfway up, Tilly slows right down. Her wheels spin on the gravel. Her little engine puffs and huffs and wheezes. “No pro…” she gasps. “No… prob…” For the first time ever, she can’t even finish it.',
  '“Tilly,” says {name} softly, patting the dashboard, “you don’t have to say no problem every single time. Sometimes it IS a problem. It’s okay to say it.” Tilly takes a big, deep breath. “I… need… help.”',
  'Everybody gets off. The grandmas, the farmer, the cyclist, Mother Duck, five ducklings and {name} all line up behind the long, long line. Someone holds the cake. “Ready?” calls {name}. “One, two, three… PUSH!”',
  '“Pull, Tilly, pull! Push, everyone, push!” Wheels turn. Feet stomp. Grandmas grunt. Ducklings waddle as hard as five ducklings possibly can. Up, up, up, up… TOP! Everyone cheers, and the cake is fine.',
  'At the fair, Tilly wins a shiny blue ribbon for the Biggest Little Pull. The ducks ride the carousel, twice. And now, when anyone asks Tilly for anything, she says, “No problem… with a little help!” Hooray, Tilly! Hooray, {name}!',
];

export default {
  id: 'tow-truck-tilly',
  title: 'Tow Truck Tilly and the Long, Long Line',
  mood: 'daytime',
  genre: 'adventure',
  voice: 'vehicle-friends',
  touches: ['vehicles-with-faces', 'pile-up'],
  blurb:
    'Little tow truck Tilly says “No problem!” to everyone: a broken bus, a tractor, a bike, a scooter and a family of ducks who just like the ride. Halfway up Dandelion Hill, {name} helps her say the bravest words of all.',
  lesson: 'It’s brave to say “I need help,” and together we can pull anything.',
  artStyle:
    'Bright, bouncy picture-book art in thick gouache with crayon outlines and a long fold-out feel: every page adds one more vehicle to a line that stretches across the spread and up a steep green hill dotted with dandelions, with the fair’s striped tents and a carousel at the top. Tilly is a small, round, cherry-red tow truck with a silver hook, a yellow roof light and big hopeful eyes; Bertram is a long, sleepy-faced blue bus full of grandmas in sun hats; Wellington is a green tractor with a flat tire; Spoke a skinny orange bicycle; Whizzy a lime-green scooter; a mother duck and five fluffy ducklings in single file. Sunny yellows, cherry red, grass green; energetic and warm.',
  scenes: [
    'Tilly the little red tow truck with her hook and yellow light, {name} in her cab.',
    'Bertram the bus broken down, full of grandmas; Tilly hooking on.',
    'Wellington the tractor with a flat tire hitching on behind the bus.',
    'Spoke the bicycle with a fallen chain joining the line.',
    'Whizzy the scooter added to the line, looking tired.',
    'Mother Duck and five ducklings hopping on the scooter in single file.',
    'The long, long line starting up steep Dandelion Hill.',
    'Tilly halfway up, wheels spinning, puffing hard.',
    '{name} patting the dashboard; Tilly saying “I need help.”',
    'Everyone lined up behind the vehicles, ready to push; someone holding a cake.',
    'Everybody pushing and Tilly pulling over the top of the hill.',
    'Tilly with a blue ribbon at the fair; ducks on the carousel.',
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
      ask: 'How should {name} tell everyone that Tilly is coming: honk the horn, or flash the light?',
      options: [
        {
          icon: '📯',
          label: 'Honk the horn',
          line: '{name} honks Tilly’s horn. Beep-beep! On they go.',
        },
        {
          icon: '💡',
          label: 'Flash the light',
          line: '{name} flashes Tilly’s yellow light. Blink-blink! On they go.',
        },
      ],
    },
    {
      afterPage: 9,
      ask: 'Where should {name} push: at the very back, or right beside the ducklings?',
      options: [
        {
          icon: '💪',
          label: 'At the very back',
          line: '{name} runs to the very back of the line.',
        },
        {
          icon: '🐥',
          label: 'Beside the ducklings',
          line: '{name} squeezes in right beside the ducklings.',
        },
      ],
    },
  ],
} satisfies StarterStory;
