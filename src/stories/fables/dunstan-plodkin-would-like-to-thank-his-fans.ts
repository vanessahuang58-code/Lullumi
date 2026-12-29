import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'This is Dunstan.',
  'This is the pie.',
  'Everyone bows.',
  'Dunstan bows back.',
  'Gawkley is BIG. (Roof.)',
  'A speech. A long one.',
  'Wave. Wave.',
  'Dunstan sits. Hmm, {name}.',
  'Pie in the wagon.',
  'Everyone goes. Wave?',
  'Hello. (Small.)',
  'Oh. The pie.',
  'No stopping.',
  'Hooray, Dunstan! Bow.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'This is Dunstan. He’s a donkey. He thinks he has very nice hair. {name} is with him today.',
  'Granny made a very special pie. It glows! She puts it on Dunstan’s back. “Take it to the Star Fair,” she says. “Don’t stop.”',
  'Dunstan walks into town with the pie. Everyone looks. Everyone bows. “Ooooh!”',
  'They’re bowing to the pie. But Dunstan thinks they’re bowing to him! So he bows back.',
  'Up on a roof is a little goat named Gawkley. “I’m the BIGGEST!” he shouts at a dog. He only feels big because he’s up there.',
  'Dunstan stops. He isn’t supposed to stop! “Thank you all for coming,” he says. It’s a long speech. Part one! Part two! Part three!',
  'Dunstan waves to everybody. He waves to a bird. He even waves to a lamp.',
  'Then Dunstan sits down. “I’ll stay here. Everyone loves me.” But the pie has to go! {name} sees a little red wagon.',
  '{name} and Granny take the pie off his back. They put it in the red wagon. Dunstan doesn’t even see them do it.',
  'The wagon rolls away with the pie. Everybody goes with it! Dunstan is still waving. But nobody is there.',
  'Now Gawkley climbs down from the roof. The dog is much bigger than he is! “Oh. Hello,” says Gawkley, very quietly.',
  '“Oh,” says Dunstan. “They were bowing to the pie. It wasn’t me.” “That’s right,” says Granny. Dunstan’s ears turn pink.',
  'Pop! A wheel comes off the wagon. Now who will carry the pie? Dunstan will! This time, he doesn’t stop at all.',
  '“Yay for Dunstan!” says {name}. “He carried it!” Everybody claps for him. Dunstan takes one small bow.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'This is Dunstan Plodkin. Dunstan is a donkey. He has a very good fringe. Today he has an important job.',
  'This is the Great Starfruit Pie. It glows a little. Granny Dorrit straps it on. “Do not stop,” she says.',
  'Dunstan walks into Crumbleton Square. Everyone stops. Everyone bows. “Ooooh.” A pigeon bows too.',
  'Everyone is bowing to Dunstan. That is what Dunstan thinks. Dunstan bows back. He flicks his fringe.',
  'Up on the bakery roof, Gawkley the goat shouts down at a big dog. “I am the BIGGEST!” Gawkley only feels big because he is on a roof.',
  'Dunstan stops and gives a speech. “Thank you all.” It is a long speech. “Thirty minutes,” says Granny.',
  'Dunstan waves to the crowd. He waves to a lamppost. The pigeon bows to the lamppost.',
  'Dunstan sits down. “My fans need me. I will stay here.” But the pie has to keep going. {name} looks at the pie. {name} looks at the red wagon.',
  '{name} and Granny lift the pie off. They put it in the little red wagon. Dunstan does not notice.',
  'Everyone follows the wagon, because the pie is in it. “Ooooh.” The pigeon follows, bowing. Dunstan is still waving. At nobody.',
  'Gawkley climbs down. Now he is not on a roof. The big dog is very big. Gawkley is very small. “Hello,” says Gawkley. Very quietly.',
  '“Oh,” says Dunstan. “They were bowing to the pie.” “Yes,” says Granny. Dunstan’s ears go pink.',
  'Halfway up the hill, the wagon wheel pops off. Dunstan carries the pie. He does not stop. Not once.',
  '“Three cheers for Dunstan, who carried it!” calls {name}. Everyone cheers. A little. Dunstan bows. A small one.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'This is Dunstan Plodkin. Dunstan is a donkey. Dunstan has a very good fringe, which he combed this morning for eleven minutes. Today Dunstan has an important job.',
  'This is the Great Starfruit Pie. It is as wide as a cartwheel. It glows a little. Granny Dorrit, the hedgehog baker, straps it on. “Do not stop,” she says. “We have forty minutes.”',
  'Dunstan walks into Crumbleton Square. Everyone stops. Everyone bows. “Ooooh,” says everyone. A small mouse holds his tummy. A pigeon bows too. The pigeon bows at most things.',
  'Everyone is bowing to Dunstan. That is what Dunstan thinks. Dunstan bows back. Dunstan flicks his fringe. Dunstan does his important face. Nobody looks at it.',
  'Up on the bakery roof is Gawkley, a goat kid. Gawkley shouts down at Ponsonby, the biggest dog in town. “I am the BIGGEST!” Ponsonby keeps knitting. Gawkley is very brave. Gawkley is on a roof.',
  'Dunstan stops. He gives a speech. “Thank you. Thank you all. I would like to thank my hooves.” It is a long speech. “Thirty minutes,” says Granny Dorrit.',
  'Dunstan signs hoofprints for his fans. He waves to the crowd. He waves to a lamppost. The pigeon bows to the lamppost. The pie drips a little.',
  'Dunstan sits down in the middle of the square. “My fans need me. I will stay here forever.” “Twenty minutes,” says Granny Dorrit. {name} looks at the pie. {name} looks at the red wagon.',
  '{name} and Granny Dorrit lift the pie off, very carefully. They set it in the little red wagon. Dunstan does not notice. Dunstan is on part four of his speech.',
  'Everyone follows the wagon. “Ooooh,” says everyone. The mouse follows the wagon. The pigeon follows the wagon, bowing. Dunstan is still waving. Dunstan is waving at nobody.',
  'Gawkley wants to see the pie, so Gawkley climbs down off the roof, right next to Ponsonby. Ponsonby is very big up close. “Hello,” says Gawkley, very quietly. Ponsonby gives Gawkley a ride.',
  'Dunstan looks at the empty square. “Oh,” says Dunstan. “They were bowing to the pie.” “Yes,” says Granny Dorrit. Dunstan’s ears go pink. Dunstan trots up the hill. “Ten minutes.”',
  'Halfway up the steep hill, the wagon wheel pops off. The pie wobbles. “I will carry it,” says Dunstan. “No stopping.” Dunstan does not stop. Not even for the pigeon.',
  'At the Star Fair, the pie is cut at exactly forty minutes. Everyone cheers for the pie. “Three cheers for Dunstan, who carried it!” calls {name}. Everyone cheers. A little. Dunstan bows. A small one.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'This is Dunstan Plodkin. Dunstan is a donkey. Dunstan has a very good fringe, which he combed this morning for eleven minutes. Today Dunstan has an important job. Dunstan is going to carry something.',
  'This is the Great Starfruit Pie. It is as wide as a cartwheel. It glows a little. Granny Dorrit, the hedgehog baker, straps it onto Dunstan’s back. “Do not stop,” she says. “We have forty minutes.”',
  'Dunstan walks into Crumbleton Square. Everyone stops. Everyone bows. “Ooooh,” says everyone. The mayor takes off her hat. A small mouse holds his tummy. A pigeon bows too. The pigeon bows at most things.',
  'Everyone is bowing to Dunstan. That is what Dunstan thinks. Dunstan bows back. Dunstan flicks his fringe. Dunstan does his important face. Nobody looks at Dunstan’s important face.',
  'Up on the bakery roof is Gawkley, a goat kid. Gawkley shouts down at Ponsonby, the biggest dog in Crumbleton. “I am the BIGGEST! You are a little fluffball!” Ponsonby goes on knitting. Gawkley is very brave. Gawkley is on a roof.',
  'Dunstan stops. He gives a speech. “Thank you. Thank you all. I would like to thank my hooves.” It is a long speech. It has a part two. “Thirty minutes,” says Granny Dorrit.',
  'Dunstan signs hoofprints for his fans. He waves to the crowd. He waves to a lamppost. The pigeon bows to the lamppost. The pie drips a little starfruit juice onto a snail. The snail does not mind.',
  'Dunstan sits down in the middle of the square. “My fans need me,” says Dunstan. “I will stay here forever.” “Twenty minutes,” says Granny Dorrit. {name} looks at the pie. {name} looks at the little red wagon.',
  '{name} and Granny Dorrit lift the pie off, very carefully. They set it in the little red wagon. Dunstan does not notice. Dunstan is on part four. {name} pulls the wagon toward Lookout Hill.',
  'Everyone follows the wagon. “Ooooh,” says everyone. The mayor follows the wagon. The mouse follows the wagon. The pigeon follows the wagon, bowing. Dunstan is still waving. Dunstan is waving at nobody.',
  'Gawkley wants to see the pie too, so Gawkley climbs down off the roof. Gawkley lands next to Ponsonby. Ponsonby is very big up close. “Hello,” says Gawkley, very quietly. “Hello,” says Ponsonby, and gives Gawkley a ride.',
  'Dunstan looks at the empty square. Dunstan looks at the wagon. “Oh,” says Dunstan. “They were bowing to the pie.” “Yes,” says Granny Dorrit. Dunstan’s ears go pink. Dunstan trots after them. “Ten minutes.”',
  'Halfway up the steep hill, the wagon wheel pops off. The pie wobbles. Dunstan arrives. “I will carry it,” says Dunstan. “No stopping.” Dunstan does not stop. Not for the lamppost. Not even for the pigeon.',
  'At the Star Fair, the pie is cut at exactly forty minutes. Everyone cheers for the pie. “Three cheers for Dunstan, who carried it!” calls {name}. Everyone cheers for Dunstan. A little. Dunstan bows. A small one.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'This is Dunstan Plodkin. Dunstan is a donkey. Dunstan has a very good fringe, which he combed this morning for eleven minutes, and then for one more. Today Dunstan has an important job. Dunstan is going to carry something.',
  'This is the Great Starfruit Pie. It is as wide as a cartwheel. It glows a little, like a slice of moon. Granny Dorrit, the hedgehog baker, straps it onto Dunstan’s back. “Do not stop,” she says. “We have forty minutes.”',
  'Dunstan walks into Crumbleton Square. Everyone stops. Everyone bows. “Ooooh,” says everyone. The mayor takes off her hat. A small mouse holds his tummy and sighs. A pigeon bows too. The pigeon bows at most things.',
  'Everyone is bowing to Dunstan. That is what Dunstan thinks. Dunstan bows back. Dunstan flicks his fringe. Dunstan does his important face. Nobody looks at Dunstan’s important face. Dunstan does it again, in case they missed it.',
  'Up on the bakery roof is Gawkley, a goat kid. Gawkley shouts down at Ponsonby, the biggest dog in Crumbleton. “I am the BIGGEST! You are a little fluffball!” Ponsonby looks up. Ponsonby goes on knitting. Gawkley is very brave. Gawkley is on a roof.',
  'Dunstan stops. He gives a speech. “Thank you. Thank you all. I would like to thank my hooves, and my fringe, and this square.” It is a long speech. It has a part two. “Thirty minutes,” says Granny Dorrit. Dunstan begins part three.',
  'Dunstan signs hoofprints for his fans. He waves to the crowd. He waves to a lamppost. The pigeon bows to the lamppost. The pie drips a little starfruit juice onto a passing snail. The snail does not mind at all.',
  'Dunstan sits down in the middle of the square. “My fans need me,” says Dunstan. “I will stay here forever.” “Twenty minutes,” says Granny Dorrit. The pie is getting cooler. {name} looks at the pie. {name} looks at the little red wagon.',
  '{name} and Granny Dorrit lift the pie off, very, very carefully. They set it in the little red wagon outside the bakery. Dunstan does not notice. Dunstan is on part four. {name} pulls the wagon toward Lookout Hill.',
  'Everyone follows the wagon. “Ooooh,” says everyone. The mayor follows the wagon. The mouse follows the wagon. The pigeon follows the wagon, bowing all the way. Dunstan is still waving. Dunstan is waving at nobody. Dunstan is very good at waving.',
  'Gawkley wants to see the pie too, so Gawkley climbs down off the roof. Gawkley lands right next to Ponsonby. Ponsonby is very big up close. Gawkley is very small. “Hello,” says Gawkley, very quietly. “Hello,” says Ponsonby, and gives Gawkley a ride.',
  'Dunstan looks at the empty square. Dunstan looks at the wagon going up the hill. “Oh,” says Dunstan. “They were bowing to the pie.” “Yes,” says Granny Dorrit. Dunstan’s ears go pink. Dunstan trots after them. “Ten minutes.”',
  'Halfway up the steep hill, the wagon wheel pops off. The pie wobbles. Everyone gasps. Dunstan arrives. “I will carry it,” says Dunstan. “No stopping.” Dunstan does not stop. Not for the mayor. Not for the lamppost. Not even for the pigeon.',
  'At the Star Fair, the pie is cut at exactly forty minutes. Everyone cheers for the pie. Then {name} calls, “Three cheers for Dunstan, who carried it all the way!” Everyone cheers for Dunstan. A little. Dunstan bows. A small one. The pigeon bows back.',
];

