import type { PageTexts, StarterStory } from '../types';

// Told mostly in back-and-forth talk between Cheddar and Grandma, a bickering
// bedtime duet that turns out to be how they say "I love you".

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  '“Bedtime!” “Not yet!”',
  '“Rock.” “Cheese!” “Rock.” “CHEESE!”',
  '“Why cheese?” asks {name}.',
  '“A story!” says Grandma.',
  'Baby Cheddar cries.',
  'Up to the window.',
  'Moon behind the cheese!',
  '“Cheese!” says Baby Cheddar.',
  'That is his name!',
  'Grandpa looked up too.',
  'An old telescope!',
  'Holes! Holey cheese!',
  'Seed cake. Yum!',
  '“Rock.” “Cheese.” Giggles.',
  'Hugs for {name}.',
  'Goodnight, moon. Cheese.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  '{name} is sleeping at Cheddar’s house. Cheddar is a little mouse. He lives in a windmill with his grandma. “It’s bedtime,” says Grandma.',
  '“The moon is made of cheese!” says Cheddar. “No, it’s made of rock,” says Grandma. Then she whispers it. But Grandma can’t whisper! Her whisper is so LOUD! “ROCK!”',
  '{name} laughs. “Why do you think it’s cheese?” {name} asks Cheddar.',
  '“I know why,” says Grandma. “I’ll tell you the story.” “I’ll tell it!” says Cheddar. “You were a baby,” says Grandma. “You don’t remember!” So Grandma tells it.',
  'When Cheddar was a tiny baby, he couldn’t sleep one night. He cried and cried.',
  'So Grandma picked him up and took him to the top of the windmill. They looked out of the little round window.',
  'They could see a house. A big, round cheese was sitting in its window. Then the moon came up right behind the cheese! It made the cheese glow!',
  'Baby Cheddar stopped crying. He pointed at it. And he said his very first word. “Cheese!” He thought the moon was cheese!',
  '“Cheddar is a kind of cheese,” says Grandma. “So that’s what we named you!” “Oh!” says Cheddar. “I didn’t know that!”',
  '“Your grandpa was just like you,” says Grandma. “He thought the stars were made of sugar!”',
  'Grandma opens a big box. Grandpa’s old telescope is inside! You look in it to see things that are very far away. “This is for you,” she says.',
  'They look at the moon. It’s full of round holes. “Cheese has holes too!” says Cheddar. “I told you! It’s cheese!”',
  'Now it’s time for a snack. Grandma made a cake with seeds and berries. Yum! Mice love seeds. Cheddar eats three pieces!',
  '“It’s okay if we don’t think the same thing,” says Grandma. “We still love each other.” “Rock,” says Cheddar. “Cheese,” says Grandma. They both laugh.',
  'Grandma tucks {name} and Cheddar into bed, next to the round window. The moon shines in.',
  '“Cheese,” whispers Cheddar. “ROCK,” whispers Grandma. It’s so loud that an owl far away hears it. Hoo! Goodnight, {name}.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  '{name} is sleeping over at the old windmill. “Bedtime, mice and guests,” says Grandma. “Not until you say it,” says Cheddar. “Say what?” “That the moon is cheese.” (Grandma has one problem: she cannot whisper. Her whisper is louder than most mice shouting.)',
  '“The moon is rock,” says Grandma. “Cheese,” says Cheddar. “Rock.” “Cheese.” “ROCK.” “CHEESE!” Outside the window, the moon comes up, big and yellow.',
  '{name} giggles. “Cheddar, how did you ever start thinking the moon was cheese?” Grandma’s eyes twinkle. “Ooh, I know that story.”',
  '“I’ll tell it,” says Cheddar. “You were a baby,” says Grandma. “You don’t remember.” “I remember everything.” “Then what color was your blanket?” Cheddar is quiet. Grandma tells it.',
  '“When you were smaller than a peanut,” says Grandma, “there was a cold night when you just would not sleep. You cried and cried and cried.” “I did not cry.” “You cried.”',
  '“So I carried you up all the windmill stairs, to the little round window at the very top,” says Grandma. “And we looked out at the farmhouse.”',
  '“On the farmhouse windowsill sat a big, round, yellow cheese. And just then, the moon came up right behind it. The cheese glowed like it was full of light.”',
  '“You stopped crying. You pointed your tiny paw. And you said your very first word.” Cheddar sits up. “Cheese!” “Cheese,” says Grandma. “See?” says Cheddar. “I was right.”',
  '“Every night after that, I took you to the window, you said ‘Cheese,’ and you fell asleep. That’s how you got your name.” Cheddar is very quiet. “I didn’t know that part.”',
  '“Your grandpa was just the same,” says Grandma. “He was sure the stars were sugar crumbs.” “Were they?” asks {name}. “No,” says Grandma. “But he never stopped looking up.”',
  'Grandma opens an old trunk and takes out Grandpa’s telescope, made from a paper tube and a drop of dew. “He’d want you to have this.”',
  'They take turns looking at the moon. It is covered in round holes. “Holes!” cries Cheddar. “Holey cheese!” Grandma laughs. “I never said it wasn’t holey.”',
  'Grandma brings out a seed cake with berries on top. “Mice like seeds and berries best, you know.” Cheddar eats three slices. “Don’t tell anyone,” he says.',
  '“You know,” says Grandma, “we don’t have to agree to love each other.” Cheddar thinks. “Rock,” he says, very softly. Then: “Cheese.” And they both laugh. “SHH,” whispers Grandma, so loudly that the curtains flutter.',
  'Grandma tucks {name} and Cheddar into the cozy bed by the round window. “Say it, Grandma,” whispers Cheddar. “The moon is… very beautiful.” “That’s not cheese.” “It’s close.”',
  '“Cheese,” whispers Cheddar. “Rock,” whispers Grandma. The moon glows over the windmill like a big round cheese, or a big round rock. Outside, an owl hoots back. Grandma’s whispers carry a very long way. Goodnight, {name}.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  '{name} is sleeping over at the old windmill, where Cheddar the mouse lives with his grandma. “Bedtime, mice and guests,” says Grandma. “Not until you say it,” says Cheddar. “Say what?” “That the moon is cheese.” (Grandma has one problem: she cannot whisper. Her whisper is louder than most mice shouting.)',
  '“The moon is rock,” says Grandma, fluffing a pillow. “Cheese,” says Cheddar. “Rock.” “Cheese.” “ROCK.” “CHEESE!” Outside the little round window, the moon comes up, big and yellow, as if it wants to hear who wins.',
  '{name} giggles. “Cheddar, how did you ever start thinking the moon was made of cheese?” Grandma’s eyes begin to twinkle. “Ooh,” she says. “I know that story.”',
  '“I’ll tell it,” says Cheddar. “You were a baby,” says Grandma. “You don’t remember.” “I remember everything.” “Then what color was your blanket?” Cheddar opens his mouth. Then he closes it. Grandma tells the story.',
  '“When you were smaller than a peanut,” says Grandma, “there was one cold autumn night when you just would not go to sleep. You cried and cried and cried.” “I did not cry.” “You cried like a squeaky door.”',
  '“So I wrapped you in your blanket and carried you up all the windmill stairs, round and round, to the little round window at the very top,” says Grandma. “And together we looked out at the farmhouse.”',
  '“On the farmhouse windowsill sat a big, round, yellow cheese, cooling in the night air. And just then, the moon came up right behind it. The cheese glowed as if somebody had filled it with light.”',
  '“You stopped crying. You pointed your tiny paw. And you said your very first word.” Cheddar sits straight up. “Cheese!” “Cheese,” says Grandma, nodding. “See?” says Cheddar to {name}. “I was right from the very start.”',
  '“Every night after that, I carried you up to the window. You’d point and say ‘Cheese,’ and then you’d fall fast asleep. That’s how you got your name, little Cheddar.” Cheddar is quiet for a long time. “I didn’t know that part.”',
  '“Your grandpa was just the same,” says Grandma softly. “He was sure the stars were crumbs of sugar.” “Were they?” asks {name}. “No,” says Grandma. “They’re suns, very far away. But he never once stopped looking up.”',
  'Grandma opens an old wooden trunk and lifts out Grandpa’s telescope. He made it himself, from a paper tube and one perfect drop of morning dew. “He would want you to have this, Cheddar.”',
  'They take turns peeking at the moon. Up close, it is covered in round dips and holes. “Holes!” cries Cheddar. “Look, Grandma! Holey cheese!” Grandma laughs her crinkly laugh. “Well, I never said it wasn’t holey.”',
  'Grandma brings out a seed cake with berries on top. “Mice like seeds and berries best, you know,” she says. “Much more than cheese.” Cheddar eats three slices and licks his whiskers. “Don’t tell anyone,” he whispers.',
  '“You know,” says Grandma, “we don’t have to agree about everything to love each other.” Cheddar thinks about that. “Rock,” he says, very softly, to be kind. Then, even more softly: “Cheese.” And they both laugh until they snort. “SHH,” whispers Grandma, so loudly that the curtains flutter.',
  'Grandma tucks {name} and Cheddar into the cozy bed by the round window and pulls up the patchwork quilt. “Say it, Grandma,” whispers Cheddar. Grandma looks out at the moon. “The moon is… very, very beautiful.” “That’s not cheese.” “It’s close.”',
  '“Cheese,” whispers Cheddar, with his eyes closed. “Rock,” whispers Grandma, kissing his ears. The moon glows over the old windmill like a big round cheese, or a big round rock, or a little of both. Outside, an owl hoots back. Grandma’s whispers carry a very long way. Goodnight, {name}.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  '{name} is sleeping over at the old windmill at the edge of the wheat field, where Cheddar the mouse lives with his grandma. “Bedtime, mice and guests,” says Grandma, clapping her paws. “Not until you say it,” says Cheddar, folding his arms. “Say what?” “That the moon is cheese.” (Grandma has one problem: she cannot whisper. Her whisper is louder than most mice shouting.)',
  '“The moon is rock,” says Grandma, fluffing a pillow. “Cheese,” says Cheddar. “Rock.” “Cheese.” “ROCK.” “CHEESE!” Outside the little round window, the moon slowly comes up over the fields, big and yellow, as if it wants to hear who wins this time.',
  '{name} giggles into the pillow. “Cheddar, how did you ever start thinking that the moon was made of cheese?” Grandma’s eyes begin to twinkle behind her spectacles. “Ooh,” she says, settling into her rocking chair. “I know that story.”',
  '“I’ll tell it,” says Cheddar. “You were only a baby,” says Grandma. “You don’t remember.” “I remember everything.” “Then what color was your blanket?” Cheddar opens his mouth. Then he closes it again. Grandma rocks, and tells the story.',
  '“When you were smaller than a peanut,” says Grandma, “there was one cold autumn night when you just would not go to sleep. Not for warm milk, not for a lullaby. You cried and cried and cried.” “I did not cry.” “You cried like a squeaky door in the wind.”',
  '“So I wrapped you up in your blanket and carried you up all the windmill stairs, round and round and round, to the little round window at the very, very top,” says Grandma. “And together we looked out at the farmhouse in the dark.”',
  '“On the farmhouse windowsill sat a big, round, yellow cheese, cooling in the night air. And just at that moment, the moon came up, exactly behind it. The cheese glowed, golden and bright, as if somebody had filled it right up with light.”',
  '“You stopped crying at once. You pointed your tiny paw. And you said your very first word.” Cheddar sits straight up in bed. “Cheese!” “Cheese,” says Grandma, nodding. “See?” says Cheddar to {name}. “I was right from the very beginning.”',
  '“Every night after that, I carried you up to the window. You’d point and say ‘Cheese,’ and then you’d fall fast asleep on my shoulder. That’s how you got your name, little Cheddar.” Cheddar is quiet for a long, long time. “I didn’t know that part,” he says.',
  '“Your grandpa was just the same, you know,” says Grandma softly. “He was quite sure the stars were crumbs of sugar.” “Were they?” asks {name}. “No,” says Grandma. “They’re suns, very far away. But he never once stopped looking up, and he never stopped wondering.”',
  'Grandma opens an old wooden trunk at the foot of the bed and carefully lifts out Grandpa’s telescope. He made it himself, from a paper tube, a bit of string and one perfect drop of morning dew for the glass. “He would want you to have this, Cheddar.”',
  'They take turns peeking at the moon through Grandpa’s telescope. Up close, it is covered all over in round dips and holes. “Holes!” cries Cheddar. “Look, Grandma! Holey cheese!” Grandma laughs her crinkly, rustly laugh. “Well, I never said it wasn’t holey.”',
  'Grandma brings out a seed cake with berries on top. “Mice like seeds and berries best, you know,” she says. “Much more than cheese. Scientists say so.” Cheddar eats three slices and licks every crumb off his whiskers. “Don’t tell anyone,” he whispers to {name}.',
  '“You know,” says Grandma, “we don’t have to agree about everything to love each other very much.” Cheddar thinks about that for a while. “Rock,” he says, very softly, just to be kind. Then, even more softly: “Cheese.” And they both laugh until they snort. “SHH,” whispers Grandma, so loudly that the curtains flutter.',
  'Grandma tucks {name} and Cheddar into the cozy bed by the round window and pulls the patchwork quilt up to their chins. “Say it, Grandma,” whispers Cheddar. Grandma looks out at the moon for a long moment. “The moon is… very, very beautiful.” “That’s not cheese.” “It’s close.”',
  '“Cheese,” whispers Cheddar, with his eyes already closed. “Rock,” whispers Grandma, and kisses him between the ears. The moon glows over the old windmill like a big round cheese, or a big round rock, or maybe a little bit of both. Outside, an owl hoots back. Grandma’s whispers carry a very long way. Goodnight, {name}.',
];

