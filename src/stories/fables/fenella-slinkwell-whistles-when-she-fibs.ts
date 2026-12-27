import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Ambleby. And {name}.',
  'Fenella. Whistle.',
  'Dark now.',
  'A lion. A book.',
  '“One helper.”',
  'Whisper. Whistle.',
  '“Shortcut.” Whistle.',
  'A hole. Ambleby.',
  '“Done.” Whistle.',
  'Lion looks.',
  '“You hold it.”',
  'Suitcase. Rope!',
  'Pull, {name}! Out.',
  'Page one. Page two.',
  '“Sorry.” No whistle.',
  'Slow voice. Snore.',
  'Goodnight, {name}.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'This is Ambleby. He’s a donkey. He always carries a little suitcase, just in case. This is {name}.',
  'This is Fenella. She’s a fox. When she tells a fib, she whistles. “I never fib,” she says. Whistle!',
  'They’re all walking to the Moon Fair. It’s a long way. Now it’s getting dark.',
  'They meet a lion in slippers. His name is Eustace. He can’t sleep, so he’s reading a very long book.',
  '“It’s too dark to read,” says Eustace. “One of you has to stay and hold my lamp all night.”',
  'Fenella doesn’t want to stay. “Take the donkey,” she whispers to the lion. “I’ll help you catch him. Then let me go.”',
  '“Come this way, Ambleby,” says Fenella. “It’s faster!” Whistle! That’s a fib. But Ambleby thinks she’s his friend.',
  'There’s a big hole full of leaves. Plop! Ambleby falls in. Fenella knew it was there!',
  '“There’s your donkey,” Fenella tells the lion. “He’d love to stay. I’ll go now.” Whistle!',
  'Eustace looks at the donkey. Then he looks at the fox. He looks at her for a long time.',
  '“You played a mean trick on your friend,” says Eustace. “So YOU can hold the lamp.”',
  '{name} opens Ambleby’s little suitcase. There’s a rope in it! He packed it just in case.',
  '{name} pulls the rope, and Ambleby climbs out. He doesn’t shout. He just looks at Fenella.',
  'Fenella holds the lamp. The lion reads page one. He reads page two. It’s so long! Fenella yawns.',
  '“I’m sorry, Ambleby,” says Fenella. {name} listens. There’s no whistle! So it’s true. She’s really sorry.',
  'Ambleby reads the book to the lion. His voice is slow and sleepy. Soon Eustace is asleep! Zzz.',
  'Now the lamp goes out, and they can all rest. Goodnight, Ambleby. Goodnight, Fenella. Goodnight, {name}.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'This is Ambleby Hayhoot. He is a donkey. He carries a small suitcase, just in case. This is {name}.',
  'This is Fenella Slinkwell. She is a fox. When she fibs, she whistles. “I never fib,” she says. Whistle.',
  'They are walking across Mossmoor to the Moon Fair. The sun goes down. It is getting dark.',
  'This is Eustace Snoreheart. He is a lion. He is wearing slippers. He cannot sleep. His book is very long.',
  '“I need a helper to hold my lantern while I read,” says Eustace. “All night. One of you.”',
  'Fenella whispers in the lion’s ear. “Take the donkey. I’ll bring him to you. Then let me go.” Whistle.',
  '“Ambleby,” says Fenella sweetly. “This way. I know a shortcut.” Whistle. Ambleby follows. He trusts his friends.',
  'There is a hole in the path, full of soft leaves. Fenella steps round it. Ambleby is now in it.',
  '“There,” Fenella tells the lion. “One donkey, ready to hold your lantern. I’ll be going now.” Whistle.',
  'Eustace looks at the donkey in the hole. Then he looks at the fox. For a long time.',
  '“You gave away your friend,” says Eustace. “So you would give me away too. You hold the lantern.”',
  '{name} opens Ambleby’s suitcase. Inside is a rope. Just in case. Ambleby nods. He knew it.',
  '{name} pulls. Ambleby climbs out, covered in leaves. He does not shout. He just looks at Fenella.',
  'Fenella holds the lantern. Eustace reads. Page one. Page two. Page three. Fenella yawns. Many pages to go.',
  '“Ambleby, I’m sorry,” says Fenella quietly. “That was a rotten trick.” {name} listens. No whistle. She means it.',
  'Ambleby takes the book. “Chapter one. The weather,” he reads, slow and flat. Eustace snores by page four.',
  'The lantern goes out. Ambleby closes his suitcase. Just in case. Goodnight, Fenella. Goodnight, {name}.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'This is Ambleby Hayhoot. He is a donkey. He carries a small brown suitcase everywhere, just in case. This is {name}. {name} is walking with Ambleby to the Moon Fair.',
  'This is Fenella Slinkwell. She is a fox. She is walking with them too. When Fenella fibs, she whistles. She cannot help it. “I never fib,” says Fenella. Whistle.',
  'They walk across Mossmoor. The path is long. The sun goes down. The stars come out. The Moon Fair is still a long way off. It is getting quite dark.',
  'This is Eustace Snoreheart. He is a lion. He is very big. He is wearing slippers. He cannot sleep. He has a very long book. It has nine hundred pages.',
  '“I need a helper,” says Eustace. “To hold my lantern while I read. All night. One of you will do.” Ambleby’s ears go down. Fenella’s ears go up.',
  'Fenella tiptoes over and whispers in the lion’s ear. “Take the donkey. He is very good at holding things. I’ll bring him to you. Then you let me go home.” Whistle.',
  '“Ambleby,” says Fenella, sweetly. “This way. I know a shortcut to the fair.” Whistle. Ambleby follows her. Ambleby trusts his friends. {name} has heard the whistle.',
  'There is a hole in the path. It is deep and full of soft leaves. Fenella steps round it. Ambleby does not. Ambleby is now in the hole. His suitcase is on his head.',
  'Fenella dusts off her paws. “There you are,” she says to the lion. “One donkey, ready to hold your lantern. You’re welcome. I’ll be going now.” Whistle.',
  'Eustace looks at the donkey in the hole. Then he looks at the fox. He looks at the fox for a long time. Nobody says anything. An owl says something. Hoo.',
  '“You gave away your friend to get out of a job,” says Eustace. “So you would give me away too. You will hold the lantern.” Fenella stops whistling.',
  '{name} kneels at the edge of the hole and opens Ambleby’s suitcase. Inside is a rope. Just in case. Ambleby nods. He always knew it would come in handy.',
  '{name} pulls, and Ambleby climbs, and out comes Ambleby, covered in leaves. He does not shout at Fenella. He just looks at her. That is worse.',
  'Fenella holds the lantern. Eustace reads. Page one. Page two. Page three. Fenella yawns. There are eight hundred and ninety-seven pages to go.',
  '“Ambleby,” says Fenella, very quietly. “I’m sorry. That was a rotten trick to play on a friend.” {name} listens carefully. There is no whistle. She means it.',
  'Ambleby takes the book. “I will read,” he says, in his slow, flat donkey voice. “Chapter one. The weather.” Eustace is snoring by page four. So is the owl.',
  'The lantern goes out. Ambleby closes his suitcase. Just in case. Goodnight, Fenella. Goodnight, Eustace. Goodnight, Ambleby. Goodnight, {name}.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'This is Ambleby Hayhoot. He is a donkey. He carries a small brown suitcase everywhere, just in case. Nobody knows what is in it. This is {name}. {name} is walking with Ambleby to the Moon Fair.',
  'This is Fenella Slinkwell. She is a fox with a very fluffy tail. She is walking with them too. When Fenella fibs, she whistles. She cannot help it. “I never fib,” says Fenella. Whistle.',
  'They walk across Mossmoor. The path is long. The sun goes down. The stars come out, one, then two, then lots. The Moon Fair is still a long way off. It is getting quite dark.',
  'This is Eustace Snoreheart. He is a lion. He is very big. He is wearing fluffy slippers. He cannot sleep. He has a very long book under his arm. It has nine hundred pages. He has read none of them.',
  '“I need a helper,” says Eustace. “To hold my lantern while I read. All night long. One of you will do.” Ambleby’s ears go down. Fenella’s ears go up. Then they go sideways.',
  'Fenella tiptoes over and whispers in the lion’s ear. “Take the donkey. He is very good at holding things. I’ll bring him to you myself. Then you let me go home to bed.” Whistle.',
  '“Ambleby,” says Fenella, sweetly. “This way. I know a shortcut to the fair.” Whistle. Ambleby follows her. Ambleby trusts his friends. {name} has heard the whistle, and frowns.',
  'There is a hole in the path. It is deep and full of soft, crunchy leaves. Fenella steps neatly round it. Ambleby does not. Ambleby is now in the hole. His suitcase is on his head.',
  'Fenella dusts off her paws. “There you are,” she says to the lion. “One donkey, ready to hold your lantern. You’re very welcome. I’ll be going now. Goodnight.” Whistle.',
  'Eustace looks at the donkey in the hole. Then he looks at the fox. He looks at the fox for a long, long time. Nobody says anything. An owl says something. Hoo. Nobody answers the owl.',
  '“You gave away your friend to get out of a job,” says Eustace slowly. “So one day you would give me away too. You will hold the lantern.” Fenella stops whistling. Completely.',
  '{name} kneels at the edge of the hole and opens Ambleby’s suitcase. Inside is a rope, neatly coiled. Just in case. Ambleby nods. He always knew it would come in handy one day.',
  '{name} pulls, and Ambleby climbs, and out comes Ambleby, covered in leaves from ears to tail. He does not shout at Fenella. He just looks at her. That is much worse.',
  'Fenella holds the lantern. Eustace reads. Page one. Page two. Page three. Fenella’s arm gets tired. Fenella yawns. There are eight hundred and ninety-seven pages to go.',
  '“Ambleby,” says Fenella, very quietly. “I’m sorry. That was a rotten trick to play on a friend. I won’t do it again.” {name} listens very carefully. There is no whistle. She means it.',
  'Ambleby takes the book. “I will read,” he says, in his slow, flat donkey voice. “Chapter one. The weather. It was cloudy.” Eustace is snoring by page four. So is the owl.',
  'The lantern goes out. The stars stay on. Ambleby closes his suitcase. Just in case. Goodnight, Fenella. Goodnight, Eustace. Goodnight, Ambleby. Goodnight, {name}.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'This is Ambleby Hayhoot. He is a donkey. He carries a small brown suitcase everywhere, just in case. Nobody knows what is in it. Nobody has asked. This is {name}. {name} is walking with Ambleby to the Moon Fair tonight.',
  'This is Fenella Slinkwell. She is a fox with a very fluffy tail and very shiny shoes. She is walking with them too. When Fenella fibs, she whistles. She cannot help it. “I never, ever fib,” says Fenella. Whistle.',
  'They walk across Mossmoor. The path is long and bumpy. The sun goes down. The stars come out, one, then two, then far too many to count. The Moon Fair is still a long way off. It is getting quite dark.',
  'This is Eustace Snoreheart. He is a lion. He is very big. He is wearing fluffy slippers. He cannot sleep, and has not slept for a week. He has a very long book under his arm. It has nine hundred pages. He has read none of them.',
  '“I need a helper,” says Eustace, with a yawn as wide as a door. “To hold my lantern while I read. All night long. One of you will do.” Ambleby’s ears go down. Fenella’s ears go up. Then they go sideways.',
  'Fenella tiptoes over and whispers in the lion’s ear. “Take the donkey. He is very good at holding things, and very patient. I’ll bring him to you myself. Then you let me go home to bed.” Whistle.',
  '“Ambleby,” says Fenella, sweetly. “This way. I know a lovely shortcut to the fair.” Whistle. Ambleby follows her. Ambleby trusts his friends. He always has. {name} has heard the whistle, and frowns.',
  'There is a hole in the path. It is deep and soft and full of crunchy autumn leaves. Fenella steps neatly round it. Ambleby does not. Ambleby is now in the hole. His suitcase is on his head. It is still closed.',
  'Fenella dusts off her paws. “There you are,” she says to the lion. “One donkey, ready and waiting to hold your lantern. You’re very welcome. I’ll be going now. Goodnight, sleep tight.” Whistle.',
  'Eustace looks at the donkey in the hole. Then he looks at the fox. He looks at the fox for a long, long, long time. Nobody says anything. An owl says something. Hoo. Nobody answers the owl.',
  '“You gave away your own friend to get out of a job,” says Eustace slowly. “So one day you would give me away too. I could never trust you. You will hold the lantern.” Fenella stops whistling. Completely.',
  '{name} kneels at the edge of the hole and opens Ambleby’s suitcase. Inside is a rope, neatly coiled and tied with a bow. Just in case. Ambleby nods. He always knew it would come in handy one day.',
  '{name} pulls, and Ambleby climbs, and pulls, and climbs, and out comes Ambleby, covered in leaves from ears to tail. He does not shout at Fenella. He just looks at her. That is much, much worse.',
  'Fenella holds the lantern. Eustace reads. Page one. Page two. Page three. Fenella’s arm gets tired. Fenella swaps arms. Fenella yawns. There are eight hundred and ninety-seven pages to go.',
  '“Ambleby,” says Fenella, very quietly. “I’m sorry. That was a rotten trick to play on a friend. I won’t ever do it again.” {name} listens very, very carefully. There is no whistle. Not even a small one. She means it.',
  'Ambleby takes the book. “I will read,” he says, in his slow, flat, very sensible donkey voice. “Chapter one. The weather. It was cloudy. Then it was less cloudy.” Eustace is snoring by page four. So is the owl.',
  'The lantern goes out. The stars stay on. Ambleby closes his suitcase. Just in case. Fenella curls her fluffy tail round her nose. Goodnight, Fenella. Goodnight, Eustace. Goodnight, Ambleby. Goodnight, {name}.',
];

