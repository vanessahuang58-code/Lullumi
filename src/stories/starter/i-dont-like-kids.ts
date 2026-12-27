import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'I am Gus. I like butter. I like beans.',
  'I do NOT like kids!',
  '“Yuck!” says {name}. “Yuck!” say I.',
  '“Just sit together,” says Grandma.',
  'Peek. Peek! We both look.',
  'Sniff, sniff! You smell like rain!',
  'One finger. Poke! SQUEAK!',
  '“All done for today.” “Me too!”',
  'SNAP! “Whee! Now I’m two!”',
  'A noodle hat! Ha, ha!',
  '“A lick?” “You go first!” “No, YOU!”',
  'Lick! “Hmm,” says {name}. “Hmm,” say I.',
  '“Want a tiny nibble? Just my curl!”',
  'Crunch! “I like it. A little bit.”',
  'New list! Butter. Beans. {name}!',
  'A grandpa? Yuck! …Well. Maybe!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Hello. I’m Gus. I’m a green bean, and I’m picky. That means I only like a few things. I like butter. I like my blue bowl. I like other beans. That’s all!',
  'Do you know what I don’t like? Kids! Have I ever tried one? No. I don’t need to. I can just tell. Kids are too big, and they’re too loud. They have hair on top. Yuck!',
  'Then it is dinner time. Somebody puts my bowl down on the table. And right in front of me is a KID! It’s {name}. {name} looks at me. I look at {name}. “Yuck!” says {name}. “Yuck!” I say, at the very same time.',
  '“I can’t eat with a KID there!” I say. My grandma is a very old bean. “You don’t have to like it, Gus,” she says. “It can just sit there.” {name}’s grandpa says, “You don’t have to eat the bean, {name}. It can just sit there.”',
  'I peek at {name}. {name} peeks at me. I see two eyes and one nose. “You’re all fuzzy,” says {name}. It’s true! Green beans have tiny soft hairs. “You’re fuzzy, too,” I say. “On your arms!” Ha! We are both fuzzy.',
  'On Tuesday, {name} is back. So am I. {name} leans in and sniffs me. Sniff, sniff! “You smell like the garden,” says {name}. “Like rain!” So I sniff {name}. Sniff, sniff! {name} smells like soap and crayons. I like crayons!',
  '“Can I touch you?” asks {name}. I think about it. “One finger,” I say. {name} rubs me with one finger. SQUEAK! That was me! Clean beans squeak. {name} laughs. {name}’s finger is warm. It’s not so yucky.',
  '“That’s all for today,” says {name}. “Yes,” I say. “Me too.” And nobody is cross! Grandpa just says, “Okay.” Grandma Bean just says, “Okay.” {name} gets some more noodles. I get some more butter. It was a good day.',
  'On Wednesday, we listen. My cousin Snap loves this. “Do me! Do me!” he says. {name} bends him. SNAP! It’s a great big sound! Now Snap is in two pieces. Does it hurt? No! “Now there are TWO of me!” say the Snaps. “Hooray!”',
  'On Thursday, {name} puts me next to the noodles. {name} loves noodles! One noodle goes on my head. It’s a noodle hat! I look very silly. {name} laughs. “Gus,” says {name}, “you look better with a noodle.” “So do you,” I say.',
  'On Friday, {name} looks at me for a long time. “I might try one lick,” says {name}. “A lick!” I say. “Is it scary?” “A bit,” says {name}. “For me, too,” I say. “You go first.” “No, you go first!” So we count together. One… two…',
  'Three! Lick! It is warm and wet, like a puppy. “Hmm,” says {name}. “Hmm,” I say. “What do I taste like?” “Like grass,” says {name}, “and butter.” “Is that good?” I ask. “I don’t know yet,” says {name}. That’s okay!',
  'On Saturday, I have an idea. I have a little curl on my end. It’s getting too long! “You can have one tiny nibble,” I say. “Just my curl. It’s like a haircut!” {name} thinks about it. “Okay,” says {name}. “I’m ready.” But first, {name} wants to put something on it.',
  'Crunch! {name} chews. {name}’s nose goes up. {name}’s eyes go squinty. “It’s crunchy!” says {name}. “I like it a LITTLE bit.” I look in a spoon. My haircut is very smart! “I like you a little bit, too,” I say. A little bit is a lot!',
  'I have a new list now. I like butter. I like my blue bowl. I like other beans. And I like one kid. It’s {name}! {name} has a new list, too. Some days, {name} says, “Yes, please.” Some days, {name} says, “Not today, Gus.” Both are fine.',
  'Then somebody new leans over my bowl. He is VERY big. He has a fuzzy white mustache. It’s {name}’s grandpa! “Yuck!” I say. “I don’t like grandpas!” {name} smiles at me. “Gus,” says {name}, “have you ever tried one?” Hmm. Okay. One little sniff.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Hello. My name is Gus, and I’m a green bean. I’m what people call picky. That means there are only a few things I like, and I like them very much. I like butter. I like my blue bowl. I like other beans, if they look just like me. That’s the whole list. It’s a good list.',
  'Now I’ll tell you what I don’t like. I don’t like kids. Have I ever tried one? No. I don’t have to. I can tell just by looking. They’re too big. They’re too loud. They’ve got hair on the top and shoes on the bottom, and in the middle, they WIGGLE. No, thank you. Not for me.',
  'So there I am on Monday, at dinner time, in my nice blue bowl. Somebody sets me down on the table. I look up. And right there in front of me, in a chair, is a KID. A whole one. It’s {name}. {name} looks at me. I look at {name}. “Yuck,” we both say, at the very same time. Then we both say, “Hey! That’s rude!”',
  '“I can’t have my dinner with a KID there!” I tell my grandma, who is a very old and wrinkly bean. “You don’t have to like it, Gus,” she says. “You don’t have to do anything. It can just sit there.” And at the very same time, up above, {name}’s grandpa is saying, “You don’t have to eat it, {name}. You don’t have to do anything. It can just sit there.” So we sit there.',
  'After a while, I have a little peek. Only a peek. {name} is peeking back. I see two eyes, one nose and a noodle. “You’ve got tiny little hairs on you,” says {name}. It’s true. Green beans are a bit fuzzy, if you look very closely. “So have you,” I say. “On your arms!” {name} looks. “Huh,” says {name}. We didn’t know we had something the same.',
  'On Tuesday, there’s {name} again. Same chair. I feel a bit less funny about it than I did on Monday. {name} leans in and has a sniff. Sniff, sniff. “You smell like the garden, right after rain,” says {name}. That’s a very nice thing to say to a bean. So I have a sniff, too. Sniff, sniff. {name} smells of soap, and grass, and crayons. I had no idea that kids smelled of crayons.',
  '“Can I touch you?” asks {name}. I think about it for a while. “One finger,” I say. “And no squeezing.” Out comes one finger, very slowly. It rubs along my side. SQUEAK! We both jump. That was me! It turns out that a clean bean squeaks when you rub it. {name} laughs. The finger is warm, and it isn’t sticky at all. “Again,” I say. I didn’t know I was going to say that.',
  '“I think that’s enough for today,” says {name}. “Oh, good,” I say. “Me too.” I wait for somebody to be cross. Nobody is. {name}’s grandpa only says, “Okay.” My grandma only says, “Okay, Gus.” {name} has some more noodles, and I have some more butter. You can say “not today,” and it’s still a good dinner. “See you tomorrow,” says {name}. “Maybe,” I say.',
  'Wednesday is for listening. “Listen to what?” I ask. “To me!” says my cousin Snap, and he jumps out of the bowl. “Go on, {name}. Bend me!” {name} bends him, just a little. SNAP! It’s the loudest noise in the kitchen. Now Snap is in two pieces. {name} looks worried. “Did that hurt?” “Hurt?” say both the Snaps. “It’s what I’m FOR! Now I’ve got somebody to talk to!”',
  'On Thursday, {name} tries something new. {name} puts me right beside the noodles, and noodles are {name}’s favorite. “Now you’re next to something I like,” says {name}. A noodle falls on my head. It hangs down on both sides, like long yellow hair. {name} laughs so hard that a noodle falls on {name}’s head, too. “Now we match,” I say. It’s hard to say “yuck” to somebody with the same hat.',
  'On Friday, {name} looks at me for a long time. “I’ve been thinking,” says {name}. “I might try one lick. Just a tiny one.” I feel wobbly all over. “I’ve never been licked,” I say. “I’ve never licked a bean,” says {name}. “Are you nervous?” “Yes. Are you?” “Yes.” That helps a bit. “You go first,” I say. “No, YOU go first,” says {name}. So we decide to go together, on three. One… two…',
  'Three! Lick! It’s warm, and it’s wet, and it’s over very quickly, like being kissed by a puppy. “Hmm,” says {name}. “Hmm,” I say. We both think hard. “What do I taste like?” I ask. “Green,” says {name}. “And a bit buttery.” “Is that good?” {name} thinks some more. “I don’t know yet,” says {name}. That’s fair. I don’t know yet, either. Nobody has to know right away.',
  'On Saturday, it’s my turn to have an idea. “See this little curl on my end?” I say. “It’s getting too long. It gets in my eyes. You could take it off, with one tiny nibble. It would be like a haircut.” “Will it hurt you?” asks {name}. “Do haircuts hurt you?” “No.” “Well, then.” {name} takes a big breath. “Okay. I’d like to try. But I want to put something on it first.”',
  'Crunch! It tickles! {name} chews. {name}’s eyebrows go up. {name}’s nose goes sideways. I hold my breath. Then {name} swallows. “It’s crunchy,” says {name} slowly. “I like it a little bit. Not a lot. A little bit.” I look at my haircut in the back of a spoon. It’s very smart. “I like YOU a little bit,” I say. “Not a lot. A little bit.” And a little bit is much bigger than nothing.',
  'So I’ve had to change my list. I like butter. I like my blue bowl. I like other beans, even the snapped ones. And I like one kid. {name} has a new list, too, on the fridge. It says “noodles” at the top, in big letters, and near the bottom, in small ones, it says “Gus (a bit).” Some nights, {name} says, “Yes, please!” Some nights, {name} says, “Not today, Gus.” I just wave. We’re still friends.',
  'Then, on Sunday, somebody new leans over my bowl. He’s ENORMOUS. He’s got a big white mustache with soup in it. It’s {name}’s grandpa. “Oh, no,” I say. “No, no, no. I don’t like grandpas.” {name} puts an elbow on the table and gives me a look. “Gus,” says {name}, “have you ever TRIED one?” I open my mouth. I shut it again. Fine. One sniff.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Hello. My name is Gus, and I’m a green bean. I’m what people call picky. That means there are only a few things I like, and I like them very much, and I like them the same way every time. I like butter. I like my blue bowl. I like other beans, as long as they look exactly like me. That’s the whole list. It’s a short list, but it’s a good one.',
  'Now I’ll tell you what I don’t like. I don’t like kids. “Have you ever tried one, Gus?” my grandma always asks. No, I haven’t, and I don’t have to. I can tell just by looking. They’re too big. They’re too loud. They’ve got hair on the top and shoes on the bottom, and all the way down the middle, they WIGGLE. No, thank you. Kids are not for me.',
  'So there I am on Monday, at dinner time, in my nice blue bowl, minding my own business. Somebody sets me down on the table. I look up. And right there in front of me, sitting in a chair, is a KID. A whole one. I didn’t ask for this. It’s {name}. {name} looks at me. I look at {name}. “Yuck,” we both say, at the very same time. It goes quiet. “Hey,” we both say. “That’s rude!”',
  '“I can’t have my dinner with a KID there!” I tell my grandma, who is a very old and wrinkly bean. “You don’t have to like it, Gus,” she says. “You don’t have to do anything at all. It can just sit there.” And at the very same time, up above, {name}’s grandpa is saying, “You don’t have to eat it, {name}. You don’t have to do anything at all. It can just sit there.” So that’s what we do. {name} has noodles. I have butter. And we just sit there.',
  'After a while, I have a little peek. Only a peek. It doesn’t mean anything. {name} is peeking back. I see two eyes, one nose and a noodle. “You’ve got tiny little hairs on you,” says {name}, leaning in. It’s true. Green beans are a tiny bit fuzzy, if you look very closely. “So have you,” I say. “All up your arms!” {name} looks. “Huh,” says {name}. “Huh,” I say. We didn’t know we had anything the same. That’s Monday. That’s plenty for a Monday.',
  'On Tuesday, there’s {name} again. Same chair. I feel a bit less funny about it than I did on Monday. Things are often like that the second time. {name} leans in and has a sniff. Sniff, sniff. “You smell like the garden, right after it rains,” says {name}. Well! That’s a very nice thing to say to a bean. So I have a sniff, too. It’s only fair. Sniff, sniff. {name} smells of soap, and grass, and crayons. I had no idea that kids smelled of crayons. Nobody tells you these things.',
  '“Can I touch you?” asks {name}. I think about it for quite a while, and nobody hurries me. “One finger,” I say. “And no squeezing.” Out comes one finger, very slowly. It rubs along my side. SQUEAK! We both jump. That was me! It turns out that a clean bean squeaks when you rub it. {name} laughs, and it’s a nice noise, a bit like bubbles. The finger is warm, and it isn’t sticky at all. “Again,” I say. I didn’t know I was going to say that.',
  '“I think that’s enough for today,” says {name}. “Oh, good,” I say. “Me too.” I wait for somebody to be cross, or to sigh, or to say, “Just one more little try.” Nobody does. {name}’s grandpa only says, “Okay.” My grandma only says, “Okay, Gus.” {name} has some more noodles, and I have some more butter. It turns out that you can say “not today,” and it’s still a very good dinner. “See you tomorrow,” says {name}. “Maybe,” I say. But I think I will.',
  'Wednesday is for listening. “Listening to what?” I ask. “To ME!” says my cousin Snap, and he leaps out of the bowl. “Go on, {name}. Bend me!” {name} bends him, just a little bit, and then a little bit more. SNAP! It’s the crispest, loudest noise in the whole kitchen. Now Snap is in two pieces. {name} looks worried. “Did that hurt?” “HURT?” say both of the Snaps together. “That’s what snap beans are FOR! And now I’ve got somebody to talk to!” They haven’t stopped since.',
  'On Thursday, {name} tries something new. {name} puts me right beside the noodles, because noodles are {name}’s number one favorite. “There,” says {name}. “Now you’re next to something I like.” I’m not sure about noodles. They’re not on my list. Then one falls on my head and hangs down on both sides, like long yellow hair. {name} laughs so hard that a noodle ends up on {name}’s head, too. “Now we match,” I say. It’s very hard to say “yuck” to somebody who’s wearing the same hat.',
  'On Friday, {name} looks at me for a long time. “I’ve been thinking,” says {name}. “I might try one lick. Just a tiny one. I don’t have to, but I want to know.” I go wobbly from end to end. “I’ve never been licked before,” I say. “I’ve never licked a bean before,” says {name}. “Are you nervous?” “Yes. Are you?” “Yes.” It’s funny, but that helps. “You go first,” I say. “No, YOU go first,” says {name}. So we decide to do it together, on three. One… two…',
  'Three! Lick! It’s warm, and it’s wet, and it’s over very quickly, like being kissed by a puppy. “Hmm,” says {name}. “Hmm,” I say. We both have a think. “What do I taste like?” I ask. “Green,” says {name}. “Like grass. And a bit like butter.” “Is that good?” {name} tips this way and that way. “I don’t know yet,” says {name}. That’s fair. I don’t know yet, either. My grandma says that sometimes you have to meet a thing ten times before you know. This is only number five.',
  'On Saturday, it’s my turn to have an idea. “You see this little curl on my end?” I say. “It’s getting much too long. It keeps going in my eyes. If you wanted to, you could take it off, with one tiny nibble. It would be just like a haircut.” “Will it hurt you?” asks {name}. “Do haircuts hurt you?” “No.” “Well, then.” {name} takes a big breath, and lets it out again. “Okay,” says {name}. “I’d like to try. But I want to put something on it first.”',
  'Crunch! It tickles! {name} chews. {name}’s eyebrows go up. {name}’s nose goes sideways. I hold my breath. Nobody cheers, and nobody stares, which is just how we like it. Then {name} swallows. “It’s crunchy,” says {name} slowly. “I like it a little bit. Not a lot. A little bit.” I look at my new haircut in the back of a spoon. It’s very smart. “I like YOU a little bit,” I say. “Not a lot. A little bit.” And do you know, a little bit is a great deal bigger than nothing.',
  'So I’ve had to change my list. I like butter. I like my blue bowl. I like other beans, even the snapped ones. And I like one kid. {name} has a new list, too, up on the fridge. It says “NOODLES” at the top, in very big letters, and down near the bottom, in small ones, it says “Gus (a bit).” I go and look at it when nobody’s around. Some nights, {name} says, “Yes, please!” Some nights, {name} says, “Not today, Gus.” Then I just wave. We’re friends on both kinds of night.',
  'Then, on Sunday, somebody new leans right over my bowl. He’s ENORMOUS. He’s got glasses on a string and a big white mustache with some soup in it. It’s {name}’s grandpa, close up. “Oh, no,” I say. “No, no, no. I don’t like grandpas. I can tell just by looking.” {name} puts both elbows on the table and gives me a long look. “Gus,” says {name}, “have you ever TRIED one?” I open my mouth. I shut it again. Fine. One sniff.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Hello. My name is Gus, and I’m a green bean. I’m what people call picky. I prefer “careful.” It means there are only a few things I like, and I like them very much, and I like them the same way every time. I like butter. I like my blue bowl. I like other beans, as long as they look exactly like me. That’s the whole list. It’s a short list, but it’s a good one, and I don’t need any help with it.',
  'Now I’ll tell you what I don’t like. I don’t like kids. “Have you ever tried one, Gus?” my grandma always asks. No, I haven’t, and I don’t have to. I can tell just by looking. They’re too big. They’re too loud. They’ve got hair on the top and shoes on the bottom, and all the way down the middle, they WIGGLE. Some of them are sticky, and nobody knows why. No, thank you. Kids are not for me.',
  'So there I am on Monday, at dinner time, in my nice blue bowl, minding my own business. Somebody sets me down on the table. I look up. And right there in front of me, sitting in a chair, is a KID. A whole one. I didn’t ask for this. It isn’t on my list. It’s {name}. {name} looks at me. I look at {name}. “Yuck,” we both say, at the very same time. It goes quiet. “Hey,” we both say. “That’s rude!”',
  '“I can’t have my dinner with a KID there!” I tell my grandma, who is a very old and wrinkly bean and has seen everything. “You don’t have to like it, Gus,” she says. “You don’t have to do anything at all. It can just sit there.” And at the very same time, up above, {name}’s grandpa is saying, “You don’t have to eat it, {name}. You don’t have to do anything at all. It can just sit there.” So that’s what we do. {name} has noodles. I have butter. Nobody makes anybody do anything. It’s not so bad.',
  'After a while, I have a little peek. Only a peek. It doesn’t mean anything. {name} is peeking back. I see two eyes, one nose and a noodle. “You’ve got tiny little hairs on you,” says {name}, leaning in. It’s true. Green beans are a tiny bit fuzzy, if you look very, very closely. “So have you,” I say. “All up your arms!” {name} looks. “Huh,” says {name}. “Huh,” I say. We didn’t know we had anything the same. I don’t say I like it. But that’s Monday, and it’s plenty for a Monday.',
  'On Tuesday, there’s {name} again. Same chair. I feel a bit less funny about it than I did on Monday. Things are often like that the second time. {name} leans in and has a sniff. Sniff, sniff. “You smell like the garden, right after it rains,” says {name}. Well! That’s a very nice thing to say to a bean. So I have a sniff, too. It’s only fair. Sniff, sniff. {name} smells of soap, and grass, and crayons, with just a hint of dog. I had no idea that kids smelled of crayons. Nobody tells you these things.',
  '“Can I touch you?” asks {name}. I think about it for quite a while, and nobody hurries me. “One finger,” I say. “And no squeezing.” Out comes one finger, very slowly. It rubs along my side. SQUEAK! We both jump. That was me! It turns out that a clean bean squeaks when you rub it. I’ve been a bean all my life, and I never knew. {name} laughs, and it’s a nice noise, a bit like bubbles. The finger is warm, and it isn’t sticky at all. “Again,” I say. I didn’t know I was going to say that.',
  '“I think that’s enough for today,” says {name}. “Oh, good,” I say. “Me too.” I wait for somebody to be cross, or to sigh, or to say, “Just one more little try.” Nobody does. {name}’s grandpa only says, “Okay,” and passes the salt. My grandma only says, “Okay, Gus.” {name} has some more noodles, and I have some more butter. It turns out that you can say “not today,” and it’s still a very good dinner. “See you tomorrow,” says {name}. “Maybe,” I say. But I’m already thinking about it.',
  'Wednesday is for listening. “Listening to what?” I ask. “To ME!” says my cousin Snap, who loves attention, and he leaps out of the bowl. “Go on, {name}. Bend me!” {name} bends him, just a little bit, and then a little bit more. SNAP! It’s the crispest, loudest noise in the whole kitchen. Now Snap is in two pieces. {name} looks worried. “Did that hurt?” “HURT?” say both of the Snaps together. “That’s what snap beans are FOR! And now I’ve got somebody to talk to!” They haven’t stopped since.',
  'On Thursday, {name} tries something new. {name} puts me right beside the noodles, because noodles are {name}’s number one favorite. “There,” says {name}. “Now you’re next to something I like.” I’m not sure about noodles. They’re not on my list. They’re very loose. Then one falls on my head and hangs down on both sides, like long yellow hair. {name} laughs so hard that a noodle ends up on {name}’s head, too. “Now we match,” I say. It’s very hard to say “yuck” to somebody who’s wearing the same hat.',
  'On Friday, {name} looks at me for a long time. “I’ve been thinking,” says {name}. “I might try one lick. Just a tiny one. I don’t have to, but now I sort of want to know.” I go wobbly from end to end. “I’ve never been licked before,” I say. “I’ve never licked a bean before,” says {name}. “Are you nervous?” “Yes. Are you?” “Yes.” It’s funny, but that helps. “You go first,” I say. “No, YOU go first,” says {name}. “After you,” I say. So we decide to do it together, on three. One… two…',
  'Three! Lick! It’s warm, and it’s wet, and it’s over very quickly, like being kissed by a puppy. “Hmm,” says {name}. “Hmm,” I say. We both have a think. “What do I taste like?” I ask. I’ve always wondered. “Green,” says {name}. “Like grass. And a bit like butter.” “Is that good?” {name} tips this way and that way. “I don’t know yet,” says {name}. That’s fair. I don’t know yet, either. My grandma says that sometimes you have to meet a thing ten times before you know. This is only number five.',
  'On Saturday, it’s my turn to have an idea. “You see this little curl on my end?” I say. “It’s getting much too long. It keeps going in my eyes. If you wanted to, and only if you wanted to, you could take it off with one tiny nibble. It would be just like a haircut.” “Will it hurt you?” asks {name}. “Do haircuts hurt you?” “No.” “Well, then.” {name} takes a big breath, and lets it out again. “Okay,” says {name}. “I’d like to try. But I want to put something on it first.”',
  'Crunch! It tickles! {name} chews. {name}’s eyebrows go up. {name}’s nose goes sideways. I hold my breath. Nobody cheers, and nobody stares, which is just how we like it. Then {name} swallows. “It’s crunchy,” says {name} slowly. “I like it a little bit. Not a lot. A little bit.” I look at my new haircut in the back of a spoon. It’s very smart, and I can see where I’m going. “I like YOU a little bit,” I say. “Not a lot. A little bit.” And do you know, a little bit is a great deal bigger than nothing.',
  'So I’ve had to change my list. I like butter. I like my blue bowl. I like other beans, even the snapped ones. And I like one kid. {name} has a new list, too, up on the fridge. It says “NOODLES” at the top, in very big letters, and down near the bottom, in small ones, it says “Gus (a bit).” I go and look at it when nobody’s around. Some nights, {name} says, “Yes, please!” and I need another haircut. Some nights, {name} says, “Not today, Gus,” and I just wave. We’re friends on both kinds of night.',
  'Then, on Sunday, somebody new leans right over my bowl. He’s ENORMOUS. He’s got glasses on a string and a big white mustache with some soup in it. It’s {name}’s grandpa, close up. “Oh, no,” I say. “No, no, no. I don’t like grandpas. I can tell just by looking.” {name} puts both elbows on the table and gives me a long, long look. “Gus,” says {name}, “have you ever TRIED one?” I open my mouth. I shut it again. I look at my list. There is a bit of room at the bottom. Fine. One sniff.',
];

