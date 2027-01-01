import type { PageTexts, StarterStory } from '../types';

// Told by Luna herself, who insists she is not scared at all, while the
// pictures quietly show the truth (her tail tucked, her ears flat, her under
// the bed). The joke is in the gap between the words and the pictures.

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'I am Luna. I am brave!',
  'Sleepover! One, two, three, four.',
  'Rumble. I am NOT scared.',
  'Flash! I am just checking.',
  'Under the bed. Just checking.',
  'Bramble is scared. I help.',
  'BOOM! Eek!',
  'Okay. I am a bit scared.',
  'Hold paws.',
  'Flash! Count! One, two…',
  'Bigger numbers!',
  'The storm is going away!',
  'Howl! Owoooo!',
  'Family howls back.',
  'Stars!',
  'Brave Luna. Goodnight, {name}.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'My name is Luna. I’m a wolf pup. I’m very brave. And I am NOT scared of thunder!',
  'My friends are sleeping over at my den tonight. I count them. Lumi is one. Bramble is two. {name} is three. And I’m four!',
  'Rumble, rumble! That’s thunder. I’m not scared. I put my tail between my legs because it’s cold. That’s all!',
  'Flash! That’s lightning. I go behind the curtain. I’m not hiding! I just want to look at the curtain.',
  'Now I’m under the bed. I’m not hiding! I’m looking for dust. There’s a lot of it, so I’ll stay here.',
  'Bramble the hedgehog is scared, so she rolls up in a ball. “Don’t be scared,” I say from under the bed. “I’m very brave!”',
  'BOOM! That was so loud! I jump up as high as I can, and I land on top of Lumi. “Oof!” says Lumi.',
  'Everyone looks at me. I take a big breath. “Okay,” I say. “Maybe I am a little bit scared of thunder.”',
  '{name} holds my paw. “That’s okay,” says {name}. “You can be scared and brave at the same time. We’ll be brave together. Counting helps!”',
  '“When you see the flash, start to count,” says {name}. “Stop when you hear the boom.” I can do that! I’m great at counting!',
  'Flash! One, two, three… BOOM! Then it comes again. Flash! One, two, three, four, five, six… boom.',
  '“I counted more this time!” I say. “That means the storm is going away,” says {name}. “The more you count, the farther away it is!”',
  'Now I feel brave. I put my nose up and howl. Owoooo! When a wolf does that, it means “I’m here! Where are you?”',
  'Then I hear a howl from far away. Owoooo! It’s my family! “We’re here!” they say. I’m not alone.',
  'The rain stops. I can’t hear the thunder anymore. The clouds go away, and now I can see the stars.',
  'I count my friends one more time. One, two, three, four. We’re all here. I was scared, and I was brave. Goodnight, {name}.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'My name is Luna. I am a wolf pup from the Howling Peaks. I am small but strong and brave. And I am NOT scared of thunder.',
  'Tonight is a sleepover in my den. I count everyone, because I always count everyone: Lumi, one. Bramble, two. {name}, three. Me, four. Good.',
  'Rumble, rumble, goes the sky. I am not scared. My tail is tucked between my legs because it is cold. That is all.',
  'Flash! I am not hiding behind the curtain. I am checking that the curtain is a good curtain. It is.',
  'Now I am under the bed. Not hiding. Checking for dust. There is a lot of dust. I will stay here a while to be sure.',
  'Bramble the hedgehog has curled into a tight, prickly ball. “Don’t worry, Bramble,” I say from under the bed. “I’m very brave. One, two, three, four.”',
  'BOOM! The whole den shakes. I jump so high that I land on Lumi. Lumi says, “Oof.”',
  'Everyone looks at me. My ears are flat. My tail is tucked. I take a deep breath. “Okay,” I say. “Maybe I am a little bit scared of thunder.”',
  '{name} holds my paw. “That’s okay,” says {name}. “Being brave isn’t never being scared. It’s being scared and holding a friend’s paw.”',
  '“Here’s a trick,” says {name}. “When the lightning flashes, count until the boom.” Count? I am the best counter in the whole forest.',
  'Flash! One, two, three… BOOM. Flash! One, two, three, four, five, six… boom. Flash! One, two, three, four, five, six, seven, eight, nine… boom.',
  '“The numbers are getting bigger,” says Bramble, peeking out. “That means the storm is moving far away,” says {name}. Bramble uncurls a little.',
  'I feel braver now. I lift my nose and howl. Owoooo! When wolves howl, it means: “I’m here! Where are you?”',
  'And far away, over the mountain, my family howls back. Owoooo! “We’re here! We’re here!” I am not alone. I never was.',
  'The rain stops. The thunder is just a mumble now. The clouds slide away, and the stars come out, one by one.',
  'I count my friends one last time. Lumi, one. Bramble, two. {name}, three. Me, four. All here. And I am brave. A scared kind of brave. Goodnight, {name}.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'My name is Luna. I am a grey wolf pup from the Howling Peaks. I am small but strong and very brave. I keep my friends safe. And I am NOT scared of thunder. Not even a tiny bit.',
  'Tonight is a sleepover in my cozy den. I count everyone, because I always count everyone, to make sure nobody is lost: Lumi, one. Bramble, two. {name}, three. Me, four. Good.',
  'Rumble, rumble, grumble, goes the sky. I am not scared. My tail is tucked between my legs because it is a bit chilly. That is all. Nothing to see here.',
  'Flash! I am not hiding behind the curtain. I am checking that the curtain is a good, strong curtain. It is. I will keep checking it, just to be sure.',
  'Now I am under the bed. I am not hiding. I am checking for dust. There is a lot of dust under here. I think I had better stay a while and check it all.',
  'Bramble the hedgehog has curled up into a tight, prickly ball. “Don’t worry, Bramble,” I say from under the bed. “I’m very brave. I’ll protect you. One, two, three, four.”',
  'BOOM! The whole den shakes, and the cups rattle on the shelf. I jump so high that I come out from under the bed and land right on top of Lumi. Lumi says, “Oof.”',
  'Everyone looks at me. My ears are flat. My tail is tucked. My paws are shaking. I take a deep breath. “Okay,” I say. “Maybe I am a little bit scared of thunder. Maybe a lot.”',
  '{name} reaches out and holds my paw. “That’s okay,” says {name}. “Being brave isn’t never being scared. Brave is being scared, and holding a friend’s paw anyway.”',
  '“And here’s a trick,” says {name}. “When the lightning flashes, count until you hear the boom.” Count? I am the very best counter in the whole forest. I sit up.',
  'Flash! One, two, three… BOOM. Flash! One, two, three, four, five, six… boom. Flash! One, two, three, four, five, six, seven, eight, nine… boom.',
  '“The numbers are getting bigger,” says Bramble, peeking one eye out of her ball. “That means the storm is moving far away,” says {name}. Bramble uncurls, a little at a time.',
  'I feel braver now. Much braver. I lift my nose to the window and howl. Owoooo! When wolves howl, it means: “I’m here! Where are you?”',
  'And far away, over the mountain, my family howls back. Owoooo! Owoooo! “We’re here! We’re here!” I am not alone in the storm. I never was.',
  'The rain stops pattering. The thunder is just a sleepy mumble now. The clouds slide away, and the stars come out, one by one, like they’re counting too.',
  'I count my friends one last time. Lumi, one. Bramble, two. {name}, three. Me, four. All here, all safe. And I am brave. A scared kind of brave, which is the best kind. Goodnight, {name}.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'My name is Luna. I am a grey wolf pup from the Howling Peaks, where the snow is deep and the wind is wild. I am small but strong and very brave. I keep my friends safe. And I am NOT scared of thunder. Not even a tiny bit.',
  'Tonight is a sleepover in my cozy den. I count everyone, because I always count everyone, to make sure that nobody is lost or left behind: Lumi, one. Bramble, two. {name}, three. Me, four. Good. Everyone is here.',
  'Rumble, rumble, grumble, goes the sky outside. I am not scared. My tail is tucked between my legs because it is a bit chilly tonight. That is all. Nothing to see here.',
  'Flash! I am not hiding behind the curtain. I am checking that the curtain is a good, strong curtain. It is. I will keep checking it for a while, just to be completely sure.',
  'Now I am under the bed. I am not hiding. I am checking for dust. There is a surprising amount of dust under here. I think I had better stay a while and check every single bit of it.',
  'Bramble the hedgehog has curled up into a tight, prickly ball on her pillow. “Don’t worry, Bramble,” I say from under the bed. “I’m very brave. I’ll protect you. One, two, three, four.”',
  'BOOM! The whole den shakes, and the cups rattle on the shelf. I jump so high that I shoot out from under the bed and land right on top of Lumi. Lumi says, “Oof,” very politely.',
  'Everyone looks at me. My ears are flat. My tail is tucked. My paws are shaking. I take a deep, wobbly breath. “Okay,” I say. “Maybe I am a little bit scared of thunder. Maybe quite a lot.”',
  '{name} reaches out and holds my paw. “That’s okay,” says {name}. “Being brave isn’t the same as never being scared. Brave is being scared, and holding a friend’s paw anyway.”',
  '“And here’s a trick,” says {name}. “When the lightning flashes, count until you hear the boom.” Count? I am the very best counter in the whole forest. I sit up straight.',
  'Flash! One, two, three… BOOM. Flash! One, two, three, four, five, six… boom. Flash! One, two, three, four, five, six, seven, eight, nine… boom.',
  '“The numbers are getting bigger,” says Bramble, peeking one eye out of her prickly ball. “That means the storm is moving far away from us,” says {name}. Bramble uncurls, a little bit at a time.',
  'I feel braver now. Much braver. I lift my nose to the window and howl, long and loud. Owoooo! When wolves howl, it means: “I’m here! Where are you?”',
  'And far away, over the mountain, my family howls back. Owoooo! Owoooo! “We’re here! We’re here!” I am not alone in the storm. I never was, not even for a minute.',
  'The rain stops pattering on the roof. The thunder is just a sleepy mumble now, far away. The clouds slide off, and the stars come out, one by one, as if they’re counting too.',
  'I count my friends one last time. Lumi, one. Bramble, two. {name}, three. Me, four. All here, all safe. And I am brave. A scared kind of brave, which turns out to be the very best kind. Goodnight, {name}.',
];

