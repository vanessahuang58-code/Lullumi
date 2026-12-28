import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Knock, knock! ME!',
  'Hello, kettle! Wave!',
  'Wiggle, Twizzle!',
  'A party! Clap, clap!',
  '“Dull!” says Ant.',
  'Up, up, {name}! March!',
  'Bye, chair! Bye, rug!',
  'One, two, three… four?',
  '“Home?” RUMBLE! Stomp!',
  'Stomp, stomp, stomp!',
  'Knock, knock! FREEZE!',
  'Shh! Crack…',
  'A butterfly! Flutter!',
  '“Take your home!”',
  'It fits! Knock, knock!',
  'Up to the party!',
  'Dance, dance, dance!',
  'Home, sweet home! ME!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Long, long ago, tortoises didn’t have shells. Winifred the tortoise lived in a little round house on Dumpling Hill. Knock, knock! Who’s home? ME!',
  'Winifred loves her home so much. {name} comes to see it. Every morning Winifred says hello to her kettle and her chair. (Wave hello!)',
  'A chrysalis named Twizzle hangs by her door. That’s where a butterfly grows! “When you come out, I’ll be here,” says Winifred.',
  'Here comes a card! The Cloud Moose is having a party, up on a tall hill named Puff Peak. Everyone can come! (Clap, clap!)',
  'An ant runs past. Her name is Mrs. Hurryfoot. “You’re staying home with that lump?” she says. “How dull!”',
  'Now it’s time for the party. All the animals walk up the cloud stairs. (March, march!)',
  '“Bye, kettle! Bye, chair!” says Winifred. But then the chrysalis wiggles! She said she’d be here. So she stays home.',
  'The Cloud Moose counts his guests. (Count too!) Someone’s not here! It’s Winifred.',
  '{name} gives the Moose Winifred’s card. It says, “Sorry! There’s no place like home.” Now the Moose is mad. RUMBLE!',
  'He goes down the cloud stairs to her house. {name} runs after him. (Stomp, stomp!)',
  'Knock, knock! Winifred opens the door. “SHH!” she says. “Look!” (Everybody… FREEZE!)',
  'Crack. Crack. The chrysalis is opening! They all stand very still, so it won’t be scared.',
  'Out comes an orange butterfly! “That was the lump?” asks Mrs. Hurryfoot. “Oh! I’m so sorry.”',
  '“Hmph,” says the Moose. “You love your home so much? Then take it with you!” He lifts the roof off her house!',
  'He puts the round roof on Winifred’s back. It fits! Knock, knock! Who’s home? ME!',
  '“Now you can come to the party AND be at home!” says {name}. So up the stairs they go, very slowly.',
  'Everybody dances! The butterfly rides on Winifred’s new shell. (Now you dance!)',
  'And that’s why tortoises have shells. They take their homes everywhere! Home, sweet home! (Hug yourself!)',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Long, long ago, tortoises had no shells. Winifred Pottlewick lived in a round cottage. Knock, knock! Who’s at home? ME!',
  'Every morning Winifred waves hello to her kettle, Hisswhistle, and her squishy armchair, Lady Plumpcushion. (Wave hello!)',
  'On her porch hangs Twizzle, a sleepy chrysalis. It wiggles. “When you hatch, I’ll be right here,” Winifred promises.',
  'Then a cloud post-bird brings a card. The Cloud Moose is having a party on Puff Peak! Everyone is invited! (Clap, clap!)',
  'Mrs. Hurryfoot the ant rushes past. “You’re staying home? With that boring lump? How DULL!” She doesn’t stop to listen.',
  'On party day, everyone marches up the cloud stairs: giraffes, ducks, a hippo with a cake. (March on the spot!)',
  'Winifred tries to go. “Bye, Hisswhistle! Bye, chair! Bye, rug! Bye, spoons!” Then Twizzle wiggles hard. Winifred stays.',
  'Up on Puff Peak, Big Cosgrove the Cloud Moose counts his guests. (Count along!) Everyone is here. Except one.',
  '{name} hands the Moose Winifred’s card: Sorry! There’s no place like home. “No place like HOME?” A thundercloud rumbles.',
  'Down the cloud stairs stomps the grumpy Moose, with {name} hurrying behind. (Stomp, stomp, stomp!)',
  'Knock, knock! Who’s at home? Winifred opens the door. “Me! But SHH!” Everybody… FREEZE!',
  'Crack. Crack. Twizzle is hatching! The Moose holds his breath. Even his grumpy cloud stops raining.',
  'Out comes a butterfly, orange as marmalade! Mrs. Hurryfoot gasps. “That was the boring lump? Oh. I’m sorry.”',
  '“Hmph,” says the Moose. “You love home so much? Then take it with you!” He lifts the roof right off the cottage.',
  'He pops the round green roof on Winifred’s back. It fits perfectly! Knock, knock! Who’s at home? ME!',
  '{name} claps. “Now you can come to the party AND be at home!” Up the cloud stairs they go, very slowly.',
  'Everybody dances. Twizzle rides on Winifred’s shell. Mrs. Hurryfoot slows down to dance. (Wiggle and dance!)',
  'And that is why tortoises carry their homes. When Winifred is tired, she pops inside. Home, sweet home! (Hug yourself!)',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Long, long ago, tortoises had no shells at all. Winifred Pottlewick lived in a little round cottage on Dumpling Hill. (Knock on your knees!) Knock, knock! Who’s at home? ME!',
  'Winifred loves her home. Every morning she waves hello to her kettle, Hisswhistle, her squishy armchair, Lady Plumpcushion, and her wobbly rug, who has no name yet. (Wave hello!)',
  'On her porch hangs Twizzle, a sleepy brown chrysalis. Sometimes it wiggles. “When you hatch, I’ll be right here,” Winifred promises. “Tortoise promise.”',
  'Then a puffy post-bird brings a card. Big Cosgrove, the Cloud Moose who keeps the weather, is having a Cloud-Warming Party on Puff Peak! Everyone is invited! (Clap, clap, clap!)',
  'Mrs. Hurryfoot the ant rushes past, carrying three crumbs. “You’re staying home? With that boring lump? How DULL!” She never stops long enough to listen to an answer.',
  'On party day, everyone marches up the cloud stairs: tall giraffes, quacking ducks, a hippo with a wobbly jelly. (March on the spot!) Up, up, up they go.',
  'Winifred really does try to go. “Bye, Hisswhistle! Bye, Lady Plumpcushion! Bye, rug! Bye, spoons! Bye, each sock!” By then, Twizzle is wiggling hard. Winifred stays.',
  'Up on Puff Peak, the Moose counts his guests. (Count along! One, two, three…) Everyone is here. Except one. A grumpy little cloud snags on his antler and starts to drizzle on him.',
  '{name} hands the Moose Winifred’s card. It says: Sorry! There’s no place like home. “No place like HOME?” booms the Moose. “My party is the best place!” His cloud rumbles.',
  'Down the cloud stairs stomps the dripping Moose, with {name} hurrying behind. (Stomp, stomp, stomp!) Down, down, down to Dumpling Hill.',
  'Knock, knock! Who’s at home? Winifred opens the door just a crack. “Me! But SHHH!” The Moose stops. {name} stops. Everybody… FREEZE! (Freeze like a statue!)',
  'Crack. Crack. Crrrack. Twizzle is hatching! The Moose holds his breath. His grumpy cloud stops raining to have a look. Nobody moves a whisker.',
  'Out comes a butterfly, orange as marmalade, and flutters right over Mrs. Hurryfoot’s head. The ant drops her crumbs. “That was the boring lump? Oh. I’m sorry I said dull.”',
  '“Hmph,” says the Moose, trying to stay cross. “You love your home so much? Fine! Then take it with you!” And he lifts the round green roof right off the cottage.',
  'He pops the roof on Winifred’s back. It fits perfectly, like it was always meant to be there. (Knock on your knees!) Knock, knock! Who’s at home? ME!',
  '{name} cheers. “Now you can go to the party AND be at home!” So up the cloud stairs they go, very, very slowly. Everybody waits. Even Mrs. Hurryfoot.',
  'At the second Cloud-Warming Party, everybody dances. Twizzle rides on Winifred’s new shell. Mrs. Hurryfoot slows right down. The Moose’s cloud rains confetti. (Wiggle and dance!)',
  'And that is why tortoises carry their homes on their backs. Whenever Winifred is tired, she tucks herself inside. Home, sweet home. (Give yourself a hug!) Who’s at home? ME!',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Long, long ago, tortoises had no shells at all. Winifred Pottlewick, a small, slow, very cosy tortoise, lived in a round cottage on Dumpling Hill. (Knock on your knees!) Knock, knock! Who’s at home? ME!',
  'Winifred loves her home. Every morning she waves hello to her kettle, Hisswhistle, her squishy armchair, Lady Plumpcushion, and her wobbly rug, who doesn’t have a name yet because she can’t decide. (Wave hello!)',
  'On her porch hangs Twizzle, a sleepy brown chrysalis, swinging gently in the breeze. Sometimes it wiggles. “When you hatch, I’ll be right here,” Winifred promises. “Tortoise promise. Those are the slow, strong kind.”',
  'Then a puffy post-bird brings a card. Big Cosgrove, the Cloud Moose who keeps the weather, is having a Cloud-Warming Party on Puff Peak, in his brand-new cloud house! Everyone is invited! (Clap, clap, clap!)',
  'Mrs. Hurryfoot the ant rushes past, carrying three crumbs and a list. “You’re staying home? With that boring lump that just hangs there? How DULL!” She never stops long enough to hear an answer.',
  'On party day, everyone marches up the cloud stairs: tall giraffes, quacking ducks, a hippo carrying a very wobbly jelly. (March on the spot!) Up, up, up they go, singing all the way.',
  'Winifred really does try to go. “Bye, Hisswhistle! Bye, Lady Plumpcushion! Bye, rug! Bye, spoons! Bye, each sock, one at a time!” By the time she gets to the door, Twizzle is wiggling hard. Winifred stays.',
  'Up on Puff Peak, the Moose counts his guests. (Count along! One, two, three…) Everyone is here. Except one. A grumpy little cloud snags on his antler and starts to drizzle on him. “I don’t mind,” he says. He minds.',
  '{name} hands the Moose Winifred’s card. It says: Sorry! There’s no place like home. “No place like HOME?” booms the Moose. “My party is the best place in the whole sky!” His cloud goes dark and rumbles.',
  'Rain drips off the end of the Moose’s nose. Down the cloud stairs stomps the Moose, and {name} hurries behind. (Stomp, stomp, stomp!) Down, down, down they go, all the way to Dumpling Hill.',
  'Knock, knock! Who’s at home? Winifred opens the door just a crack. “Me! But SHHH!” The Moose stops. {name} stops. The cloud stops. Everybody… FREEZE! (Freeze like a statue! Not a wiggle!)',
  'Crack. Crack. Crrrack. On the porch, Twizzle is hatching! The Moose holds his breath. His grumpy cloud stops raining so it can have a look. Nobody moves a whisker, a feather or an antler.',
  'Out comes a butterfly, orange as marmalade, and flutters right over Mrs. Hurryfoot’s head. The ant drops all three crumbs. “That was the boring lump? Oh. Oh my. I’m sorry I said dull.”',
  '“Hmph,” says the Moose, trying very hard to stay cross. “You love your home so much? Fine! Then you can take it with you!” And with one big tug, he lifts the round green roof right off the cottage.',
  'He pops the roof on Winifred’s back. It fits perfectly, as if it was always meant to be there. Winifred peeks out and smiles. (Knock on your knees!) Knock, knock! Who’s at home? ME!',
  '{name} cheers. “Now you can go to the party AND be at home!” So up the cloud stairs they go, very, very slowly, one step at a time. Everybody waits for her. Even Mrs. Hurryfoot.',
  'At the second Cloud-Warming Party, everybody dances. Twizzle rides on Winifred’s new shell. Mrs. Hurryfoot slows right down and sways. The Moose’s cloud rains confetti instead of rain. (Wiggle and dance!)',
  'And that is why tortoises carry their homes on their backs. Whenever Winifred gets tired, she tucks herself inside, with a tiny Hisswhistle. Home, sweet home. (Give yourself a hug!) Knock, knock! Who’s at home? ME!',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'Long, long ago, tortoises had no shells at all. Winifred Pottlewick, a small, slow, very cosy tortoise, lived in a round cottage with a green domed roof on Dumpling Hill. (Knock on your knees!) Knock, knock! Who’s at home? ME!',
  'Winifred loves her home more than anything. Every morning she waves hello to her kettle, Hisswhistle, her squishy armchair, Lady Plumpcushion, and her wobbly rug, who doesn’t have a name yet because she simply can’t decide. (Wave hello!)',
  'On her porch hangs Twizzle, a sleepy brown chrysalis, swinging gently in the breeze. Sometimes it wiggles. “When you hatch, I’ll be right here,” Winifred promises. “Tortoise promise. Those are the slow, strong kind that never break.”',
  'Then a puffy post-bird drops off a card. Big Cosgrove, the Cloud Moose who keeps the weather, is having a Cloud-Warming Party on Puff Peak, in his brand-new house made of cloud! Everyone is invited! (Clap, clap, clap!)',
  'Mrs. Hurryfoot the ant rushes past, carrying three crumbs and a very long list. “You’re staying home? With that boring lump that just hangs there all day? How DULL!” She never stops long enough to hear an answer.',
  'On party day, everyone marches up the cloud stairs: tall giraffes, quacking ducks, a hedgehog in party shoes and a hippo carrying a very wobbly jelly. (March on the spot!) Up, up, up they go, singing all the way.',
  'Winifred really does try to go. “Bye, Hisswhistle! Bye, Lady Plumpcushion! Bye, rug! Bye, spoons! Bye, each sock, one at a time!” By the time she finally reaches the door, Twizzle is wiggling hard. Winifred stays.',
  'Up on Puff Peak, the Moose counts his guests. (Count along! One, two, three…) Everyone is here. Except one. A grumpy little cloud snags on his antler and starts to drizzle on his head. “I don’t mind,” he says. He minds very much.',
  '{name} hands the Moose Winifred’s card. It says: Sorry! There’s no place like home. “No place like HOME?” booms the Moose. “My party is the best place in the whole entire sky!” The cloud on his antler goes dark and rumbles.',
  'Rain drips off the end of the Moose’s long nose. Down the cloud stairs stomps the Moose, and {name} hurries behind. (Stomp, stomp, stomp!) Down, down, down they go, all the way to the little round cottage on Dumpling Hill.',
  'Knock, knock! Who’s at home? Winifred opens the door just a crack. “Me! But SHHHH!” The Moose stops mid-stomp. {name} stops. Even the cloud stops. Everybody… FREEZE! (Freeze like a statue! Not one single wiggle!)',
  'Crack. Crack. Crrrack. On the porch, Twizzle is hatching! The Moose holds his breath until his cheeks puff out. His grumpy cloud stops raining so it can have a better look. Nobody moves a whisker, a feather or an antler.',
  'Out comes a butterfly, orange as marmalade, and flutters right over Mrs. Hurryfoot’s head. The ant drops all three crumbs and her list. “That was the boring lump? Oh. Oh my. I’m sorry I said dull. I should have stopped and looked.”',
  '“Hmph,” says the Moose, trying very, very hard to stay cross. “You love your home so much? Fine! Then you can take it with you everywhere!” And with one big tug, he lifts the round green roof right off the cottage.',
  'He pops the roof on Winifred’s back. It fits perfectly, snug as a hug, as if it was always meant to be there. Winifred peeks out and smiles her slow smile. (Knock on your knees!) Knock, knock! Who’s at home? ME!',
  '{name} cheers. “Now you can go to the party AND be at home!” So up the cloud stairs they go, very, very slowly, one step at a time. Everybody waits for her, and nobody minds. Not even Mrs. Hurryfoot.',
  'At the second Cloud-Warming Party, everybody dances. Twizzle rides on Winifred’s new shell. Mrs. Hurryfoot slows right down and sways. And the cloud on the Moose’s antler rains confetti instead of rain. (Wiggle and dance!)',
  'And that is why tortoises carry their homes on their backs. Whenever Winifred gets tired, she tucks herself inside, with a tiny Hisswhistle, and she is home. Home, sweet home. (Give yourself a hug!) Knock, knock! Who’s at home? ME!',
];

