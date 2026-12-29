import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Notice: Parade! Finest feathers!',
  'Dear {name}: Feathers, please? Tchak!',
  'Sorry! Not yours.',
  'Empty box. IOU!',
  'Lord Shimmerplume. Tuft: NONE.',
  'Queen: Splendid! Hot day!',
  'My blue? My pink?',
  'My gold? My white?',
  'After I win! Tchak!',
  'Hot, hot. Droop…',
  'Mine! Plink! Plink!',
  'Just Jarvis. Sorry.',
  '{name}: Silver eyes!',
  'Tuft at the front!',
  'Love, Jarvis. Tchak!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'There’s a sign. “Who will lead the big parade? Come on Saturday in your best feathers! Love, the Queen.”',
  '{name} gets a letter. “I’m just grey. I want pretty feathers, so I can win! Do you have some for me? Tchak! From a stranger.”',
  '{name} writes back. “I’m sorry. I have a box of lost feathers. But they belong to other birds.”',
  'The next day, the box is empty! There’s a note. “I took four feathers. I’ll give them back on Sunday. From Lord Shimmerplume.”',
  'He writes to the Queen too. “My name is Lord Shimmerplume! I have blue, pink, gold and white feathers! I want to win!”',
  'The Queen writes back. “You sound so pretty! Come on Saturday. It will be very hot. There will be two suns!”',
  'Now {name} gets more letters. “My blue feather is gone!” says the peacock. “My pink one is gone too!” says the flamingo.',
  '“My gold one is gone! SQUAWK!” says the parrot. “My white one too,” says the swan. So {name} writes to Lord Shimmerplume.',
  'He writes back. “I’ll give them all back AFTER I win. I promise! Tchak!” Tchak? The grey stranger said that too! Hmm.',
  'It’s Saturday. He stuck the feathers on with sticky gum. But it’s so hot that the gum gets soft! Uh-oh.',
  'The feathers all fall off! Plink! Plink! “That one’s mine!” The birds all get their feathers back. Now there’s just a plain grey bird. His name is Jarvis!',
  'Jarvis feels so sad. He writes a note. “It’s just me. I’m not a lord. I’m only a grey bird. I’m sorry.”',
  '{name} writes to the Queen. “Look at his eyes! They’re silver, like two little moons. And they’re really his own!”',
  'Jarvis says he’s sorry to all four birds. Then the Queen puts up a new sign. “You can ALL lead the parade! Jarvis goes in the middle.”',
  'Now {name} gets a card. “I gave them all back. I like being grey. Thank you! Love, Jarvis. Tchak!”',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'A notice on the Old Oak: “The Leader of the Spring Parade will be chosen Saturday. Come in your finest feathers! Queen Nimbula of the Clouds.”',
  'A letter for {name} at the Feather Lost-and-Found: “I am grey. My tuft sticks up like a brush. Any spare feathers? Tchak! A Mysterious Stranger.”',
  '{name} writes back: “Sorry! The feathers in this box belong to other birds. They are waiting to go home. From the Lost-and-Found.”',
  'In the morning, the box is empty. A note says: “IOU one blue, one pink, one gold, one white feather. Back after Saturday!”',
  'An entry form for the Queen: “Name: Lord Shimmerplume of Far Away. Feathers: blue, pink, gold, white. Tuft: NONE. Definitely none.”',
  'The Queen writes back on a cloud-shaped card: “Lord Shimmerplume, how colorful! Please come early. P.S. Two suns tomorrow. Very warm.”',
  'Then {name} gets more mail: “My best blue tail feather is missing! Glorianna (Peacock).” “My pinkest one too! Pinkerton (Flamingo).”',
  '“GOLD FEATHER GONE. SQUAWK. Major Polliwag (Parrot).” “A white one, if it’s no trouble. Lady Isolde (Swan).” {name} writes to Lord Shimmerplume.',
  'The answer: “Dear {name}, I will give them back AFTER I win. Promise. Lord Shimmerplume, Nearly Leader. P.S. Tchak!”',
  'Saturday. The Queen’s scorecard says: “Lord Shimmerplume: so many colors! In the lead!” But under two hot suns, the pine gum goes soft.',
  'Little notes flutter in: “That’s MY blue.” Plink! “My pink!” Plink! “SQUAWK, gold!” Plink! “My white, please.” Plink! Home they go.',
  'One last note: “Dear Everybody, It’s only me. Jarvis Tuftwhistle. Just a grey jackdaw. Sorry. I will go home now.”',
  'But {name} writes to the Queen: “Look at Jarvis’s eyes! Silver, like two little moons. And that tuft is HIS. Nobody can take it back.”',
  'Jarvis writes four sorry notes. The Queen’s new notice: “Borrowed feathers fly home. Leader: ALL of you, side by side. Tuft at the front!”',
  'A postcard: “Dear {name}, IOU all paid back. Yours truly, Jarvis Tuftwhistle (Jackdaw, Just Me). P.S. Tuft: still up. Tchak!”',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'A notice is pinned to the Old Oak on Blowover Hill: “Hear ye, birds! The Leader of the Spring Parade will be chosen on Saturday. Come in your finest feathers! Queen Nimbula of the Clouds.”',
  'A letter for {name}, who runs the Feather Lost-and-Found: “I am grey. Very grey. My tuft sticks up like a shaving brush. Have you any spare feathers? Tchak! Yours, A Mysterious Stranger.”',
  '{name} writes back: “Dear Stranger, Sorry! Every feather in this box belongs to another bird, and they are all waiting to go home. Kind regards, the Lost-and-Found.”',
  'In the morning, the box is empty, except for a note: “IOU one blue feather, one pink, one gold and one white. Will bring them back after Saturday! Tchak!”',
  'An entry form for the Queen: “Name: Lord Shimmerplume of Far Away. Feathers: blue, pink, gold and white, stuck on with pine gum. Tuft: NONE. Definitely, absolutely none.”',
  'The Queen writes back on a soft cloud-shaped card: “Dear Lord Shimmerplume, How very colorful! Please come early. P.S. Both suns will be out tomorrow. Bring a hat.”',
  'Then the mail gets busy. “Dear {name}, My best blue tail feather is missing! Glorianna (Peacock).” “Mine too, my pinkest one! I’m standing on one leg about it. Pinkerton (Flamingo).”',
  '“GOLD FEATHER GONE! SQUAWK! Major Polliwag (Parrot).” “A white one, if it’s no trouble. Lady Isolde (Swan).” {name} writes to Lord Shimmerplume: “Please give them back. Today.”',
  'The answer comes by return beak: “Dear {name}, I will give them back AFTER I win. Promise! Lord Shimmerplume of Far Away (Very Nearly Leader). P.S. Tchak!”',
  'Saturday. The Queen’s scorecard reads: “Lord Shimmerplume: so many colors! In the lead!” But the two suns are hot, hot, hot, and the pine gum is going soft…',
  'Little notes flutter in. “Excuse me, that’s MY blue.” Plink! “My pink!” Plink! “SQUAWK, my gold!” Plink! “My white one, please.” Plink! Each feather sails home to its bird.',
  'One last note, in very small writing: “Dear Everybody, It’s only me. Jarvis Tuftwhistle. Just a grey jackdaw with a tuft. Sorry I borrowed without asking. I will go home now.”',
  'But {name} sends a note to the Queen: “Look at Jarvis’s eyes. Silver, like two little moons! No other bird here has those. And that tuft is HIS. Nobody can take it back.”',
  'Jarvis writes four sorry notes, one for each bird. The Queen pins up a new notice: “Borrowed feathers always fly home. Leader: ALL of you, side by side, in your own feathers. Tuft at the front!”',
  'A postcard for {name}: “IOU all paid back. The parade followed my tuft all the way round the hill! Yours truly, Jarvis Tuftwhistle (Jackdaw, Just Me). P.S. Tuft: still up. Tchak!”',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'A notice is pinned to the Old Oak on Blowover Hill: “Hear ye, all birds! The Leader of the Spring Parade will be chosen this Saturday. Come in your finest feathers! Yours, Queen Nimbula of the Clouds.”',
  'A letter arrives for {name}, who runs the Feather Lost-and-Found: “I am grey. Very, very grey. My tuft sticks up like a shaving brush. Have you any spare feathers? Tchak! Yours, A Mysterious and Handsome Stranger.”',
  '{name} writes back on the Lost-and-Found notepaper: “Dear Stranger, Sorry! Every feather in this box belongs to another bird, and they are all waiting to go home. Kind regards, the Lost-and-Found.”',
  'Next morning, the box is empty, except for a note in wobbly writing: “IOU one blue feather, one pink, one gold and one white. Will bring them back straight after Saturday! Tchak!”',
  'An entry form flutters onto the Queen’s cloud: “Name: Lord Shimmerplume of Far Away. Feathers: blue, pink, gold and white, stuck on with pine gum. Tuft: NONE. Definitely, absolutely, completely none.”',
  'The Queen writes back on a soft, cloud-shaped card: “Dear Lord Shimmerplume, How very colorful you sound! Please come early. P.S. Both suns will be out on Saturday. It will be warm. Bring a hat.”',
  'Then the mail gets busy. “Dear {name}, My best blue tail feather is missing! Glorianna Glimmertail (Peacock).” “Mine too, my pinkest one! I am standing on one leg about it. Pinkerton Stiltby (Flamingo).”',
  '“GOLD FEATHER GONE! SQUAWK! Major Polliwag (Parrot).” “A white one, if it’s no trouble. Lady Isolde Stillmere (Swan).” {name} writes to Lord Shimmerplume: “Please give the feathers back. Today, please.”',
  'The answer comes back by return beak: “Dear {name}, I will give them back AFTER I win. Promise! Lord Shimmerplume of Far Away (Very Nearly Leader of the Parade). P.S. Tchak! P.P.S. Sorry, that was me being excited.”',
  'Saturday. The Queen’s scorecard reads: “Lord Shimmerplume: so many colors! Definitely in the lead!” But the two suns are hot, hot, hot, and under all those feathers, the pine gum is going soft and droopy…',
  'Little notes flutter in from the crowd. “Excuse me, that’s MY blue.” Plink! “My pink!” Plink! “SQUAWK, my gold!” Plink! “My white one, please.” Plink! Each feather sails home to its own bird.',
  'One last note, in very small writing: “Dear Everybody, It’s only me. Jarvis Tuftwhistle. Just a grey jackdaw with a tuft that won’t lie down. Sorry I borrowed without asking. I will go home now.”',
  'But {name} sends a quick note up to the Queen: “Look at Jarvis’s eyes. Silver, like two little moons! No other bird here has eyes like that. And that tuft is HIS. Nobody can take it back.”',
  'Jarvis writes four sorry notes, one for each bird, and they all write back, “Sorry accepted.” Then the Queen pins up a new notice: “Borrowed feathers always fly home. Leader: ALL of you, side by side, in your own feathers. Tuft at the front!”',
  'A postcard arrives for {name}: “IOU all paid back. The whole parade followed my tuft round the hill, because you can see it from miles away! Yours truly, Jarvis Tuftwhistle (Jackdaw, Just Me). P.S. Tuft: still up. Tchak!”',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'A notice is pinned to the Old Oak on top of Blowover Hill: “Hear ye, all birds! The Leader of the Spring Parade will be chosen this Saturday, under the two suns. Come in your very finest feathers! Yours most cloudily, Queen Nimbula of the Clouds.”',
  'A letter arrives for {name}, who runs the Feather Lost-and-Found from a shoebox by the oak: “I am grey. Very, very grey. My tuft sticks up like a shaving brush, whatever I do. Have you any spare feathers? Tchak! Yours, A Mysterious and Handsome Stranger.”',
  '{name} writes back on the official Lost-and-Found notepaper: “Dear Stranger, Sorry! Every feather in this box belongs to another bird, and they are all waiting patiently to go home. You sound lovely and grey just as you are. Kind regards, the Lost-and-Found.”',
  'Next morning, the shoebox is empty, except for a note in wobbly, hurried writing: “IOU one blue feather, one pink, one gold and one white. Will bring them back straight after Saturday, cross my heart! Tchak! (Sorry, that was me being excited.)”',
  'An entry form flutters up to the Queen’s cloud: “Name: Lord Shimmerplume of Far Away. Feathers: blue, pink, gold and white, all stuck on with pine gum. Tuft: NONE. Definitely, absolutely, completely none.” In the picture, a grey tuft pokes up anyway.',
  'The Queen writes back on a soft, cloud-shaped card that smells faintly of rain: “Dear Lord Shimmerplume, How very colorful you sound! Please come early and stand at the front. P.S. Both suns will be out on Saturday. It will be very warm. Bring a hat.”',
  'Then the mail gets very busy indeed. “Dear {name}, My best blue tail feather is missing! Glorianna Glimmertail (Peacock).” “Mine too, my pinkest one! I am standing on one leg about it. Pinkerton Stiltby (Flamingo). P.S. I always stand on one leg.”',
  '“GOLD FEATHER GONE! SQUAWK! SQUAWK! Major Polliwag (Parrot).” “A white one, if it’s no trouble at all. Lady Isolde Stillmere (Swan).” So {name} writes to Lord Shimmerplume of Far Away: “Please give the feathers back. Today, please. Their birds miss them.”',
  'The answer comes back by return beak: “Dear {name}, I will give them back AFTER I win, and not one minute before. Promise! Lord Shimmerplume of Far Away (Very Nearly Leader of the Parade). P.S. Tchak! P.P.S. Sorry, that was me being excited again.”',
  'Saturday. The Queen’s scorecard, written in a neat, misty hand, reads: “Lord Shimmerplume: so many colors! Definitely in the lead!” But the two suns are hot, hot, hot, and under all those borrowed feathers, the pine gum is going soft and droopy…',
  'Little notes start fluttering in from the crowd. “Excuse me, that’s MY blue.” Plink! “That’s my pink!” Plink! “SQUAWK, my gold!” Plink! “My white one, if you please.” Plink! One by one, each feather sails gently home to its own bird.',
  'One last note, in very small, very wobbly writing: “Dear Everybody, It’s only me. Jarvis Tuftwhistle. Just a grey jackdaw with a tuft that won’t lie down. I am sorry I borrowed your feathers without asking. I will go home now. Tchak (quietly).”',
  'But {name} sends a quick note up to the Queen’s cloud: “Dear Queen, Please look at Jarvis’s eyes. Silver, like two little moons! No other bird on this hill has eyes like that. And that tuft is all HIS. Nobody can ever take it back.”',
  'Jarvis writes four sorry notes, one for each bird, and four notes come back: “Sorry accepted.” Then the Queen pins up a brand-new notice: “Borrowed feathers always fly home. Leader of the Parade: ALL of you, side by side, in your own feathers. Tuft at the front!”',
  'A postcard arrives for {name}: “IOU all paid back. The whole parade followed my tuft round Blowover Hill, because you can see it sticking up from miles away! Yours truly, Jarvis Tuftwhistle (Jackdaw, Just Me). P.S. Tuft: still up. Tchak!”',
];

