import type { PageTexts, StarterStory } from '../types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Squeeze! He never lets it go.',
  'No blanket! There’s a note.',
  '“How will I SLEEP?” says Gumdrop.',
  'A towel? Too wet. A pancake? NO!',
  'A postcard! It was a PICNIC!',
  'It was a CAPE! For a chicken!',
  'No sleep. Too many leaves.',
  'It was a SAIL! Whoosh!',
  'This card is wet. “HELP.”',
  'It’s dark. He goes anyway.',
  'Up, up, up! So many stairs!',
  '“I’ve GOT you!” says Gumdrop.',
  'Now Gumdrop hugs the blanket. Softly.',
  'Stitch, stitch. All better.',
  'A deal! Thursdays are days off.',
  'Look up! It’s a KITE!',
  'Goodnight, Blanket. Goodnight, {name}.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Here’s something true about the Lumiverse. If you love a thing for long enough, it wakes up. Gumdrop the koala loves his blue blanket. He hugs it all day, and he hugs it all night. So the blanket woke up. And it’s TIRED.',
  'In the morning, Gumdrop’s arms are empty. There’s a note on his pillow. {name} reads it out. “Dear Gumdrop, I love you. But I’m very tired. I’ve gone on VACATION. Back soon. Love, Blanket.” Gumdrop’s bottom lip starts to go.',
  '“I can’t sleep without it!” says Gumdrop. “Not ever! What if it doesn’t come back?” “It said ‘back soon,’” says {name}. “It only needs a rest. Everybody does.” “But what do I do TONIGHT?” says Gumdrop. “We’ll find something,” says {name}.',
  'They try a towel. It’s damp. They try a scarf. It itches. They try a big, warm pancake. It’s soft! It’s just the right size! But Gumdrop gets syrup in his ears, and then he eats a corner. “I’d never eat BLANKET,” he says.',
  'In the morning, a postcard comes. There’s a picture of a hill on it. “Dear Gumdrop, today I went on a picnic. I WAS the picnic! People sat on me, and there was cake. An ant told me a joke. Love, Blanket.” “It never told me that it likes CAKE,” says Gumdrop.',
  'The next day, there’s another one. “Dear Gumdrop, today I was a CAPE. It was for a chicken. She’s never felt so brave. She jumped off a fence! Love, Blanket.” “A CHICKEN?” says Gumdrop. He isn’t sure if he’s cross or proud.',
  'That night, Gumdrop tries leaves. He tries a hundred of them. They’re crunchy. He tries a cushion. It’s got corners. He lies there, and he looks at the ceiling. “Do you think that it’s thinking about me?” he says. {name} is asleep.',
  'The next card has the sea on it! “Dear Gumdrop, today I was a SAIL. A mouse has a little boat, and I pulled it. The wind went right through me! I’ve never been so happy. I wish that you could see it. Love, Blanket.” Gumdrop smiles, just a bit.',
  'That night there’s a storm. Knock, knock! It’s the pelican, and he’s wet all over. He’s got one more card. There’s a lighthouse on it. It isn’t long. “Dear Gumdrop, HELP. Love, Blanket.” Gumdrop’s ears go right down.',
  'Gumdrop looks at the dark. He’s never gone out in the dark without his blanket. He reaches for it, to feel brave. But it isn’t there. It’s out THERE. “It needs me,” says Gumdrop. And he puts on his boots. The pelican goes first, with a lamp.',
  'They get to the lighthouse. The keeper lets them in. Then they climb the stairs. There are SO many. Up, and up, and around, and around. Outside, the wind goes WOOOO. Gumdrop’s legs shake. But koalas are good at one thing. Koalas can CLIMB.',
  'At the top, there’s a small window. The blanket’s caught on the rail, just outside. The keeper holds on to {name}, and {name} holds on to Gumdrop. Gumdrop reaches out his long arms. He stretches. “I’ve GOT you!” says Gumdrop. And he pulls it in.',
  'The blanket’s cold, and it’s wet, and it’s shaking. So Gumdrop puts his arms around it. He doesn’t squeeze. He’s very gentle. “It’s all right,” he says. “I’m here.” That’s what the blanket always did for HIM.',
  'At home, they dry the blanket by the fire. There’s a small hole in it. Gumdrop sews it up, with yellow thread. His stitches are big and wobbly. “I’m sorry that I scrunched you,” he says. “I never asked if you minded.” The blanket gives him a little pat.',
  '“You should have a day off,” says Gumdrop. “Every week.” He gulps. “I mean it.” So they make a deal. From now on, every Thursday, the blanket can go anywhere that it likes. {name} writes it down. Then they shake on it.',
  'On the very first Thursday, the blanket wants to be a kite. “Can we come?” asks Gumdrop. The corner waves. YES! So they all go up the hill. Up flies the blanket, as high as a bird. “That’s MY blanket!” shouts Gumdrop. “Look at it GO!”',
  'And at night, the blanket always comes home. It spreads itself out over Gumdrop. He holds one corner, just softly. And high up in the Lumiverse, a new star blinks on. Goodnight, Blanket. Goodnight, {name}.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Here’s something true about the Lumiverse: if you love a thing for long enough, it comes awake. It takes about four years. Gumdrop is a koala, and he’s loved his soft blue blanket for five. He holds it at breakfast. He’s never once slept without it. And lately, the blanket has started to think.',
  'When Gumdrop wakes up, he’s hugging nothing. On his pillow, there’s a note. {name} reads it out loud. “Dear Gumdrop, I love you very much. But I’ve worked every single day for five years, and I’ve never had a day off. So I’ve gone on a little vacation. There’s soup. Love, Blanket.” Gumdrop looks at the note.',
  '“It’s left me,” says Gumdrop. “It hasn’t left you,” says {name}. “It’s having a day off. Everybody needs a day off. They still come home.” Gumdrop thinks about that. “But who’ll do the NIGHT?” he says. “I can’t sleep without my blanket. I’ve never even tried.” “Then we’ll find a helper,” says {name}, “just until it’s back.”',
  'First, they try a towel, and it’s damp, and it smells of duck. Then {name} makes an enormous pancake. It’s warm. It’s soft. It’s exactly the right size. For four whole minutes, it’s perfect. Then the syrup gets in his ears. “And I’ve eaten a corner,” says Gumdrop sadly. “I’d never do that to Blanket.”',
  'In the morning, the pelican brings a postcard. “Dear Gumdrop,” reads {name}. “Today I went to a picnic. I WAS the picnic! They spread me out flat, and I’d forgotten how that feels. There was cake. Love, Blanket.” Gumdrop holds the card very close. “I didn’t know that it liked being flat,” he says. “I always scrunch it.”',
  'The next day, there’s another one. “Dear Gumdrop, today I was a cape, for a chicken. She’s always been scared of the fence. With me on, she jumped right off the top. I think that I might be good at this. Love, Blanket.” “It’s helping a CHICKEN?” says Gumdrop. After a while, he says, “Was it a high fence?”',
  'That night, he tries a big pile of leaves. But koalas eat leaves, so it’s like trying to sleep in a salad. He tries a cushion, but it’s all corners. In the end, he just lies there, and he looks at the ceiling. “Do you think it’s thinking about me?” he whispers. {name} has fallen asleep, sitting up, in the middle of a story.',
  'The next card has the sea on it. “Dear Gumdrop, today I was a SAIL! There’s a mouse with a little boat, and the wind filled me right up, and we went as fast as a gull. I wish that you’d been there. I kept wanting to tell you. Love, Blanket.” Gumdrop reads the last line again. “It kept wanting to tell me,” he says. And he smiles, for the first time in three days.',
  'That night, the wind starts to howl. And there’s a knock at the door. It’s the pelican, dripping wet, with one more card. The picture’s a tall lighthouse, by the sea. It isn’t a long one, this time. {name} reads it, and then reads it again. “Dear Gumdrop. The wind took me. I’m stuck on the top, and I’m starting to tear. Help. Love, Blanket.”',
  'Gumdrop looks out of the door. It’s black out there, and it’s roaring. He’s never been out in the dark without his blanket. He puts out his paw to hold it, the way that he always does when he’s scared. There’s nothing there. “I need my blanket, to go and get my blanket,” he says. Then he stops. “No,” says Gumdrop slowly. “It needs ME.” And he puts on his boots. The pelican goes first, with a lamp.',
  'The lighthouse keeper lets them in, and she shows them the stairs. There are two hundred and twelve. Around and around they go, and the wind goes WOOOO in the walls. Gumdrop wants to stop at forty. “I’m not a brave sort of animal,” he puffs. “No,” says {name}. “But you’re a climbing sort.” “That’s true,” says Gumdrop, and he goes a bit faster.',
  'At the very top, there’s a small round window. And there’s the blanket, caught on the rail outside, snapping in the wind. The keeper holds on tight to {name}, and {name} holds on tight to Gumdrop. Gumdrop puts his two arms out through the bars, and he stretches. The blanket stretches, too. One corner touches his paw. “I’ve got you!” says Gumdrop. “I’ve GOT you.”',
  'The blanket’s cold, and it’s wet, and it’s shaking all over. Gumdrop wraps his arms around it. But he doesn’t squeeze, not this time. He holds it the way that you’d hold a bird. “It’s all right,” he says. “I’m here. You’re safe. It’s only wind.” And {name} thinks that’s funny, because those are just the things that you’d say if you were a blanket.',
  'At home, they dry the blanket by the fire. There’s a small tear in the middle, so Gumdrop sews it up, with yellow thread, in big, wobbly stitches. “Did you have a nice time?” he asks. “Before the wind?” One corner of the blanket nods. “I’m sorry about the scrunching,” says Gumdrop. And the corner reaches up, and it pats him on the cheek.',
  '“You ought to have a day off,” says Gumdrop. “A proper one, every week.” It takes him a lot of swallowing to say it. So they make a deal, and {name} writes it down. The blanket gets every Thursday off, and it has to send a postcard. “And if I get scared on a Thursday,” says Gumdrop, “well, I know somebody brave.” He means himself. He’s just remembered.',
  'On the first Thursday, the blanket packs its little suitcase, and it stops at the door. It pulls on Gumdrop’s paw. “Me?” says Gumdrop. “You want ME to come?” So they all go up the hill together, on a nice, easy sort of wind. And up goes the blanket, higher than the trees, with its yellow stitches shining. “That’s my blanket!” shouts Gumdrop. “Isn’t it GOOD at it?”',
  'And every night, even on Thursdays, the blanket comes home. It spreads itself out, nice and flat, and it tucks in its own edges. Gumdrop holds one corner, but he holds it softly now. And high up in the Lumiverse, one more star blinks on. Goodnight, Blanket. Goodnight, {name}.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Here’s something true about the Lumiverse: if you love a thing for long enough, it comes awake. It takes about four years. Gumdrop is a koala, and he’s loved his soft blue blanket for five. He holds it at breakfast. He holds it in the bath, and then he has to hold it while it dries. He’s never once slept without it. And lately, the blanket has started to think.',
  'When Gumdrop wakes up, he’s hugging nothing. On his pillow, there’s a note. {name} reads it out loud. “Dear Gumdrop, I love you very much. But I’ve worked every single day for five years, days AND nights, and I’ve never had a day off. So I’ve gone on a little vacation. There’s soup. Love, Blanket.” Gumdrop looks at the note. He looks in the soup.',
  '“It’s left me,” says Gumdrop. “It hasn’t left you,” says {name}. “It’s having a day off. Everybody needs a day off. They still come home.” Gumdrop thinks about that. “But who’ll do the NIGHT?” he says. “I can’t sleep without my blanket. I’ve never even tried.” “Then we’ll find a helper,” says {name}, “just until it’s back.”',
  'First, they try a towel, and it’s damp, and it smells of duck. Then they try a scarf. It’s so itchy that Gumdrop scratches until midnight. Then {name} makes an enormous pancake. It’s warm. It’s soft. It’s exactly the right size. For four whole minutes, it’s perfect. Then the syrup gets in his ears. “And I’ve eaten a corner,” says Gumdrop sadly. “I’d never do that to Blanket.”',
  'In the morning, the pelican brings a postcard. “Dear Gumdrop,” reads {name}. “Today I went to a picnic. I WAS the picnic! They spread me out flat, and I’d forgotten how that feels. There was cake. I met an ant. Love, Blanket.” Gumdrop holds the card very close. “I didn’t know that it liked being flat,” he says. “I always scrunch it.”',
  'The next day, there’s another one. “Dear Gumdrop, today I was a cape, for a chicken. She’s always been scared of the fence. With me on, she jumped right off the top. I think that I might be good at this. Love, Blanket.” “It’s helping a CHICKEN?” says Gumdrop. He goes and sits in the corner. After a while, he says, “Was it a high fence?”',
  'That night, he tries a big pile of leaves. But koalas eat leaves, so it’s like trying to sleep in a salad. He tries a cushion, but it’s all corners. He tries holding on to his own ear. In the end, he just lies there, and he looks at the ceiling. “Do you think it’s thinking about me?” he whispers. {name} has fallen asleep, sitting up, in the middle of a story.',
  'The next card has the sea on it. “Dear Gumdrop, today I was a SAIL! There’s a mouse with a little boat, and the wind filled me right up, and we went as fast as a gull. I wish that you’d been there. I kept wanting to tell you. Love, Blanket.” Gumdrop asks {name} to read the last line again. “It kept wanting to tell me,” he says. And he smiles, for the first time in three days.',
  'That night, the wind starts to howl. And there’s a knock at the door. It’s the pelican, dripping wet, with one more card. The picture’s a tall lighthouse, by the sea. It isn’t a long one, this time. {name} reads it, and then reads it again. “Dear Gumdrop. The wind took me. I’m stuck on the top, and I’m starting to tear. Help. Love, Blanket.”',
  'Gumdrop looks out of the door. It’s black out there, and it’s roaring. He’s never been out in the dark without his blanket. He puts out his paw to hold it, the way that he always does when he’s scared. There’s nothing there. “I need my blanket, to go and get my blanket,” he says. Then he stops. “No,” says Gumdrop slowly. “It needs ME.” And he puts on his boots. The pelican goes first, with a lamp.',
  'The lighthouse keeper lets them in, and she shows them the stairs. There are two hundred and twelve. Around and around they go, and the wind goes WOOOO in the walls. Gumdrop wants to stop at forty. He wants to stop at ninety. “I’m not a brave sort of animal,” he puffs. “No,” says {name}. “But you’re a climbing sort.” “That’s true,” says Gumdrop, and he goes a bit faster.',
  'At the very top, there’s a small round window. And there’s the blanket, caught on the rail outside, snapping in the wind. The keeper holds on tight to {name}, and {name} holds on tight to Gumdrop. Gumdrop puts his two arms out through the bars, and he stretches. The blanket stretches, too. One corner touches his paw. It’s the corner that he always holds. “I’ve got you!” says Gumdrop. “I’ve GOT you.”',
  'The blanket’s cold, and it’s wet, and it’s shaking all over. Gumdrop wraps his arms around it. But he doesn’t squeeze, not this time. He holds it the way that you’d hold a bird. “It’s all right,” he says. “I’m here. You’re safe. It’s only wind.” And {name} thinks that’s funny, because those are just the things that you’d say if you were a blanket.',
  'At home, they dry the blanket by the fire. There’s a small tear in the middle, so Gumdrop sews it up, with yellow thread, in big, wobbly stitches. “Did you have a nice time?” he asks. “Before the wind?” One corner of the blanket nods. “I’m sorry about the scrunching,” says Gumdrop. “And the soup. And the time with the glue.” And the corner reaches up, and it pats him on the cheek.',
  '“You ought to have a day off,” says Gumdrop. “A proper one, every week.” It takes him a lot of swallowing to say it. So they make a deal, and {name} writes it down. The blanket gets every Thursday off, and it has to send a postcard. And no lighthouses. “And if I get scared on a Thursday,” says Gumdrop, “well, I know somebody brave.” He means himself. He’s just remembered.',
  'On the first Thursday, the blanket packs its little suitcase, and it stops at the door. It pulls on Gumdrop’s paw. “Me?” says Gumdrop. “You want ME to come?” So they all go up the hill together, on a nice, easy sort of wind. And up goes the blanket, higher than the trees, with its yellow stitches shining. “That’s my blanket!” shouts Gumdrop. “Isn’t it GOOD at it?”',
  'And every night, even on Thursdays, the blanket comes home. It spreads itself out, nice and flat, and it tucks in its own edges. It smells of grass, and a bit of chicken. Gumdrop holds one corner, but he holds it softly now. And high up in the Lumiverse, one more star blinks on. Goodnight, Blanket. Goodnight, {name}.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Here’s something true about the Lumiverse: if you love a thing for long enough, it comes awake. It takes about four years. Gumdrop is a koala, and he’s loved his soft blue blanket for five. He holds it at breakfast. He holds it in the bath, and then he has to hold it while it dries. He’s never once slept without it. And lately, the blanket has started to think. What it thinks, mostly, is “Ow.”',
  'When Gumdrop wakes up, he’s hugging nothing. On his pillow, there’s a note. {name} reads it out loud. “Dear Gumdrop, I love you very much. But I’ve worked every single day for five years, days AND nights, and I’ve never had a day off. So I’ve gone on a little vacation. There’s soup. Love, Blanket.” Gumdrop looks at the note. He looks in the soup.',
  '“It’s left me,” says Gumdrop. “It hasn’t left you,” says {name}. “It’s having a day off. Everybody needs a day off. They still come home.” Gumdrop thinks about that. “But who’ll do the NIGHT?” he says. “I can’t sleep without my blanket. I’ve never even tried.” “Then we’ll find a helper,” says {name}, “just until it’s back.” “A blanket helper,” says Gumdrop. “Yes. It’ll need to be soft. And blue. And exactly the same.”',
  'First, they try a towel, and it’s damp, and it smells of duck. Then they try a scarf. It’s so itchy that Gumdrop scratches until midnight. Then {name} makes an enormous pancake. It’s warm. It’s soft. It’s exactly the right size. For four whole minutes, it’s perfect. Then the syrup gets in his ears. “And I’ve eaten a corner,” says Gumdrop sadly. “I’d never do that to Blanket.” He eats the other three corners, too. He’s upset.',
  'In the morning, the pelican brings a postcard. “Dear Gumdrop,” reads {name}. “Today I went to a picnic. I WAS the picnic! They spread me out flat, and I’d forgotten how that feels. There was cake. I met an ant. Love, Blanket.” Gumdrop holds the card very close. “I didn’t know that it liked being flat,” he says. “I always scrunch it.”',
  'The next day, there’s another one. “Dear Gumdrop, today I was a cape, for a chicken. She’s always been scared of the fence. With me on, she jumped right off the top. I think that I might be good at this. Love, Blanket.” “It’s helping a CHICKEN?” says Gumdrop. He goes and sits in the corner. After a while, he says, “Was it a high fence?” “It looks quite high,” says {name}. “Good,” says Gumdrop. “Good for her.” It isn’t easy, but he says it.',
  'That night, he tries a big pile of leaves. But koalas eat leaves, so it’s like trying to sleep in a salad. He tries a cushion, but it’s all corners. He tries holding on to his own ear. In the end, he just lies there, and he looks at the ceiling. “Do you think it’s thinking about me?” he whispers. {name} has fallen asleep, sitting up, in the middle of a story. The ceiling has got forty-one boards in it. There’s one that looks like a duck.',
  'The next card has the sea on it. “Dear Gumdrop, today I was a SAIL! There’s a mouse with a little boat, and the wind filled me right up, and we went as fast as a gull. I wish that you’d been there. I kept wanting to tell you. Love, Blanket.” Gumdrop asks {name} to read the last line again. “It kept wanting to tell me,” he says. And he smiles, for the first time in three days.',
  'That night, the wind starts to howl. And there’s a knock at the door. It’s the pelican, dripping wet, with one more card. The picture’s a tall lighthouse, by the sea. It isn’t a long one, this time. {name} reads it, and then reads it again. “Dear Gumdrop. The wind took me. I’m stuck on the top, and I’m starting to tear. Help. Love, Blanket.” The pelican takes off his cap. “I don’t usually read them,” he says. “But I flew as fast as I could.”',
  'Gumdrop looks out of the door. It’s black out there, and it’s roaring. He’s never been out in the dark without his blanket. He puts out his paw to hold it, the way that he always does when he’s scared. There’s nothing there. “I need my blanket, to go and get my blanket,” he says. Then he stops. “No,” says Gumdrop slowly. “It needs ME.” And he puts on his boots. The pelican goes first, with a lamp.',
  'The lighthouse keeper lets them in, and she shows them the stairs. There are two hundred and twelve. Around and around they go, and the wind goes WOOOO in the walls. Gumdrop wants to stop at forty. He wants to stop at ninety. “I’m not a brave sort of animal,” he puffs. “No,” says {name}. “But you’re a climbing sort.” “That’s true,” says Gumdrop, and he goes a bit faster. At two hundred and eleven, he counts them all again in his head, so that he doesn’t have to think about two hundred and twelve.',
  'At the very top, there’s a small round window. And there’s the blanket, caught on the rail outside, snapping in the wind. The keeper holds on tight to {name}, and {name} holds on tight to Gumdrop. Gumdrop puts his two arms out through the bars, and he stretches. The blanket stretches, too. One corner touches his paw. It’s the corner that he always holds. “I’ve got you!” says Gumdrop. “I’ve GOT you.”',
  'The blanket’s cold, and it’s wet, and it’s shaking all over. Gumdrop wraps his arms around it. But he doesn’t squeeze, not this time. He holds it the way that you’d hold a bird. “It’s all right,” he says. “I’m here. You’re safe. It’s only wind.” And {name} thinks that’s funny, because those are just the things that you’d say if you were a blanket. For five years, the blanket’s been taking care of Gumdrop. It turns out that he was learning how.',
  'At home, they dry the blanket by the fire. There’s a small tear in the middle, so Gumdrop sews it up, with yellow thread, in big, wobbly stitches. “Did you have a nice time?” he asks. “Before the wind?” One corner of the blanket nods. “I’m sorry about the scrunching,” says Gumdrop. “And the soup. And the time with the glue.” And the corner reaches up, and it pats him on the cheek.',
  '“You ought to have a day off,” says Gumdrop. “A proper one, every week.” It takes him a lot of swallowing to say it. So they make a deal, and {name} writes it down. The blanket gets every Thursday off, and it has to send a postcard. And no lighthouses. “And if I get scared on a Thursday,” says Gumdrop, “well, I know somebody brave.” He means himself. He’s just remembered. They shake on it, one paw and one corner.',
  'On the first Thursday, the blanket packs its little suitcase, and it stops at the door. It pulls on Gumdrop’s paw. “Me?” says Gumdrop. “You want ME to come?” So they all go up the hill together, on a nice, easy sort of wind. And up goes the blanket, higher than the trees, with its yellow stitches shining. “That’s my blanket!” shouts Gumdrop. “Isn’t it GOOD at it?”',
  'And every night, even on Thursdays, the blanket comes home. It spreads itself out, nice and flat, and it tucks in its own edges. It smells of grass, and a bit of chicken. Gumdrop holds one corner, but he holds it softly now. And high up in the Lumiverse, one more star blinks on. If you’ve got something soft of your own, you could give it a pat. You could ask it how its day was. Goodnight, Blanket. Goodnight, {name}.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'Here’s something true about the Lumiverse: if you love a thing for long enough, it comes awake. It takes about four years. Gumdrop is a koala, and he’s loved his soft blue blanket for five. He holds it at breakfast. He holds it in the bath, and then he has to hold it while it dries. He’s never once slept without it. And lately, the blanket has started to think. What it thinks, mostly, is “Ow.”',
  'When Gumdrop wakes up, he’s hugging nothing. On his pillow, there’s a note. {name} reads it out loud. “Dear Gumdrop, I love you very much. But I’ve worked every single day for five years, days AND nights, and I’ve never had a day off. So I’ve gone on a little vacation. There’s soup. Love, Blanket.” Gumdrop looks at the note. He looks in the soup. “It isn’t in there,” he says. His bottom lip starts to go.',
  '“It’s left me,” says Gumdrop. “It hasn’t left you,” says {name}. “It’s having a day off. Everybody needs a day off. They still come home.” Gumdrop thinks about that. “But who’ll do the NIGHT?” he says. “I can’t sleep without my blanket. I’ve never even tried.” “Then we’ll find a helper,” says {name}, “just until it’s back.” “A blanket helper,” says Gumdrop. “Yes. It’ll need to be soft. And blue. And exactly the same.”',
  'First, they try a towel, and it’s damp, and it smells of duck. Then they try a scarf. It’s so itchy that Gumdrop scratches until midnight. Then {name} makes an enormous pancake. It’s warm. It’s soft. It’s exactly the right size. For four whole minutes, it’s perfect. Then the syrup gets in his ears. “And I’ve eaten a corner,” says Gumdrop sadly. “I’d never do that to Blanket.” He eats the other three corners, too. He’s upset.',
  'In the morning, the pelican brings a postcard. “Dear Gumdrop,” reads {name}. “Today I went to a picnic. I WAS the picnic! They spread me out flat, and I’d forgotten how that feels. There was cake. I met an ant. Love, Blanket.” Gumdrop holds the card very close. “I didn’t know that it liked being flat,” he says. “I always scrunch it.” You can hold a thing every day for five years, and still have forgotten to ask it anything.',
  'The next day, there’s another one. “Dear Gumdrop, today I was a cape, for a chicken. She’s always been scared of the fence. With me on, she jumped right off the top. I think that I might be good at this. Love, Blanket.” “It’s helping a CHICKEN?” says Gumdrop. He goes and sits in the corner. After a while, he says, “Was it a high fence?” “It looks quite high,” says {name}. “Good,” says Gumdrop. “Good for her.” It isn’t easy, but he says it.',
  'That night, he tries a big pile of leaves. But koalas eat leaves, so it’s like trying to sleep in a salad. He tries a cushion, but it’s all corners. He tries holding on to his own ear. In the end, he just lies there, and he looks at the ceiling. “Do you think it’s thinking about me?” he whispers. {name} has fallen asleep, sitting up, in the middle of a story. The ceiling has got forty-one boards in it. There’s one that looks like a duck.',
  'The next card has the sea on it. “Dear Gumdrop, today I was a SAIL! There’s a mouse with a little boat, and the wind filled me right up, and we went as fast as a gull. I wish that you’d been there. I kept wanting to tell you. Love, Blanket.” Gumdrop asks {name} to read the last line again. “It kept wanting to tell me,” he says. And he smiles, for the first time in three days. He puts the card under his pillow. It isn’t soft, and it isn’t blue. But it helps.',
  'That night, the wind starts to howl. And there’s a knock at the door. It’s the pelican, dripping wet, with one more card. The picture’s a tall lighthouse, by the sea. It isn’t a long one, this time. {name} reads it, and then reads it again. “Dear Gumdrop. The wind took me. I’m stuck on the top, and I’m starting to tear. Help. Love, Blanket.” The pelican takes off his cap. “I don’t usually read them,” he says. “But I flew as fast as I could.”',
  'Gumdrop looks out of the door. It’s black out there, and it’s roaring. He’s never been out in the dark without his blanket. He puts out his paw to hold it, the way that he always does when he’s scared. There’s nothing there. “I need my blanket, to go and get my blanket,” he says. Then he stops. “No,” says Gumdrop slowly. “It needs ME.” And he puts on his boots. The pelican goes first, with a lamp. Gumdrop’s boots are on the wrong feet. He doesn’t notice, and {name} doesn’t say.',
  'The lighthouse keeper lets them in, and she shows them the stairs. There are two hundred and twelve. Around and around they go, and the wind goes WOOOO in the walls. Gumdrop wants to stop at forty. He wants to stop at ninety. “I’m not a brave sort of animal,” he puffs. “No,” says {name}. “But you’re a climbing sort.” “That’s true,” says Gumdrop, and he goes a bit faster. At two hundred and eleven, he counts them all again in his head, so that he doesn’t have to think about two hundred and twelve.',
  'At the very top, there’s a small round window. And there’s the blanket, caught on the rail outside, snapping in the wind. The keeper holds on tight to {name}, and {name} holds on tight to Gumdrop. Gumdrop puts his two arms out through the bars, and he stretches. The blanket stretches, too. One corner touches his paw. It’s the corner that he always holds. “I’ve got you!” says Gumdrop. “I’ve GOT you.” Koalas have the best grip of anybody. He’s been practicing for five years.',
  'The blanket’s cold, and it’s wet, and it’s shaking all over. Gumdrop wraps his arms around it. But he doesn’t squeeze, not this time. He holds it the way that you’d hold a bird. “It’s all right,” he says. “I’m here. You’re safe. It’s only wind.” And {name} thinks that’s funny, because those are just the things that you’d say if you were a blanket. For five years, the blanket’s been taking care of Gumdrop. It turns out that he was learning how.',
  'At home, they dry the blanket by the fire. There’s a small tear in the middle, so Gumdrop sews it up, with yellow thread, in big, wobbly stitches. “Did you have a nice time?” he asks. “Before the wind?” One corner of the blanket nods. “I’m sorry about the scrunching,” says Gumdrop. “And the soup. And the time with the glue.” And the corner reaches up, and it pats him on the cheek. It’s a lot, being loved as hard as that. It’s still the best thing that ever happened to a blanket.',
  '“You ought to have a day off,” says Gumdrop. “A proper one, every week.” It takes him a lot of swallowing to say it. So they make a deal, and {name} writes it down. The blanket gets every Thursday off, and it has to send a postcard. And no lighthouses. “And if I get scared on a Thursday,” says Gumdrop, “well, I know somebody brave.” He means himself. He’s just remembered. They shake on it, one paw and one corner.',
  'On the first Thursday, the blanket packs its little suitcase, and it stops at the door. It pulls on Gumdrop’s paw. “Me?” says Gumdrop. “You want ME to come?” So they all go up the hill together, on a nice, easy sort of wind. And up goes the blanket, higher than the trees, with its yellow stitches shining. “That’s my blanket!” shouts Gumdrop. “Isn’t it GOOD at it?” He doesn’t hold the string too tight. He’s been learning about that.',
  'And every night, even on Thursdays, the blanket comes home. It spreads itself out, nice and flat, and it tucks in its own edges. It smells of grass, and a bit of chicken. Gumdrop holds one corner, but he holds it softly now. And high up in the Lumiverse, one more star blinks on. If you’ve got something soft of your own, you could give it a pat. You could ask it how its day was. Goodnight, Blanket. Goodnight, {name}.',
];

