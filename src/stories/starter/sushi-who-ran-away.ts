import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Round and round!',
  'Bow, bow, Niko.',
  'Run, run, Niko!',
  'Bow! Bow! Bow!',
  '“Good afternoon, lantern!”',
  'Pink petals. Wheee!',
  '“After you!”',
  '“Mount Fuji, please!”',
  '{name} says, “Sit here.”',
  'Ohhh! Mount Fuji!',
  'Niko gets a flag.',
  'Wave, Niko, wave!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'In a sushi shop in Japan, plates go round and round. Sushi is rice with fish on top. “Welcome!” calls the chef. “Come sit down!”',
  'On a blue plate is a sushi named Niko. He’s so polite! He bows to everything he sees. A bow is how you say hello in Japan.',
  'Then Niko hops off his plate and runs out the door! “Run, run, as fast as rice! You can’t catch me! I’m not nice!”',
  '{name} and Lumi run after him! At a big, busy street, Niko stops to bow. So everyone bows back to him! Now {name} is very close.',
  'Niko hides under a big red lantern. But he can’t help it. He has to bow to the lantern! So {name} sees him. Found you!',
  'Off he runs again! Pink petals fall from the trees in the park. Niko slides on them. Whee! It’s so slippery, it’s like ice!',
  'Niko jumps on a very fast train. But he’s so polite that he holds the door! “After you!” So {name}, Lumi and the chef get on too.',
  '“Why did you run away?” asks {name}. “I want to see the big mountain!” says Niko. “It’s called Mount Fuji. I only see it on a poster.”',
  '“Then you don’t have to run,” says {name}. “Sit and look out of the window. The train goes right past the mountain!”',
  'And there it is! Mount Fuji is so big, with white snow on top. “Ohhh!” says Niko. He gives it his very best bow.',
  'They all go back to the shop. “You’re good at saying hello,” says the chef. “I have a job for you!” He gives Niko a tiny flag.',
  'Now Niko rides around the shop all day long. He bows and waves to everyone who comes in. “Hello and welcome! Isn’t this nice?”',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'In a Tokyo sushi shop, cozy and bright, the plates ride a belt from the left to the right. “Irasshaimase!” calls the chef. “Welcome!”',
  'On a blue plate rides Niko the nigiri, so nice. He bows to the soy sauce. He bows to the rice. He bows to a poster of Mount Fuji.',
  'Then Niko hops off! “Run, run, as fast as rice! I’m Niko the nigiri, and I’m not nice!” He bows to the doormat. “Sorry!”',
  'At the giant crossing, Niko bows to a boot. “Pardon me!” The boot bows back. Soon the whole crossing is bowing, and {name} and Lumi catch up!',
  'Niko hides under a temple lantern, giant and red. But he can’t help it. He just has to bow. “Good afternoon, lantern!” And that’s how {name} spots him. Found you!',
  'Pink petals tumble all over the park. Niko slides through on his tummy. “Run, run, as fast as rice! I’m Niko, and I’m not nice!”',
  'He hops onto the bullet train, then holds the door wide. “After you, after you!” So the chef, the cat, the bento box, {name} and Lumi climb inside.',
  '“Why are you running?” asks {name}. Niko’s rice wobbles. “I’m not nice… I mean, I’m VERY nice! I just want to see Mount Fuji!”',
  '“Then you don’t have to run,” says {name}. “Just sit by the window. A mountain will wait.” The train hums past rice fields.',
  'And there it stands in a hat of snow: Mount Fuji! Niko whispers, “Ohhh,” and gives it the deepest bow of his life.',
  'Back home, Chef Tanabe smiles. “You bow to everyone. You’re so good at saying welcome! I have a job for you. Meet our new tour guide, Niko-san!”',
  'Now Niko rides the belt all day and waves a tiny flag at everyone who comes in. “Ride, ride, as slow as rice! Hello and welcome! Isn’t this nice?”',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'In a Tokyo sushi shop, cozy and bright, the plates ride a belt from the left to the right. “Irasshaimase!” calls Chef Tanabe. It means “Welcome!” {name} and Lumi spin on their stools.',
  'On a little blue plate rides Niko, so nice, a stripe of pink salmon on a pillow of rice. He bows to the soy sauce. He bows to the tea. He bows to a poster of Mount Fuji, as blue as can be.',
  'Then he hops off the belt and he’s out of the door! “Run, run, as fast as rice! I’m Niko the nigiri, and I’m not nice!” Then he stops to bow to the doormat. “So sorry!”',
  'Beep! At the giant crossing, the lights turn green, and hundreds of feet walk every which way. Niko bows to a boot. “Pardon me!” The boot bows back. Soon the WHOLE crossing is bowing, and {name} catches up!',
  'Under a temple gate hangs a lantern so red, as big as a car, right over his head. Niko hides underneath. But he can’t help it: he bows. “Good afternoon, lantern!” Found you!',
  'Pink petals tumble all over the park, where families picnic on blue blankets. Niko slides through on his tummy. “Excuse me, so sorry!” he calls to each tree. “Run, run, as fast as rice! I’m Niko, and I’m not nice!”',
  'At the station, the bullet train waits with its long, pointy nose. Niko hops on, then holds the door wide. “After you, after you!” So the chef, the waving cat, the bento box, {name} and Lumi all climb inside.',
  '“Niko,” says {name} kindly, “why are you running?” Niko’s rice wobbles. “I’m not nice… I mean, I’m VERY nice! I just want to see Mount Fuji, for real, just once.”',
  '“Then you don’t have to run,” says {name}. “Just sit by the window. A mountain will wait.” So they sit in a row, and the train hums along, past rice fields and rooftops, like a long humming song.',
  'And there, in a hat of snow, it stands: Mount Fuji, so big it fills every window. Niko whispers, “Ohhh,” and gives it the deepest bow of his life. Even the waving cat stops waving.',
  'Back in Tokyo, Chef Tanabe has a plan. “You bow to everyone. You say hello to everyone. You know every street!” He gives Niko a tiny paper flag. “Meet our new tour guide, Niko-san!”',
  'Now round and around on the belt Niko glides, the politest guide who ever gave rides. “Ride, ride, as slow as rice! Hello and welcome! Isn’t this nice?” And the waving cat waves back.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'In a Tokyo sushi shop, cozy and bright, the plates ride a belt from the left to the right, round and around past each stool. “Irasshaimase!” calls Chef Tanabe. It means “Welcome!” {name} and Lumi spin on their stools, watching.',
  'On a little blue plate rides Niko, so nice, a stripe of pink salmon on a pillow of rice. He bows to the soy sauce. He bows to the tea. He bows to a poster of Mount Fuji, as blue as can be. “Excuse me,” says Niko, “I think that I might…”',
  '…hop off the belt! And he’s out of the door! “Run, run, as fast as rice! I’m Niko the nigiri, and I’m not nice!” Then he stops to bow to the doormat. “So sorry!” Behind him come the chef, the waving cat and the bento box.',
  'Beep! At the giant crossing, the lights blink to green, and more feet go walking than you’ve ever seen. Niko bows to a boot. “Pardon me!” Then a shoe. And everyone, kindly, bows back to him too! Soon the WHOLE crossing is bowing, and {name} catches up!',
  'Under a temple gate hangs a lantern so red, as big as a car, right up over his head. Niko hides underneath it, as still as a stone. But he can’t help it: he bows. “Good afternoon, lantern!” Found you! Everyone lines up behind.',
  'Pink petals tumble all over the park, where families picnic on blue blankets till dark. Niko slides through on his tummy, wheee! “Excuse me, so sorry!” he calls to each tree. “Run, run, as fast as rice! I’m Niko, and I’m not nice!”',
  'At the station, the bullet train waits, white and sleek, with a long pointy nose like a duck’s bill or beak. Niko hops on, but holds the door wide: “After you, after you!” So the chef, the cat, the bento box, {name} and Lumi climb inside.',
  '“Niko,” says {name} kindly, “why are you running away?” Niko’s rice wobbles. “I’m not nice… I mean, I’m VERY nice! I just want to see Mount Fuji, just once, for real. Not a poster with a soy sauce stain.”',
  '“Then you don’t have to run,” says {name}. “Just sit by the window. A mountain will wait.” So they sit in a row, and the train hums along, past rice fields and rooftops, like a long humming song. Chef Tanabe catches his breath.',
  'And there, in a hat of snow, it stands: Mount Fuji, so big it fills every window. Niko whispers, “Ohhh.” Everyone whispers, “Ohhh.” Then Niko gives the mountain the slowest, deepest bow of his life. Even the waving cat stops waving.',
  'Back in Tokyo, Chef Tanabe has a plan. “You bow to everyone. You say hello to everyone. And now you know every street in town!” He gives Niko a tiny paper flag on a toothpick. “Meet our new tour guide, Niko-san!”',
  'Now round and around on the belt Niko glides, the politest guide who ever gave rides. “Ride, ride, as slow as rice! Hello and welcome! Isn’t this nice?” His plate has its very own name card: “Niko-san, Guide.” And the waving cat waves back.',
];

