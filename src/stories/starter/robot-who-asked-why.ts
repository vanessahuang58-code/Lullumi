import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Hello, Querk!',
  'Wash dishes? Why?',
  'Soap chases germs!',
  'Water plants? Why?',
  'Blue celery! Wow!',
  'Wet shirts! Now dry! Why?',
  'Cold milk! Why?',
  'Why? Why? Why?',
  'Bump! Splash! Oh no.',
  'Sorry, {name}.',
  'Bad robot? Droop.',
  'Why is good!',
  'Why? Whoosh! Airplanes!',
  'Look! Try! Ask! Read!',
  'Sweep. Why? Fold. Why?',
  'What’s dust? Tiny bits!',
  'Found it! Crackle! Sock!',
  'Why, {name}? Ha!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'A big box comes to {name}’s house. A robot comes out of it! His name is Querk, and he helps with jobs around the house.',
  'The first job is to wash the dishes. Querk’s antenna curls up like a question mark. “Why?” he asks. “Why do we wash them?”',
  '“Old food can make us sick,” says {name}. “The soap washes it all away.” “Oh!” says Querk.',
  'The next job is to water the plant. Querk’s antenna curls up again. “Why?” he asks. “Why do plants drink?” “I’ll show you,” says {name}. “We need some celery and some water with color in it.”',
  '{name} puts the celery in the colored water. The next day, the leaves have turned that color! “See? The water goes all the way up to the leaves!”',
  'Next, they hang up wet shirts in the sun. After lunch, the shirts are dry! “Where did the water go?” asks Querk. “Into the air,” says {name}. “It’s in tiny bits, too small to see!”',
  'Then they put the milk away. “Why does milk go in the cold?” asks Querk. “Germs grow fast when it’s warm,” says {name}. “In the cold, they slow down. So the milk stays good!”',
  'There are lots more jobs to do. The broom is waiting. But Querk keeps asking, “Why? Why? Why?”',
  'Querk thinks so hard that he spins around. Bump! He hits the teapot. The tea spills on {name}’s picture! {name} is sad.',
  '“Why are you sad?” asks Querk. “You spilled tea on my picture,” says {name}. “When you hurt someone’s feelings, you say sorry.” “I’m sorry, {name},” says Querk.',
  'Now Querk is sad too. “A good robot doesn’t ask why,” he says. “I ask too many questions. I must be broken.”',
  '“You’re not broken!” says {name}. “It’s good to ask why! That’s how we learn new things!”',
  '“Long ago, two brothers looked at birds,” says {name}. “They asked, ‘Why don’t birds fall down?’ They tried and tried. Then they made an airplane!” Querk’s antenna goes up a little.',
  '“But what if nobody knows why?” asks Querk. “Then we find out!” says {name}. “We can look. We can try it. We can ask someone. We can read a book!”',
  'So now they do every job Querk’s way. They do one job, and he asks one why!',
  'They sweep the floor. “Why is there dust?” asks Querk. {name} looks closely. Dust is made of tiny, tiny bits. There are bits of dirt, bits of fluff from clothes, and bits of old skin! “Not my skin,” says Querk.',
  'Then they fold the socks. Oh no, one sock is gone! {name} finds it on a fuzzy sweater. It’s stuck! Crackle! “When some clothes rub together, they stick,” says {name}. “It’s called static.” Zip! Querk’s antenna stands straight up!',
  'At bedtime, Querk has one last question. “{name}, why do YOU ask why?”',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'A big box comes to {name}’s house. Out unfolds Querk, a shiny robot helper with a list of chores and a springy antenna on his head.',
  'Chore one: wash the dishes. Querk holds up a sticky plate, and the antenna curls into a question mark. “Why?”',
  '{name} explains: old food grows germs too small to see. Soap grabs the grease and lifts it off. Squeak, clean!',
  'Chore two: water the fern. The fern droops, very dramatic. Querk’s antenna curls up into a question mark again. “Why do plants drink?” “Let’s find out,” says {name}, and gets some celery.',
  'Experiment! {name} puts a stick of celery in the colored water. Next morning, the leaves have changed color! The water climbed all the way up the stem.',
  'Chore three: hang up the wet shirts. After lunch, they’re dry. Up goes Querk’s question mark. “Why? Where did the water go?” “Into the air!” says {name}. “The sun warms it, and it floats off in bits too tiny to see.”',
  'Chore four: put the milk back in the fridge. “Why does milk need to be cold?” “Germs again!” says {name}. “They grow fast when it’s warm. The cold slows them down, so the milk stays good for longer.”',
  'The chore list grows. The broom taps its bristles. The socks sulk in a heap. But Querk keeps asking: “Why? Why? Why?”',
  'Querk spins, thinking hard, and bumps the teapot. Splash! Tea all over {name}’s drawing. {name}’s lip wobbles.',
  '“Why is {name} sad?” asks Querk. “You spilled tea on my drawing,” says {name}. “Saying sorry helps fix a hurt feeling.” “Sorry, {name},” says Querk, and he means it.',
  'Then Querk’s antenna droops. “A good robot doesn’t ask why. Querk is broken.” A tiny tear of oil drips down.',
  '“You’re not broken!” says {name}. “Asking why is how everybody learns. Scientists ask why all day long!”',
  '“Two brothers once watched birds and asked how they stay up,” says {name}. “They tried lots of ideas, and lots of them crashed. Then they built an airplane that flew!” Querk’s antenna lifts a little.',
  '“But what if you don’t know the answer?” asks Querk. “Then I get to find out!” says {name}. There are four good ways: look closely, try it, ask somebody, or read a book.',
  'So they finish the chores the Querk way: one chore, one why. Sweep. Why is there dust? Fold socks. Why pairs?',
  'Why is there dust? They look closely with a magnifying glass. Dust is a mix of tiny bits: dirt from outside, fluff from clothes, hair, and even old skin. “Not mine,” says Querk. “I’m metal.”',
  'But one sock is missing! {name} finds it stuck to a fuzzy sweater. Crackle! “When some things rub together, they get a tiny bit of electricity,” says {name}. “It makes them stick. It’s called static.” Querk’s antenna stands straight up!',
  'That night, every chore is checked. At the bottom, Querk has added: “Ask {name}: why do you ask why?” Ha!',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'A big box comes to {name}’s house. Out unfolds Querk, a shiny robot helper with a long chore list, two careful clamps for hands, and a springy antenna on top.',
  'Chore one: wash the dishes. The plates clatter, grumpy and sticky. Querk holds one up, and the antenna slowly curls into a question mark. “Why?”',
  '{name} explains: leftover food grows germs, much too small to see. Soap grabs the grease and lifts it right off. {name} shows Querk. Squeak, squeak, clean!',
  'Chore two: water the fern by the window. The fern droops, very dramatic, with a big leafy sigh. Querk’s antenna curls up again. “Why do plants drink?”',
  'Experiment! {name} stands a stick of celery in a glass of colored water. Next morning, the leaves have changed color! Water climbs up tiny tubes in the stem.',
  'Chore three: hang the wet shirts in the sun. After lunch, every one is dry. Up curls the question mark. “Why? Who took the water?” “The air did!” says {name}. “The sun warms the water, and it floats away in bits too tiny to see.” Querk looks at the sky with great respect.',
  'Chore four: put the milk back in the fridge. Querk stands there with the door open. “Why does milk need to be cold?” “Germs again!” says {name}. “They grow quickly when they’re warm. The cold makes them very, very slow, so the milk stays fresh.” “And why must I shut the door?” asks Querk. “So the cold stays in!”',
  'The chore list keeps growing. The broom taps its bristles. The socks sulk in a lumpy heap. But Querk keeps asking: “Why? Why? Why?” The antenna never uncurls.',
  'Querk spins around, thinking very hard, and bumps the teapot. Splash! Tea all over {name}’s best drawing of a whale. {name}’s lip starts to wobble.',
  '“Why is {name} sad?” asks Querk. {name} explains: when we hurt someone, even by accident, saying sorry helps fix the feeling. “Sorry, {name},” says Querk, very softly.',
  'Then Querk’s antenna droops all the way down. “A good robot doesn’t ask why,” says Querk. “Querk must be broken.” A tiny tear of oil drips down.',
  '“You’re not broken!” says {name}. “Asking why is how everybody learns. Scientists ask why all day long. Even Dad asks why, and Dad says sorry to tables!”',
  '“Listen,” says {name}. “Two brothers, Orville and Wilbur Wright, watched birds and wondered how they stay up in the air. They asked, they tried, they crashed, and they asked again. In the end, they built an airplane that flew!” Querk’s antenna lifts, just a little.',
  '“But what if YOU don’t know why?” asks Querk. {name} grins. “That’s the best part. Then we find out together!” They write a list: Look closely. Try it. Ask someone who knows. Read a book. Querk tapes the list to his own shiny tummy.',
  'So they finish the chores the Querk way: one chore, one why. Sweep the floor. Why is there dust? Fold the socks. Why do socks come in pairs?',
  'So why IS there always dust? They look at some through a magnifying glass. It’s a mix of tiny bits: dirt from people’s shoes, fluff from clothes, crumbs, pet hair and flakes of old skin. “I don’t drop bits,” says Querk proudly. “Except that screw.”',
  'But today, one sock is missing. They find it hiding on the back of a fuzzy sweater, stuck tight. {name} pulls. Crackle! “When some things rub together, a tiny bit of electricity jumps from one to the other,” says {name}. “Then they cling. It’s called static.” Zip! Querk’s antenna shoots straight up. “Again!” says Querk.',
  'That night, every chore on the list is checked. At the very bottom, in wobbly robot writing, Querk has added one more: “Ask {name}: why do you ask why?”',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'A big box comes to {name}’s house. Out unfolds Querk, a shiny robot helper with a long chore list, two careful clamps for hands, and a springy antenna that bobs on top like a spring.',
  'Chore one: wash the dishes. The plates clatter in the sink, grumpy and sticky. Querk holds one up, and the antenna slowly, slowly curls into a question mark. “Why?”',
  '{name} explains: leftover food grows germs, much too small to see, and some of them can make us sick. Soap grabs the grease and lifts it right off. {name} shows Querk. Squeak, squeak, clean!',
  'Chore two: water the fern by the window. The fern droops, very dramatic, with a big leafy sigh, as if it hasn’t had a drink in years. Querk’s antenna curls up again. “Why do plants drink?”',
  'Experiment! {name} stands a stick of celery in a glass of colored water. Next morning, the leaves have changed color! Water climbs up tiny tubes inside the stem, all the way to the leaves.',
  'Chore three: hang the wet shirts in the sun. After lunch, every one is dry. Up curls the question mark. “Why? Who took the water?” “The air did!” says {name}. “The sun warms the water, and it floats away in bits too tiny to see.” It’s called evaporation. Puddles do it, too. Querk looks at the sky with great respect.',
  'Chore four: put the milk back in the fridge. Querk stands there with the door open. “Why does milk need to be cold?” “Germs again!” says {name}. “They grow quickly when they’re warm. The cold makes them very, very slow, so the milk stays fresh.” Leave it out all day, and it turns sour and lumpy. “And why must I shut the door?” asks Querk. “So the cold stays in!”',
  'The chore list keeps growing. The broom taps its bristles. The socks sulk in a lumpy heap. The laundry basket huffs. But Querk keeps asking: “Why? Why? Why?” The antenna never uncurls.',
  'Querk spins around, thinking very, very hard, and bumps the teapot. Splash! Tea all over {name}’s best drawing of a whale. The whale turns brown. {name}’s lip starts to wobble.',
  '“Why is {name} sad?” asks Querk. {name} explains: when we hurt someone, even by accident, saying sorry helps fix the hurt feeling inside. It shows we care. “Sorry, {name},” says Querk, very softly.',
  'Then Querk’s antenna droops all the way down, flat as a noodle. “A good robot doesn’t ask why,” says Querk. “A good robot just does chores. Querk must be broken.” A tiny tear of oil drips down.',
  '“You’re not broken!” says {name}. “Asking why is how everybody learns. Scientists ask why all day long. Even Dad asks why, and Dad says sorry to tables when he bumps them!”',
  '“Listen,” says {name}. “Two brothers, Orville and Wilbur Wright, watched birds and wondered how they stay up in the air. They asked, they tried, they crashed, and they asked again. In the end, they built an airplane that flew!” “All because of a question?” says Querk. “Because of about a thousand questions,” says {name}. Querk’s antenna lifts, just a little.',
  '“But what if YOU don’t know why?” asks Querk. {name} grins. “That’s the best part. Then we find out together!” They write a list: Look closely. Try it. Ask someone who knows. Read a book. And if two books don’t agree, read a third. Querk tapes the list to his own shiny tummy.',
  'So they finish the chores the Querk way: one chore, one why. Sweep the floor. Why is there always dust? Fold the socks. Why do socks come in pairs? Why does one always go missing?',
  'So why IS there always dust? They look at some through a magnifying glass. It’s a mix of tiny bits: dirt from people’s shoes, fluff from clothes, crumbs, pet hair and flakes of old skin. Your skin is always growing new bits and dropping old ones. “I don’t drop bits,” says Querk proudly. “Except that screw.”',
  'But today, one sock is missing. They find it hiding on the back of a fuzzy sweater, stuck tight. {name} pulls. Crackle! “When some things rub together, a tiny bit of electricity jumps from one to the other,” says {name}. “Then they cling. It’s called static.” It’s the same thing that makes your hair stand up when you pull off a wool hat. Zip! Querk’s antenna shoots straight up. “Again!” says Querk.',
  'That night, every chore on the list has a check. At the very bottom, in wobbly robot writing, Querk has added one more line: “Ask {name}: why do you ask why?” And {name} laughs and laughs.',
];

