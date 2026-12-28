import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'I am Celestine. Fancy me!',
  'A prince. Bravo-ish.',
  'A monkey?! Hmph.',
  'Twirl… stiff! Sniff.',
  'Swan masks. Practice!',
  'Show night! Hi, {name}!',
  'Plié, twirl. Perfect.',
  'Plink! Plink! Nuts!',
  'OOO-OOO-AAH! Upside down!',
  'Hush… Oh no.',
  '{name} claps! Ha!',
  'Monkey dance! Whirl!',
  'Still a monkey. Hooray!',
  'Yawn. Hammock.',
  'Goodnight, {name}.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'I’m Celestine. I’m a tutu, a fluffy skirt for dancing. I live on the Moon. I was made for a swan to wear.',
  'The prince wants to have a big dance show. But there are no swans here. There are no dancers. There are just monkeys!',
  'So they put me on Cashew. She’s a MONKEY! She smells like bananas, and her tail sticks out. I don’t like this. Hmph!',
  'When I’m mad, I get stiff, like a board. So when Cashew spins around in me, she can’t dance well at all.',
  'The monkeys put on swan masks, so they look like swans. They dance every day for weeks. Cashew gets really good! I don’t tell her that.',
  'Tonight is the show! {name} sits right in front. The prince’s little cousin Wimbly sits there too. He looks bored.',
  'The monkeys come out in their masks. They spin, and they bow. It’s perfect! The prince claps. They really look like swans!',
  'Then Wimbly gets out a bag of nuts. He’s so bored that he throws them on the stage! Plink! Plink! Plink!',
  'Monkeys love nuts! They stop dancing, and run to get them. OOO-AAH! Their masks fall off! And I end up on Cashew’s head!',
  'Now it’s very quiet. Everyone looks at the monkeys. Cashew stops, with a nut in her cheek. Oh no. Is the prince mad?',
  '{name} claps and laughs. “That was the BEST part!” Then somebody else laughs. Soon everyone is laughing and clapping!',
  'So now they dance like monkeys! They swing, and they jump, and they spin their tails. It’s so much fun that I’m not stiff anymore!',
  '“You put a mask on a monkey, but it’s still a monkey,” says the prince. “Hooray for that! I love monkeys!”',
  'The show is over. Cashew gets in bed. She’s so sleepy. “Do you want me to take you off, Celestine?” she asks. “No,” I say softly.',
  'I wasn’t made for a swan. I’m the best monkey tutu on the Moon! Goodnight, Cashew. Goodnight, {name}.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'I am Celestine, the finest tutu on the Moon. I have four hundred layers of moon-mist net. I was made for a swan.',
  'Prince Archibald Fancifoot wants the grandest ballet ever. His collar is so big he can’t see his feet. But the Moon has no dancers.',
  'So they put me on a monkey. A MONKEY. Her name is Cashew. She smells of bananas, and her tail will not stay tucked in.',
  'When I am cross, my net goes stiff as a cracker. So Cashew twirls like an ironing board. And she keeps sniffing for snacks.',
  'Silver swan masks go on. We practice for weeks. Cashew learns to twirl beautifully. I do not tell her so. I am a tutu.',
  'Show night! Fireflies light the Moon Palace Theatre. {name} sits in the front row, next to the prince’s bored little cousin, Wimbly.',
  'The curtain rises. Six monkeys in swan masks plié, twirl and bow. Perfect! The prince claps with two fingers. “Bravo-ish!”',
  'Then Wimbly yawns, opens a bag of moon-nuts, and flings a handful onto the stage. Plink! Plink! Plinkety-plink!',
  'The monkeys forget everything. OOO-OOO-AAH! Masks fly, tails pop out, monkeys scramble for nuts. I end up upside down on Cashew’s head!',
  'Then everything goes quiet. The prince’s collar quivers. Cashew freezes, one nut in her cheek. I wish I could unravel.',
  '{name} laughs a big, happy laugh and claps. “That was the BEST bit!” One by one, everybody starts laughing and clapping too.',
  'So the monkeys dance like monkeys, swinging from curtains and twirling their tails. And I go soft at last, and whirl.',
  'The prince takes off his huge collar and sees his own feet. “A monkey dressed as a swan is still a monkey,” he says. “Hooray for that!”',
  'Now the theatre is quiet and dark. Cashew curls up in a hammock and yawns. “Shall I take you off, Celestine?” “No,” I say softly.',
  'I am Celestine, the finest monkey tutu on the Moon. The banana smell is rather nice. Goodnight, Cashew. Goodnight, {name}.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Good evening. I am Celestine, the finest tutu on the Moon. I have four hundred layers of moon-mist net and seven starlight buttons. I was made for a swan. A graceful one.',
  'Prince Archibald Fancifoot wants the grandest ballet ever. His ruffled collar is so big that he cannot see his own feet. But there is one problem: the Moon has no dancers.',
  'So they put me on a monkey. A MONKEY. Her name is Cashew. She smells of bananas, she has scruffy elbows, and her curly tail will not stay tucked in. I was not pleased.',
  'When I am cross, my net goes stiff as a cracker. So Cashew twirls like an ironing board. And she keeps stopping to sniff. She can smell a peanut three rooms away.',
  'Silver swan masks go on. We practice for weeks and weeks. Cashew learns to twirl beautifully, and she bows like a falling leaf. I do not tell her so. I am a tutu.',
  'Show night! Fireflies light the Moon Palace Theatre. {name} sits in the front row, next to the prince’s little cousin, Wimbly, who is very bored and holding a bag of moon-nuts.',
  'The curtain rises. Six monkeys in swan masks plié, twirl and bow, light as feathers. Perfect! The prince claps with two fingers. “Bravo-ish!” I am terribly proud. Of me, of course.',
  'Then Wimbly yawns, opens the bag of moon-nuts, and flings a whole handful onto the stage. Plink! Plink! Plinkety-plink! The nuts roll right under the monkeys’ toes.',
  'The monkeys forget everything. OOO-OOO-AAH! Masks fly, tails pop out, and six monkeys scramble for nuts. Somehow I end up upside down on Cashew’s head, like a fluffy hat.',
  'Then everything goes quiet. Not one cough. The prince’s collar quivers. Cashew freezes, one nut in her cheek, and stares at her feet. I wish I could unravel into a puddle of string.',
  '{name} laughs a big, happy laugh and claps. “That was the BEST bit! Do it again!” One by one, everybody starts laughing and clapping, even the grumpy ushers.',
  'So the monkeys dance like monkeys, swinging from the curtains, juggling nuts and twirling their tails. And I go soft at last, and whirl, and whirl. It is the best dance of my life.',
  'The prince takes off his huge collar and sees his own feet for the first time. “You can dress a monkey as a swan,” he says, “but she is still a monkey. Hooray for that!”',
  'Now the theatre is quiet and dark. Wimbly sweeps up the nuts, saying sorry. Cashew curls up in a hammock and yawns. “Shall I take you off, Celestine?” “No,” I say softly. “Stay.”',
  'I am Celestine, the finest monkey tutu on the Moon. The banana smell is rather nice, really. The moon shines through the window. Goodnight, Cashew. Goodnight, {name}.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Good evening. I am Celestine, the finest tutu on the Moon. I have four hundred layers of moon-mist net and seven starlight buttons. I was made for a swan. A graceful one, with very clean elbows.',
  'Prince Archibald Fancifoot wants the grandest ballet the Moon has ever seen. His ruffled collar is so enormous that he cannot see his own feet. But there is one problem: the Moon has no dancers.',
  'So they put me on a monkey. A MONKEY. Her name is Cashew. She smells of bananas, she has scruffy elbows, and her curly tail will not stay tucked in. I was not pleased. Not one bit.',
  'When I am cross, my net goes stiff as a cracker. So poor Cashew twirls like an ironing board. And she keeps stopping to sniff the air. She can smell a peanut three rooms away.',
  'Silver swan masks go on. We practice for weeks and weeks. Cashew learns to twirl beautifully, and she bows like a falling leaf. I do not tell her so, naturally. I am a tutu. We do not gush.',
  'Show night! Fireflies light the Moon Palace Theatre. {name} sits in the front row, right next to the prince’s little cousin, Wimbly, who is very bored and holding a bag of moon-nuts.',
  'The curtain rises. Six monkeys in swan masks plié, twirl and bow, light as feathers. Perfect! The prince claps with two fingers, which is a lot for him. “Bravo-ish!” I am terribly proud. Of me, of course.',
  'Then Wimbly yawns a huge yawn, opens the bag of moon-nuts, and flings a whole handful onto the stage. Plink! Plink! Plinkety-plink! The nuts roll right under the monkeys’ pointed toes.',
  'The monkeys forget every single step. OOO-OOO-AAH! Masks fly, tails pop out, and six monkeys scramble for nuts. Somehow I end up upside down on Cashew’s head, like a very fluffy hat.',
  'Then everything goes quiet. Not one cough. Not one creak. The prince’s collar quivers. Cashew freezes, one nut in her cheek, and stares at her feet. I wish I could unravel into a puddle of string.',
  '{name} laughs a big, happy laugh and claps and claps. “That was the BEST bit! Do it again!” One by one, everybody starts laughing and clapping, even the grumpy ushers with their little torches.',
  'So the monkeys dance like monkeys, swinging from the velvet curtains, juggling nuts and twirling their tails. And I go soft at last, and whirl, and whirl. It is, I must admit, the best dance of my life.',
  'The prince takes off his huge collar and sees his own feet for the very first time. “You can dress a monkey as a swan,” he says, wiggling his toes, “but she is still a monkey. Hooray for that!”',
  'Now the theatre is quiet and dark. Wimbly sweeps up the nutshells, saying sorry to every monkey. Cashew curls up in a hammock and yawns. “Shall I take you off, Celestine?” “No,” I say softly. “Stay.”',
  'I am Celestine, the finest monkey tutu on the Moon. The banana smell is rather nice, really. The big round moon shines through the window. Goodnight, Cashew. Goodnight, {name}. Sleep tight.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'Good evening. I am Celestine, the finest tutu on the Moon. I have four hundred layers of moon-mist net and seven starlight buttons down my back. I was made for a swan. A graceful one, with very clean elbows.',
  'Prince Archibald Fancifoot wants the grandest ballet the Moon has ever seen. His ruffled collar is so enormous that he has not seen his own feet in years. But there is one small problem: the Moon has no dancers at all.',
  'So they put me on a monkey. A MONKEY. Her name is Cashew. She smells of bananas, she has scruffy elbows, and her curly tail will not stay tucked in, no matter how firmly I squeeze. I was not pleased. Not one bit.',
  'When I am cross, my net goes stiff as a cracker. So poor Cashew twirls like an ironing board on a spinning chair. And she keeps stopping to sniff the air. She can smell a single peanut three rooms away.',
  'Silver swan masks go on. We practice for weeks and weeks. Cashew learns to twirl beautifully, and she bows like a falling leaf. I do not tell her so, naturally. I am a tutu. Tutus do not gush. We rustle, politely.',
  'Show night! Fireflies light the Moon Palace Theatre like tiny lanterns. {name} sits in the front row, right next to the prince’s little cousin, Wimbly, who is extremely bored and holding a crinkly bag of moon-nuts.',
  'The curtain rises. Six monkeys in swan masks plié, twirl and bow, light as feathers. Perfect! The prince claps with two whole fingers, which is a great deal for him. “Bravo-ish!” I am terribly proud. Of me, of course.',
  'Then Wimbly yawns an enormous yawn, opens the bag of moon-nuts, and flings a whole handful onto the stage. Plink! Plink! Plinkety-plink! The nuts roll right under the monkeys’ beautifully pointed toes.',
  'The monkeys forget every single step. OOO-OOO-AAH! Masks fly, tails pop out, and six monkeys scramble for nuts in a tumbling heap. Somehow I end up upside down on Cashew’s head, like a very fluffy, very embarrassed hat.',
  'Then everything goes quiet. Not one cough. Not one creak of a seat. The prince’s collar quivers. Cashew freezes, one nut in her cheek, and stares at her feet. I wish I could unravel into a small puddle of string.',
  '{name} laughs a big, happy laugh and claps and claps. “That was the BEST bit! Do it again!” One by one, everybody starts laughing and clapping, even the grumpy ushers with their little torches, even the fireflies.',
  'So the monkeys dance like monkeys, swinging from the velvet curtains, juggling nuts and twirling their tails like skipping ropes. And I go soft at last, and whirl, and whirl. It is, I must admit, the best dance of my whole life.',
  'The prince takes off his enormous collar and sees his own feet for the very first time in years. “You can dress a monkey as a swan,” he says, wiggling his toes, “but she is still a monkey. And that was the best part. Hooray!”',
  'Now the theatre is quiet and dark. Wimbly sweeps up the nutshells, saying sorry to every monkey in turn. Cashew curls up in a hammock in the wings and yawns. “Shall I take you off, Celestine?” “No,” I say softly. “Stay just as you are.”',
  'I am Celestine, the finest monkey tutu on the Moon. The banana smell is rather nice, really, once you get used to it. The big round moon shines through the window. Goodnight, Cashew. Goodnight, {name}. Sleep tight.',
];