/** Ages 8-9 challenging. */
const step6: PageTexts = [
  'In a Tokyo sushi shop, cozy and bright, the little plates ride a belt from the left to the right, round and around past each stool and each guest. “Irasshaimase!” calls Chef Tanabe. It means “Welcome!” in Japanese. {name} and Lumi spin on their stools, watching the plates go by.',
  'On a little blue plate rides Niko, so nice, a stripe of pink salmon on a pillow of rice. He bows to the soy sauce. He bows to the tea. He bows to a poster of Mount Fuji, the tallest mountain in Japan, as blue as can be. “Excuse me,” says Niko, “I think that I might…”',
  '…hop off the belt! And he’s out of the door! “Run, run, as fast as rice! I’m Niko the nigiri, and I’m not nice!” Then he stops to bow to the doormat. “So sorry! Excuse me!” Behind him come the chef, the waving lucky cat from the counter and a clattering bento box.',
  'Beep! At the giant crossing, the lights blink to green, and more feet go walking than you’ve ever seen, every which way at once. Niko bows to a boot. “Pardon me!” Then a shoe. And everyone, kindly, bows back to him too! Soon the WHOLE crossing is bowing, and {name} catches up!',
  'Under a temple gate hangs a paper lantern so red, as big as a car, right up over his head. Niko hides underneath it, as still as a stone, as quiet as a pebble. But he can’t help it: he bows. “Good afternoon, lantern!” Found you! The chef, the cat, the box, {name} and Lumi line up behind.',
  'Pink petals tumble all over the park, where families picnic on blue blankets till dark, the way people in Japan do every spring to enjoy the blossoms. Niko slides through on his tummy, wheee! “Excuse me, so sorry!” he calls to each tree. “Run, run, as fast as rice! I’m Niko, and I’m not nice!”',
  'At the station, the bullet train waits, white and sleek, with a long pointy nose like a duck’s bill or beak, ready to zoom faster than any car. Niko hops on, but holds the door wide: “After you, after you!” So the chef, the cat, the bento box, {name} and Lumi climb inside.',
  '“Niko,” says {name} kindly, kneeling down, “why are you running away?” Niko’s rice wobbles. “I’m not nice… I mean, I’m VERY nice! I just want to see Mount Fuji, just once, for real. Not a poster with a soy sauce stain right on the top.”',
  '“Then you don’t have to run,” says {name}. “Just sit by the window. A mountain will wait.” So they sit in a row, and the train hums along, past rice fields and rooftops, like a long humming song. Chef Tanabe catches his breath, and the bento box takes a little nap.',
  'And there, in a hat of snow, it stands: Mount Fuji, so big and so blue it fills every window. Niko whispers, “Ohhh.” Everyone on the train whispers, “Ohhh.” Then Niko gives the mountain the slowest, deepest bow of his whole life. Even the waving cat stops waving, for one whole second.',
  'Back in Tokyo, Chef Tanabe has a plan. “You bow to everyone. You say hello to everyone. You held the train door for the very people chasing you. And now you know every street in town!” He gives Niko a tiny paper flag on a toothpick. “Meet our new tour guide, Niko-san!”',
  'Now round and around on the belt Niko glides, the politest guide who ever gave rides. “Ride, ride, as slow as rice! Hello and welcome! Isn’t this nice?” His plate has its very own name card: “Niko-san, Guide.” The waving cat waves back, and the old poster of Mount Fuji gets a brand-new frame.',
];