export default {
  id: 'dunstan-plodkin-would-like-to-thank-his-fans',
  title: 'Dunstan Plodkin Would Like to Thank His Fans',
  mood: 'daytime',
  genre: 'fablesYourself',
  voice: 'deadpan',
  touches: ['cheeky-and-patient', 'big-little-moments'],
  source: { tale: 'The Ass Carrying the Image', origin: 'Aesop’s Fables (Townsend no. 118)' },
  blurb:
    'Dunstan the donkey is carrying the Great Starfruit Pie to the fair, and everybody in town is bowing to him. (They are not bowing to him.) He has a speech. It has four parts. Meanwhile a very small goat on a very tall roof is calling a very big dog a fluffball. {name} has a wagon and an idea.',
  lesson:
    'When everyone cheers for what you are carrying, the cheers aren’t all for you. Be proud of doing your job well.',
  artStyle:
    'Dry, deadpan ink-and-wash pictures with lots of white space, thin confident lines and flat muted washes: putty, sage, slate blue and soft brick, with the Great Starfruit Pie as the only glowing thing, a warm golden yellow that lights up whatever it is near. Characters are drawn with tiny dot eyes and very still poses, so every joke is in where the eyes are looking: the crowd’s dot eyes always point at the pie, never at Dunstan. Dunstan Plodkin: a grey donkey with a cream muzzle and a tall, perfectly combed chestnut fringe swept to one side, a small red saddle blanket. The pie: as wide as a cartwheel, golden crust with star-shaped starfruit slices, a faint glow. Granny Dorrit: a tiny round hedgehog baker with flour on her prickles, a white apron and a big pocket watch she holds up on every page. Gawkley: a small white goat kid with stubby horns and one black ear. Ponsonby: an enormous shaggy grey-and-white sheepdog, always knitting a very long green scarf. One plump grey pigeon is on nearly every page, bowing at whatever is in front of it. Crumbleton Square has a bakery with a sloping roof and a single lamppost; Lookout Hill rises behind it under a pale sky with one early star.',
  scenes: [
    'Dunstan the donkey standing very still, fringe perfectly combed, looking important.',
    'Granny Dorrit the hedgehog strapping the huge glowing Starfruit Pie onto Dunstan’s back, holding up her pocket watch.',
    'Crumbleton Square: everyone bowing, dot eyes all on the pie; a mouse holding his tummy; the pigeon bowing.',
    'Dunstan bowing back and flicking his fringe; every single eye in the crowd still fixed on the pie.',
    'Gawkley the goat kid on the bakery roof shouting down at huge Ponsonby, who keeps knitting a long green scarf.',
    'Dunstan mid-speech with one hoof raised; the crowd staring at the pie; Granny Dorrit holding up her watch.',
    'Dunstan waving at a lamppost; the pigeon bowing to the lamppost; a drip of pie juice landing on a content snail.',
    'Dunstan sitting in the middle of the square; the child glancing from the pie to a little red wagon by the bakery door.',
    'The child and Granny Dorrit lifting the pie into the red wagon behind Dunstan’s back while he talks on.',
    'The whole crowd, the mayor, the mouse and the bowing pigeon following the wagon away; Dunstan waving at an empty square.',
    'Gawkley climbing down beside enormous Ponsonby, looking tiny; then riding on Ponsonby’s back, scarf trailing.',
    'Dunstan alone in the empty square, ears turning pink, looking up the hill at the wagon.',
    'Halfway up Lookout Hill: a wagon wheel rolling away, the pie wobbling, Dunstan arriving to carry it, not stopping even for the pigeon.',
    'The Star Fair at dusk: the pie being cut, everyone cheering; Dunstan giving a small bow; the pigeon bowing back.',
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
      ask: 'What should {name} carry to the Star Fair: the napkins, or the shiny pie server?',
      options: [
        {
          icon: '🧻',
          label: 'The napkins',
          line: '{name} carries the napkins, neatly folded.',
        },
        {
          icon: '🥄',
          label: 'The pie server',
          line: '{name} carries the shiny pie server.',
        },
      ],
    },
    {
      afterPage: 8,
      ask: 'What should {name} try: a little test with the red wagon, or one polite “please” first?',
      options: [
        {
          icon: '🛒',
          label: 'The wagon test',
          line: '{name} fetches the little red wagon.',
        },
        {
          icon: '🙏',
          label: 'Say please first',
          line: '“Please, Dunstan?” says {name}. Dunstan begins part four.',
        },
      ],
    },
  ],
} satisfies StarterStory;
