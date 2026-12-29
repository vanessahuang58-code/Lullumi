import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Very important.',
  'Plop. Bus, {name}!',
  'Shellbury? Yes.',
  'Hop on.',
  'Barnacle Bend? Friend.',
  'Your stop.',
  'Nothing comes from the sea.',
  'A card. No.',
  'Slosh. Slosh. Oh.',
  'I can climb.',
  'Hop on, {name}.',
  'A new card.',
  'Wave, wave. True.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'This is Wigmore. He’s a monkey. He says that he’s very important. He even has cards that say so!',
  'He’s on a boat. A wave hits it. Plop! Now Wigmore is in the sea. Here comes a bus that swims! {name} is on it.',
  'The bus is a dolphin named Norma. “Do you live in Shellbury?” she asks. That’s the town by the sea. “Yes,” says Wigmore. “I’m the Mayor.”',
  'The Mayor is the boss of the town. But that’s not true! Wigmore isn’t the Mayor. “Hm. Hop on,” says Norma.',
  '“Then you know Barnacle Bend,” says Norma. “Yes! He’s my best friend!” says Wigmore. “He’s very tall.” {name} looks at Norma.',
  'Norma stops at a small rock in the sea. “This is your stop,” she says. Wigmore gets off. So does {name}. The bus swims away.',
  'A bird sits on her nest here. “I put my nest here because it’s quiet,” she says. “Nothing ever comes from the sea.”',
  'But a monkey just did! Wigmore gives her a card. “I’m the Mayor,” he says. “No, you’re not,” says the bird.',
  'Slosh. The sea gets higher and higher. Soon it will be over the rock! “Oh no, my nest!” says the bird.',
  '“I’m not the Mayor,” Wigmore says. “I’m just a monkey. But I can climb!” So he takes the nest up a tall pole. Now it’s safe!',
  'Norma comes back. “Do you live in Shellbury?” “No,” says Wigmore. “Do you know Barnacle Bend?” “No. I think it’s a place.” “It is. Hop on!”',
  'On the way home, Wigmore makes a new card. It says, “Wigmore. Monkey. Good at climbing.” And that’s all true!',
  'They swim past Barnacle Bend. It’s not a friend. It’s just a bend in the sea! But Wigmore waves at it anyway.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'This is Wigmore Grandby-Chomp. He is a monkey. He is very important. He says so. He has cards that say so too.',
  'A small wave. The banana boat tips. Plop. Wigmore is in the sea. Along comes the Number 9 sea bus, with {name} on board.',
  'The bus is a dolphin called Norma. “Do you live in Shellbury?” she asks. “Yes,” says Wigmore. “I am the Mayor.”',
  '“Hop on,” says Norma. Wigmore gives her a card. It is very soggy. “I also own the lighthouse,” he says. “Hm,” says Norma.',
  '“Then you know Barnacle Bend.” “Barnacle Bend? My oldest friend. Lovely fellow. Very tall.” {name} looks at Norma. Norma looks at {name}.',
  'Norma stops beside one small rock. “This is your stop.” Wigmore gets off. {name} gets off too. The bus swims away.',
  'There is a kingfisher on the rock, sitting on her nest. “I built it here,” says Mrs Dartle, “because nothing ever comes from the sea.”',
  'A monkey has just come from the sea. Wigmore hands her a card. “I am the Mayor of Shellbury.” “No,” says Mrs Dartle.',
  'Slosh. The tide is coming in. Slosh, slosh. The water creeps up the rock. Mrs Dartle looks at the sea. “Oh,” she says.',
  '“I’m not the Mayor,” says Wigmore quietly. “I live on a banana boat. But I can climb.” And up the old pole he climbs, with the nest.',
  'Norma swims back. “Do you live in Shellbury?” “No.” “Do you know Barnacle Bend?” “No. I think it’s a place.” “It is. Hop on.”',
  'On the way home, Wigmore writes a new card: “Wigmore. Monkey. Good at climbing.” Norma keeps it. {name} keeps one too.',
  'They pass Barnacle Bend. It is a bend. Wigmore waves at it anyway. Up on the pole, Mrs Dartle is now watching the sea.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'This is Wigmore Grandby-Chomp. He is a monkey with a very tall quiff. He is very important. He says so. He has cards that say so too. The seagulls each have one.',
  'A small wave. The banana boat tips. Plop. Wigmore is in the sea, in his duck-shaped swim ring. The banana boat does not notice. Along comes the Number 9 sea bus, with {name} on board.',
  'The sea bus is a dolphin. Her name is Norma Flatwater. She stops. “Number 9, to Shellbury. Do you live in Shellbury?” “Yes,” says Wigmore. “I am the Mayor.”',
  '“Hop on,” says Norma. Wigmore gives her a card. It is very soggy. “I also own the lighthouse,” says Wigmore. “And the pier. And the moon, at weekends.” “Hm,” says Norma.',
  '“Then you know Barnacle Bend.” “Barnacle Bend? My oldest friend! Lovely fellow. Very tall. We have lunch on Tuesdays.” {name} looks at Norma. Norma looks at {name}. Nobody says anything.',
  'Norma stops beside one small rock in the middle of the sea. “This is your stop.” Wigmore gets off. {name} gets off too, to keep Wigmore company. The bus swims away.',
  'There is a kingfisher on the rock, sitting on her nest of three blue eggs. “I built my nest out here,” says Mrs Dartle, “because nothing ever comes from the sea.”',
  'A monkey has just come from the sea. He hands her a card. “Wigmore Grandby-Chomp. Mayor of Shellbury.” Mrs Dartle reads it. “No,” she says. She has met the Mayor. The Mayor is a walrus.',
  'Slosh. The tide is coming in. Slosh, slosh. The water creeps up the rock, closer and closer to the nest. Mrs Dartle looks at the sea for the first time. “Oh,” she says.',
  '“I’m not the Mayor,” says Wigmore quietly. “I live on a banana boat. I don’t know anybody. But I can climb.” He carries the nest up the old marker pole, one careful paw at a time.',
  'Norma swims back. “Do you live in Shellbury?” “No.” “Do you know Barnacle Bend?” “No. I think it might be a place.” “It is,” says Norma. “Hop on.” Wigmore and {name} hop on.',
  'On the way home, Wigmore writes a new card. It says: “Wigmore. Monkey. Good at climbing.” Norma reads it. She tucks it behind her fin. {name} gets one too.',
  'They pass Barnacle Bend. It is a bend. Wigmore waves at it anyway. Back on the pole, Mrs Dartle is now watching the land and the sea. Both. Just in case.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'This is Wigmore Grandby-Chomp. He is a small monkey with a very tall, very combed quiff. He is very important. He says so. He has cards that say so too. All the seagulls have one.',
  'A small wave. The banana boat tips. Plop. Wigmore is in the sea, in his duck-shaped swim ring. The banana boat does not notice. It keeps going. Along comes the Number 9 sea bus, with {name} on board.',
  'The sea bus is a dolphin. Her name is Norma Flatwater. She stops beside the swim ring. “Number 9, to Shellbury. Do you live in Shellbury?” “Yes,” says Wigmore. “I am the Mayor.”',
  '“Hop on,” says Norma. Wigmore gives her a card. It is very soggy. “I also own the lighthouse,” says Wigmore. “And the pier. And the moon, at weekends.” “Hm,” says Norma. She keeps swimming.',
  '“Then you will know Barnacle Bend.” “Barnacle Bend? My oldest friend! Lovely fellow. Very tall. We have lunch on Tuesdays.” {name} looks at Norma. Norma looks at {name}. Nobody says anything. For quite a long time.',
  'Norma stops beside one small rock in the middle of the sea. “This is your stop.” Wigmore gets off. {name} gets off too, to keep Wigmore company. The bus swims away. It does not look back.',
  'There is a kingfisher on the rock, sitting on her nest of three blue eggs. “I built my nest out here,” says Mrs Dartle, “far from cats and foxes. Nothing ever comes from the sea.”',
  'A monkey has just come from the sea. He hands her a soggy card. “Wigmore Grandby-Chomp. Mayor of Shellbury.” Mrs Dartle reads it. “No,” she says. She has met the Mayor. The Mayor is a walrus.',
  'Slosh. The tide is coming in. Slosh, slosh. The water creeps up the rock, closer and closer to the nest. Mrs Dartle looks at the sea properly for the first time. “Oh,” she says. “That.”',
  '“I’m not the Mayor,” says Wigmore quietly. “I live on a banana boat. I don’t know anybody called Barnacle. But I can climb.” He carries the nest up the old marker pole, one careful paw at a time.',
  'Norma swims back. She was never very far away. “Do you live in Shellbury?” “No.” “Do you know Barnacle Bend?” “No. I think it might be a place.” “It is,” says Norma. “Hop on.”',
  'On the way home, Wigmore writes a new card with a borrowed pencil. It says: “Wigmore. Monkey. Good at climbing.” Norma reads it. She tucks it carefully behind her fin. {name} gets one too.',
  'They pass Barnacle Bend. It is a bend. Wigmore waves at it anyway. Far behind them, on top of the pole, Mrs Dartle is watching the land and the sea. Both. Just in case.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'This is Wigmore Grandby-Chomp. He is a small monkey with a very tall, very carefully combed quiff. He is very important. He says so. He has little cards that say so too, in gold letters. All the seagulls on the banana boat have one.',
  'A small wave. The banana boat tips, just a little. Plop. Wigmore is in the sea, in his duck-shaped swim ring. The banana boat does not notice. It keeps going. Along comes the Number 9 sea bus, with {name} on board.',
  'The sea bus is a dolphin. Her name is Norma Flatwater, and she has driven the Number 9 for thirty years. She stops beside the swim ring. “Number 9, to Shellbury. Do you live in Shellbury?” “Yes,” says Wigmore. “I am the Mayor.”',
  '“Hop on,” says Norma. Wigmore climbs aboard and gives her a card. It is very soggy. “I also own the lighthouse,” says Wigmore. “And the pier. And the moon, at weekends.” “Hm,” says Norma. She keeps swimming.',
  '“Then you will know Barnacle Bend.” “Barnacle Bend? My oldest friend! Lovely fellow. Very tall. Terrible at cards. We have lunch on Tuesdays.” {name} looks at Norma. Norma looks at {name}. Nobody says anything. For quite a long time.',
  'Norma stops beside one small rock in the middle of the wide, flat sea. “This is your stop.” Wigmore gets off. {name} gets off too, to keep Wigmore company. The bus swims away. It does not look back. Not even once.',
  'There is a kingfisher on the rock, sitting on her nest of three blue eggs. “I built my nest out here,” says Mrs Dartle, “far from cats and foxes and nosy weasels. Nothing ever comes from the sea. Nothing at all.”',
  'A monkey has just come from the sea. He hands her a soggy card. “Wigmore Grandby-Chomp. Mayor of Shellbury.” Mrs Dartle reads it twice. “No,” she says. She has met the Mayor of Shellbury. The Mayor is a walrus.',
  'Slosh. The tide is coming in. Slosh, slosh. The water creeps up the rock, closer and closer to the nest. Mrs Dartle looks at the sea properly for the very first time. “Oh,” she says. “That.” The eggs wobble.',
  '“I’m not the Mayor,” says Wigmore quietly. “I live on a banana boat. I don’t know anybody called Barnacle. I don’t own the moon. But I can climb.” He carries the nest up the old marker pole, one careful paw at a time.',
  'Norma swims back. It turns out she was never very far away. “Do you live in Shellbury?” “No.” “Do you know Barnacle Bend?” “No. I think it might be a place.” “It is,” says Norma. “Hop on.” They hop on.',
  'On the way home, Wigmore writes a new card with {name}’s pencil. It says: “Wigmore. Monkey. Good at climbing.” No gold letters. Norma reads it. She tucks it carefully behind her fin. {name} gets one too.',
  'They pass Barnacle Bend. It is a bend. Wigmore waves at it anyway. Far behind them, at the top of the pole, Mrs Dartle is now watching the land and the sea. Both. Just in case. The eggs are fine.',
];

