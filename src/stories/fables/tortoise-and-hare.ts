import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  '“Look! My cape!”',
  '“Race me, Barty!” “…Okay.”',
  '“Wait! Selfie!” Click!',
  '“Go!” says {name}. ZOOM!',
  '“Me! Winning!” Click!',
  '“Cracker, {name}?” Crunch.',
  'Click! Click! Click!',
  '“Heave, ho, nice and slow.”',
  'SPLASH! “My cape!”',
  '“Heave, ho!” More friends!',
  'Beep! “Camera full?”',
  'Yawn… Zzzzz.',
  '“Shhh,” says Barty.',
  'Step… step… step…',
  'DONG! Barty wins!',
  '“Barty! In every picture!”',
  '“Say crackers!” …Click.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  '“Look at my new cape, {name}!” says Zipsy. She’s a very fast hare. Barty is a very slow tortoise. He just eats a cracker.',
  '“I’m the fastest one on this hill!” says Zipsy. “You’re the slowest! Let’s race to that big bell, Barty!” “Okay,” he says.',
  '{name} holds up the flag to start the race. “Wait!” says Zipsy. “I have to take a picture of myself first!” Click! “Now I’m ready!”',
  '“GO!” says {name}. ZOOM! Zipsy is gone! Barty takes one step. “That’s a good start,” he says. “Heave, ho, nice and slow.”',
  'Zipsy stops on a bridge. She’s so far ahead! So she takes a picture of herself. “Look at me, I’m winning!” Click! She takes one with a duck too.',
  'Barty opens his little backpack. “Do you want a cracker, {name}?” he asks. “Shouldn’t we go fast?” asks {name}. “This is as fast as I go,” says Barty.',
  'Zipsy stops at some sunflowers. She takes a picture with one. Click! Then she takes one with the next one. Click!',
  'Barty comes to the bridge. “Heave, ho, nice and slow,” he sings. He gives a snail half of his cracker. Now the snail walks with him!',
  'Zipsy jumps by a fountain. SPLASH! She falls in, and her cape gets all wet. “It has to dry,” she says. “I have lots of time!” So she stops again.',
  '“Heave, ho!” Now a snail, two beetles and a duck walk behind Barty. “They like my crackers,” he says.',
  'Zipsy can see the bell! She’s almost there! She wants one more picture. Beep! “Oh no! My camera is full. I have to throw one picture away.”',
  '“Not that one. Not this one! I look so good!” Zipsy sits down to pick. It takes so long that she falls asleep. Zzzzz.',
  'Here come {name}, Barty and all their friends. There’s Zipsy, asleep by the bell! “Shhh,” whispers Barty. “Don’t wake her.”',
  'Barty doesn’t stop, and he doesn’t go fast. He just keeps walking. Step… step… step. “Heave… ho… nice and slow.”',
  'DONG! Barty rings the bell with his nose! He wins! Zipsy wakes up. “I’m winning! …Oh. Barty? How did you get here?” “I walked,” says Barty.',
  '{name} looks at all of Zipsy’s pictures. “Look! There’s Barty, way in the back! He’s in every one!” “I kept going,” says Barty.',
  '“I was fast, but I kept stopping,” says Zipsy. “You were slow, but you kept going!” Now they take a picture of everyone. Barty pushes the button. Slowly. Click.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  '“Look at my new racing cape, {name}!” says Zipsy Zoomtail the hare. “It has glitter.” “Mm,” says Barty the tortoise. “I have a cracker.”',
  '“I am the fastest on the hill,” says Zipsy. “You are the slowest.” “I am not slow. I am careful,” says Barty. “Then race me to the Big Brass Bell!” “…Okay.”',
  '{name} holds up the flag. “Ready… steady…” “WAIT!” cries Zipsy. “Start-line selfie!” Click! “Now I’m ready.” “I was ready on Tuesday,” says Barty.',
  '“GO!” shouts {name}. ZOOM! Zipsy is gone. Barty lifts one foot and puts it down. “Good start,” he says. “Heave, ho, nice and slow.”',
  'Zipsy stops at Noodle Bridge. “Me, winning, on a bridge!” Click! “Me, winning, with a duck!” Click! “Quack,” says the duck. It is not impressed.',
  '“Cracker, {name}?” asks Barty, opening his tiny snack backpack. “Should we hurry?” asks {name}. “I am hurrying,” says Barty. “This is it.”',
  'Zipsy stops at the sunflower field. “Me with a sunflower!” Click! “Me with a different sunflower!” Click! There are four hundred sunflowers.',
  '“Heave, ho, nice and slow,” hums Barty on the bridge. “Is that a cracker?” asks a snail. “Half is yours,” says Barty. Now the snail follows him.',
  'Zipsy jumps for a fountain selfie. SPLASH! “My cape! Soggy glitter does not shine!” She puts it on a rock to dry. “I have lots of time.”',
  'A snail, two beetles and a duck march behind Barty. “Why are they following us?” whispers {name}. “Crackers,” says Barty. “Heave, ho!” sings everybody.',
  'Zipsy sees the Big Brass Bell! “Winning selfie time!” Beep. “Camera full? Fine. I will throw away one picture. Just one.”',
  '“Not that one. Not that one. My ears look too good.” Zipsy sits on a mossy stone to choose. Her eyes droop. Zzzzz.',
  'Here come {name}, Barty and the cracker parade. There is Zipsy, snoring, three hops from the bell. “Shhh,” whispers Barty. “She is smiling in her sleep.”',
  'Barty does not stop. He does not speed up. Step. “Heave…” Step. “…ho…” The duck covers its eyes. Step. “…nice and slow.”',
  'DONG! Barty rings the bell with his nose. Zipsy jumps up. “I’m winning! …Barty?” “I walked here,” says Barty. “It took all day.”',
  'Zipsy’s ears droop. Then {name} looks at the selfies. “Look! A green dot in every one!” “Barty! You are in ALL my pictures!” “I kept going,” says Barty.',
  '“Keep going and you get there,” sighs Zipsy. “Keep stopping and you get sunflowers. Group selfie! Barty, you press.” Barty reaches. “…Still pressing.” Click.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'It is race day on Marmalade Hill. “{name}! Barty! Look at my new racing cape,” says Zipsy Zoomtail the hare. “It has nine hundred sequins.” “Mm,” says Barty Plodsworth the tortoise. “I have a cracker.”',
  '“I am the fastest hare on the whole hill,” says Zipsy. “And you, Barty, are the slowest anything.” “I am not slow,” says Barty. “I am careful.” “Then race me to the Big Brass Bell!” Barty chews. “…Okay.”',
  '{name} holds up the starting flag. “Ready… steady…” “WAIT!” cries Zipsy, pulling out a camera on a stick. “Start-line selfie! Cape out, ears up.” Click! “Now I’m ready.” “I was ready on Tuesday,” says Barty.',
  '“GO!” shouts {name}. ZOOM! Zipsy is a streak of glitter, then a dot, then gone. Barty lifts one foot. He puts it down. “Good start,” he says, and hums a sea shanty. “Heave, ho, nice and slow.”',
  'Zipsy screeches to a stop at Noodle Bridge. “Ooh! Me, winning, on a bridge!” Click! “Me, winning, pointing at a duck!” Click! “Quack,” says the duck. The duck is not impressed.',
  '“Cracker, {name}?” asks Barty, unzipping his tiny snack backpack. “Should we maybe hurry?” asks {name}. “I am hurrying,” says Barty. “This is it. This is the hurry.” He takes one more step. “Whew.”',
  'At the sunflower field, Zipsy stops again. “Me with a sunflower!” Click! “Me with a different sunflower!” Click! There are four hundred sunflowers. Zipsy is a very fair hare. Nobody gets left out.',
  '“Heave, ho, nice and slow,” hums Barty, crossing Noodle Bridge. A snail peeks out. “Is that a cracker?” “It is half a cracker,” says Barty. “The other half is yours.” Now the snail is following him.',
  'At the fountain, Zipsy leaps for an action selfie. SPLASH! “My CAPE! Soggy sequins do not shine!” She spreads it on a warm rock to dry. “I have lots of time,” she says. “Barty is still on Tuesday.”',
  'Barty plods past the sunflowers. Behind him march one snail, two beetles and a duck. “Barty,” whispers {name}, “why is everybody following us?” “Crackers,” says Barty. “And the song.” “Heave, ho!” sings everybody.',
  'Zipsy bounds round the last bend. There is the Big Brass Bell! “Winning selfie time!” She lifts the stick. Beep. “Camera full? But I NEED the winning one! Fine. I will throw away one picture. Just one.”',
  '“Not that one. My ears look amazing. Not that one, that’s my good side.” Zipsy flops onto a mossy stone to choose. “Sunflower two hundred and six… so pretty…” Her eyes droop. Zzzzz.',
  'Round the bend come {name}, Barty and the cracker parade. “Oh,” says Barty. “Shhh, everybody.” There is Zipsy, snoring, three hops from the bell. “She is smiling,” he whispers. “I think she is posing in her sleep.”',
  'Barty does not stop. He does not speed up, either. Step. “Heave…” Step. “…ho…” The snail holds its breath. The duck covers its eyes. Step. “…nice and…” Step. “…slow,” says Barty.',
  'DONG! Barty rings the Big Brass Bell with his nose. Zipsy shoots up. “I’m winning! Cape out! Ears up! …Barty? Why are YOU at the bell?” “I walked here,” says Barty. “It took all day.”',
  'Zipsy’s ears droop. Then {name} looks at the camera. “Zipsy, look behind you in this one. And this one.” In every selfie there is a tiny green dot. “Barty! You are in ALL my pictures!” “I kept going,” says Barty.',
  '“Keep going and you get there,” sighs Zipsy. “Keep stopping and you get sunflowers.” She throws one sunflower away. “Group selfie! Barty, you press the button.” Barty reaches. Everybody waits. “…Still pressing.” Click.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'It is race day on Marmalade Hill, and Zipsy Zoomtail the hare is twirling. “{name}! Barty! Look at my new racing cape. It has nine hundred sequins.” “Mm,” says Barty Plodsworth the tortoise. “I have a cracker. I counted it. One.”',
  '“I am the fastest hare on the whole hill,” says Zipsy. “And you, Barty, are the slowest anything, anywhere.” “I am not slow,” says Barty. “I am thorough.” “Then race me to the Big Brass Bell!” Barty chews for a long time. “…Okay.”',
  '{name} holds up the starting flag. “Ready… steady…” “WAIT!” cries Zipsy, pulling out a camera on a long stick. “Start-line selfie! Chin up, cape out, ears fabulous.” Click! “Now I’m ready.” “I was ready on Tuesday,” says Barty.',
  '“GO!” shouts {name}. ZOOM! Zipsy is a streak of glitter, then a dot, then gone. Barty lifts one foot. He puts it down. “Good start,” he says, and begins to hum a sea shanty. “Heave, ho, nice and slow, one more step and off we go.”',
  'Zipsy screeches to a stop at Noodle Bridge. “Ooh! Me, winning, on a bridge!” Click! “Me, winning, pointing at a duck!” Click! “Quack,” says the duck, who is not impressed. Far behind, something small and green is humming.',
  '“Cracker, {name}?” asks Barty, unzipping his tiny snack backpack. “Should we maybe hurry a bit?” asks {name}. “I am hurrying,” says Barty. “This is it. This is the hurry.” He takes one more step. “Whew. Windy up here.”',
  'At the sunflower field, Zipsy stops again. “Me with a sunflower!” Click! “Me with a different sunflower!” Click! “Me with one that looks like me!” Click! There are four hundred sunflowers. Zipsy is a very fair hare. Nobody gets left out.',
  '“Heave, ho, nice and slow,” hums Barty, crossing Noodle Bridge. A snail peeks out. “Is that a cracker?” “It is half a cracker,” says Barty. “The other half is yours.” Now the snail is following him. “You go quite fast,” it puffs.',
  'At the fountain, Zipsy leaps for an action selfie. SPLASH! “My CAPE! A racing cape cannot be soggy! Soggy sequins do not shine!” She spreads it on a warm rock to dry. “I have lots of time,” she says. “Barty is still on Tuesday.”',
  'Barty plods past the sunflowers. Behind him march one snail, two beetles, a duck and a very small mole. “Barty,” whispers {name}, “why is everybody following us?” “Crackers,” says Barty. “And the song. Mostly crackers.” “Heave, ho!” sings everybody.',
  'Zipsy bounds round the last bend. There is the Big Brass Bell! “Winning selfie time!” She lifts the stick. Beep. “Camera full?” Beep. “But I NEED the winning one! Fine. I will delete one picture. Just one. How hard can it be?”',
  '“Not that one. My ears look amazing. Not that one, that’s my good side. Not that one, that’s my other good side.” Zipsy flops onto a mossy stone to choose. “Sunflower two hundred and six… so pretty…” Her eyes droop. Zzzzz.',
  'Round the bend come {name}, Barty and the whole cracker parade. “Oh,” says Barty. “Shhh, everybody.” There is Zipsy, snoring, just three hops from the bell. “She is smiling,” he whispers. “I think she is posing in her sleep.”',
  'Barty does not stop. He does not speed up, either. Step. “Heave…” Step. “…ho…” The snail holds its breath. The duck covers its eyes. Step. “…nice and…” “I can’t stand it,” squeaks the mole. Step. “…slow,” says Barty.',
  'DONG! Barty rings the Big Brass Bell with his nose. Zipsy shoots up. “I’m winning! Cape out! Ears fabulous! I’m… Barty? Why are YOU at the bell?” “I walked here,” says Barty. “It took all day. I rang it loudly to wake you.”',
  'Zipsy’s ears droop. Then {name} looks at the camera. “Zipsy, look behind you in this one. And this one.” In every selfie there is a tiny green dot, a little bigger each time. “Barty! You are in ALL my pictures!” “I kept going,” says Barty.',
  '“So that’s how it works,” sighs Zipsy. “Keep going and you get there. Keep stopping and you get sunflowers.” She deletes one sunflower. “Group selfie! Barty, you press the button.” Barty reaches for it. Everybody waits. “…Still pressing.” Click.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'It is race day on Marmalade Hill, and Zipsy Zoomtail the hare is twirling. “{name}! Barty! Look at my new racing cape. It has nine hundred sequins. I counted.” “Mm,” says Barty Plodsworth the tortoise, from somewhere behind a cracker. “I have a cracker. I counted that too. One.”',
  '“I am the fastest hare on the whole hill,” says Zipsy. “And you, Barty, are the slowest anything, anywhere, ever.” “I am not slow,” says Barty. “I am thorough.” “Then race me! All the way up to the Big Brass Bell!” Barty chews for a very long time. “…Okay.”',
  '{name} holds up the starting flag. “Ready… steady…” “WAIT!” cries Zipsy, whipping out a camera on a long stick. “Start-line selfie! Chin up, cape out, ears fabulous.” Click! “Now I’m ready.” “I was ready on Tuesday,” says Barty. “Nobody asked.”',
  '“GO!” shouts {name}. ZOOM! Zipsy is a streak of glitter, then a dot, then gone. Barty lifts one foot. He thinks about it. He puts it down. “Good start,” he says, and begins to hum a sea shanty. “Heave, ho, nice and slow, one more step and off we go.”',
  'Zipsy screeches to a stop at Noodle Bridge. “Ooh! Me, winning, on a bridge!” Click! “Me, winning, pointing at a duck!” Click! “Quack,” says the duck, who is not impressed and would like its bridge back. Far, far behind, something small and green is humming.',
  '“Cracker, {name}?” asks Barty, unzipping his tiny snack backpack. “Should we maybe hurry a bit?” asks {name}. “I am hurrying,” says Barty. “This is it. This is the hurry.” He takes one more step and wipes his forehead. “Whew. Windy up here at top speed.”',
  'At the sunflower field, Zipsy stops again. “Me with a sunflower!” Click! “Me with a different sunflower!” Click! “Me with a sunflower that looks a bit like me!” Click! There are four hundred sunflowers in the field. Zipsy is a very fair hare. Nobody gets left out.',
  '“Heave, ho, nice and slow,” hums Barty, crossing Noodle Bridge at last. A snail peeks out. “Is that a cracker?” “It is half a cracker,” says Barty. “The other half is yours.” Now the snail is following him. “You do go quite fast,” it puffs. “Thank you,” says Barty. “I train.”',
  'At the fountain, Zipsy leaps for an action selfie. SPLASH! “My CAPE! A racing cape cannot be soggy! Soggy sequins do not shine!” She spreads it on a warm rock to dry, and waits, and poses. “I have oodles of time,” she tells the rock. “Barty is probably still on Tuesday.”',
  'Barty plods past the sunflowers. Behind him march one snail, two beetles, a duck and a very small mole in a scarf. “Barty,” whispers {name}, “why is everybody following us?” “Crackers,” says Barty. “And the song. But mostly crackers.” “Heave, ho, nice and slow!” sings everybody.',
  'Zipsy bounds round the last bend. There is the Big Brass Bell, shining! “Winning selfie time!” She lifts the stick. Beep. “Camera full?” Beep. “But I NEED the winning one! Fine. I shall delete one picture. Just one. How hard can that possibly be?”',
  '“Not that one. My ears look amazing. Not that one, that’s my good side. Not that one, that’s my other good side.” Zipsy flops onto a mossy stone to choose properly. “Sunflower two hundred and six… so… pretty…” Her eyes droop. The camera slides onto her nose. Zzzzz.',
  'Round the bend come {name}, Barty and the whole cracker parade. “Oh,” says Barty. “Shhh, everybody.” There is Zipsy, snoring softly, just three hops from the bell. “She is smiling,” he whispers. “And her chin is up. I think she is posing in her sleep.”',
  'Barty does not stop. He does not speed up, either. Step. “Heave…” Step. “…ho…” The snail holds its breath. The duck covers its eyes with one wing. Step. “…nice and…” “Barty, I can’t stand it,” squeaks the mole. Step. “…slow,” says Barty, and he is there.',
  'DONG! Barty rings the Big Brass Bell with his nose. Zipsy shoots up. “I’m winning! Cape out! Ears fabulous! I’m… Barty? Why are YOU at the bell?” “I walked here,” says Barty. “It took all day. I rang it extra loudly so you would wake up for the party.”',
  'Zipsy’s ears droop to her knees. Then {name} looks at the camera. “Zipsy, look behind you in this one. And this one.” In every single selfie there is a tiny green dot, and in each one the dot is a little bit bigger. “Barty! You are in ALL my pictures!” “I kept going,” says Barty.',
  '“So that’s how it works,” sighs Zipsy. “Keep going and you get there. Keep stopping and you get four hundred sunflowers.” She deletes one to make room. “Group selfie! {name} in the middle! Barty, you press the button.” Barty reaches for it. Everybody waits. “Say crackers… still pressing…” Click.',
];