export default {
  id: 'blanket-that-wanted-a-day-off',
  title: 'The Blanket That Wanted a Day Off',
  mood: 'bedtime',
  genre: 'friends',
  blurb:
    'Gumdrop the koala has never slept one single night without his soft blue blanket. Then he finds a note on his pillow. The blanket has gone on vacation. It sends postcards: “I was a sail!” and “I was a cape!” Gumdrop tries a towel, a scarf and a pancake. Nothing works. And then comes a postcard that says HELP.',
  lesson:
    'You can love somebody and still let them have a day off. And you’re braver than you think when a friend needs you.',
  artStyle:
    'Soft plush-toy world: everything made of fleece, felt and yarn with visible stitches, in dusky blues, eucalyptus green and warm cream, gentle lamplight. Gumdrop is one small round gray koala with big fluffy ears. The blanket is one soft blue square with a satin edge, one corner worn from being held; it has no face, and shows feeling only by how it folds, waves or droops. Postcards show only pictures, with no letters or numbers anywhere.',
  scenes: [
    'A cozy treehouse bedroom: Gumdrop the koala asleep, hugging his soft blue blanket so tightly that it’s bunched and squashed; the blanket’s free corner drooping over the bed edge like a tired hand; the child asleep in the next bunk.',
    'Morning: Gumdrop sitting up in bed with empty hugging arms, a folded note with a drawn blue square waving goodbye and a small suitcase on his pillow; the child reading over his shoulder, eyebrows high.',
    'Gumdrop pacing the treehouse with his arms hugging himself, the child holding both of his paws kindly; the empty bed; a clock showing no numbers; the sun still high in the window.',
    'A comic lineup on the bed: Gumdrop under a stiff dripping towel, then wound in a scratchy striped scarf, then flat under a huge pancake with syrup, his face getting more desperate; the child holding the next candidate.',
    'Next morning at the front door: a small pelican in a mail cap handing over a picture postcard (a blue square spread on green grass with ants, sandwiches and lemonade on it, one corner raised in a cheerful wave); Gumdrop grabbing it.',
    'A second postcard shown big: the blue blanket stretched as a cape on a very proud chicken standing on a fence post at sunset, wind blowing; around the edge Gumdrop’s and the child’s thumbs holding it.',
    'Gumdrop at night in a bunk piled with one hundred leaves, a hot-water bottle, three cushions and a hat, wide awake with huge eyes; the child asleep sitting up beside him with an open book; the moon at the window.',
    'A third postcard: a tiny boat sailing on a blue sea with the blue blanket as its billowing sail, a sailor mouse waving; held by Gumdrop who’s half smiling with dark rings under his eyes.',
    'A stormy evening at the door: the pelican, soaked, holding out one crumpled wet card showing only a tall lighthouse and a tiny blue scrap at the top in the wind; Gumdrop’s ears down, the child holding a lamp.',
    'Gumdrop at the open door against a black windy night, tiny, one foot over the threshold, empty paws clenched; behind him the warm lamplit room; the child buttoning a raincoat next to him; the grown-up pelican mailman just outside, holding up a bright lamp to lead the way.',
    'The lighthouse in crashing wind, its round iron staircase inside seen in cutaway: Gumdrop climbing on and on with the child behind him holding a lantern; high at the top outside, the small blue shape whipping on the railing.',
    'At a small round window at the top of the lighthouse, from inside: Gumdrop reaching out between the bars with both arms, the keeper and the child holding him firmly around the waist; the blue blanket with a small tear, streaming in the wind, its corner in his paw.',
    'In the warm lamp room at the top: the blanket, wet and shivering, wrapped up inside Gumdrop’s arms, HE tucking IT in; the child wringing out boots; big golden beam of light behind them.',
    'Back home by the fire: the blanket warm on a chair back, Gumdrop with a needle and yellow thread sewing the tear with big clumsy stitches, tongue out in concentration; the child threading another needle, the pelican asleep by the hearth.',
    'A little plan pinned to the wall made of drawings: a week of moons, with one sun and a tiny blue square with a suitcase; Gumdrop and a blanket corner “shaking hands”; the child as the serious witness with a pen.',
    'A Thursday: Gumdrop and the child on a hill holding strings, the blue blanket with its yellow stitches flying high as a kite with a long tail; everyone laughing, wind friendly, the chicken jumping on a fence nearby.',
    'Bedtime: Gumdrop fast asleep in his bunk with the blanket laid loosely over him and tucked in at the edges by itself, his paw resting lightly on one corner; the child asleep above; postcards pinned around; one new star in the window.',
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
      ask: 'Bedtime’s coming, and they need a helper. What should {name} say to Gumdrop: “Let’s look upstairs,” or “Let’s ask around”?',
      options: [
        {
          icon: '🧺',
          label: 'Look upstairs',
          line: '{name} looks in every closet upstairs, and comes down with both arms full.',
        },
        {
          icon: '🚪',
          label: 'Ask around',
          line: '{name} asks all the neighbors. They’re kind, and they lend some very strange things.',
        },
      ],
    },
    {
      afterPage: 10,
      ask: 'The path is very dark. How should {name} and Gumdrop go: holding paws, or singing?',
      options: [
        {
          icon: '🤝',
          label: 'Holding paws',
          line: '{name} and Gumdrop hold on to each other. It turns out that a hand is quite soft, too.',
        },
        {
          icon: '🎶',
          label: 'Singing',
          line: '{name} and Gumdrop sing as loud as they can. The dark doesn’t seem to mind.',
        },
      ],
    },
  ],
  voice: 'lumiverse',
  touches: ['lost-lovey', 'objects-with-feelings'],
} satisfies StarterStory;