/** Ages 8-9 challenging. */
const step6: PageTexts = [
  'Hello. My name is Gus, and I’m a green bean. I’m what people call picky. I prefer “careful.” It means there are only a few things I like, and I like them very much, and I like them the same way every time. I like butter. I like my blue bowl, facing the window. I like other beans, as long as they look exactly like me. That’s the whole list. It’s a short list, but it’s a good one, and I don’t need any help with it, thank you.',
  'Now I’ll tell you what I don’t like. I don’t like kids. “Have you ever tried one, Gus?” my grandma always asks. No, I haven’t, and I don’t have to. I can tell just by looking. They’re too big. They’re too loud. They come in all different sorts, so you never know what you’re going to get. They’ve got hair on the top and shoes on the bottom, and all the way down the middle, they WIGGLE. Some of them are sticky, and nobody knows why. No, thank you. Kids are not for me.',
  'So there I am on Monday, at dinner time, in my nice blue bowl, minding my own business. Somebody sets me down on the table. I look up. And right there in front of me, sitting in a chair, is a KID. A whole one. I didn’t ask for this. It isn’t on my list. It’s {name}. {name} looks at me. I look at {name}. “Yuck,” we both say, at the very same time. It goes quiet. A pea drops a fork. “Hey,” we both say. “That’s rude!” And we fold our arms. (I borrow some.)',
  '“I can’t have my dinner with a KID there!” I tell my grandma, who is a very old and wrinkly bean and has seen everything. “You don’t have to like it, Gus,” she says. “You don’t have to do anything at all. It can just sit there.” And at the very same time, up above, {name}’s grandpa is saying, “You don’t have to eat it, {name}. You don’t have to do anything at all. It can just sit there.” I think they planned it. So that’s what we do. {name} has noodles. I have butter. Nobody makes anybody do anything. It’s not so bad.',
  'After a while, I have a little peek. Only a peek. It doesn’t mean anything. {name} is peeking back. I see two eyes, one nose and a noodle. “You’ve got tiny little hairs on you,” says {name}, leaning in. It’s true. Green beans are a tiny bit fuzzy, if you look very, very closely. Most people never do. “So have you,” I say. “All up your arms!” {name} looks. “Huh,” says {name}. “Huh,” I say. We didn’t know we had anything the same. I don’t say I like it. But that’s Monday, and it’s plenty for a Monday.',
  'On Tuesday, there’s {name} again. Same chair. I feel a bit less funny about it than I did on Monday. Things are often like that the second time. {name} leans in and has a sniff. Sniff, sniff. “You smell like the garden, right after it rains,” says {name}. Well! That’s a very nice thing to say to a bean. I may write it down. So I have a sniff, too. It’s only fair. Sniff, sniff. {name} smells of soap, and grass, and crayons, with just a hint of dog. I had no idea that kids smelled of crayons. Nobody tells you these things.',
  '“Can I touch you?” asks {name}. I think about it for quite a while, and nobody hurries me. “One finger,” I say. “And no squeezing.” Out comes one finger, very slowly. It rubs along my side. SQUEAK! We both jump. That was me! It turns out that a clean bean squeaks when you rub it. I’ve been a bean all my life, and I never knew I was musical. {name} laughs, and it’s a nice noise, a bit like bubbles. The finger is warm, and it isn’t sticky at all. “Again,” I say. I didn’t know I was going to say that. It just came out.',
  '“I think that’s enough for today,” says {name}. “Oh, good,” I say. “Me too.” I wait for somebody to be cross, or to sigh, or to say, “Just one more little try.” Nobody does. {name}’s grandpa only says, “Okay,” and passes the salt. My grandma only says, “Okay, Gus,” and passes me. {name} has some more noodles, and I have some more butter. It turns out that you can say “not today,” and it’s still a very good dinner. “See you tomorrow,” says {name}. “Maybe,” I say. “I’ll have to look at my list.” But I’m already thinking about it.',
  'Wednesday is for listening. “Listening to what?” I ask. “To ME!” says my cousin Snap, who loves attention, and he leaps out of the bowl. “Go on, {name}. Bend me!” {name} bends him, just a little bit, and then a little bit more. SNAP! It’s the crispest, loudest noise in the whole kitchen. Now Snap is in two pieces. {name} looks worried. “Did that hurt?” “HURT?” say both of the Snaps together. “That’s what snap beans are FOR! And now, at last, I’ve got somebody interesting to talk to!” They haven’t stopped since. I had to move to the other side of the bowl.',
  'On Thursday, {name} tries something new. {name} puts me right beside the noodles, because noodles are {name}’s number one favorite. “There,” says {name}. “Now you’re next to something I like.” I’m not sure about noodles. They’re not on my list. They’re very loose, and you can’t tell which end is the front. Then one falls on my head and hangs down on both sides, like long yellow hair. {name} laughs so hard that a noodle ends up on {name}’s head, too. “Now we match,” I say. It’s very hard to say “yuck” to somebody who’s wearing the same hat.',
  'On Friday, {name} looks at me for a long time. “I’ve been thinking,” says {name}. “I might try one lick. Just a tiny one. I don’t have to, but now I sort of want to know.” I go wobbly from end to end. “I’ve never been licked before,” I say. “I’ve never licked a bean before,” says {name}. “Are you nervous?” “Yes. Are you?” “Yes.” It’s funny, but that helps. It’s hard to be scared of somebody who’s scared of you. “You go first,” I say. “No, YOU go first,” says {name}. “After you,” I say. So we decide to do it together, on three. One… two…',
  'Three! Lick! It’s warm, and it’s wet, and it’s over very quickly, like being kissed by a puppy. “Hmm,” says {name}. “Hmm,” I say. We both have a think. “What do I taste like?” I ask. I’ve always wondered. “Green,” says {name}. “Like grass. And a bit like butter.” “Is that good?” {name} tips this way and that way. “I don’t know yet,” says {name}. That’s fair. I don’t know yet, either. My grandma says that sometimes you have to meet a thing ten times, or even more, before you know. This is only number five. There’s no prize for hurrying.',
  'On Saturday, it’s my turn to have an idea. “You see this little curl on my end?” I say. “It’s getting much too long. It keeps going in my eyes. If you wanted to, and only if you wanted to, you could take it off with one tiny nibble. It would be just like a haircut.” “Will it hurt you?” asks {name}. “Do haircuts hurt you?” “No.” “Well, then. I’ve been putting it off for weeks.” {name} takes a big breath, and lets it out again. “Okay,” says {name}. “I’d like to try. But I want to put something on it first.”',
  'Crunch! It tickles! {name} chews. {name}’s eyebrows go up. {name}’s nose goes sideways. One ear does something I’ve never seen an ear do. I hold my breath. Nobody cheers, and nobody stares, which is just how we like it. Then {name} swallows. “It’s crunchy,” says {name} slowly. “I like it a little bit. Not a lot. A little bit.” I look at my new haircut in the back of a spoon. It’s very smart, and I can see where I’m going. “I like YOU a little bit,” I say. “Not a lot. A little bit.” And do you know, a little bit is a great deal bigger than nothing.',
  'So I’ve had to change my list, which took a while, because I’d written it in pen. I like butter. I like my blue bowl. I like other beans, even the snapped ones. And I like one kid. {name} has a new list, too, up on the fridge. It says “NOODLES” at the top, in very big letters, and down near the bottom, in small ones, it says “Gus (a bit).” I go and look at it when nobody’s around. Some nights, {name} says, “Yes, please!” and I need another haircut. Some nights, {name} says, “Not today, Gus,” and I just wave. We’re friends on both kinds of night.',
  'Then, on Sunday, somebody new leans right over my bowl. He’s ENORMOUS. He’s got glasses on a string and a big white mustache with some soup in it. It’s {name}’s grandpa, close up. “Oh, no,” I say. “No, no, no. I don’t like grandpas. I can tell just by looking.” {name} puts both elbows on the table and gives me a long, long look. “Gus,” says {name}, “have you ever TRIED one?” I open my mouth. I shut it again. My grandma is laughing so hard that she has to sit down. I look at my list. There is a bit of room at the bottom. Fine. One sniff.',
];