/** Ages 8-9 challenging. */
const step6: PageTexts = [
  'My name is Luna. I am a grey wolf pup from the Howling Peaks, where the snow is deep, the wind is wild, and the wolves are famous for being fearless. I am small but strong and very brave. I keep my friends safe. And I am NOT scared of thunder. Not even a tiny, tiny bit.',
  'Tonight is a sleepover in my cozy den. I count everyone, because I always count everyone, to make sure that nobody is lost or left behind. It is my job. Lumi, one. Bramble, two. {name}, three. Me, four. Good. Everyone is here.',
  'Rumble, rumble, grumble, goes the sky outside. I am not scared. My tail is tucked between my legs because it is a bit chilly tonight, and tails get cold. That is all. Nothing to see here. Please turn the page.',
  'Flash! I am not hiding behind the curtain. I am checking that the curtain is a good, strong curtain, the kind that keeps out lightning. It is. I will keep checking it for a while, just to be completely sure.',
  'Now I am under the bed. I am not hiding. I am checking for dust. There is a surprising amount of dust under here, and one sock. I think I had better stay a while and check every single bit of it. Very carefully.',
  'Bramble the hedgehog has curled up into a tight, prickly ball on her pillow, the way hedgehogs do when they are frightened. “Don’t worry, Bramble,” I say from under the bed. “I’m very brave. I’ll protect you. One, two, three, four.”',
  'BOOM! The whole den shakes, and the cups rattle on the shelf like teeth. I jump so high that I shoot out from under the bed and land right on top of Lumi. Lumi says, “Oof,” very politely, considering.',
  'Everyone looks at me. My ears are flat. My tail is tucked. My paws are shaking, and so is the sock. I take a deep, wobbly breath. “Okay,” I say. “Maybe I am a little bit scared of thunder. Maybe quite a lot. Maybe always.”',
  '{name} reaches out and holds my paw. “That’s okay,” says {name}. “Being brave isn’t the same as never being scared. Brave is being scared, and holding a friend’s paw anyway. You’re doing it right now.”',
  '“And here’s a trick,” says {name}. “When the lightning flashes, count slowly until you hear the boom. The number tells you how far away the storm is.” Count? I am the very best counter in the whole forest. I sit up straight.',
  'Flash! One, two, three… BOOM. Flash! One, two, three, four, five, six… boom. Flash! One, two, three, four, five, six, seven, eight, nine… boom. Each boom is softer than the last.',
  '“The numbers are getting bigger,” says Bramble, peeking one eye out of her prickly ball. “That means the storm is moving away from us,” says {name}. “Bigger number, farther storm.” Bramble uncurls, one nose-wiggle at a time.',
  'I feel braver now. Much braver. I lift my nose to the window and howl, long and loud and clear. Owoooo! When wolves howl, it means: “I’m here! Where are you?” It carries for miles.',
  'And far away, over the dark mountain, my family howls back. Owoooo! Owoooo! Owoooo! “We’re here! We’re here! We’re here!” I am not alone in the storm. I never was, not even for a minute.',
  'The rain stops pattering on the roof. The thunder is just a sleepy mumble now, very far away, like a giant grumbling in bed. The clouds slide off, and the stars come out, one by one, as if they’re counting too.',
  'I count my friends one last time. Lumi, one. Bramble, two. {name}, three. Me, four. All here, all safe. And I am brave. A scared kind of brave, which, it turns out, is the very best kind there is. Goodnight, {name}.',
];