export default {
  id: 'sushi-who-ran-away',
  title: 'The Sushi Who Ran Away',
  mood: 'daytime',
  genre: 'cultures',
  voice: 'rhyme-chant',
  touches: ['silly-food', 'shout-along'],
  blurb:
    'Niko the salmon nigiri is the politest piece of sushi in Tokyo, so when he runs away from the sushi belt, he keeps stopping to bow. {name} and Lumi chase him across the giant crossing and onto a bullet train. Why is he running? He only wants to see Mount Fuji!',
  lesson: 'When someone runs off, kindly asking “why?” can help more than chasing.',
  artStyle:
    'Bright, bouncy gouache with crisp ink outlines and flat blocks of color, like a lively printed picture book: a cozy wooden sushi counter with a moving belt of colored plates, a busy crossing seen from above with a flower field of umbrellas, a temple gate with a giant red paper lantern, cherry trees in pale pink, a sleek white bullet train, and a soft blue Mount Fuji with a snow cap. Niko is a small salmon nigiri with an orange striped top, a white rice body, tiny stick legs and round black eyes. Chef Tanabe has a white cap and a blue apron; the waving lucky cat is white with a red collar and one raised paw; the bento box is red lacquer with little chopstick legs. Lumi is a small orange fox with a white-tipped tail. Fast, funny and warm, never scary.',
  scenes: [
    'A Tokyo sushi counter with colored plates riding a belt; Chef Tanabe calling welcome.',
    'Niko on a blue plate, gazing up at a poster of Mount Fuji.',
    'Niko leaping off the belt and out the sliding door, chef and lucky cat behind.',
    'A giant crossing from above, the whole crowd bowing to tiny Niko.',
    'Niko bowing to a huge red lantern at a temple gate; the chasers in a line.',
    'Niko sliding on his tummy through falling cherry petals in a picnic park.',
    'Niko holding the bullet train door open for his chasers.',
    '{name} kneeling to ask Niko why, Niko wobbling.',
    'Everyone sitting in a row by the train window, rice fields rushing past.',
    'Snow-capped Mount Fuji in the window; every face pressed to the glass.',
    'Chef Tanabe bowing and giving Niko a tiny paper flag.',
    'Niko riding the belt, waving the flag; the lucky cat waving back.',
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
      ask: 'Which way should {name} run after Niko?',
      options: [
        {
          icon: '🍜',
          label: 'Past the noodle shop',
          line: '{name} runs past the noodle shop. Slurp, steam, hurry!',
        },
        {
          icon: '🤖',
          label: 'Past the toy shop',
          line: '{name} runs past the toy shop. Beep, buzz, hurry!',
        },
      ],
    },
    {
      afterPage: 8,
      ask: 'Where should Niko sit on the train, {name}?',
      options: [
        {
          icon: '🪟',
          label: 'On the window ledge',
          line: 'Niko sits on the window ledge, nose to the glass.',
        },
        {
          icon: '🦊',
          label: 'On top of Lumi',
          line: 'Niko sits on top of Lumi, the tallest seat on the train.',
        },
      ],
    },
  ],
} satisfies StarterStory;