/** Ages 8-9 challenging. */
const step6: PageTexts = [
  '{name} is sleeping over at the old windmill at the edge of the wheat field, where Cheddar the mouse lives with his grandma, three hundred dried peas and a great many opinions. “Bedtime, mice and guests,” says Grandma, clapping her paws. “Not until you say it,” says Cheddar, folding his arms. “Say what?” “That the moon is cheese.” (Grandma has one problem: she cannot whisper. Her whisper is louder than most mice shouting.)',
  '“The moon is rock,” says Grandma, fluffing a pillow without looking up. “Cheese,” says Cheddar. “Rock.” “Cheese.” “ROCK.” “CHEESE!” Outside the little round window, the moon slowly lifts itself over the fields, big and yellow, as if it would quite like to know who wins this time.',
  '{name} giggles into the pillow. “Cheddar, how did you ever start thinking that the moon was made of cheese?” Grandma’s eyes begin to twinkle behind her tiny spectacles. “Ooh,” she says, settling into her creaky rocking chair. “Now that is a story I know very well.”',
  '“I’ll tell it,” says Cheddar quickly. “You were only a baby,” says Grandma. “You don’t remember.” “I remember everything.” “Then what color was your blanket?” Cheddar opens his mouth. Then he closes it again, and his ears go pink. Grandma rocks, creak, creak, and tells the story.',
  '“When you were smaller than a peanut,” says Grandma, “there was one cold autumn night when you simply would not go to sleep. Not for warm milk, not for a lullaby, not even for your grandpa’s silly faces. You cried and cried and cried.” “I did not cry.” “You cried like a squeaky door in a windstorm.”',
  '“So I wrapped you up snugly in your blanket and carried you up all the windmill stairs, round and round and round, past the grinding stones and the flour sacks, to the little round window at the very, very top,” says Grandma. “And together we looked out at the farmhouse in the dark.”',
  '“On the farmhouse windowsill sat a big, round, yellow cheese, cooling in the night air. And just at that moment, the moon came up over the hill, exactly behind it, as if they had planned it. The cheese glowed, golden and bright, as though somebody had filled it right up with light.”',
  '“You stopped crying at once. You stretched out your tiny paw and pointed. And you said your very first word.” Cheddar sits bolt upright in bed. “Cheese!” “Cheese,” says Grandma, nodding slowly. “See?” says Cheddar, turning to {name}. “I was right from the very beginning.”',
  '“Every night after that, I carried you up to the window. You would point and say ‘Cheese,’ and then you’d fall fast asleep on my shoulder, warm as a bun. That’s how you got your name, little Cheddar.” Cheddar is quiet for a long, long time. “I didn’t know that part,” he says at last.',
  '“Your grandpa was just the same, you know,” says Grandma softly. “He was absolutely certain the stars were crumbs of sugar that someone had spilled.” “Were they?” asks {name}. “No,” says Grandma. “They’re suns, very far away. But he never once stopped looking up, and he never once stopped wondering. That’s what dreamers do.”',
  'Grandma opens the old wooden trunk at the foot of the bed and carefully lifts out Grandpa’s telescope. He made it himself, from a paper tube, a bit of string and one perfect drop of morning dew for the glass, and he polished it every night. “He would want you to have this, Cheddar.”',
  'They take turns peeking at the moon through Grandpa’s telescope. Up close, it is covered all over in round dips and holes and bumpy craters. “Holes!” cries Cheddar, bouncing on the bed. “Look, Grandma! Holey cheese!” Grandma laughs her crinkly, rustly, paper-bag laugh. “Well, I never said it wasn’t holey.”',
  'Grandma brings out a seed cake with sticky berries on top. “Mice like seeds and berries best, you know,” she says. “Much more than cheese. Scientists say so.” Cheddar eats three slices and carefully licks every last crumb off his whiskers. “Don’t tell anyone,” he whispers to {name}. “It would ruin my reputation.”',
  '“You know,” says Grandma, “we don’t have to agree about everything to love each other very, very much.” Cheddar thinks about that for a while, the way you think about a puzzle. “Rock,” he says, very softly, just to be kind. Then, even more softly: “Cheese.” And they both laugh until they snort. “SHH,” whispers Grandma, so loudly that the curtains flutter.',
  'Grandma tucks {name} and Cheddar into the cozy bed by the round window and pulls the patchwork quilt right up to their chins. “Say it, Grandma,” whispers Cheddar. Grandma looks out at the moon for a long, quiet moment. “The moon is… very, very beautiful.” “That’s not cheese.” “It’s close.”',
  '“Cheese,” whispers Cheddar, with his eyes already closed. “Rock,” whispers Grandma, and kisses him softly between the ears. The moon glows over the old windmill like a big round cheese, or a big round rock, or maybe, just maybe, a little bit of both. Outside, an owl hoots back. Grandma’s whispers carry a very long way. Goodnight, {name}.',
];

