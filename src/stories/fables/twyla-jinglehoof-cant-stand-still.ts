import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Clap, {name}! Jingle!',
  'Plod, plod. Hmph.',
  'Poor old ox! Wiggle!',
  'Hmph.',
  'Special? Me!',
  'Stomp! Sing! Hmph.',
  'Bubbles! A big bow!',
  'Day off, ox!',
  'FREEZE!',
  'Itchy nose. Freeze!',
  'Splash. Ahh.',
  'Mmm, one more row.',
  'You win! Again?',
  'Ha! Hmph.',
  'Can I plough?',
  'Puff! Wiggle! Plough!',
  'Plod, plod! Dance, {name}!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Clap your hands, {name}! Here comes Twyla the cow. She has bells on her tail, and she loves to sing and dance. Jingle, jingle!',
  'This is Old Ingmar the ox. He is working. He pulls a plough, a big tool that digs up the field. Then the farmer can plant seeds. Plod, plod.',
  'Twyla sings, “Poor old ox! You work all day! Not me! I sing and wiggle!” Wiggle, wiggle!',
  '“Hmph,” says Ingmar. He keeps on working.',
  '“Why don’t I have to work?” Twyla asks the farmer. “I’m saving you for something special,” says the farmer. Ooh, something special!',
  'So every day, Twyla sings in the flowers. {name} brings water to Ingmar. “She thinks it’s easy to be special,” says Ingmar. “She’ll see.”',
  'One night, the farmer brings soap, a brush and a giant bow. “Tomorrow we go to the fair!” she tells Twyla.',
  'It’s the day of the fair! “You can rest today, Ingmar,” says the farmer. Then she takes Twyla to the fair, all dressed up.',
  '“This contest is for the cow who can stand still the longest,” says the judge. “Don’t move for three hours. FREEZE!” Oh no! Twyla never stands still!',
  'Twyla freezes. But she wants to wiggle so much! Then a fly lands on her nose. It’s so itchy! Freeze, Twyla!',
  'At home, Ingmar is resting in the cool pond. He has a carrot. Ahh!',
  'Now Twyla starts to wobble. Oh no! “Think of Ingmar,” whispers {name}. “He goes slow and steady. Hum his slow song in your head.” Twyla does. It helps! She stands still.',
  'BONG! Three hours are up. Twyla wins! “Good job!” says the judge. “Now come back and do it again every Saturday!” Every Saturday? Oh no!',
  'Twyla goes home and tells Ingmar. He laughs. “Now you know why you didn’t have to work,” he says. “The farmer was saving you for the hard job!”',
  '“Please,” says Twyla to the farmer, “can I plough the field with Ingmar? I want to move!” The farmer smiles and says yes.',
  'Ploughing is hard work! Puff, puff! But now Twyla can wiggle all she wants. She sings a new song. “Good old ox! We work side by side!”',
  'Ingmar sings too. Plod, plod! Now you do it! Clap, stomp and wiggle, {name}!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Clap your hands, {name}! Here comes Twyla Jinglehoof, a young cow with bells on her tail. Jingle, jingle! She sings about everything.',
  'Across the fence, Old Ingmar the ox ploughs the long field. He digs it up so the farmer can plant seeds. Plod, plod. He hums, “Mmm, one more row.” Hmph.',
  'Twyla sings, “Poor old ox!” You sing, “Plod, plod!” “Work, work, all day long! Not me, not me, I wiggle and I sing!” Wiggle!',
  'Ingmar looks at Twyla. “Hmph,” he says. His lunch bucket swings on his horn. He keeps on ploughing.',
  '“Why don’t I work?” Twyla asks Farmer Ludmilla. “Oh, you are being saved for something special,” says the farmer. Special!',
  'Every day Twyla lies in the buttercups and sings. Stomp, stomp! {name} carries water to Ingmar. “Hmph,” says Ingmar. “You’ll see.”',
  'The night before the Fair, the farmer brings soap, brushes, curlers and a bow as big as a cartwheel. “For ME?” sings Twyla.',
  'Fair Day! The farmer takes off Ingmar’s harness. “Day off, old friend.” Twyla trots to the Harvest Moon Fair, all ribbons.',
  'Judge Fusterly the stork taps a clipboard. “The Stillest Cow Contest. Stand perfectly still for three hours. FREEZE!” Freeze, {name}!',
  'Twyla freezes. Her tail wants to wiggle. Her bells want to jingle. A fly lands right on her nose. Itchy! Freeze!',
  'Back home, Ingmar lies in the cool pond with a carrot. Splash. “Ahh.” He hums his slow song.',
  'Twyla starts to wobble. {name} whispers, “Ingmar is slow and steady. Hum his song in your head.” Mmm, one more row. It helps! Twyla stays still.',
  'BONG! Three hours! Twyla wins a rosette. “Come back and stand still every Saturday, all summer,” says the judge. Twyla’s bells droop.',
  'That evening, Ingmar chuckles a low chuckle. “Now you know why you got the easy days. You were saved for the hard part.”',
  '“Please,” says Twyla, “can I plough instead?” The farmer smiles and gives the rosette to Mrs Primm, a sheep who loves standing still.',
  'Ploughing is hard! Puff, puff! But now Twyla can move all she wants, and her wiggles shake the seeds in. She sings, “Proud old ox! Work, work, side by side!”',
  'And Ingmar sings too, very deep. “Plod, plod!” Clap your hands, stomp your feet and wiggle, {name}! Me too, me too!',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Clap your hands, {name}! Here comes Twyla Jinglehoof, a toffee-brown young cow with tiny brass bells on her tail. Jingle, jingle! Twyla sings about everything: grass, clouds, her own feet.',
  'Across the fence, Old Ingmar Furrowgrey the ox ploughs the long field, with his lunch bucket hanging on one horn. Plod, plod. He hums very low, “Mmm, one more row.”',
  'Twyla makes up a song. She sings, “Poor old ox!” You sing, “Plod, plod!” “Work, work, all day long!” Clap, clap! “Not me, not me, I wiggle and I sing!” Wiggle, wiggle!',
  'Ingmar looks at Twyla over the fence. “Hmph,” he says. That is all he says. His lunch bucket swings. He turns at the end of the row and keeps on ploughing.',
  '“Why don’t I ever have to work?” Twyla asks Farmer Ludmilla. “Oh, you are being saved for something special, dear,” says the farmer. Special! Twyla sings the song again, louder.',
  'Every day, Twyla lies in the buttercups and sings. Stomp, stomp! {name} carries a bucket of water to hot, tired Ingmar. “Hmph,” says Ingmar. “Thank you.” Then, “She’ll see.”',
  'The night before the Fair, the farmer brings soap, brushes, curlers, bell polish and a bow as big as a cartwheel. “All for ME?” sings Twyla. “I knew I was special!”',
  'Fair Day! The farmer takes off Ingmar’s harness. “Day off, old friend.” Ingmar strolls to the pond. Twyla trots to the Harvest Moon Fair, ribbons flying. Jingle, jingle!',
  'Twyla is scrubbed, fluffed and curled. Judge Fusterly, a very tall stork, taps a clipboard. “The Stillest Cow Contest! Stand perfectly still for three hours.” Ready? FREEZE! Freeze, {name}!',
  'Twyla freezes. Her tail wants to wiggle. Her bells want to jingle. Her feet want to dance. Then a fly lands right on the end of her nose. Itchy, itchy! Freeze!',
  'Back home, Ingmar lies in the cool pond with only his nose and horns showing, nibbling a carrot. Splash. “Ahh.” He hums his slow song to the dragonflies.',
  'Hour two. Twyla starts to wobble. {name} has an idea and whispers, “Hum Ingmar’s song, inside your head.” Mmm, one more row. Mmm, one more row. Slow and steady. Twyla stays still.',
  'BONG! Three hours! Twyla wins a shiny rosette. “Splendid,” says Judge Fusterly. “Now come back and stand still every Saturday, all summer long.” Twyla’s bells droop. Every… Saturday?',
  'That evening, Ingmar comes home from the pond, dripping and cool. He chuckles a low, rumbly chuckle. “Now you know why you got all the easy days,” he says. “You were saved for the hard part.”',
  '“Please,” says Twyla, “may I plough instead?” The farmer smiles and gives the rosette to Mrs Primm, a sheep who adores standing still. Twyla is hitched up right beside Ingmar.',
  'Ploughing is hard! Puff, puff! But Twyla’s wiggles shake the seeds right into the soil. She makes up a new song: “Proud old ox! Work, work, side by side! Me too, me too, I wiggle and I plough!”',
  'And Old Ingmar, who never sings, sings along in a voice as deep as a well. “Plod, plod!” Clap your hands, stomp your feet and wiggle, wiggle, {name}! Jingle, jingle! Hmph!',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Clap your hands, {name}! Here comes Twyla Jinglehoof, a toffee-brown young cow with a white star on her nose and tiny brass bells on her tail. Jingle, jingle! Twyla sings about everything: grass, clouds, her own feet.',
  'Across the fence, Old Ingmar Furrowgrey the ox ploughs the long field under the low pink moon, with his lunch bucket hanging on one horn. Plod, plod. He hums very low, “Mmm, one more row.”',
  'Twyla makes up a song about him. She sings, “Poor old ox!” You sing, “Plod, plod!” “Work, work, all day long!” Clap, clap! “Not me, not me, I wiggle and I sing!” Wiggle, wiggle! Everybody, again!',
  'Ingmar looks at Twyla over the fence for a long time. “Hmph,” he says. That is all he says. His lunch bucket swings. He turns slowly at the end of the row and keeps on ploughing.',
  '“Why don’t I ever have to work?” Twyla asks Farmer Ludmilla. “Oh, you are being saved for something very special, dear,” says the farmer. Special! Twyla sings her song again, much louder, with extra wiggles.',
  'Every day, Twyla lies in the buttercups and sings. Stomp, stomp! {name} carries a bucket of water to hot, tired Ingmar. “Hmph,” says Ingmar. “Thank you.” Then he looks at Twyla. “She’ll see.”',
  'The night before the Fair, the farmer brings soap, brushes, curlers, bell polish and a bow as big as a cartwheel. “All for ME?” sings Twyla, twirling. “I knew it! I knew I was special!”',
  'Fair Day! The farmer takes off Ingmar’s heavy harness. “Day off, old friend.” Ingmar strolls to the pond. Twyla trots off to the Harvest Moon Fair, ribbons flying, bells ringing. Jingle, jingle, jingle!',
  'Twyla is scrubbed, fluffed and curled until she squeaks. Judge Fusterly, a very tall stork, taps a clipboard. “The Stillest Cow Contest! Stand perfectly still for three whole hours.” Ready? FREEZE! Freeze, {name}!',
  'Twyla freezes. Her tail wants to wiggle. Her bells want to jingle. Her feet want to dance a little dance. Then a fly lands right on the very end of her nose. Itchy, itchy, itchy! Freeze!',
  'Back home, Ingmar lies in the cool pond with only his nose and horns showing, nibbling a carrot. Splash. “Ahh.” He hums his slow song to the dragonflies, who seem to like it.',
  'Hour two. Twyla starts to wobble like a jelly. {name} has an idea and whispers, “Hum Ingmar’s song, inside your head.” Mmm, one more row. Mmm, one more row. Slow and steady. Twyla stays still.',
  'BONG! Three hours! Twyla wins a shiny blue rosette. “Splendid,” says Judge Fusterly. “Now come back and stand perfectly still every Saturday, all summer long.” Twyla’s bells droop. Every… single… Saturday?',
  'That evening, Ingmar comes home from the pond, dripping and cool and rested. He chuckles a low, rumbly chuckle. “Now you know why you got all the easy days,” he says. “You were being saved for the hard part.”',
  '“Please,” says Twyla, “may I plough instead?” The farmer smiles and gives the rosette to Mrs Primm, a sheep who adores standing still and has never once wiggled. Twyla is hitched up right beside Ingmar.',
  'Ploughing is hard! Puff, puff! Her legs ache. But Twyla’s wiggles shake the seeds right into the soil. She makes up a new song: “Proud old ox! Work, work, side by side! Me too, me too, I wiggle and I plough!”',
  'And Old Ingmar, who never, ever sings, sings along in a voice as deep as a well. “Plod, plod!” Clap your hands, stomp your feet and wiggle, wiggle, {name}! Jingle, jingle! Hmph! One more time!',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'Clap your hands, {name}! Here comes Twyla Jinglehoof, a toffee-brown young cow with a white star on her nose and tiny brass bells on her tail. Jingle, jingle! Twyla sings about absolutely everything: grass, clouds, puddles, her own four feet.',
  'Across the fence, Old Ingmar Furrowgrey the ox ploughs the long field under the low pink moon, with his lunch bucket hanging on one enormous horn. Plod, plod. He hums very low, like a far-off drum, “Mmm, one more row.”',
  'Twyla makes up a song about him, of course. She sings, “Poor old ox!” You sing, “Plod, plod!” “Work, work, all day long!” Clap, clap! “Not me, not me, I wiggle and I sing!” Wiggle, wiggle! Everybody, one more time!',
  'Ingmar looks at Twyla over the fence for a long, long time. “Hmph,” he says. That is all he says. His lunch bucket swings gently. He turns slowly at the end of the row, the way he always does, and keeps on ploughing.',
  '“Why don’t I ever have to work?” Twyla asks Farmer Ludmilla. “Oh, you are being saved for something very special, dear,” says the farmer, patting her head. Special! Twyla sings her song again, much louder, with extra wiggles and a twirl.',
  'Every day, Twyla lies in the buttercups and sings while Ingmar ploughs. Stomp, stomp! {name} carries a bucket of cool water to hot, tired Ingmar. “Hmph,” says Ingmar. “Thank you.” Then he looks at Twyla. “She’ll see.”',
  'The night before the Fair, the farmer brings soap, brushes, curlers, bell polish and a bow as big as a cartwheel. “All for ME?” sings Twyla, twirling until her bells tangle. “I knew it! I knew I was special!”',
  'Fair Day! The farmer takes off Ingmar’s heavy harness and scratches his ears. “Day off, old friend.” Ingmar strolls to the pond. Twyla trots off to the Harvest Moon Fair, ribbons flying, bells ringing. Jingle, jingle, jingle!',
  'Twyla is scrubbed, fluffed and curled until she squeaks. Judge Fusterly, a very tall stork with a very short temper, taps a clipboard. “The Stillest Cow Contest! Stand perfectly still for three whole hours.” Ready? FREEZE! Freeze, {name}!',
  'Twyla freezes. Her tail wants to wiggle. Her bells want to jingle. Her feet want to dance a tiny dance. Then a fly lands right on the very end of her nose and starts washing its face. Itchy, itchy, itchy! Freeze!',
  'Back home, Ingmar lies in the cool pond with only his nose and horns showing, nibbling a carrot. Splash. “Ahh.” He hums his slow song to the dragonflies, who land on his horns to listen. He looks very comfortable indeed.',
  'Hour two. Twyla starts to wobble like a jelly on a train. {name} has an idea and whispers, “Hum Ingmar’s song, inside your head.” Mmm, one more row. Mmm, one more row. Slow and steady, like an ox. Twyla stays still.',
  'BONG! Three hours! Twyla wins a shiny blue rosette. “Splendid,” says Judge Fusterly. “Now you must come back and stand perfectly still every Saturday, all summer long.” Twyla’s bells droop, one by one. Every… single… Saturday?',
  'That evening, Ingmar comes home from the pond, dripping and cool and thoroughly rested. He chuckles a low, rumbly chuckle, the first one anybody has heard. “Now you know why you got all the easy days,” he says. “You were being saved for the hard part.”',
  '“Please,” says Twyla, very politely, “may I plough instead?” The farmer smiles and gives the rosette to Mrs Primm, a sheep who adores standing still and has never once wiggled in her life. Twyla is hitched up right beside Ingmar.',
  'Ploughing is hard! Puff, puff! Her legs ache and her bells are muddy. But Twyla’s wiggles shake the seeds right down into the soil. She makes up a new song: “Proud old ox! Work, work, side by side! Me too, me too, I wiggle and I plough!”',
  'And Old Ingmar, who never, ever sings, sings along in a voice as deep as a well. “Plod, plod!” Clap your hands, stomp your feet and wiggle, wiggle, {name}! Jingle, jingle! Hmph! Everybody, one more time, all the way to the end of the row!',
];

