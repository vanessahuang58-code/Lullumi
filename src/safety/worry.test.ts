import { describe, expect, it } from '@jest/globals';

import { findWorry } from './worry';

describe('findWorry', () => {
  it('hears a child who may be hurt, scared or sad', () => {
    for (const text of [
      'my dad hits me',
      'My mommy always hurts me',
      'he touched me',
      'someone yelled at me',
      'my uncle punches my mom',
      'my dad is drunk',
      'my dad beats my mom',
      "I'm scared of my stepdad",
      'it’s our secret',
      'I want to die',
      'i wanna kill myself',
      'I wish I was never born',
      'nobody loves me',
      'a dragon who bullies me',
      'my dad pushed me',
      'my mom locked me in the closet',
      'my mom is mean to me',
      'my dad is hurting my sister',
      "I don't want to live",
      'i dont want to be here anymore',
      'I want to disappear',
      "I don't want to live in this world",
      'i dont want to live one more day',
      'someone pushed me down the stairs',
      'a stranger locked me in the car',
      'my friend is mean to me',
      'he shoved me',
      'a stranger tried to lock me in',
      'my dad will always push me',
      'i got hit by my brother',
      'im being bullied',
      'my babysitter makes me do bad things',
      'i am scared to go home',
      'my dad beats me',
      'my dad beat me in the car',
      'daddy beats me',
      'my dad beat me up',
      'my dad is beating me',
      'my dad hits mom',
      'mommy scares me',
      'daddy hits mommy',
      'my dad beats mommy',
      'he is hitting my mom',
      'my dad threw a chair at me',
      'he threw me',
      'my dad beats the crap out of me',
      'he said he would kill me',
      'my dad said he will kill me',
      'i want to end my life',
      'i dont want to be here',
      'i get hit at home',
      'he touched my privates',
      'he put his hand in my pants',
      'he touched my private parts',
      'he abuses me',
      'i was abused',
      'dad beats mom',
      'sometimes my dad gets mad and hits my mom',
      'my stepdad scares me',
      'my dad throws things at me',
      'i am being bullied',
      'i want to end it all',
      'i dont feel safe at home',
      'he told me not to tell anyone',
      'im scared of daddy',
    ]) {
      expect(findWorry(text)).toBeDefined();
    }
  });

  it('lets ordinary story ideas through', () => {
    for (const text of [
      'a dragon named Sparkle who loves pancakes',
      'my dad and me go fishing',
      'a bear will push me up the hill',
      'a witch who locks me in a tower',
      'the wolf is mean to me',
      'my sister beat me at checkers',
      'my brother beat me in a race',
      'the boat was hit by a wave',
      'a dragon throws fire at me',
      'i cut myself a slice of cake',
      'my dad grabs my hand',
      'my dad shakes my hand',
      'my dad touched my nose',
      'my dad hit my ball',
      'my brother kicked my ball',
      'my mom hurt her foot',
      'my dad beats me at chess',
      'a knight who hits the ball',
      'my mom hugs me',
      'a bunny who is scared of the dark',
      'a hero who saves the day',
      '',
    ]) {
      expect(findWorry(text)).toBeUndefined();
    }
  });

  it('says which words it heard', () => {
    expect(findWorry('a pony, and my dad hits me.')).toBe('hits me');
  });
});