export default {
  id: 'wigmore-grandby-chomp-is-very-important',
  title: 'Wigmore Grandby-Chomp Is Very Important (He Says So)',
  mood: 'daytime',
  genre: 'fablesTruth',
  voice: 'deadpan',
  touches: ['grumpy-heart', 'oops-to-wow'],
  source: { tale: 'The Monkey and the Dolphin', origin: "Aesop's Fables (Townsend no. 199)" },
  blurb:
    'Wigmore the monkey is the Mayor of Shellbury, owns the lighthouse and is best friends with Barnacle Bend. Norma the sea-bus dolphin has heard it all before. {name} rides along, and is very good at looking at Norma. Norma is very good at looking back.',
  lesson: 'Fibs get found out; telling the truth about who you are is what gets you home.',
  artStyle:
    'Flat, dry, very funny picture-book art in muted gouache with crisp cut-paper edges and lots of empty sea, in the deadpan style where the pictures say what the words don’t: wide calm horizons, sea-glass greens, sandy beige, buoy red and one sunny yellow for the banana boat. Characters have small dot eyes and tiny eyebrow changes carry every joke. Wigmore Grandby-Chomp is a small brown capuchin monkey with a cream face and an absurdly tall, glossy, carefully combed quiff of fur; he carries a stack of little white calling cards with gold letters (they go limp and soggy after he falls in) and wears a yellow duck-shaped swim ring. Norma Flatwater is a large, calm grey dolphin who is the Number 9 sea bus: a small bus-stop sign on a strap around her middle, a ticket punch on a string and a perfectly flat expression; passengers sit on a little bench saddle on her back. Mrs Dartle is a tiny, brilliant blue-and-orange kingfisher on a nest of three pale blue eggs on one small lonely rock beside an old striped marker pole. The banana boat is a cheerful yellow pleasure boat shaped like a banana, full of seagulls holding cards. The Mayor of Shellbury, shown only on a harbour poster, is a walrus. Barnacle Bend is a gentle curve of coastline with a little sign.',
  scenes: [
    'The yellow banana boat on a flat sea; Wigmore with his towering quiff handing gold-lettered cards to a row of seagulls, each already holding one.',
    'A tiny wave; Wigmore bobbing in his duck swim ring as the banana boat sails on, unaware; in the distance the Number 9 dolphin sea bus with the child on board.',
    'Norma the dolphin bus pulling up beside the swim ring, flat-faced, ticket punch dangling; Wigmore pointing proudly at himself.',
    'Wigmore on the bench saddle handing Norma a limp, dripping card; a thought bubble of him on top of a lighthouse holding the moon; Norma’s face unchanged.',
    'The coastline sliding past with a small sign reading Barnacle Bend on a curve of rocks; the child looking at Norma; Norma looking at the child.',
    'One small rock in an enormous empty sea; Wigmore and the child standing on it; Norma swimming away without looking back.',
    'Mrs Dartle the kingfisher on her nest of three blue eggs, looking firmly at the land; the sea right behind her.',
    'Wigmore offering a soggy card; Mrs Dartle reading it, unimpressed; a small inset of a harbour poster showing the real Mayor, a walrus.',
    'The tide lapping up the rock, the water almost at the nest; Mrs Dartle turning round to look at the sea for the first time; the eggs wobbling.',
    'Wigmore without his grand look, quiff drooping, climbing the striped marker pole carefully with the nest; the child steadying the bottom.',
    'Norma surfacing nearby, flat-faced as ever; it is clear she was circling all along; Wigmore and the child climbing aboard.',
    'Riding home: Wigmore writing a plain card with the child’s pencil; Norma with the card tucked behind her fin; the child holding one too.',
    'Passing Barnacle Bend; Wigmore waving at the curve of rocks; far behind, Mrs Dartle at the top of the pole looking both ways, eggs safe.',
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
      ask: 'The bus has not seen the monkey yet. What should {name} do: wave both arms, or call “Stop the bus!”?',
      options: [
        {
          icon: '👋',
          label: 'Wave both arms',
          line: '{name} waves both arms. The sea bus slows down.',
        },
        {
          icon: '🛑',
          label: 'Stop the bus!',
          line: '“Stop the bus!” calls {name}. The sea bus slows down.',
        },
      ],
    },
    {
      afterPage: 9,
      ask: 'What should {name} ask Wigmore now: “What can you really do?” or “Who are you, really?”',
      options: [
        {
          icon: '🧗',
          label: 'What can you do?',
          line: '“Wigmore, what can you really do?” asks {name}.',
        },
        {
          icon: '🐒',
          label: 'Who are you, really?',
          line: '“Wigmore, who are you, really?” asks {name}.',
        },
      ],
    },
  ],
} satisfies StarterStory;