export default {
  id: 'grandma-says-the-moon-is-not-cheese',
  title: 'Grandma Says the Moon Is Not Cheese',
  mood: 'bedtime',
  genre: 'friends',
  blurb:
    '“Rock.” “Cheese.” “ROCK.” “CHEESE!” At a sleepover in the old windmill, {name} finds out how Cheddar the mouse got his name, and why he’s so sure the moon is cheese.',
  lesson: 'Families can disagree and still love each other, and dreamers never stop looking up.',
  artStyle:
    'Cozy, warm-lit bedtime picture-book art in watercolour and ink, in the Lullumi Storybook Galaxy look. Inside the top of an old windmill: a little round window, a patchwork quilt, a rocking chair, wooden beams, flour sacks and strings of dried peas. Cheddar is a small round tan mouse with big pink ears; Grandma is a tiny silver-gray mouse with round spectacles and a knitted shawl. A flashback in softer, faded colours shows baby Cheddar in a blue blanket at the round window, looking at a farmhouse where a round yellow cheese glows with the rising moon behind it. Grandpa’s homemade telescope is a paper tube with a dewdrop lens. Calm, golden and dreamy.',
  scenes: [
    'Inside the windmill bedroom: the child in pajamas, Cheddar with folded arms, Grandma fluffing a pillow.',
    'Cheddar and Grandma face to face arguing, the moon rising in the round window.',
    'The child giggling; Grandma’s eyes twinkling in her rocking chair.',
    'Cheddar trying to tell it, Grandma holding up a tiny blanket.',
    'Flashback: baby Cheddar crying in a blue blanket, Grandma rocking him.',
    'Flashback: Grandma carrying baby Cheddar up the winding windmill stairs.',
    'Flashback: the farmhouse windowsill with a round cheese glowing as the moon rises behind it.',
    'Flashback: baby Cheddar pointing his tiny paw; now: Cheddar sitting up, triumphant.',
    'Grandma and Cheddar in a quiet, tender moment.',
    'Grandma remembering Grandpa, a picture of Grandpa mouse gazing at sugar-crumb stars.',
    'Grandma lifting a paper-tube telescope out of an old trunk.',
    'Cheddar at the telescope, the moon’s craters seen close up like holey cheese.',
    'A seed cake with berries; Cheddar with crumbs on his whiskers, finger to lips.',
    'Grandma and Cheddar laughing together in the rocking chair.',
    'The child and Cheddar tucked under the patchwork quilt by the round window.',
    'The windmill at night under a big glowing moon, the round window lit.',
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
      ask: 'Whose team is {name} on: Team Cheese, or Team Rock?',
      options: [
        {
          icon: '🧀',
          label: 'Team Cheese',
          line: '“Team Cheese!” says {name}, and Cheddar cheers.',
        },
        {
          icon: '🪨',
          label: 'Team Rock',
          line: '“Team Rock!” says {name}, and Grandma winks.',
        },
      ],
    },
    {
      afterPage: 11,
      ask: 'Who should look through Grandpa’s telescope first: Cheddar, or {name}?',
      options: [
        {
          icon: '🐭',
          label: 'Cheddar first',
          line: 'Cheddar looks first, squinting one eye shut.',
        },
        {
          icon: '🔭',
          label: 'Me first',
          line: '{name} looks first, then passes it to Cheddar.',
        },
      ],
    },
  ],
} satisfies StarterStory;