export default {
  id: 'jarvis-tuftwhistle-is-definitely-not-grey',
  title: 'Jarvis Tuftwhistle Is Definitely Not Grey (Tchak!)',
  mood: 'daytime',
  genre: 'fablesYourself',
  voice: 'letters',
  touches: ['grumpy-heart', 'shout-along'],
  source: { tale: 'The Vain Jackdaw', origin: "Aesop's Fables (Townsend no. 66)" },
  blurb:
    'A grey jackdaw signs his letters “A Mysterious and Handsome Stranger”, empties the Feather Lost-and-Found and enters the Spring Parade as Lord Shimmerplume of Far Away. Then two hot suns come out, and the mail gets very busy. Only {name} spots what nobody can borrow.',
  lesson: 'Borrowed feathers always fly home. You look your very best as yourself.',
  artStyle:
    'Cut-paper collage with real-looking letters: every spread shows the actual notice, letter, form, scorecard or postcard (torn envelope edges, stamps, wax blobs, wobbly handwriting in a different hand for each bird) laid over a bright cut-paper scene of Blowover Hill, a round green hill with one huge Old Oak, under a pale sky with two small, friendly suns. Jarvis Tuftwhistle is a small charcoal-grey jackdaw with a paler grey collar, round pale-silver eyes, and one stiff tuft of head feathers that sticks straight up like a shaving brush on every page; he carries a stubby pencil in his beak and signs every note with a flourish. As Lord Shimmerplume he wears the four borrowed feathers stuck on crookedly with blobs of amber pine gum (a long blue peacock eye-feather on his tail, a pink one on one wing, a gold one on his chest, a white one on his head), with the grey tuft always poking through. Queen Nimbula of the Clouds is a large, soft, smiling cloud with a little rain-drop crown and misty hands; she writes on cloud-shaped cards. Glorianna Glimmertail is a peacock with one gap in her fan; Pinkerton Stiltby a flamingo always on one leg; Major Polliwag a loud red-and-gold parrot with a medal; Lady Isolde Stillmere a calm white swan. The child runs the Feather Lost-and-Found from a labeled shoebox and wears a postal satchel. Palette: grass green, sky blue, peacock teal, flamingo pink, parrot gold, charcoal grey and silver.',
  scenes: [
    'The Old Oak on Blowover Hill with the Queen’s notice pinned to it; birds of every color crowding to read it; Queen Nimbula smiling from her cloud above.',
    'The child at the shoebox Feather Lost-and-Found, opening a letter; behind a bush, Jarvis peeks out, tuft sticking straight up.',
    'The child writing a reply, with the shoebox full of colorful lost feathers, each with a little name tag.',
    'Morning: the shoebox empty but for the IOU note; a little bell on the lid stuffed with a sock; grey footprints leading away.',
    'Jarvis filling in the entry form, borrowed feathers stuck on crookedly with blobs of pine gum, his grey tuft poking straight up through them.',
    'Queen Nimbula writing on a cloud-shaped card with a misty hand; two suns peeping over the hill.',
    'The child buried in mail; a peacock with a gap in her tail fan; a flamingo on one leg looking very cross.',
    'A furious red-and-gold parrot flapping a note; a calm swan handing over hers; the child writing to Lord Shimmerplume.',
    'Jarvis, in all four feathers, scribbling his reply and striking a grand pose in front of a puddle.',
    'Parade day: birds in a line on the hill; Jarvis in front, the two hot suns blazing, the pine gum drooping and feathers starting to slide.',
    'Feathers floating home one by one (plink!) to the peacock, flamingo, parrot and swan; Jarvis left plain and grey.',
    'Small grey Jarvis with his tuft, writing a tiny note, head down.',
    'The child holding up a note to the Queen’s cloud; a close-up of Jarvis’s round silver eyes, like two little moons.',
    'Four sorry notes and four replies; the Queen pinning a new notice to the oak; all the birds lining up side by side.',
    'The parade marching round Blowover Hill, everyone following Jarvis’s tuft sticking up at the front like a little flag; a postcard for the child.',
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
      ask: 'How should {name} keep the lost feathers safe tonight: stick a “Please Ask First” sign on the box, or tie a little bell to the lid?',
      options: [
        {
          icon: '📝',
          label: 'A “Please Ask” sign',
          line: '{name} sticks a sign on the box: “PLEASE ASK FIRST.” But in the morning…',
        },
        {
          icon: '🔔',
          label: 'A little bell',
          line: '{name} ties a little bell to the lid. But in the morning…',
        },
      ],
    },
    {
      afterPage: 11,
      ask: 'What should {name} do for plain grey Jarvis: hand him a hanky, or sit down right beside him?',
      options: [
        {
          icon: '🤧',
          label: 'Hand him a hanky',
          line: '{name} hands Jarvis a hanky. He blows his beak and picks up his pencil.',
        },
        {
          icon: '🪵',
          label: 'Sit beside him',
          line: '{name} sits down beside Jarvis. He picks up his pencil.',
        },
      ],
    },
  ],
} satisfies StarterStory;
