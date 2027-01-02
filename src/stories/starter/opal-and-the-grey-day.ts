import type { PageTexts, StarterStory } from './types';

// Voice: quiet and lyrical, in the past tense, carried by refrains the child
// can say along with: "I'm fine… but nobody was fine", "Opal just listened",
// and "the light grew a little bigger".

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'A grey, drippy day.',
  '“I’m fine,” said everyone.',
  'Drip, drop. So quiet.',
  'Tinkle! A rainbow!',
  'Clip, clop! It’s Opal!',
  '“We will be okay.”',
  'Opal’s horn glowed.',
  '“My kite broke,” said Lumi.',
  '“Me too! Me too!”',
  '“Where is my cheese moon?”',
  '{name} shared too.',
  '“You are not a bother.”',
  'Mend the kite! Build a fort!',
  'Giggle! Sunshine!',
  '“We have each other.”',
  'Together, {name}! Together!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'It was a grey, rainy day. {name} climbed up to the treehouse. All the friends were there, but nobody was talking. Everyone looked sad.',
  '“Are you okay?” asked {name}. “I’m fine,” said Lumi the fox. “I’m fine,” said Dream the bunny. But they weren’t fine. They just didn’t want to say it.',
  'Drip, drop went the rain. It was so quiet in the treehouse. Nobody knew what to say.',
  'Then they heard a sound like little bells. Tinkle, tinkle! A rainbow came out of the clouds. It came all the way down to the treehouse!',
  'Clip, clop! A white unicorn walked down the rainbow. Flowers opened wherever he stepped. “Oh my gosh,” said Dream. “It’s Opal!”',
  '“Hello, friends,” said Opal. “I could feel that you were sad, so I came to see you. We’re all going to be okay.”',
  'Opal stayed with them. A soft light came from his horn. “When you keep sad feelings inside, they get heavy,” he said. “Who wants to tell us first?”',
  '“My kite broke,” said Lumi. “I didn’t tell you because I didn’t want to bother anyone.” Opal listened, and his light got bigger.',
  '“I’m sad, too,” said Dream. “I miss my family.” Opal listened to her, and his light got even bigger.',
  '“The picnic was too loud for me,” said Nova the cat. “My friend moved away,” said Luna the star pup. “I can’t see the moon today,” said Cheddar the mouse. “I love it, because it looks like cheese.”',
  'Then {name} told them about something sad, too. They had all been sad on the same day! But nobody knew, because nobody said it.',
  '“You never bother your friends when you tell them you’re sad,” said Opal. “They want to know.” Now his light filled the whole treehouse!',
  'So the friends helped each other. They fixed Lumi’s kite. They made a quiet place for Nova. They helped Dream send a letter to her family.',
  'Now everyone was happy, and they started to laugh. The light went up, up, up. It made a hole in the clouds, and the sun came out!',
  '“Sad days will come,” said Opal. “But you have each other. When you help each other, you’ll be okay.”',
  'Then Opal went back up the rainbow. {name} and the friends flew the kite, and they all held the string together.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'It was a grey day in Lantern Meadow. A drippy, droopy day. {name} climbed up to the treehouse. Lumi, Luna, Dream, Nova and Cheddar were all there. Nobody was talking.',
  '“Are you okay?” asked {name}. “I’m fine,” said Lumi. “I’m fine,” said Dream. “Fine,” said Luna, under a blanket. Cheddar didn’t even eat his cheese. Nobody was fine.',
  'The rain went drip. The rain went drop. The quiet sat in the middle of the treehouse like a big, wet sock that nobody wanted to pick up.',
  'Then, very softly, something went tinkle, tinkle, like tiny silver bells. A ribbon of rainbow slipped through the clouds, and the raindrops turned to glitter.',
  'Clip. Clop. Down the rainbow came a white unicorn with a mane like a sunrise. Wherever he stepped, a flower opened. “Oh my gosh,” breathed Dream. “It’s Opal!”',
  '“Hello, friends,” said Opal. “I can feel the energy of the meadow, and today it is low. So I came to tell you something. We are going to be okay.”',
  'Opal did not hurry. Opal did not fix. His horn glowed softly, and he waited. “Feelings kept inside get heavy,” he said. “Who would like to go first?”',
  'Lumi spoke in a tiny voice. “My kite broke. I didn’t say anything. I didn’t want to bother anyone with my problems.” Opal just listened. And the light grew a little bigger.',
  '“Me too,” whispered Dream. “I miss my family.” Opal just listened. And the light grew a little bigger.',
  '“The picnic was too loud,” said Nova. “My star friend moved away,” said Luna. Cheddar sniffed. “The clouds hid the moon. I couldn’t see my cheese.” And the light grew bigger.',
  'Then {name} shared a hard thing too. Everyone looked around and blinked. They had all been sad on the same day, side by side. And each one had felt alone.',
  '“You are never a bother,” said Opal. “Friends want to know how you really feel.” Now the light was so big that the whole treehouse shimmered.',
  'So they helped. Cheddar and Nova mended the kite. Luna took Dream’s letter for a moonbeam. Lumi built Luna a star-watching seat, and Dream made Nova a quiet corner.',
  'Cheddar giggled. Then everyone giggled, and the glow rose up, up, up through the roof, until it poked a hole in the clouds. Sunshine poured into the meadow.',
  '“Remember,” said Opal. “Whatever happens, as long as you have each other, you are in a good place. Together, your light can shine through the darkest day.”',
  'Then Opal trotted back up the rainbow. The moon peeked out, and Cheddar cheered. And {name} and the friends flew the kite, all holding the string. Together.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'It was a grey day in Lantern Meadow. A drippy day. A droopy day. {name} climbed up to the treehouse, where Lumi, Luna, Dream, Nova and Cheddar sat in a circle. Nobody was talking. Not one word.',
  '“Are you okay?” asked {name}. “I’m fine,” said Lumi. “I’m fine,” said Dream. “Fine,” said Luna, from under a blanket. And Cheddar didn’t say anything at all. He just held his cheese, and didn’t eat it. Everyone was fine. But nobody was fine.',
  'The rain went drip. The rain went drop. The clouds got heavier, and so did the quiet. It sat in the middle of the treehouse like a big, wet sock that nobody wanted to pick up.',
  'And then, very softly, something went tinkle. Tinkle, tinkle, like tiny silver bells. A ribbon of rainbow slipped through the clouds, and every raindrop it touched turned into glitter.',
  'Clip. Clop. Down the rainbow came a white unicorn, with a mane like a sunrise and a horn that glowed. Wherever he stepped, a flower opened. “Oh my gosh,” breathed Dream. “It’s Opal.” Nobody had seen Opal in a hundred moons.',
  'Opal put his head through the treehouse door. “Hello, friends,” he said. “I can feel the energy of the meadow, the way you feel the wind. And today it is low. So I came to tell you something. We are going to be okay.”',
  'Opal did not hurry. Opal did not fix. His horn glowed softly, like a night-light, and he waited. “Feelings kept inside get heavy,” he said. “Shared, they get lighter. Who would like to go first?”',
  'For a long time, nobody did. Then Lumi spoke, in a tiny voice. “My kite broke this morning. The one we made together. I didn’t say anything. I didn’t want to bother anyone with my problems.” Opal just listened. And the light grew a little bigger.',
  '“Me too,” whispered Dream. “I miss my family far away.” Opal just listened. And the light grew a little bigger.',
  '“The picnic was too loud,” said Nova, “and I didn’t know how to ask for quiet.” “My star friend moved across the sky,” said Luna. Cheddar sniffed. “The clouds hid the moon all week. I couldn’t see my cheese.” And the light grew a little bigger.',
  'Then {name} shared a hard thing too. And everyone looked around the circle and blinked. They had all been sad on the same day, in the same treehouse, sitting side by side. And each one had felt all alone.',
  '“You are never a bother,” said Opal. “Not one of you. Friends want to know how you really feel, on the sunny days and on the heavy ones.” And now the light was so big that the whole treehouse shimmered.',
  'So they helped. Cheddar and Nova mended Lumi’s kite with ribbon. Luna promised to carry Dream’s letter home on a moonbeam. Lumi built Luna a cozy window seat for star-watching, and Dream made Nova a quiet corner with a little sign: Shh.',
  'Cheddar giggled at the sign. Then Nova giggled. Then everyone giggled, and the glow rose up through the roof, up, up, up, until it poked a hole right through the clouds. And sunshine poured into the meadow.',
  '“Remember,” said Opal. “Whatever happens, as long as you have each other, you are in a good place. One lantern is small. But lanterns together can light up anything. Even the darkest day.”',
  'Then Opal trotted back up the rainbow, and left it behind for them. A pale moon peeked out of the blue sky, and Cheddar cheered. And {name} and the friends flew Lumi’s kite, all of them holding the string. Together.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'It was a grey day in Lantern Meadow. A drippy day. A droopy day. The kind of day when even the flowers kept their petals shut. {name} climbed up to the treehouse, where Lumi, Luna, Dream, Nova and Cheddar sat in a circle. Nobody was talking. Not one word.',
  '“Are you okay?” asked {name}. “I’m fine,” said Lumi. “I’m fine,” said Dream. “Fine,” said Luna, from under a blanket. Nova just curled up tighter. And Cheddar didn’t say anything at all. He just held his cheese, and didn’t eat it. Everyone was fine. But nobody was fine.',
  'The rain went drip. The rain went drop. The clouds got heavier, and so did the quiet. It sat in the middle of the treehouse like a big, wet sock that nobody wanted to pick up, and nobody wanted to talk about.',
  'And then, very softly, something went tinkle. Tinkle, tinkle, like tiny silver bells far away. A ribbon of rainbow slipped through a crack in the clouds, and every raindrop it touched turned into glitter, and twirled, and drifted down.',
  'Clip. Clop. Down the rainbow came a white unicorn, with a mane like a sunrise and a horn that glowed. Wherever his hooves touched the grass, a flower opened. “Oh my gosh,” breathed Dream. “It’s Opal.” Nobody had seen Opal in a hundred moons. Some said he was only a story.',
  'Opal put his head gently through the treehouse door. “Hello, friends,” he said. “I can feel the energy of the meadow, the way you feel the wind in your fur. And today it is very low. So I came to tell you something. We are all going to be okay.”',
  'Opal did not hurry. Opal did not fix. His horn glowed softly, like a night-light, and he waited, the way the moon waits for the sky to get dark. “Feelings kept inside get heavy,” he said. “Shared, they get lighter. Who would like to go first?”',
  'For a long time, nobody did. Then Lumi spoke, in a tiny voice. “My kite broke this morning. The one we all made together. I didn’t say anything. I didn’t want to bother anyone with my problems. I thought I had to fix it by myself.” Opal just listened. And the light grew a little bigger.',
  '“Me too,” whispered Dream. “I miss my family far away, and I didn’t want to make anyone sad.” Opal just listened. And the light grew a little bigger.',
  '“The picnic was too loud,” said Nova, “and I didn’t know how to ask for quiet.” “My star friend moved across the sky,” said Luna, “and the night feels emptier.” Cheddar sniffed. “The clouds hid the moon all week. I couldn’t see my cheese.” And the light grew a little bigger.',
  'Then {name} shared a hard thing too, and it felt good to say it out loud. And everyone looked around the circle and blinked. They had all been sad on the same day, in the same treehouse, sitting side by side. And each one had felt all alone.',
  '“You are never a bother,” said Opal. “Not one of you. Friends want to know how you really feel, on the sunny days and on the heavy ones. Especially on the heavy ones.” And now the light was so big that the whole treehouse shimmered.',
  'So they helped. Cheddar and Nova mended Lumi’s kite with ribbon and a dab of glue. Luna promised to carry Dream’s letter home on a moonbeam. Lumi built Luna a cozy window seat for star-watching, and Dream made Nova a quiet corner with a soft cushion and a little sign: Shh.',
  'Cheddar giggled at the sign. Then Nova giggled. Then everyone giggled, and the glow rose up through the roof, up, up, up, brighter than any lantern, until it poked a hole right through the clouds. And sunshine poured into the meadow.',
  '“Remember,” said Opal. “Whatever happens, as long as you have each other, you are in a good place. One lantern is small. But lanterns together can light up anything. Even the darkest, greyest day.”',
  'Then Opal trotted back up the rainbow, and left it behind for them. A pale moon peeked out of the blue afternoon sky, and Cheddar cheered. And {name} and the friends flew Lumi’s mended kite, all of them holding the string. Together.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'It was a grey day in Lantern Meadow. A drippy day. A droopy day. The kind of day when even the flowers kept their petals shut and the birds forgot their songs. {name} climbed the ladder to the treehouse, where Lumi, Luna, Dream, Nova and Cheddar sat in a circle. Nobody was talking. Not one word.',
  '“Are you okay?” asked {name}. “I’m fine,” said Lumi, a little too quickly. “I’m fine,” said Dream. “Fine,” said Luna, from under a blanket. Nova just curled up tighter. And Cheddar, who always had something to say, didn’t say anything at all. He just held his cheese, and didn’t eat it. Everyone was fine. But nobody was fine.',
  'The rain went drip. The rain went drop. The clouds got heavier, and so did the quiet. It sat in the middle of the treehouse like a big, wet sock that nobody wanted to pick up, and nobody wanted to talk about, and everybody could feel.',
  'And then, very softly, something went tinkle. Tinkle, tinkle, like tiny silver bells far away. A ribbon of rainbow slipped through a crack in the clouds, and every raindrop it touched turned into glitter, and twirled, and drifted down as slowly as a feather.',
  'Clip. Clop. Down the rainbow came a white unicorn, with a mane like a sunrise and a horn that glowed. Wherever his hooves touched the grass, a flower opened. “Oh my gosh,” breathed Dream. “It’s Opal.” Nobody had seen Opal in a hundred moons. Some said he was only a story. But here he was.',
  'Opal put his head gently through the treehouse door. “Hello, friends,” he said, in a voice like warm milk. “I can feel the energy of the meadow, the way you feel the wind in your fur. And today it is very low. So I came all this way to tell you something. We are all going to be okay.”',
  'Opal did not hurry. Opal did not fix. His horn glowed softly, like a night-light, and he waited, the way the moon waits for the sky to get dark. “Feelings kept inside get heavier and heavier,” he said. “Shared, they get lighter, because friends help carry them. Who would like to go first?”',
  'For a long time, nobody did. Then Lumi spoke, in a tiny voice. “My kite broke this morning. The one we all made together. I didn’t say anything. I didn’t want to bother anyone with my problems. I thought a good friend should fix everything by themselves.” Opal just listened. And the light grew a little bigger.',
  '“Me too,” whispered Dream. “I miss my family far away, and I didn’t want to make anyone sad.” Opal just listened. And the light grew a little bigger.',
  '“The picnic was too loud,” said Nova, “and I didn’t know how to ask for quiet without being rude.” “My star friend moved across the sky,” said Luna, “and the night feels emptier now.” Cheddar sniffed a long sniff. “The clouds have hidden the moon all week. I couldn’t even see my cheese.” And the light grew a little bigger.',
  'Then {name} shared a hard thing too, and it felt good to finally say it out loud. And everyone looked around the circle and blinked. They had all been sad on the same day, in the same treehouse, sitting close enough to hold paws. And each one had felt completely alone.',
  '“You are never a bother,” said Opal. “Not one of you. Not ever. Friends want to know how you really feel, on the sunny days and on the heavy ones. Especially on the heavy ones.” And now the light was so big that the whole treehouse shimmered, from the floorboards to the roof.',
  'So they helped. Cheddar and Nova mended Lumi’s kite with ribbon and a dab of glue. Luna promised to carry Dream’s letter home on a moonbeam that very night. Lumi built Luna a cozy window seat for star-watching, and Dream made Nova a quiet corner with a soft cushion and a little sign: Shh.',
  'Cheddar giggled at the sign. Then Nova giggled, which surprised everyone, including Nova. Then everyone giggled, and the glow rose up through the roof, up, up, up, brighter than any lantern, until it poked a hole right through the clouds. And sunshine poured into the meadow like honey.',
  '“Remember,” said Opal. “Whatever happens, as long as you have each other, you are in a good place. One lantern on its own is small. But lanterns together can light up anything. Even the darkest, greyest, droopiest day. Your light will always find a way through.”',
  'Then Opal trotted back up the rainbow, and left it behind for them. A pale moon peeked out of the blue afternoon sky, and Cheddar cheered so loudly that the birds remembered their songs. And {name} and the friends flew Lumi’s mended kite, higher than ever, all of them holding the string. Together.',
];