/** Ages 8-9 challenging. */
const step6: PageTexts = [
  'A big box comes to {name}’s house with a sticker that says HELPER INSIDE. Out unfolds Querk, a shiny robot with a long chore list, two careful clamps for hands, and a springy antenna that bobs on top like a spring.',
  'Chore one: wash the dishes. The plates clatter in the sink, grumpy and sticky with last night’s spaghetti. Querk holds one up to the light, and the antenna slowly, slowly curls into a question mark. “Why?”',
  '{name} explains: leftover food grows germs, much too small to see, and some of them can make us sick. Soap grabs onto the grease and lifts it right off the plate. {name} shows Querk. Squeak, squeak, clean!',
  'Chore two: water the fern by the window. The fern droops, very dramatic, with a big leafy sigh, as if it hasn’t had a drink in a hundred years. Querk’s antenna curls up again. “Why do plants even drink?”',
  'Experiment! {name} stands a stick of celery in a glass of colored water. Next morning, the leaves have changed color! Plants pull water up through tiny tubes inside the stem, all the way to the very tips of the leaves.',
  'Chore three: hang the wet shirts in the sun. After lunch, every one is dry. Up curls the question mark. “Why? Who took the water?” “The air did!” says {name}. “The sun warms the water, and it floats away in bits too tiny to see.” It’s called evaporation. Puddles do it, too. Querk looks at the sky with great respect. “Thank you for drying our shirts,” he tells it.',
  'Chore four: put the milk back in the fridge. Querk stands there with the door open. “Why does milk need to be cold?” “Germs again!” says {name}. “They grow quickly when they’re warm. The cold makes them very, very slow, so the milk stays fresh.” Leave it out all day, and it turns sour and lumpy. “And why must I shut the door?” asks Querk. Beep, beep, beep, goes the fridge. “So the cold stays in!”',
  'The chore list keeps growing. The broom taps its bristles impatiently. The socks sulk in a lumpy heap. The laundry basket huffs. But Querk keeps asking: “Why? Why? Why?” The antenna never uncurls, not even once.',
  'Querk spins around in a circle, thinking very, very hard, and bumps the teapot. Splash! Tea pours all over {name}’s best drawing of a whale. The blue whale turns brown. {name}’s lip starts to wobble.',
  '“Why is {name} sad?” asks Querk. {name} explains: when we hurt someone, even by accident, saying sorry helps fix the hurt feeling inside. It shows we care about them. “Sorry, {name},” says Querk, very softly.',
  'Then Querk’s antenna droops all the way down, flat as a noodle. “A good robot doesn’t ask why,” says Querk. “A good robot just does chores and doesn’t spill tea. Querk must be broken.” A tiny tear of oil drips down.',
  '“You’re not broken!” says {name}. “Asking why is how everybody learns. Scientists ask why all day long, and that’s how they find things out. Even Dad asks why, and Dad says sorry to tables when he bumps them!”',
  '“Listen,” says {name}. “Two brothers, Orville and Wilbur Wright, watched birds and wondered how they stay up in the air. They asked, they tried, they crashed, and they asked again. In the end, they built an airplane that flew!” “All because of a question?” says Querk. “Because of about a thousand questions,” says {name}. Querk’s antenna lifts, just a little, and then a little more.',
  '“But what if YOU don’t know why?” asks Querk. {name} grins. “That’s the best part. Then we find out together!” They write a list: Look closely. Try it. Ask someone who knows. Read a book. And if two books don’t agree, read a third. Querk tapes the list to his own shiny tummy, right where a robot can always find it.',
  'So they finish the chores the Querk way: one chore, one why. Sweep the floor. Why is there always dust? Fold the socks. Why do socks come in pairs? And why, in every house in the world, does one always go missing?',
  'So why IS there always dust? They look at some through a magnifying glass. It’s a mix of tiny bits: dirt from people’s shoes, fluff from clothes, crumbs, pet hair and flakes of old skin. Your skin is always growing new bits and dropping old ones. “I don’t drop bits,” says Querk proudly. Something goes ting on the floor. “Except that screw.”',
  'But today, one sock is missing. They find it hiding on the back of a fuzzy sweater, stuck tight. {name} pulls. Crackle! “When some things rub together, a tiny bit of electricity jumps from one to the other,” says {name}. “Then they cling. It’s called static.” It’s the same thing that makes your hair stand up when you pull off a wool hat. Zip! Querk’s antenna shoots straight up. “Again!” says Querk, who has never had a hairdo before.',
  'That night, every chore on the list has a check beside it. At the very bottom, in wobbly robot writing, Querk has added one more line: “Ask {name}: why do you ask why?” And {name} laughs and laughs, and starts to answer.',
];

