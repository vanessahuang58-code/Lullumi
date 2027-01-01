import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  '“Hello!” says Margo Milk. “Hmm,” says Mustard.',
  '“What does my top say?”',
  '“I’ll be the BEST! By Friday!”',
  '“LA LA LAAA!” Oh dear.',
  'Dance! Slip! Slide! BUMP!',
  'Olives up! Olives down! Plop, plop!',
  'Shh. Stand still. GLUG! Oops.',
  '“What if I’m not the best?”',
  '“Sorry,” says Mustard. “I got it wrong.”',
  '“It’s fun here now. That’s you!”',
  'Click! It’s {name}! “Bye, Mustard!”',
  'It’s quiet. Mustard misses Margo.',
  'Glug, glug! Pudding! Look, thirsty leaves!',
  'Look! Margo has green hair!',
  '“You’re back!” Hug, hug, hug!',
  '“You’re the best too, Mustard!”',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'The fridge door opens. In comes a new milk carton. Her name is Margo. “Hello, everyone!” says Margo. “Hello,” says Mustard. Mustard is old. He has lived in this fridge for a long, long time.',
  'Margo has some words on her top. She can’t see them. “What do they say?” she asks. Mustard reads them. “It says, BEST BY FRIDAY.” The words tell people when to use the milk. But Margo doesn’t know that.',
  '“Oh my!” says Margo. “I have to be the BEST! By FRIDAY!” “No, it means…” says Mustard. But Margo is too happy to listen. “The best at what? I know! I will be the best singer!”',
  'The door opens and the light comes on. “A stage!” says Margo. “LA LA LAAA!” She is very, very loud. The eggs hide. The jelly shakes. The door shuts fast. “Was I the best?” asks Margo. “You were the loudest,” says Mustard.',
  'On Tuesday, Margo wants to be the best dancer. She spins and she spins. But she steps on the butter, and butter is very slippery. Zoom! She slides along the shelf. Bump! She lands in the jelly. “Ta-da!” says Margo.',
  'On Wednesday, Margo wants to be the best juggler. She throws the olives up in the air. One, two, three! They all come down. Plop! One lands in the yogurt. One lands in the soup. One lands on Mustard’s head. “Again!” shout the olives.',
  'On Thursday, Mustard helps. “Be the best at standing still,” he says. “I’m good at that.” So they stand still, side by side. One minute. Two minutes. Then Margo goes GLUG! They laugh and laugh. Mustard has not laughed in a long time.',
  'It is Thursday night. It is dark in the fridge. “Mustard?” says Margo in a small voice. “Tomorrow is Friday. I’m not the best singer. I’m not the best dancer. What if I’m not the best at anything?”',
  '“Margo, I have to tell you something,” says Mustard. “The words on your top are not about you. They mean your MILK is best by Friday. That’s when people should use it. I should have told you on Monday. I’m sorry.”',
  '“So I don’t have to be the best?” asks Margo. “No,” says Mustard. “But listen.” The eggs are humming her song. The butter is dancing in its sleep. “Before you came, nobody had any fun,” says Mustard. “You did that.”',
  'Click! It is Friday. The door opens, and there is {name}. “We need the milk!” says {name}. “That’s me!” says Margo. She feels scared and happy, all at once. “Good luck,” says Mustard. And out she goes.',
  'The door shuts. It is dark. It is quiet. Mustard used to like quiet. He doesn’t like it now. “La la la,” he says, very softly. It is not the same.',
  'In the kitchen, {name} and Dad are making a big pudding for all the neighbors. Glug, glug, glug! In goes all of Margo’s milk. “I feel so light!” says Margo. Now she is empty. Then {name} sees some green leaves that need a drink of water.',
  '{name} washes Margo. Dad cuts off her top, and {name} fills her up with cool water. Then {name} puts the green leaves in. They look just like curly green hair! “I’m beautiful!” says Margo. The leaves need to stay cool. So guess where Margo is going?',
  'Click! The fridge door opens. “Mustard! It’s me! I have HAIR!” says Margo. “You came back!” says Mustard. The eggs cheer. The olives jump up and down. “It was so quiet here,” says Mustard. “I didn’t like it.”',
  '“What does YOUR top say, Mustard?” asks Margo. She reads it. “It says, BEST BY… Mustard! That was two years ago! You have been the best for TWO YEARS!” Mustard thinks about it. Then he smiles. “Yes,” he says. “I think I have.”',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Click. The light comes on, the fridge door opens, and in comes a new milk carton. “Hello, everyone! I’m Margo!” she says. “Hello,” says Mustard, from the back. “Mind the pickles.” Mustard has lived in this fridge longer than anybody. He doesn’t say much.',
  '“Mustard,” says Margo, “there’s writing on top of my head, and I can’t see it. What does it say?” Mustard leans over. “It says, BEST BY FRIDAY.” It is there to tell people when to use up the milk. Everybody in the fridge knows that. Margo has only been here one minute.',
  'Margo gasps. “I’m going to be the BEST! By FRIDAY!” “That’s not quite what it…” says Mustard. “But the best at WHAT?” says Margo. “It’s Monday now. That’s only four days! I’d better get started. I know! I’ll be the best singer!”',
  'Click. The fridge door opens and the light comes on. “A spotlight! For me!” says Margo. “LA LA LAAAA!” The eggs hide in their box. The jelly shakes all over. The door shuts again, quite fast. “Was that the best?” asks Margo in the dark. “It was the loudest,” says Mustard. “That’s not the same.”',
  'On Tuesday, Margo tries dancing. She spins to the left. She spins to the right. Then she steps on the butter, and butter is the slipperiest thing in the fridge. Whoosh! She slides past the eggs, past the cheese, and lands in the jelly. Boing. “Was that the best?” “It was the fastest,” says Mustard.',
  'On Wednesday, Margo tries juggling with the olives. The olives can’t wait. She throws one up. She throws two up. She throws all nine up! Then all nine come down. Plop in the yogurt. Plop in the soup. Plop on top of Mustard’s cap. “Was that the best?” asks Margo. “It was the most olives,” says Mustard.',
  'On Thursday, Margo has run out of ideas, so Mustard gives her one. “Standing still,” he says. “I’m very good at it. I’ll teach you.” They stand side by side and don’t move at all. One minute. Two minutes. Then Margo’s tummy goes GLUG! Margo giggles. And then there’s a strange, rusty sound. It is Mustard, laughing.',
  'That night, the fridge is dark, and everyone is asleep except two. “Mustard?” whispers Margo. “Yes?” “Tomorrow is Friday, and I’m not the best at anything. I’ve tried and tried. What if somebody comes to look, and I’m just… milk?”',
  '“Margo,” says Mustard, “I have to tell you something. The words don’t mean YOU have to be the best. They mean your milk tastes best until Friday, so that’s when people should use it. All milk cartons say it.” “Oh,” says Margo. “I should have told you on Monday,” says Mustard. “But you were so happy. I’m sorry.”',
  '“So I don’t have to be the best at anything?” says Margo. “No,” says Mustard. “But listen.” In the dark, the eggs are humming her song in their sleep. The butter is wiggling its feet. “Again!” mumbles an olive. “It was very quiet in here before you came,” says Mustard. “It was TOO quiet. Now it’s a nice place to live. You did that.”',
  'Click! It’s Friday, and the door opens. There stands {name}, in an apron that is much too long. “Found the milk!” calls {name}. “That’s me,” whispers Margo. “Mustard, that’s me!” “I know,” says Mustard. “Go on. Mind the pickles.” And {name} lifts her out, into the warm, bright kitchen.',
  'The door shuts, and the light goes out. It’s very quiet. Mustard used to love the quiet. Now he stands perfectly still, because he’s good at it, and it isn’t any fun. “La la la,” he says, very softly. The olives look at him. “I was only clearing my cap,” says Mustard.',
  'In the kitchen, {name} and Dad are making a giant pudding, because all the neighbors are coming for supper. They need a lot of milk. Glug, glug, glug! In it goes, every drop. “Ooh, I feel so light!” says Margo. Then {name} looks at the empty carton, and looks at a bunch of green leaves that is drooping in the sink. “Dad,” says {name}, “can we use this again?”',
  '{name} washes Margo until she squeaks. Dad snips off her pointy top, and {name} fills her with cool water. In go the leaves, stalks first, so they can drink. They stand up tall and curly, just like a head of green hair. “I’ve got HAIR!” says Margo. And because leaves like these stay fresh in the cold, there is only one place for her to go.',
  'Click! The light comes on, the door opens, and in comes somebody with a lot of green hair. “Mind the pickles,” says Mustard sadly, without looking. “I ALWAYS mind the pickles!” says Margo. Mustard looks. His cap pops right off. “You’re back!” he says. “You were gone for AGES!” “It was one hour,” says Margo. “It was a long one,” says Mustard.',
  '“Mustard,” says Margo that night, “what does YOUR label say?” Nobody has ever asked him that. He turns around. “BEST BY…” reads Margo. “Mustard! This was two years ago!” “Yes,” says Mustard. “It is a bit old.” “So you’ve been the best for TWO WHOLE YEARS?” Mustard thinks about that for a long time. “Yes,” he says. “I suppose I have.”',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Click. The light comes on, the fridge door opens, and in comes a brand-new milk carton. “Hello, everyone! I’m Margo! Isn’t it lovely and cold?” “It’s a fridge,” says a voice at the back. It is Mustard. He has lived in this fridge longer than anybody. “Mind the pickles,” he adds. “They bump into people.”',
  '“Mustard,” says Margo, “I think there’s writing on top of my head, and I can’t see up there. What does it say?” Mustard leans over and squints. “It says, BEST BY FRIDAY.” It’s a note for the people, so they know when to use up the milk. Everybody in the fridge knows that. But Margo has only been in the fridge for one minute.',
  'Margo gasps so hard that she sloshes. “I’m going to be the BEST! By FRIDAY!” “That’s not quite what it…” says Mustard. “But the best at WHAT, Mustard? It doesn’t say! And it’s Monday already. That’s only four days!” “Margo,” says Mustard, “it really means…” But Margo is already warming up. “I’ll start with singing!”',
  'Click. The fridge door opens and the light comes on. “A spotlight! For me!” cries Margo. “LA LA LAAAAAA!” The eggs pull down their lid. The jelly shakes all over. A grape faints. Then the door shuts again, quite fast. “Was that the best?” asks Margo in the dark. “It was the loudest,” says Mustard. “Is that the same?” “No,” says Mustard.',
  'On Tuesday, Margo tries dancing. She twirls to the left, slosh. She twirls to the right, slosh. Then she steps on the butter, and butter is the slipperiest thing in the fridge. Whoosh! She slides past the eggs, past the cheese, all the way along the shelf, and lands in the jelly. Boing. “Was that the best?” asks Margo, from inside the jelly. “It was the fastest,” says Mustard.',
  'On Wednesday, Margo tries juggling with the olives, who have been asking all night. She throws one up. She throws two up. She throws all nine up! For one second, it is beautiful. Then all nine come down. Plop in the yogurt. Plop in the soup. Plop on top of Mustard’s cap. “Was that the best?” asks Margo. “It was the most olives,” says Mustard. He leaves his on. It looks rather smart.',
  'On Thursday, Margo has run out of ideas, so Mustard gives her one of his. “Standing still,” he says. “I’ve done it for years. I’ll teach you.” They stand side by side and don’t move at all. One minute. Two minutes. Three. Then Margo’s tummy goes GLUG! She giggles. And then the whole fridge hears a strange, creaky sound, like an old gate. Is something broken? No. It’s Mustard, laughing.',
  'That night, the fridge is dark and humming, and everyone is asleep except two. “Mustard?” whispers Margo. “Yes?” “It’s Friday tomorrow.” “Yes.” “I’ve tried singing and dancing and olives, and I’m not the best at any of it. What if they open the door and look at me, and I’m just… milk?” Mustard doesn’t answer right away.',
  '“Margo,” says Mustard, “I have to tell you something. The words don’t mean that YOU have to be the best. They mean that your milk tastes best until Friday, so people know when to use it. Every milk carton says it.” “Every one?” “Every one.” It is very quiet. “I should have told you on Monday,” says Mustard. “But you were so happy, and I didn’t want to spoil it. That was wrong of me. I’m sorry.”',
  '“So I never had to be the best at anything?” says Margo. “No,” says Mustard. “But listen.” In the dark, the eggs are humming her song in their sleep. The butter is wiggling its corners. “Again!” mumbles an olive. “Before you came, nobody in here talked to each other,” says Mustard. “We all just faced the front. You’ve made a cold place cozy, and you did it in four days. I don’t know what you call that.”',
  'Click! It’s Friday, and the door opens. There stands {name}, in an apron that is much too long. “Found the milk!” calls {name}. “That’s me,” whispers Margo. “Mustard, that’s me! What do I do?” “Just be milk,” says Mustard. “You’re good at it. And mind the pickles.” Two hands lift her up, and out she goes, into the warm, bright kitchen. She has never seen so much of anything.',
  'The door shuts, and the light goes out. Nobody sings. Nobody slides. It’s very quiet. Mustard used to love the quiet. He stands perfectly still, because he’s good at it, but now it feels like waiting. “La la la,” he says, very softly, to see if it helps. All the olives turn and look at him. “I was clearing my cap,” says Mustard.',
  'In the kitchen, {name} and Dad are making an enormous pudding, because all the neighbors are coming to supper. An enormous pudding needs an enormous lot of milk. Glug, glug, glug! In it goes, every last drop. “Ooh! I feel so light!” says Margo. She’s empty now. Empty cartons go out in the box by the door. But {name} looks at Margo, and then at a bunch of green leaves, drooping by the sink. “Dad,” says {name}, “those leaves need a drink. Can we keep this one?”',
  '{name} washes Margo until she squeaks. Dad snips off her pointy top, and {name} fills her up with cool water. In go the leaves, stalks first, so that they can drink. Soon they stand up tall and curly and stop drooping. From the front, it looks exactly like a head of wild green hair. “Mustard will never believe this,” says Margo. And because leaves like these stay fresh in the cold, there’s only one place for her to go.',
  'Click! The light comes on, the door opens, and in comes somebody with a lot of green hair. “Welcome. Mind the pickles,” says Mustard sadly, without looking up. “I ALWAYS mind the pickles!” says Margo. Mustard looks up. His cap pops right off. “You came back!” he says. “You’ve been gone for AGES!” “I was gone for one hour,” says Margo. “It was a very long hour,” says Mustard. And the eggs, who have been practicing, start to sing.',
  '“Mustard,” says Margo that night, “what does YOUR label say?” Nobody has ever asked him that. Slowly, he turns around. “BEST BY…” reads Margo. “Mustard! This date was two years ago!” “Yes,” says Mustard. “I don’t like to talk about it.” “You mean, you got to be the best, and then you’ve been the best ever since? For TWO WHOLE YEARS?” Mustard opens his cap to explain. Then he closes it. “Yes,” he says. “I suppose I have.”',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Click. The light comes on, the fridge door opens, and in comes a brand-new milk carton. “Hello, everyone! I’m Margo! Isn’t it lovely and cold in here?” “It’s a fridge,” says a voice at the back. It is Mustard. He has lived in this fridge longer than anybody, and he likes it quiet. “Mind the pickles,” he adds. “They bump into people and then they don’t say sorry.”',
  '“Mustard,” says Margo, “I think there’s writing on top of my head, and I can’t see up there. What does it say?” Mustard leans over and squints. “It says, BEST BY FRIDAY.” It’s only a note for the people, so they know when to use up the milk. Everybody in the fridge knows that. But Margo has only been in the fridge for one minute, and nobody has explained it to her yet.',
  'Margo gasps so hard that she sloshes. “I’m going to be the BEST! By FRIDAY!” “That’s not quite what it…” says Mustard. “But the best at WHAT, Mustard? It doesn’t say! They’ve left it up to me! And it’s Monday already. That’s only four days!” “Margo,” says Mustard, “it really means…” He looks at her happy face. He’ll tell her tomorrow. “I’ll start with singing!” says Margo.',
  'Click. The fridge door opens and the light comes on. “A spotlight! For me!” cries Margo. “LA LA LAAAAAA!” The eggs pull down their lid. The jelly shakes all over. A grape faints. Then the door shuts again, rather fast. “Was that the best?” asks Margo in the dark. “It was the loudest,” says Mustard. “Is that the same thing?” “No.” “Is it close?” “No,” says Mustard. Then he says, “I liked the middle bit.”',
  'On Tuesday, Margo tries dancing. She twirls to the left, slosh. She twirls to the right, slosh. Then she steps on the butter, and butter is the slipperiest thing in the fridge. Whoosh! She slides past the eggs, past the cheese, all the way along the shelf, and lands in the jelly. Boing. “Was that the best?” asks Margo, from somewhere inside the jelly. “It was the fastest,” says Mustard. He should tell her. He opens his cap. He closes it again.',
  'On Wednesday, Margo tries juggling with the olives, who have been asking all night. She throws one up. She throws two up. She throws all nine up! For one second, it is beautiful. Then all nine come down. Plop in the yogurt. Plop in the soup. Plop on top of Mustard’s cap. “Was that the best?” asks Margo. “It was the most olives,” says Mustard. He leaves his olive where it is. When he thinks nobody is looking, he checks it in the shiny lid of the jam. It looks rather smart.',
  'On Thursday, Margo has run out of ideas, so Mustard gives her one of his own. “Standing still,” he says. “I’ve done it for years. I’ll teach you.” They stand side by side and don’t move at all. One minute. Two minutes. Three whole minutes. Then Margo’s tummy goes GLUG! She giggles. And then the whole fridge hears a strange, creaky sound, like an old gate. The eggs lift their lid. Is something broken? No. It’s Mustard, laughing. Nobody there has ever heard it before.',
  'That night, the fridge is dark and humming, and everyone is asleep except two. “Mustard?” whispers Margo. “Yes?” “It’s Friday tomorrow.” “Yes.” “I’ve tried singing and dancing and olives, and I’m not the best at any of it. I counted. What if they open the door and look at me, and I’m just… milk?” Mustard doesn’t answer right away. He has been putting something off since Monday, and now it’s Thursday, and it has got very heavy.',
  '“Margo,” says Mustard, “I have to tell you something. The words don’t mean that YOU have to be the best. They mean that your milk tastes best until Friday, so people know when to use it. Every milk carton says it.” “Every one?” “Every one.” It is very quiet. “I should have told you on Monday,” says Mustard. “But you were so happy, and I didn’t want to spoil it. Then it got later, and it got harder to say. That was wrong of me. I’m sorry.”',
  '“So I never had to be the best at anything?” says Margo. “No,” says Mustard. “But listen.” In the dark, the eggs are humming her song in their sleep. The butter is wiggling its corners. “Again!” mumbles an olive. “Before you came, nobody in here talked to each other,” says Mustard. “We all just faced the front and waited. You’ve made a cold place cozy, and you did it in four days. I don’t know what you call that. But I’m glad it was you who came in.”',
  'Click! It’s Friday, and the door opens. There stands {name}, in an apron that is much too long. “Found the milk!” calls {name}. “That’s me,” whispers Margo. “Mustard, that’s me! What do I do?” “Just be milk,” says Mustard. “You’re very good at it. And mind the pickles.” Two hands lift her up, and all the eggs wave, and out she goes, into the warm, bright kitchen. Behind her, she hears a small voice say, “Good luck, Margo.”',
  'The door shuts, and the light goes out. Nobody sings. Nobody slides. It’s very quiet. Mustard used to love the quiet. He used to complain when it stopped. He stands perfectly still, because he’s good at it, but now it only feels like waiting. “La la la,” he says, very softly, to see if it helps. All nine olives turn and look at him. “I was clearing my cap,” says Mustard. “You did the middle bit,” says an olive.',
  'In the kitchen, {name} and Dad are making an enormous pudding, because all the neighbors are coming to supper. An enormous pudding needs an enormous lot of milk. Glug, glug, glug! In it goes, every last drop, right on time. “Ooh! I feel so light!” says Margo. She’s empty now, and empty cartons go in the box by the door. But {name} looks at Margo, and then at a bunch of green leaves, drooping sadly by the sink. “Dad,” says {name} slowly, “those leaves need a drink. Can we keep this one?”',
  '{name} washes Margo until she squeaks. Dad snips off her pointy top, the bit with the writing on, and {name} fills her up with cool water. In go the leaves, stalks first, so that they can drink. Soon they stop drooping and stand up tall and curly. From the front, it looks exactly like a head of wild green hair. “Oh, Mustard will never believe this,” says Margo. And because leaves like these stay fresh in the cold, there’s only one place for her to go.',
  'Click! The light comes on, the door opens, and in comes somebody with a lot of green hair. “Welcome. Mind the pickles,” says Mustard sadly, without looking up. “I ALWAYS mind the pickles!” says Margo. Mustard looks up. His cap pops right off, olive and all. “You came back!” he says. “You’ve been gone for AGES!” “I was gone for one hour,” says Margo. “It was a very long hour,” says Mustard. “I sang.” “You SANG?” And the eggs, who have been practicing, start up all together.',
  '“Mustard,” says Margo that night, “what does YOUR label say?” Nobody has ever asked him that. Slowly, he turns around. “BEST BY…” reads Margo. “Mustard! This date was two years ago!” “Yes,” says Mustard. “I don’t like to talk about it.” “You mean, you got to be the best, and you’ve been the best ever since? For TWO WHOLE YEARS? And you never said?” Mustard opens his cap to explain. He looks at her happy face. He closes it. “Yes,” he says at last, and he stands up a bit straighter. “I suppose I have.”',
];