export default {
  id: 'i-am-celestine-and-i-was-made-for-swans',
  title: 'I Am Celestine, and I Was Made for Swans (Not Monkeys)',
  mood: 'bedtime',
  genre: 'fablesYourself',
  voice: 'wry-first-person',
  touches: ['objects-with-feelings', 'star-on-stage', 'oops-to-wow'],
  source: { tale: 'The Dancing Monkeys', origin: 'Aesop’s Fables (Townsend no. 149)' },
  blurb:
    'Celestine is a very snooty tutu who was made for a swan and got a banana-scented monkey instead. Then a bag of nuts lands on the stage, the ballet goes bananas, and {name} starts the biggest clap of the night.',
  lesson:
    'You can dress up as anything you like, but you are still you, and being you is the best part of the show.',
  artStyle:
    'Elegant, cosy bedtime picture-book art in soft pastel chalk on deep navy paper, with gentle glowing highlights: the Moon Palace Theatre is a round velvet theatre on the Moon with plum-red seats, gold balconies, heavy velvet curtains and hundreds of fireflies for lights; Earth hangs in the window like a blue marble. Palette of midnight navy, plum, rose pink, pearl white and warm gold, getting dimmer and softer toward the last pages. Celestine is a big, fluffy, pearl-white tutu with layers of misty net, seven tiny star-shaped buttons and a slightly haughty face drawn faintly in its top ruffle (raised eyebrows, small mouth); it goes stiff and spiky when cross and soft and floaty when happy. Cashew is a small brown monkey with a cream face, scruffy elbows, big amber eyes and a long curly tail that always pokes out. Prince Archibald Fancifoot is a tall, thin, pale-blue hare with an enormous white ruffled collar wider than his shoulders, purple velvet coat and pointy silver slippers he cannot see. Cousin Wimbly is a small, slouching young hare in a purple velvet suit with a bag of moon-nuts. The six dancing monkeys wear identical silver swan masks. Graceful, funny, and calm by the end.',
  scenes: [
    'A fluffy pearl-white tutu with a haughty face in its ruffles, posing alone on a dressmaker’s stand in a moonlit dressing room.',
    'Prince Archibald, a tall blue hare with an enormous ruffled collar, peering down and unable to see his feet, holding a ballet poster.',
    'The tutu on Cashew the small brown monkey; Cashew sniffing a banana; a curly tail poking out of the net; the tutu looking appalled.',
    'Rehearsal: Cashew twirling stiff as a board inside a spiky, cross tutu; a peanut on a far-off windowsill with sniff lines.',
    'Six monkeys in silver swan masks practising in a row; Cashew bowing gracefully; the tutu pretending not to be impressed.',
    'The firefly-lit Moon Palace Theatre: the child in the front row beside bored little Wimbly in purple velvet with a bag of moon-nuts.',
    'Six masked monkeys mid-twirl on stage; the prince in his box clapping with two fingers.',
    'Wimbly flinging a handful of moon-nuts; nuts bouncing across the stage with PLINK letters.',
    'Chaos on stage: masks in the air, tails everywhere, monkeys diving for nuts; the tutu upside down on Cashew’s head like a hat.',
    'A silent theatre: the prince’s collar quivering, Cashew frozen with a bulging cheek, staring at her feet.',
    'The child laughing and clapping in the front row; the audience starting to join in, ushers and fireflies too.',
    'Monkeys swinging from the curtains and juggling nuts; Cashew whirling in a soft, floaty, happy tutu.',
    'The prince holding his collar in his hand, wiggling his toes and seeing his slippers at last, smiling.',
    'The dark, empty theatre: Wimbly sweeping nutshells; Cashew yawning in a hammock in the wings, still wearing the tutu.',
    'Cashew asleep in the hammock, curled up in the soft tutu; moonlight and Earth through the window; one firefly glowing.',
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
      ask: 'The show is starting! How should {name} cheer on Cashew: a quiet wave, or a thumbs up?',
      options: [
        {
          icon: '👋',
          label: 'A quiet wave',
          line: '{name} gives a small, quiet wave. Cashew sees it.',
        },
        {
          icon: '👍',
          label: 'A thumbs up',
          line: '{name} gives a big thumbs up. Cashew sees it.',
        },
      ],
    },
    {
      afterPage: 10,
      ask: 'The whole theatre is silent. What should {name} do: clap and laugh, or shout “Again!”?',
      options: [
        {
          icon: '👏',
          label: 'Clap and laugh',
          line: '{name} starts to clap, and a laugh bubbles up.',
        },
        {
          icon: '🎉',
          label: 'Shout “Again!”',
          line: '“Again!” shouts {name}, and a laugh bubbles up.',
        },
      ],
    },
  ],
} satisfies StarterStory;
