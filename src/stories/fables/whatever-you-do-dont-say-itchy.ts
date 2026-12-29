import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Hi, {name}! Down here!',
  'This is Humbert. My bus!',
  'He works. I nibble. Ha!',
  'Never say ITCHY!',
  'You SAID it! Hide!',
  'Why does she love him?',
  'She calls me a pest!',
  'Shake the book! Harder!',
  'A present! Achoo!',
  'Nibble. “ITCHY!” Bubbles!',
  'Up high… uh-oh.',
  'Not my problem. Is it?',
  'Three, two, one… BOING!',
  'The pebble! Pop!',
  'Say it: hero!',
  'My own little house!',
  'Okay. Say it now!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Hello, {name}! Down here! No, smaller. There! I’m Twitchly. I’m a flea. I’m a tiny bug who jumps!',
  'This is Humbert. He’s a very big ox. I live in the hair on his tail! He takes me everywhere, like a bus.',
  'Humbert works on the farm all day long. I don’t work. I just ride, and I bite him a little. Ha!',
  'Now, there’s one rule. NEVER say the word “itchy”! If you do, the farmer comes with a big comb to get me. Promise?',
  '“Did somebody say ITCHY?” You said it, didn’t you? Now the farmer is coming! Her name is Dilys. HIDE!',
  'Phew! She didn’t see me. Now look. She brushes Humbert, and she gives him apples. Why is she so nice to HIM?',
  '“I help her, and she helps me,” says Humbert. “But you just bite her!” Well, yes. I do.',
  'I want Humbert to stop working and play. Shake the book, {name}! …No. He’s still working.',
  'I’ll give Dilys a present! It’s a crumb. But it’s so small that she can’t see it. ACHOO! She sneezes me away!',
  'Now I’m mad, so I bite her. “ITCHY!” she yells. So everyone has to have a bath! Look at all the bubbles!',
  'From up here, I can see Humbert’s foot. There’s a little stone stuck in it! It hurts him to walk.',
  'I don’t have to help. I’m just a flea! …Do I? Don’t look at me like that, {name}. Okay. OKAY!',
  'I’m tiny, but I can jump! Count for me, {name}. Three, two, one… BOING! I land on Dilys’s nose!',
  'She looks at me. I hop down to Humbert’s foot, so she looks there too. She sees the stone! Pop! She takes it out.',
  '“Did a FLEA just help?” asks Dilys. Yes, I did! Say it with me, {name}. “Twitchly is a HERO!”',
  'Now I have a job. I look for stones in feet! And I have my own little house. It’s made from a nut!',
  'It’s nice to help. I don’t bite now! So you can say the word, {name}. Go on! “ITCHY!”',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Hello, {name}! Down here. No, smaller. SMALLER. There! I’m Twitchly Hopperton, champion flea jumper. Squint if you need to.',
  'This is Humbert, the biggest ox on Turnip Top Farm. I live in the tuft of his tail. He’s my bus. “Moo,” says the bus.',
  'Humbert pulls the plough ALL day, counting every row. I just ride along and nibble. Ha! Who’s cleverer? Point at me.',
  'Now, one important rule. NEVER say the word “itchy” out loud. If you do, Farmer Dilys comes with the Big Blue Comb. Promise?',
  '“Did somebody say ITCHY?” You said it, didn’t you, {name}? Here comes Farmer Dilys with the comb! HIDE!',
  'Phew. Now look. Farmer Dilys brushes Humbert, scratches his ears and brings him apples. She calls him “my treasure.” Why HIM?',
  '“I help her, and she helps me,” says Humbert. And me? She calls me “that pest.” Rude! “Well, you do nibble her,” says Humbert.',
  'Fine. Shake the book, {name}, so Humbert stops working and plays with me. Harder! …Nothing. He’s still counting rows.',
  'New plan. I give Farmer Dilys a present: a crumb wrapped in a leaf. She can’t even see it. Then she sneezes me away. ACHOO!',
  'So I nibble her ankle. “ITCHY!” shouts Farmer Dilys. Bath day! Big bubbly baths for the dog, the cat AND the ox!',
  'From up high, I see something. Humbert is limping. There’s a pebble stuck in his hoof, and he’s too polite to say so.',
  'This is not my problem. I’m a flea. …Is it my problem? Don’t look at me like that, {name}. Okay. OKAY.',
  'I’m tiny, but I’m a champion jumper. Count me down, {name}: three, two, one… BOING! I land right on Farmer Dilys’s nose.',
  'She goes cross-eyed. I hop down, down, down to Humbert’s hoof, and her eyes follow me. She sees the pebble. Pop! Out it comes.',
  '“Did a FLEA just help?” says Farmer Dilys. Humbert sighs happily. Say it, {name}. Say, “Twitchly is a hero.” Louder!',
  'I get a job: Official Pebble Spotter. And a walnut-shell house on the gatepost. The sign says: NO NIBBLING. LOTS OF JUMPING.',
  'Helping feels much better than being shooed. Okay, {name}. You can say the word now. Go on. “ITCHY!” “Not today!” calls Farmer Dilys.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Hello, {name}! Down here. No, smaller. SMALLER. There! I’m Twitchly Hopperton, champion flea jumper of the whole farm. That shiny thing is my medal. Squint if you need to.',
  'This big fellow is Humbert, the biggest ox on Turnip Top Farm. I live in the tuft at the end of his tail. He’s my bus. “Moo,” says the bus. “Good morning, Twitchly.”',
  'Humbert pulls the plough ALL day, counting every row out loud. “Forty-one… forty-two…” I just ride along and nibble. Ha! Who’s cleverer, him or me? Point at me. Go on.',
  'Now, one very important rule. NEVER say the word “itchy” out loud. If anybody says it, Farmer Dilys comes running with the Big Blue Comb. Promise me. Properly.',
  '“Did somebody say ITCHY?” You said it, didn’t you, {name}? I KNEW it. Here comes Farmer Dilys with the comb! HIDE! I dive deep into Humbert’s tail tuft.',
  'Phew. Now look at this. Farmer Dilys brushes Humbert, scratches behind his ears and brings him apples. She calls him “my treasure.” Why HIM? He just works and works.',
  '“I help her, and she helps me,” says Humbert. And me? She calls me “that pest.” Rude! “Well,” says Humbert gently, “you do nibble her, Twitchly.” “Only a little!”',
  'Fine. Shake the book, {name}, so Humbert stops working and plays with me. Shake it! Harder! …Nothing. “Forty-three… forty-four…” You are not shaking properly.',
  'New plan. I give Farmer Dilys a present: a crumb, wrapped in a leaf, with a bow. She can’t even see it. Then she sniffs, and sneezes me right across the yard. ACHOO!',
  'So I go back and nibble her ankle. “ITCHY!” shouts Farmer Dilys. Uh-oh. Bath day! Big bubbly baths for the dog, the cat AND the ox! Bubbles everywhere!',
  'From up high, I see something odd. Humbert is limping. Slowly. “Forty-five… ow… forty-six.” There’s a sharp pebble stuck in his hoof, and he’s too polite to say so.',
  'This is not my problem. I’m a flea. Fleas don’t help oxen. …Is it my problem? Don’t look at me like that, {name}. Okay. OKAY. I’ll help.',
  'I’m tiny, but I’m a champion jumper. Count me down, {name}: three, two, one… BOING! I land right on the end of Farmer Dilys’s nose. She goes completely cross-eyed.',
  'Then I hop down, down, down to Humbert’s back hoof, and her eyes follow me all the way. She sees the pebble! She plucks it out. Pop! Humbert sighs, “Ahhhh.”',
  '“Did a FLEA just help?” says Farmer Dilys, amazed. Humbert nods. Say it, {name}. Say, “Twitchly Hopperton is a hero.” Louder! One more time, for the cows at the back!',
  'I get a job: Official Pebble Spotter. And my own walnut-shell house on the gatepost, with a sign: NO NIBBLING. LOTS OF JUMPING. Plus a crumb of apple. Every day.',
  'You know what? Helping feels much better than being shooed. Okay, {name}. You can say the word now. Go on. “ITCHY!” From across the yard: “Not today!” calls Farmer Dilys.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Hello, {name}! Down here. No, smaller. SMALLER. There! I’m Twitchly Hopperton, champion flea jumper of the whole farm. That shiny thing on my tracksuit is my medal. Squint if you need to. I’ll wait.',
  'This big fellow is Humbert, the biggest ox on Turnip Top Farm. I live in the fluffy tuft at the end of his tail. He’s my bus. “Moo,” says the bus. “Good morning, Twitchly.”',
  'Humbert pulls the heavy plough ALL day, counting every row out loud. “Forty-one… forty-two…” I just ride along and nibble. Ha! Who’s cleverer, him or me? Point at me. Go on. Point.',
  'Now, one very important rule. NEVER say the word “itchy” out loud. Not even a whisper. If anybody says it, Farmer Dilys comes running with the Big Blue Comb. Promise me. Properly.',
  '“Did somebody say ITCHY?” You said it, didn’t you, {name}? I KNEW it. I knew it! Here comes Farmer Dilys with the comb! HIDE! I dive deep into Humbert’s tail tuft and hold my breath.',
  'Phew. Now look at this. Farmer Dilys brushes Humbert, scratches behind his ears and brings him crunchy apples. She calls him “my treasure.” Why HIM? All he does is work, work, work.',
  '“I help her, and she helps me,” says Humbert. And me? She calls me “that pest.” Rude! “Well,” says Humbert gently, “you do nibble her, Twitchly.” “Only a little! Only on Tuesdays!”',
  'Fine. Shake the book, {name}, so Humbert stops working and plays with me. Shake it! Harder! …Nothing. “Forty-three… forty-four…” You are not shaking properly. I can tell.',
  'New plan. I give Farmer Dilys a present: a crumb, wrapped in a leaf, with a bow on top. She can’t even see it. Then she sniffs, and sneezes me right across the farmyard. ACHOO!',
  'So I go straight back and nibble her ankle. “ITCHY!” shouts Farmer Dilys. Uh-oh. Bath day! Big bubbly baths for the dog, the cat AND the ox! Bubbles float everywhere!',
  'From up high, I see something odd. Humbert is limping. Slowly. “Forty-five… ow… forty-six.” There’s a sharp pebble stuck in his back hoof, and he’s far too polite to say so.',
  'This is not my problem. I’m a flea. Fleas don’t help oxen. That’s not how it works. …Is it my problem? Don’t look at me like that, {name}. Okay. OKAY. I’ll help.',
  'I’m tiny, but I’m a champion jumper. Count me down, {name}: three, two, one… BOING! I land right on the very end of Farmer Dilys’s nose. She goes completely cross-eyed.',
  'Then I hop down, down, down to Humbert’s back hoof, and her eyes follow me all the way. She sees the pebble! She plucks it out. Pop! Humbert sighs the biggest, happiest sigh. “Ahhhh.”',
  '“Did a FLEA just help?” says Farmer Dilys, amazed. Humbert nods his huge head. Say it, {name}. Say, “Twitchly Hopperton is a hero.” Louder! One more time, for the cows at the back!',
  'I get a real job: Official Pebble Spotter. And my very own walnut-shell house on the gatepost, with a sign: NO NIBBLING. LOTS OF JUMPING. Plus a crumb of apple. Every single day.',
  'You know what? Helping feels much better than being shooed. Okay, {name}. You can say the word now. Go on, loud. “ITCHY!” From across the yard: “Not today, Twitchly!” calls Farmer Dilys.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'Hello, {name}! Down here. No, smaller. SMALLER. There! I’m Twitchly Hopperton, champion flea jumper of the whole farm, possibly the whole galaxy. That shiny thing on my tracksuit is my medal. Squint if you need to. I’ll wait.',
  'This enormous fellow is Humbert, the biggest ox on Turnip Top Farm. I live in the fluffy tuft at the end of his tail. He’s my bus. “Moo,” says the bus politely. “Good morning, Twitchly. Did you sleep well?”',
  'Humbert pulls the heavy plough ALL day, counting every row out loud. “Forty-one… forty-two…” I just ride along and nibble. Ha! Who’s cleverer, the hard worker or the hitchhiker? Point at me. Go on. Point.',
  'Now, one extremely important rule. NEVER say the word “itchy” out loud. Not even a whisper. If anybody says it, Farmer Dilys comes running with the Big Blue Comb. Promise me. Properly, with no crossed fingers.',
  '“Did somebody say ITCHY?” You said it, didn’t you, {name}? I KNEW it. I absolutely knew it! Here comes Farmer Dilys with the comb! HIDE! I dive deep into Humbert’s tail tuft and hold my tiny breath.',
  'Phew. Now look at this. Farmer Dilys brushes Humbert, scratches behind his ears and brings him crunchy apples. She calls him “my treasure.” Why HIM? All he ever does is work, work, work. Where’s the fun in that?',
  '“I help her, and she helps me,” says Humbert. And me? She calls me “that pest.” Outrageous! “Well,” says Humbert gently, “you do nibble her, Twitchly.” “Only a little! Only on Tuesdays! And some Wednesdays!”',
  'Fine. Shake the book, {name}, so Humbert stops working and plays with me instead. Shake it! Harder! …Nothing. “Forty-three… forty-four…” You are not shaking properly. I can tell, you know.',
  'New plan. I give Farmer Dilys a present: a crumb, wrapped in a leaf, with a bow on top. Very thoughtful. She can’t even see it. Then she sniffs, and sneezes me right across the farmyard. ACHOO!',
  'So I go straight back and nibble her ankle, out of pure grumpiness. “ITCHY!” shouts Farmer Dilys. Uh-oh. Bath day! Big bubbly baths for the dog, the cat AND the ox! Bubbles float everywhere!',
  'From up high, I see something odd. Humbert is limping. Slowly. “Forty-five… ow… forty-six.” There’s a sharp little pebble stuck in his back hoof, and he’s far too polite to mention it to anybody.',
  'This is not my problem. I’m a flea. Fleas don’t help oxen. That’s simply not how it works. …Is it my problem? Don’t look at me like that, {name}. With the big eyes. Okay. OKAY. I’ll help.',
  'I’m tiny, but I’m a champion jumper. Count me down, {name}: three, two, one… BOING! I land right on the very tip of Farmer Dilys’s nose. She goes completely, wonderfully cross-eyed.',
  'Then I hop down, down, down to Humbert’s back hoof, and her eyes follow me the whole way. She sees the pebble! She plucks it out. Pop! Humbert sighs the biggest, happiest sigh of his whole life. “Ahhhh.”',
  '“Did a FLEA just help?” says Farmer Dilys, astonished. Humbert nods his huge, gentle head. Say it, {name}. Say, “Twitchly Hopperton is a hero.” Louder! One more time, for the cows at the back!',
  'I get a real job: Official Pebble Spotter of Turnip Top Farm. And my very own walnut-shell house on the gatepost, with a sign: NO NIBBLING. LOTS OF JUMPING. Plus a crumb of apple. Every single day.',
  'You know what? Being useful feels much, much better than being shooed. Okay, {name}. You can say the word now. Go on, nice and loud. “ITCHY!” From across the yard: “Not today, Twitchly!” calls Farmer Dilys, laughing.',
];