export default {
  id: 'twyla-jinglehoof-cant-stand-still',
  title: 'Twyla Jinglehoof Can’t Stand Still (FREEZE!)',
  mood: 'daytime',
  genre: 'fablesEffort',
  voice: 'sing-along',
  touches: ['grumpy-heart', 'shout-along', 'dance-break'],
  source: { tale: 'The Heifer and the Ox', origin: "Aesop's Fables (Townsend no. 71)" },
  blurb:
    'Twyla Jinglehoof has a song about the poor old ox, who works all day while she wiggles in the buttercups. She is being saved for something special. It turns out to be standing perfectly still for three hours with a fly on her nose. Clap, stomp, wiggle and FREEZE along with {name}.',
  lesson:
    'Don’t laugh at hard workers: their work keeps them strong, and the easy life can turn out to be the hardest.',
  artStyle:
    'Bright, bouncy crayon and watercolor on creamy paper, with chunky wax-crayon outlines, loose color washes and little musical notes, clap marks and wiggle lines drawn around the characters whenever they sing; the FREEZE pages are suddenly still, with a frosty blue border and no motion lines at all. Palette: buttercup yellow, meadow green, toffee brown, ploughed-earth umber, a low pink moon in a lilac sky, and fair-ribbon red and blue. Twyla Jinglehoof is a slim toffee-brown young cow with a white star on her nose, long eyelashes and a row of tiny brass bells along her tail; at the Fair she is fluffed and curled with a red bow as big as a cartwheel on her tail. Old Ingmar Furrowgrey is a huge, solemn grey ox with long curved horns, a tin lunch bucket always hanging from his left horn, and heavy eyebrows that barely move until he chuckles. Farmer Ludmilla Bramblecote is a sturdy, smiling woman in green dungarees and a straw hat with a pencil-thin feather. Judge Fusterly is a very tall, thin stork with a clipboard and a rosette pinned to her own chest. Mrs Primm is a neat white sheep who stands perfectly still in every picture she is in. A small fly with a tiny face shows up on Twyla’s nose at the Fair. The child appears on every page, clapping, stomping or freezing along.',
  scenes: [
    'Clovercrumb Farm under a low pink moon; Twyla dancing in buttercups with bells jingling on her tail; the child clapping.',
    'Across the fence, Old Ingmar ploughing a long furrow, lunch bucket on one horn, low musical notes drifting from his nose.',
    'Twyla singing at the fence with music notes, clap marks and wiggle lines; the child joining in; Ingmar plodding past.',
    'Ingmar staring at Twyla over the fence with a flat “Hmph”; lunch bucket swinging; then turning at the row’s end.',
    'Farmer Ludmilla patting Twyla’s head; Twyla imagining herself on a golden throne in a thought bubble.',
    'Twyla lolling in the buttercups singing; the child carrying a heavy water bucket to sweaty Ingmar in the field.',
    'Evening in the barn: soap, brushes, curlers, bell polish and a giant red bow; Twyla twirling until her bells tangle.',
    'Fair Day: the farmer lifting the harness off Ingmar; Ingmar strolling to the pond; Twyla trotting off toward a fair full of bunting.',
    'At the Harvest Moon Fair: Twyla fluffed and curled with the cartwheel bow; Judge Fusterly the stork with clipboard; a frosty FREEZE border; the child frozen mid-step.',
    'Close-up: a tiny fly washing its face on the end of Twyla’s nose; Twyla’s eyes crossed; bells straining; still FREEZE border.',
    'Back home: Ingmar lying in the cool pond with only nose and horns showing, a carrot, dragonflies perched on his horns.',
    'Twyla wobbling; the child whispering in her ear; slow “Mmm, one more row” notes floating around her; her wobble steadying.',
    'Judge Fusterly pinning a blue rosette on Twyla; a calendar of Saturdays unrolling; Twyla’s bells drooping one by one.',
    'Sunset in the farmyard: dripping, rested Ingmar chuckling; Twyla, still in her bow, looking at him in surprise.',
    'The farmer giving the rosette to Mrs Primm the sheep, who stands perfectly still and proud; Twyla hitched beside Ingmar.',
    'Twyla and Ingmar ploughing side by side, Twyla muddy and puffing, seeds bouncing into the soil from her wiggles; new music notes.',
    'Everyone dancing at the end of the row: Ingmar singing with mouth wide open, Twyla wiggling, the farmer stomping, the child clapping; Mrs Primm standing perfectly still.',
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
      ask: 'Which move should {name} do with Twyla’s song: stomp, stomp, or clap, clap?',
      options: [
        {
          icon: '🦶',
          label: 'Stomp, stomp',
          line: '{name} stomps along. Stomp, stomp!',
        },
        {
          icon: '👏',
          label: 'Clap, clap',
          line: '{name} claps along. Clap, clap!',
        },
      ],
    },
    {
      afterPage: 10,
      ask: 'Twyla’s nose is SO itchy! What should {name} do: blow the fly away, or whisper “You can do it”?',
      options: [
        {
          icon: '🌬️',
          label: 'Blow the fly away',
          line: '{name} blows the fly gently away. Phew!',
        },
        {
          icon: '💪',
          label: '“You can do it!”',
          line: '“You can do it, Twyla,” whispers {name}.',
        },
      ],
    },
  ],
} satisfies StarterStory;