/** Ages 8-9 challenging. */
const step6: PageTexts = [
  'Click. The light comes on, the fridge door opens, and in comes a brand-new milk carton. “Hello, everyone! I’m Margo! Isn’t it lovely and cold in here?” “It’s a fridge,” says a voice at the back. It is Mustard. He has lived in this fridge longer than anybody. He has seen forty-one milk cartons come and go, and he likes it quiet. “Mind the pickles,” he adds. “They bump into people and then they don’t say sorry.”',
  '“Mustard,” says Margo, “I think there’s writing on top of my head, and I can’t see up there. It’s been bothering me since the shop. What does it say?” Mustard leans over and squints. “It says, BEST BY FRIDAY.” It’s only a note for the people, so they know when to use up the milk while it still tastes nice. Everybody in the fridge knows that. But Margo has only been in the fridge for one minute, and nobody has explained it to her yet.',
  'Margo gasps so hard that she sloshes. “I’m going to be the BEST! By FRIDAY!” “That’s not quite what it…” says Mustard. “But the best at WHAT, Mustard? It doesn’t say! They’ve left it up to me! That’s very trusting of them. And it’s Monday already. That’s only four days!” “Margo,” says Mustard, “what it really means…” Then he looks at her happy face, and his cap goes a bit tight. He’ll tell her tomorrow. “I’ll start with singing!” says Margo.',
  'Click. The fridge door opens and the light comes on. “A spotlight! For me!” cries Margo. “LA LA LAAAAAA!” The eggs pull down their lid. The jelly shakes all over. A grape faints and has to be fanned with some lettuce. Then the door shuts again, rather fast. “Was that the best?” asks Margo in the dark. “It was the loudest,” says Mustard. “Is that the same thing?” “No.” “Is it close?” “No,” says Mustard. He is quiet for a bit. Then he says, “I liked the middle.”',
  'On Tuesday, Margo tries dancing. She twirls to the left, slosh. She twirls to the right, slosh. Then she steps on the butter, and butter is the slipperiest thing in the fridge. Whoosh! She slides past the eggs, past the cheese, all the way along the shelf, and lands in the jelly. Boing. “Was that the best?” asks Margo, from somewhere inside the jelly. “It was the fastest,” says Mustard. “Do it again!” shout the olives, who don’t get out much. Mustard should tell her. He opens his cap. He closes it again. Tomorrow, he thinks.',
  'On Wednesday, Margo tries juggling with the olives, who have been asking all night. She throws one up. She throws two up. She throws all nine up! For one second, it is beautiful, like stars going round. Then all nine come down. Plop in the yogurt. Plop in the soup. Plop on top of Mustard’s cap. “Was that the best?” asks Margo. “It was the most olives,” says Mustard. He leaves his olive where it is. When he thinks nobody is looking, he checks it in the shiny lid of the jam. It looks rather smart. Nobody has given him a hat before.',
  'On Thursday, Margo has run out of ideas, so Mustard gives her one of his own. “Standing still,” he says. “I’ve done it for years. I’ll teach you.” They stand side by side and don’t move at all. One minute. Two minutes. Three whole minutes. Margo is nearly good at it. Then her tummy goes GLUG! She giggles. And then the whole fridge hears a strange, creaky sound, like an old gate. The eggs lift their lid. Is something broken? Should someone call someone? No. It’s Mustard, laughing. Nobody there has ever heard it before, not even the ketchup, and the ketchup has been there since spring.',
  'That night, the fridge is dark and humming, and everyone is asleep except two. “Mustard?” whispers Margo. “Yes?” “It’s Friday tomorrow.” “Yes.” “I’ve tried singing and dancing and olives, and I’m not the best at any of it. I made a list, and it’s quite short. What if they open the door and look at me, and I’m just… milk?” Mustard doesn’t answer right away. He has been putting something off since Monday. It was small on Monday. Now it’s Thursday, and it has got very heavy.',
  '“Margo,” says Mustard, “I have to tell you something. The words don’t mean that YOU have to be the best. They mean that your milk tastes best until Friday, so people know when to use it. Every milk carton says it.” “Every one?” “Every one.” It is very quiet. Even the fridge stops humming to listen. “I should have told you on Monday,” says Mustard. “But you were so happy, and I didn’t want to spoil it. Then it got later, and the later it got, the harder it was to say. That was wrong of me. I’m sorry.”',
  '“So I never had to be the best at anything?” says Margo. “No,” says Mustard. “But listen.” In the dark, the eggs are humming her song in their sleep. The butter is wiggling its corners. “Again!” mumbles an olive. “Before you came, nobody in here talked to each other,” says Mustard. “We all just faced the front and waited. You’ve made a cold place cozy, and you did it in four days, and you weren’t even trying to. I don’t know what you call that. There isn’t a label for it. But I’ve seen forty-one cartons come through that door, and I’m glad about you.”',
  'Click! It’s Friday, and the door opens. There stands {name}, in an apron that is much too long. “Found the milk!” calls {name}. “That’s me,” whispers Margo. “Mustard, that’s me! What do I do?” “Just be milk,” says Mustard. “You’re very good at it. And mind the pickles.” Two hands lift her up, and all the eggs wave, and out she goes, into the warm, bright kitchen. Behind her, she hears a gruff voice say, “Good luck, Margo.” It might have been the ketchup. It wasn’t the ketchup.',
  'The door shuts, and the light goes out. Nobody sings. Nobody slides. It’s very quiet. Mustard used to love the quiet. He used to complain when it stopped. He stands perfectly still, because he’s good at it, but now it only feels like waiting. “La la la,” he says, very softly, to see if it helps. All nine olives turn and look at him. “I was clearing my cap,” says Mustard. “You did the middle bit,” says an olive. “I did not,” says Mustard. They let him have that one. Then, one by one, they roll over and sit next to him.',
  'In the kitchen, {name} and Dad are making an enormous pudding, because all the neighbors are coming to supper. An enormous pudding needs an enormous lot of milk. Glug, glug, glug! In it goes, every last drop, right on time. “Ooh! I feel so light!” says Margo. “Is this what balloons feel like?” She’s empty now, and empty cartons go in the box by the back door. But {name} looks at Margo, and then at a bunch of green leaves, drooping sadly by the sink, and has an idea. “Dad,” says {name} slowly, “those leaves need a drink. Can we keep this one?”',
  '{name} washes Margo until she squeaks. Dad snips off her pointy top, the bit with the writing on, and {name} fills her up with cool water. In go the leaves, stalks first, so that they can drink. Soon they stop drooping and stand up tall and curly. From the front, it looks exactly like a head of wild green hair. “Does it suit me?” asks Margo. The spoon says it does. “Oh, Mustard will never believe this.” And because leaves like these stay fresh in the cold, there is only one place for her to go.',
  'Click! The light comes on, the door opens, and in comes somebody with a great deal of green hair. “Welcome. Mind the pickles,” says Mustard sadly, without looking up. “I ALWAYS mind the pickles!” says Margo. Mustard looks up. His cap pops right off, olive and all. “You came back!” he says. “Cartons don’t come back! You’ve been gone for AGES!” “I was gone for one hour,” says Margo. “It was a very long hour,” says Mustard. “I sang.” “You SANG? Which bit?” “The middle.” And the eggs, who have been practicing, start up all together.',
  '“Mustard,” says Margo that night, “what does YOUR label say?” Nobody has ever asked him that. Slowly, he turns around. “BEST BY…” reads Margo. “Mustard! This date was two years ago!” “Yes,” says Mustard. “I don’t like to talk about it.” “You mean, you got to be the best, and you’ve been the best ever since? For TWO WHOLE YEARS? And you never SAID?” Mustard opens his cap to explain what labels mean. They both know what labels mean. Margo is grinning at him. So he closes it. “Yes,” he says at last, and he stands up a bit straighter. “I suppose I have.” Good night, Margo. Good night, Mustard. Good night, {name}. Mind the pickles.',
];