export default {
  id: 'opal-and-the-grey-day',
  title: 'Opal and the Grey Day',
  mood: 'daytime',
  genre: 'feelings',
  blurb:
    'On a grey day, Lumi and the friends all say “I’m fine,” but nobody is. Then Opal the unicorn trots down a rainbow, because he can feel that the meadow’s energy is low, and helps everyone say what is really wrong.',
  lesson:
    'Sharing your feelings is never a bother; friends who care about each other make the heaviest day lighter.',
  artStyle:
    'Storybook Galaxy picture-book art in soft watercolor and ink: a cozy wooden treehouse in Lantern Meadow on a grey, drizzly day, muted blue-grey tones at the start that slowly warm to gold, pink and sunshine. A ribbon of rainbow light, raindrops turning to glitter, a white unicorn with a sunrise-pink and gold mane and a softly glowing horn, flowers blooming under his hooves. Gentle and comforting, never gloomy for long. Lumi is a small orange fox with a softly glowing tail; Luna a small grey wolf pup with a glowing gold star on her head; Dream a white bunny with long ears; Nova a fluffy grey cat with green eyes; Cheddar a round little mouse who loves cheese.',
  scenes: [
    'A grey, drizzly Lantern Meadow; the child climbing up to the treehouse where Lumi, Luna, Dream, Nova and Cheddar sit quietly in a circle.',
    'Everyone saying “I’m fine”: Lumi’s tail barely glowing, Dream’s ears droopy, Luna under a blanket, Cheddar ignoring his cheese.',
    'Rain dripping on the treehouse roof; dark grey clouds; everyone quiet and apart.',
    'A ribbon of rainbow light slipping through the clouds; raindrops turning to glitter outside the window.',
    'Opal the white unicorn trotting down the rainbow, flowers blooming under his hooves; everyone gasping at the window.',
    'Opal ducking his head through the treehouse door, smiling kindly.',
    'Opal lying in the middle of the circle, horn glowing softly like a night-light.',
    'Lumi speaking in a tiny voice, holding the broken kite.',
    'Dream whispering “Me too”; Luna peeking out from her blanket.',
    'Nova, Luna and Cheddar sharing; a small thought bubble of the moon hidden by clouds over Cheddar.',
    'The child sharing too; everyone looking around, surprised to see they all felt the same.',
    'Opal’s horn shining brighter; the treehouse starting to sparkle.',
    'Everyone helping: Cheddar and Nova mending the kite, Luna with Dream’s letter, a star-watching window seat, a quiet corner with a “Shh” sign.',
    'Everyone giggling; a warm glow floating up through the roof and opening the clouds; sunshine pouring in.',
    'Opal in the sunshine, speaking gently to the friends gathered close around him.',
    'Opal trotting up the rainbow; a pale daytime moon; the child and friends flying the mended kite together, all holding the string.',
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
      ask: 'How should {name} make Opal feel at home: a gentle pat, or a cozy spot in the circle?',
      options: [
        {
          icon: '🤚',
          label: 'Gentle pat',
          line: '{name} gave Opal a gentle pat on his soft nose. Opal stepped inside and lay down in the middle of the circle.',
        },
        {
          icon: '🛋️',
          label: 'Cozy spot',
          line: '{name} made room in the circle. Opal stepped inside and lay down right in the middle.',
        },
      ],
    },
    {
      afterPage: 12,
      ask: 'How should {name} and the friends start feeling better: with a big group hug, or a helping plan?',
      options: [
        {
          icon: '🤗',
          label: 'Group hug',
          line: 'Everyone squeezed into one big group hug, so tight that Cheddar squeaked.',
        },
        {
          icon: '📝',
          label: 'Helping plan',
          line: '{name} made a helping plan, with one idea for every friend.',
        },
      ],
    },
  ],
} satisfies StarterStory;