export default {
  id: 'luna-is-not-scared-of-thunder',
  title: 'Luna Is NOT Scared of Thunder',
  mood: 'bedtime',
  genre: 'friends',
  blurb:
    'Luna the wolf pup is brave, very brave, and NOT scared of thunder. She is just checking under the bed. For dust. During the thunderstorm. A sleepover story about a scared kind of brave.',
  lesson:
    'Being brave doesn’t mean never being scared. Brave is being scared and holding a friend’s paw anyway.',
  artStyle:
    'Cozy storm-night art in watercolour and ink, in the Lullumi Storybook Galaxy look (Night mode), with gentle humor: the words are Luna’s brave claims, and the pictures quietly show the truth (tail tucked, ears flat, peeking out from under the bed, hugging a sock). A snug wolf den in the Howling Peaks with a round window, curtains, a shelf of cups, blankets and pillows; soft lightning glows through the window (never harsh or scary). Luna is a small grey wolf pup with a glowing gold star on her head and kind eyes; Bramble is a small brown hedgehog who curls into a ball; Lumi is a small orange fox with a white-tipped tail. The storm clears to a starry sky at the end.',
  scenes: [
    'Luna standing proudly, chest out, in front of the window.',
    'Luna counting her friends with a paw; the child, Lumi and Bramble in sleeping bags.',
    'A rumble outside; Luna’s tail tucked tightly between her legs.',
    'Luna wrapped up in the curtain, only her nose showing.',
    'Luna under the bed, only her eyes and a sock visible.',
    'Bramble curled into a prickly ball; Luna “reassuring” her from under the bed.',
    'BOOM: Luna leaping out and landing on top of Lumi.',
    'Everyone looking at Luna; Luna with flat ears, admitting it.',
    'The child holding Luna’s paw.',
    'The child explaining the counting trick; Luna sitting up proudly.',
    'Lightning flashes far off through the window; Luna counting on her claws.',
    'Bramble peeking out of her ball; the storm smaller outside.',
    'Luna howling at the window.',
    'Far mountains with tiny wolf shapes howling back.',
    'The rain stopping; stars coming out over the peaks.',
    'Everyone asleep in a cozy pile; Luna counting one last time, smiling.',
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
      ask: 'Luna says she isn’t scared. What should {name} do: pass her a blanket, or turn on a night-light?',
      options: [
        {
          icon: '🛏️',
          label: 'Pass a blanket',
          line: '{name} passes Luna a blanket. “Thanks. For my cold tail,” says Luna.',
        },
        {
          icon: '💡',
          label: 'A night-light',
          line: '{name} switches on a night-light. “Good. For reading,” says Luna.',
        },
      ],
    },
    {
      afterPage: 9,
      ask: 'Who should count first when the lightning flashes, {name}: Luna, or everyone together?',
      options: [
        {
          icon: '🐺',
          label: 'Luna first',
          line: '“I’ll count,” says Luna, sitting up tall. {name} counts along in a whisper.',
        },
        {
          icon: '👐',
          label: 'Everyone together',
          line: '“Let’s all count together,” says {name}.',
        },
      ],
    },
  ],
} satisfies StarterStory;