export default {
  id: 'best-by-friday',
  title: 'Best by Friday',
  mood: 'daytime',
  genre: 'funny',
  voice: 'pals-dialogue',
  touches: ['silly-food', 'opposite-pals'],
  blurb:
    'Margo the milk carton reads “BEST BY FRIDAY” on her own top and thinks she has four days to become the best at something. Mustard, who has been in the fridge for years, tries to explain.',
  lesson: 'You don’t have to be the best at anything to be loved.',
  artStyle:
    'Glowing stained glass: every page is a window of jewel-colored glass pieces held by dark lead lines. Inside the fridge, light pours through from behind each time the door opens, so the colors blaze, and in the dark they go deep blue and violet with small gleams. Margo is a tall milk carton in clear white and sky-blue glass with a pointed top, rosy cheeks and wide, excited arms. Mustard is a squat jar in old gold glass with droopy eyelids and a dented cap. Olives are little green beads, jelly a wobbling ruby dome, and butter a slab of pale yellow. The shapes are simple and round and the faces are clear, funny and easy to read.',
  scenes: [
    'The fridge door opens and light floods in: Margo the milk carton arrives, waving; Mustard stands at the back between the pickles, not impressed.',
    'Margo trying to look at the top of her own head; Mustard leaning over to read the stamp, BEST BY FRIDAY.',
    'Margo with her arms flung wide, eyes sparkling, imagining trophies; Mustard with one finger up, trying to explain.',
    'Margo singing at full volume in the beam of the fridge light like a spotlight; eggs hiding, jelly shaking.',
    'Margo sliding along the shelf on the butter, past the eggs and the cheese, straight into the wobbling jelly.',
    'Nine green olives in the air and Margo underneath, juggling; one already in the yogurt, one on Mustard’s cap.',
    'Margo and Mustard standing side by side, perfectly still, trying not to laugh; Mustard’s first rusty smile.',
    'The dark fridge at night, all deep blue. Everyone asleep but Margo and Mustard, whispering.',
    'Mustard and Margo close together; he points gently at the words on her top and explains, looking sorry.',
    'The sleeping fridge, full of small joys: eggs humming, butter wiggling its feet, an olive smiling; Margo looking around in wonder.',
    'The door opens on a bright kitchen: {name} in an apron that is much too long, reaching for Margo; Mustard waves her off.',
    'Mustard alone on the shelf in the dark beside an empty milk-carton-shaped space.',
    '{name} and Dad at a big bowl, pouring all of Margo’s milk in; Margo tipped up and laughing; a droopy bunch of herbs in the sink.',
    'Margo washed and shining, her top snipped open, with a tall head of curly green herbs like hair; {name} proud.',
    'The fridge door opens again: Margo is back with her green hair; Mustard’s cap pops right off with joy; olives leaping.',
    'Margo reading the old, faded label on Mustard’s back; Mustard standing taller, slowly smiling; the whole fridge clapping.',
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
      ask: '{name}, what should Margo sing about: cheese or the moon?',
      options: [
        {
          icon: '🧀',
          label: 'Cheese',
          line: 'Margo makes up a song about cheese. It has nineteen verses.',
        },
        {
          icon: '🌙',
          label: 'The moon',
          line: 'Margo makes up a song about the moon. It has nineteen verses.',
        },
      ],
    },
    {
      afterPage: 13,
      ask: 'What should {name} wash Margo with: a sponge or a brush?',
      options: [
        {
          icon: '🧽',
          label: 'A sponge',
          line: '{name} gets a soft, bubbly sponge. “That tickles!” says Margo.',
        },
        {
          icon: '🪥',
          label: 'A brush',
          line: '{name} gets a soft, bubbly brush. “That tickles!” says Margo.',
        },
      ],
    },
  ],
} satisfies StarterStory;