export default {
  id: 'robot-who-asked-why',
  title: 'The Robot Who Asked Why',
  mood: 'daytime',
  genre: 'robots',
  voice: 'curious-why',
  touches: ['ask-why', 'objects-with-feelings'],
  blurb:
    'Querk the robot helper is supposed to do chores, but every chore makes its antenna curl into a question mark. {name} answers each why, with a soap trick and a celery experiment, and shows Querk that asking why is how everyone learns.',
  lesson: 'Asking why is not a problem; it is how we learn.',
  artStyle:
    'Warm, textured colored-pencil and watercolor art with lots of white space and little handwritten notes floating around, like a curious child’s sketchbook: a sunny, slightly messy family kitchen and living room where the everyday things have tiny faces (grumpy sticky plates, a dramatic drooping fern, a tapping broom, a heap of sulking socks, a startled teapot). Querk is a round, mint-green robot on one wheel with clamp hands and a springy antenna that curls into a glowing question mark whenever Querk wonders. The chore list appears as a long paper scroll with checkboxes. A tall dad keeps apologizing to furniture in the background. Palette: mint, tea brown, celery green, sunny cream and a pop of whale blue.',
  scenes: [
    'Querk unfolding from a big box marked HELPER INSIDE.',
    'Querk holding a sticky plate, antenna curled into a question mark.',
    '{name} showing Querk soapy bubbles lifting grease off a plate.',
    'A dramatic drooping fern; Querk’s antenna curling again.',
    'A stick of celery in colored water, its leaves changing color.',
    'Wet shirts on a clothesline in the sun, faint wisps of water rising; Querk holding a peg, antenna curled.',
    'The open fridge glowing, Querk holding a milk carton, small sleepy germs drawn in cold air.',
    'The chore list growing; the broom tapping, socks sulking.',
    'Querk bumping the teapot; tea splashing onto a whale drawing.',
    'Querk saying sorry to {name}, antenna low.',
    'Querk with a drooping antenna and a tiny oil tear.',
    '{name} cheering Querk up; Dad apologizing to a table behind them.',
    'A thought-cloud of people asking why: someone watching birds and drawing wings, someone looking up at the moon; Querk’s antenna lifting.',
    '{name} and Querk with a stack of library books, a magnifying glass and a paper labeled LOOK, TRY, ASK, READ.',
    '{name} and Querk sweeping and folding socks together.',
    'A sunbeam full of floating dust; Querk with a magnifying glass, {name} pointing.',
    'A striped sock stuck to a fuzzy sweater, little sparks between them; Querk’s antenna standing straight up.',
    'The finished chore list with Querk’s new question at the bottom.',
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
      ask: 'What color water should {name} stand the celery in: blue or red?',
      options: [
        {
          icon: '💙',
          label: 'Blue water',
          line: '{name} stirs blue drops into a glass of water.',
        },
        {
          icon: '❤️',
          label: 'Red water',
          line: '{name} stirs red drops into a glass of water.',
        },
      ],
    },
    {
      afterPage: 10,
      ask: 'How should Querk make it up to {name}: a new drawing or a careful hug?',
      options: [
        {
          icon: '🎨',
          label: 'A new drawing',
          line: 'Querk draws {name} a new whale, wobbly but very blue.',
        },
        {
          icon: '🤗',
          label: 'A careful hug',
          line: 'Querk gives {name} a careful, clanky robot hug.',
        },
      ],
    },
  ],
} satisfies StarterStory;