export default {
  id: 'whatever-you-do-dont-say-itchy',
  title: 'Whatever You Do, Don’t Say Itchy',
  mood: 'daytime',
  genre: 'fablesKindness',
  voice: 'argues-with-reader',
  touches: ['talks-to-reader', 'small-outsmarts-big', 'grumpy-heart'],
  source: { tale: 'The Flea and the Ox', origin: 'Aesop’s Fables (Townsend no. 254)' },
  blurb:
    'Twitchly Hopperton, champion flea, has one rule for {name}: never say the word “itchy.” Somebody says it anyway. A very small book about a very small pest who finds out why the farmer loves the big hardworking ox, and not him. Yet.',
  lesson:
    'Being helpful makes you welcome; being a pest just gets you shooed. Help others, and they’ll be glad you’re there.',
  artStyle:
    'Loose, energetic wax crayon and coloured pencil on bright white paper, with lots of space and a big drawn magnifying-glass circle on every page so you can actually find Twitchly. Palette: barn red, sunflower yellow, ploughed-field brown, grass green and bath-bubble blue. Turnip Top Farm has a striped field, a wooden plough, a red barn, a gate with a fat gatepost and, on bath day, three big tin tubs overflowing with bubbles. Twitchly Hopperton is a tiny, bouncy brown flea with springy back legs, a red tracksuit with white stripes, a white sweatband and a sequin medal; he gestures wildly at the reader. Humbert Plodworth is an enormous, gentle, cream-and-brown ox with soft eyes, curved horns, a daisy chain around his neck and a fluffy tuft at the end of his tail (Twitchly’s home). Farmer Dilys Thistlewaite is a tall, freckly farmer with a wild ginger bun, green wellies and a giant blue flea comb in her apron pocket. The walnut-shell house on the gatepost has a round door and a tiny hand-painted sign. Big shouted words (ITCHY! BOING! ACHOO!) scrawled in crayon.',
  scenes: [
    'An almost empty white page with a big magnifying-glass circle showing tiny Twitchly in a red tracksuit, waving up at the reader.',
    'Humbert the enormous ox filling the page, daisy chain on; the magnifying circle on his tail tuft, where Twitchly lounges like a passenger.',
    'Humbert pulling a plough across striped fields, counting; Twitchly lying back in the tail tuft, pointing at himself proudly.',
    'Twitchly on the page edge, finger raised, beside a big crayon picture of the Big Blue Comb crossed out.',
    'Farmer Dilys striding in, comb raised, shouting “ITCHY?”; Twitchly diving headfirst into the tail tuft.',
    'Farmer Dilys brushing Humbert, scratching his ears and feeding him an apple; Twitchly peeking out, arms crossed.',
    'Humbert looking down kindly; Twitchly with hands on hips, outraged, a speech bubble saying PEST with a frowny face.',
    'Twitchly bouncing at the reader, the whole picture drawn a little shaky; Humbert calmly still ploughing.',
    'Twitchly holding up a crumb wrapped in a leaf with a bow; Farmer Dilys mid-sneeze; Twitchly flying across the yard.',
    'Bath day chaos: three tin tubs, a soapy dog, a cross cat, a bubbly ox; Farmer Dilys scrubbing; bubbles everywhere.',
    'From high above: Humbert limping, a sharp pebble circled in the magnifying glass in his back hoof.',
    'Twitchly sitting with his back to the reader, sulking, then peeking over his shoulder.',
    'Twitchly mid-BOING, landing on the tip of Farmer Dilys’s nose; her eyes crossing hilariously.',
    'Farmer Dilys bending to Humbert’s hoof, plucking out the pebble; Humbert sighing with relief.',
    'Farmer Dilys amazed, holding Twitchly up on a fingertip; Humbert nodding; cows in the back row cheering.',
    'The walnut-shell house on the gatepost with its round door and NO NIBBLING, LOTS OF JUMPING sign; Twitchly with a crumb of apple.',
    'Twitchly grinning at the reader; Farmer Dilys far across the yard, waving and laughing; Humbert ploughing happily.',
  ],
  text: {
    '2-3': { simple: step1, harder: step2, challenging: step3 },
    '4-5': { simple: step2, harder: step3, challenging: step4 },
    '6-7': { simple: step3, harder: step4, challenging: step5 },
    '8-9': { simple: step4, harder: step5, challenging: step6 },
  },
  choices: [
    {
      afterPage: 4,
      ask: 'Twitchly wants a promise. How should {name} promise never to say the word: a pinky promise or cross your heart?',
      options: [
        {
          icon: '🤙',
          label: 'Pinky promise',
          line: 'A pinky promise! Very serious. But promises can be slippery…',
        },
        {
          icon: '💗',
          label: 'Cross your heart',
          line: 'Cross your heart! Very serious. But promises can be slippery…',
        },
      ],
    },
    {
      afterPage: 10,
      ask: 'Bubbles everywhere! Where should {name} tell Twitchly to hide: on top of a bubble, or inside Humbert’s big ear?',
      options: [
        {
          icon: '🫧',
          label: 'On a bubble',
          line: 'Twitchly floats up, up on a bubble. Everything looks different from up there.',
        },
        {
          icon: '🐂',
          label: 'In Humbert’s ear',
          line: 'Twitchly hops up into Humbert’s big ear. Everything looks different from up there.',
        },
      ],
    },
  ],
} satisfies StarterStory;