export default {
  id: 'fenella-slinkwell-whistles-when-she-fibs',
  title: 'Fenella Slinkwell Whistles When She Fibs',
  mood: 'bedtime',
  genre: 'fablesTogether',
  voice: 'deadpan',
  touches: ['grumpy-heart', 'slow-down'],
  source: { tale: 'The Ass, the Fox, and the Lion', origin: 'Aesop’s Fables (Townsend no. 21)' },
  blurb:
    'A sleepless lion needs a lantern-holder, and Fenella the fox knows just the donkey. Unfortunately for Fenella, she whistles when she fibs, and {name} is listening.',
  lesson: 'Never trade away a friend: someone who tricks a friend for you would trick you too.',
  artStyle:
    'Quiet pencil-and-grey-wash drawings with flat spot colours, lots of empty space and small, still figures, in moor green, dusk lilac, lantern orange and soft charcoal, getting darker page by page; the joke is often in a raised eyebrow or a sideways glance, drawn very simply. Mossmoor is a wide, bumpy moor with one winding path, a few crooked trees and, far off, the tiny lights of the Moon Fair. Ambleby Hayhoot is a small grey donkey with long ears, a pale nose and a calm, patient face, always carrying a small brown leather suitcase with a brass clasp. Fenella Slinkwell is a slim orange fox with a huge fluffy tail and shiny black shoes; every time she fibs, a small curly whistle line comes out of her mouth. Eustace Snoreheart is a very big, tired, tawny lion with heavy-lidded eyes, fluffy blue slippers and a thick green book with nine hundred pages. A round little owl watches from a crooked tree. The child walks beside Ambleby.',
  scenes: [
    'The child and Ambleby the donkey with his small brown suitcase on the path across Mossmoor.',
    'Fenella the fox with her fluffy tail and shiny shoes, a little whistle line curling from her mouth.',
    'The three walking along the winding path as the sun sets and the stars come out; the Moon Fair lights far off.',
    'Eustace the huge lion in fluffy slippers, holding a very thick book, with a sleepy, grumpy face.',
    'Eustace holding up a lantern; Ambleby’s ears drooping and Fenella’s ears pricking up.',
    'Fenella whispering into the lion’s ear, a whistle line curling out; the lion’s face unchanged.',
    'Fenella leading Ambleby down a side path; the child behind, frowning at the whistle line.',
    'A deep hole of leaves: only Ambleby’s ears and the suitcase on his head showing; Fenella stepping neatly round.',
    'Fenella dusting off her paws, presenting the hole to the lion like a waiter.',
    'Eustace staring at Fenella; one raised eyebrow; the owl in the crooked tree saying hoo.',
    'Eustace handing the lantern to Fenella, whose whistle line has vanished.',
    'The child kneeling by the hole, opening the suitcase to find a coiled rope tied with a bow.',
    'The child pulling the rope; Ambleby climbing out covered in leaves, giving Fenella a long look.',
    'Fenella holding up the lantern, swapping arms, yawning; Eustace reading page three of nine hundred.',
    'Fenella saying sorry to Ambleby, no whistle line at all; the child listening closely.',
    'Ambleby reading the big book aloud in the lantern light; Eustace and the owl fast asleep and snoring.',
    'Night on Mossmoor: the lantern out, the stars on, Ambleby closing his suitcase, Fenella curled up in her tail.',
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
      ask: 'It is getting dark. What should {name} look for: the first star, or the lights of the Moon Fair?',
      options: [
        {
          icon: '⭐',
          label: 'The first star',
          line: '{name} spots the first star. Then something else.',
        },
        {
          icon: '🎡',
          label: 'The fair lights',
          line: '{name} looks for the fair lights. Then spots something else.',
        },
      ],
    },
    {
      afterPage: 12,
      ask: 'What else is in Ambleby’s suitcase, just in case? Should {name} find a pillow, or a flask of cocoa?',
      options: [
        { icon: '🛏️', label: 'A pillow', line: '{name} also finds a pillow. Just in case.' },
        {
          icon: '☕',
          label: 'A flask of cocoa',
          line: '{name} also finds a flask of cocoa. Just in case.',
        },
      ],
    },
  ],
} satisfies StarterStory;