export default {
  id: 'tortoise-and-hare',
  title: 'Zipsy Zoomtail Stops for a Selfie (Again)',
  mood: 'daytime',
  genre: 'fablesEffort',
  voice: 'pals-dialogue',
  touches: ['opposite-pals', 'slow-down', 'silly-food'],
  source: { tale: 'The Hare and the Tortoise', origin: "Aesop's Fables (Townsend no. 12)" },
  blurb:
    'Zipsy the hare has a nine-hundred-sequin racing cape and a camera on a stick. Barty the tortoise has one cracker and a sea shanty. {name} waves the flag, and one of them stops for four hundred sunflower selfies.',
  lesson: 'Keep going, slow and steady, and you get there. Stopping to show off gets you nowhere.',
  artStyle:
    'Warm, comic cut-paper collage with crayon scribble on top, flat shapes and lots of white space, like a funny two-character early reader. Marmalade Hill is a round orange-and-green hill on a small moon, with three pale little moons in a peach sky; the race path winds past Noodle Bridge (a wobbly yellow bridge over a stream), a sunflower field, a stone fountain, and up to the Big Brass Bell on a wooden post at the top. Zipsy Zoomtail is a tall, lean tan hare with very long ears tipped in white, a short magenta racing cape covered in tiny silver sequins, and a camera on a long striped stick; she always poses with her chin up. Barty Plodsworth is a small, round, moss-green tortoise with a patched brown shell, sleepy half-closed eyes, cracker crumbs on his chin, and a tiny red snack backpack strapped on top of his shell. A bored white duck, a snail, two beetles and a very small mole in a blue scarf join a parade behind Barty one by one. Running gag for every Zipsy page: Barty is a tiny green dot far in the background, a little closer each time. The child wears a judge’s sash and carries a checked flag. Palette: marmalade orange, moss green, magenta, cream. Dry, friendly and full of small background jokes.',
  scenes: [
    'At the foot of Marmalade Hill, Zipsy the hare twirling in her sequin cape; Barty the tortoise calmly eating one cracker; the child watching with a checked flag.',
    'Zipsy pointing up the hill to the Big Brass Bell at the top; Barty chewing very slowly, crumbs on his chin.',
    'The child holding the flag high at the start line; Zipsy posing for a selfie with her camera stick; Barty already in place, waiting.',
    'A streak of glitter vanishing up the path; Barty with one foot in the air; the child with the flag down.',
    'Zipsy taking a selfie on wobbly yellow Noodle Bridge, pointing at a bored white duck; a tiny green dot far behind.',
    'Barty unzipping the tiny red snack backpack on his shell and offering the child a cracker; they have barely left the start line.',
    'Zipsy in a huge sunflower field taking a selfie with one sunflower, a long line of sunflowers waiting their turn; the green dot a bit bigger.',
    'Barty on Noodle Bridge breaking a cracker in half for a snail; the duck watching with interest.',
    'Zipsy mid-leap splashing into the fountain; then her dripping cape spread on a rock while she poses beside it.',
    'Barty passing the sunflowers with a parade behind him: a snail, two beetles, the duck and a tiny mole in a scarf, all singing; the child whispering to Barty.',
    'Zipsy near the top, the Big Brass Bell just ahead, staring at her camera, which shows a red FULL sign.',
    'Zipsy flopped on a mossy stone scrolling through sunflower selfies, eyes closing, camera sliding onto her nose.',
    'The child, Barty and the parade coming round the bend on tiptoe; Zipsy asleep three hops from the bell, smiling with her chin up.',
    'Barty taking the last slow steps toward the bell; the snail holding its breath, the duck covering its eyes, the mole biting its scarf.',
    'Barty ringing the Big Brass Bell with his nose; Zipsy leaping awake in a pose; the parade cheering.',
    'The child holding the camera and pointing; a row of Zipsy’s selfies, each with a small green Barty in the background, bigger in each one.',
    'A crowded group selfie with the child in the middle, Zipsy, the duck, snail, beetles and mole all holding their smiles while Barty very slowly presses the button.',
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
      ask: 'Barty’s tiny snack backpack is open. Which snack should {name} pick: a cheese cracker or a little pickle?',
      options: [
        {
          icon: '🧀',
          label: 'A cheese cracker',
          line: '{name} crunches a cheese cracker. “Good choice,” says Barty. Far ahead…',
        },
        {
          icon: '🥒',
          label: 'A little pickle',
          line: '{name} crunches a little pickle. “Good choice,” says Barty. Far ahead…',
        },
      ],
    },
    {
      afterPage: 13,
      ask: 'Zipsy is fast asleep by the bell! What should {name} do: tiptoe past, or tuck the cape over Zipsy like a blanket?',
      options: [
        {
          icon: '🤫',
          label: 'Tiptoe past',
          line: '{name} tiptoes past on the quietest toes. Zipsy snores on.',
        },
        {
          icon: '🧣',
          label: 'Tuck the cape in',
          line: '{name} tucks the cape over Zipsy like a blanket. Zipsy snores on.',
        },
      ],
    },
  ],
} satisfies StarterStory;