export default {
  id: 'winifred-pottlewick-takes-her-house-to-the-party',
  title: 'Winifred Pottlewick Takes Her House to the Party',
  mood: 'daytime',
  genre: 'fablesEnough',
  voice: 'sing-along',
  touches: ['shout-along', 'grumpy-heart', 'dance-break'],
  source: {
    tale: 'Zeus and the Tortoise + The Ant and the Chrysalis',
    origin: 'Aesopic tradition (two fables woven together)',
  },
  blurb:
    'Long ago, before tortoises had shells, Winifred Pottlewick missed the Cloud Moose’s big party to stay home. The Moose is NOT happy. Knock, knock along with {name} to find out who’s at home, and why it’s worth a FREEZE!',
  lesson:
    'There’s no place like home, and it’s fine to love yours. And never call someone dull: they might be getting ready to fly.',
  artStyle:
    'Joyful, chunky soft-clay (plasticine) models photographed in warm daylight, with visible thumbprints and little clay crumbs, so everything looks squishy and touchable; the cloud stairs and cloud house are cotton-wool fluffy. Palette: mint green, butter yellow, marmalade orange, sky blue and soft lilac. Dumpling Hill is a round green hill with one little round cottage with a green domed roof, a round red door and a porch where a brown chrysalis hangs from a hook. Winifred Pottlewick is a small olive-green tortoise with NO shell at the start (just a round, soft, freckled body), a lilac knitted cardigan with mismatched buttons and kind, slow-blinking eyes; from page 15 her shell is the cottage’s green domed roof, with its little chimney still on top. Big Cosgrove the Cloud Moose is enormous and shaggy, sky-blue-grey, with wide flat antlers that always have a small cloud snagged on the left one; the cloud is fluffy white when he is happy, grey and drizzling when he is grumpy, and rains confetti at the end. Mrs. Hurryfoot is a tiny red ant who is always mid-run, carrying three crumbs and a long list. Twizzle is a brown chrysalis, then a marmalade-orange butterfly with round spots. Hisswhistle is a dented copper kettle with a face; Lady Plumpcushion is a squishy pink armchair.',
  scenes: [
    'Dumpling Hill long ago: Winifred, a shell-less tortoise in a lilac cardigan, at the round red door of her domed cottage, knocking; the child waving from the path.',
    'Inside the cottage: Winifred waving hello to Hisswhistle the kettle, Lady Plumpcushion the armchair and the nameless wobbly rug.',
    'The porch: Twizzle the brown chrysalis swinging on its hook; Winifred making a tortoise promise.',
    'A puffy post-bird dropping a cloud-shaped invitation; Winifred reading it; the child clapping.',
    'Mrs. Hurryfoot the ant rushing past with three crumbs and a list, pointing at the chrysalis and calling it dull.',
    'A long parade of animals marching up fluffy cloud stairs: giraffes, ducks, a hedgehog in party shoes, a hippo with a wobbly jelly.',
    'Winifred at her door saying goodbye to a long line of objects (spoons, socks, the kettle), while behind her the chrysalis wiggles hard.',
    'Puff Peak: the huge Cloud Moose counting guests on his hooves; a small grey cloud snagged on his antler drizzling on his head.',
    'The child handing the Moose the sorry card; the antler cloud going dark and rumbling.',
    'The Moose stomping down the cloud stairs, rain dripping off his nose, the child hurrying after him.',
    'At the cottage door: Winifred peeking out going SHHH; the Moose frozen mid-stomp; the child frozen; even the cloud frozen.',
    'Close-up: the chrysalis cracking; the Moose holding his breath with puffed cheeks; the cloud leaning in to look.',
    'A marmalade-orange butterfly fluttering over Mrs. Hurryfoot, who has dropped her crumbs and list in surprise.',
    'The Moose, trying to look cross, lifting the green domed roof right off the cottage with one tug.',
    'Winifred with the domed roof on her back as a shell, chimney and all, peeking out and smiling.',
    'Everyone waiting patiently on the cloud stairs while Winifred climbs slowly, one step at a time; the child cheering.',
    'The second Cloud-Warming Party: everyone dancing, the butterfly riding on Winifred’s shell, the ant swaying, confetti raining from the antler cloud.',
    'Winifred tucked cosily inside her shell with a tiny Hisswhistle the kettle, the child giving a big hug, the Moose pretending not to smile.',
  ],
  text: {
    '2-3': { simple: step1, harder: step2, challenging: step3 },
    '4-5': { simple: step2, harder: step3, challenging: step4 },
    '6-7': { simple: step3, harder: step4, challenging: step5 },
    '8-9': { simple: step4, harder: step5, challenging: step6 },
  },
  choices: [
    {
      afterPage: 7,
      ask: 'Winifred can’t leave Twizzle! What should {name} carry up to the party for her: a sorry card, or a slice of her seed cake?',
      options: [
        {
          icon: '💌',
          label: 'A sorry card',
          line: '{name} carries Winifred’s sorry card all the way up the cloud stairs.',
        },
        {
          icon: '🍰',
          label: 'A slice of cake',
          line: '{name} carries a slice of seed cake up the cloud stairs, with Winifred’s sorry card on top.',
        },
      ],
    },
    {
      afterPage: 15,
      ask: 'Winifred has her home on her back! Where should she go first, {name}: the party, or a stroll round the hill?',
      options: [
        {
          icon: '🎉',
          label: 'The party!',
          line: 'Winifred turns slowly towards Puff Peak.',
        },
        {
          icon: '🌼',
          label: 'Round the hill',
          line: 'Winifred takes one slow stroll round Dumpling Hill first.',
        },
      ],
    },
  ],
} satisfies StarterStory;