export default {
  id: 'i-dont-like-kids',
  title: 'I Don’t Like Kids (I’ve Never Tried One)',
  mood: 'daytime',
  genre: 'funny',
  voice: 'wry-first-person',
  touches: ['silly-food', 'grumpy-heart', 'small-outsmarts-big'],
  blurb:
    'Gus is a picky green bean. He likes butter, his blue bowl and nothing new. Then a kid named {name} is put down right in front of him, and they both say “Yuck!” at the very same time.',
  lesson:
    'You can meet new things slowly: a look, a sniff, a touch, and “not today” is a fine answer.',
  artStyle:
    'Hand-carved painted wooden toys on a real table: smooth beech and maple with visible grain, soft satin paint, rounded edges and tiny peg arms, lit by warm window light with a gently blurred background. Gus is a slim green wooden bean with a curl at one end, one suspicious eyebrow and a dab of golden butter on his head. His round sky-blue bowl is home. Cousin Snap is a longer bean with a pegged joint in the middle that comes apart with a click; Grandma Bean is darker, wrinkled and wears a knitted shawl. Noodles are loops of pale yellow rope. {name} and Grandpa are large, warm and friendly, often seen close up from a bean’s point of view. Leaf green, sky blue, butter yellow and honeyed wood.',
  scenes: [
    'Gus the green bean lounging in his blue bowl with a pat of butter, holding up a very short list.',
    'Gus pointing at a hand-drawn chart of A KID: hair on top, shoes on the bottom, wiggles in the middle.',
    'Dinner time from bean height: {name} huge across the table; {name} and Gus making exactly the same “yuck” face.',
    'Old, wrinkled Grandma Bean talking to Gus below while Grandpa talks to {name} above; the two pairs match.',
    'Extreme close-up: {name}’s curious eye and Gus peeking over the edge of the bowl, both noticing tiny fuzzy hairs.',
    '{name} leaning in to sniff Gus; Gus leaning out to sniff {name}; rain clouds and crayons drawn in the air.',
    'One finger gently rubbing along Gus’s side; a big SQUEAK; both of them jumping and then laughing.',
    'The end of dinner: {name} happily eating noodles, Gus with butter, nobody cross; Grandpa and Grandma Bean both saying okay.',
    'Cousin Snap in two cheerful halves, waving at each other; a loud SNAP in the air; {name} amazed; Gus rolling his eyes.',
    'A noodle hanging over Gus’s head like long yellow hair, and another on {name}’s head; both giggling.',
    '{name} and Gus face to face, both nervous, holding up one, two, three fingers to count.',
    'One quick lick: Gus with eyes squeezed shut; {name} thinking hard; both saying “Hmm.”',
    'Gus showing off the overgrown curl on his end with a hand mirror, offering a haircut; {name} taking a brave breath.',
    '{name} chewing with one eyebrow up; Gus admiring his neat new haircut in the back of a spoon.',
    'The fridge door with {name}’s new list: NOODLES in big letters and “Gus (a bit)” near the bottom; Gus gazing up at it, touched.',
    'Grandpa’s huge friendly face and soupy white mustache leaning over the bowl; Gus horrified; {name} with a knowing look.',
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
      ask: 'Where should Gus and {name} sit: facing the window or facing the noodles?',
      options: [
        {
          icon: '🪟',
          label: 'Facing the window',
          line: 'We sit facing the window. There’s a bird. It helps.',
        },
        {
          icon: '🍝',
          label: 'Facing the noodles',
          line: 'We sit facing the noodles. They wave at us. {name} waves back.',
        },
      ],
    },
    {
      afterPage: 13,
      ask: 'What should {name} put on the curl: a dab of butter or a squeeze of lemon?',
      options: [
        {
          icon: '🧈',
          label: 'A dab of butter',
          line: '{name} puts on a dab of butter. Good. I like butter.',
        },
        {
          icon: '🍋',
          label: 'A squeeze of lemon',
          line: '{name} puts on a squeeze of lemon. Ooh! Fresh!',
        },
      ],
    },
  ],
} satisfies StarterStory;
