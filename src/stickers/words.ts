import type { Language } from '@/language/language';

import type { Earned } from './stickers';

/** What the sticker page says, in the book's language. */
export interface StickerWords {
  readonly title: string;
  /** Why a finished book gave stickers, or what wins one next time. */
  readonly earned: Readonly<Record<Earned, string>>;
  readonly open: string;
  readonly newSticker: string;
  readonly drag: string;
  readonly friend: (name: string, gold: boolean) => string;
  readonly progress: (count: number) => string;
  readonly star: string;
  readonly goOn: string;
  readonly empty: string;
  readonly move: string;
  readonly before: string;
  readonly after: string;
  readonly inTheMorning: string;
  readonly done: string;
  readonly readItToMe: string;
}

export const stickerWords: Readonly<Record<Language, StickerWords>> = {
  en: {
    title: 'My stickers',
    earned: {
      aloud: 'You read out loud, so you get two stickers! Yay!',
      listened: 'You finished a book, so you get a sticker!',
      tryAloud:
        'You know this book so well! Read a page out loud next time to win stickers with it.',
    },
    open: '⭐ Go to my sticker page',
    newSticker: 'New sticker!',
    drag: 'Drag it anywhere you like.',
    friend: (name, gold) => `${gold ? 'Gold ' : ''}${name} sticker`,
    progress: (count) => `${count} of 10 stickers. Ten stickers make a star.`,
    star: 'Ten stickers make a star!',
    goOn: 'Yay!',
    empty: 'Finish a book to win your first sticker.',
    move: 'Move your stickers around for fun!',
    before: 'Page before',
    after: 'Next page',
    inTheMorning: '⭐ You won a sticker! Put it on your page in the morning.',
    done: 'All done',
    readItToMe: 'Read it to me',
  },
  es: {
    title: 'Mis calcomanías',
    earned: {
      aloud: '¡Leíste en voz alta, así que ganas dos calcomanías! ¡Bravo!',
      listened: '¡Terminaste un libro, así que ganas una calcomanía!',
      tryAloud:
        '¡Ya conoces muy bien este libro! La próxima vez, lee una página en voz alta para ganar calcomanías.',
    },
    open: '⭐ Ir a mi página de calcomanías',
    newSticker: '¡Calcomanía nueva!',
    drag: 'Arrástrala a donde quieras.',
    friend: (name, gold) => `Calcomanía ${gold ? 'dorada ' : ''}de ${name}`,
    progress: (count) => `${count} de 10 calcomanías. Diez calcomanías hacen una estrella.`,
    star: '¡Diez calcomanías hacen una estrella!',
    goOn: '¡Bravo!',
    empty: 'Termina un libro para ganar tu primera calcomanía.',
    move: '¡Mueve tus calcomanías y diviértete!',
    before: 'Página anterior',
    after: 'Página siguiente',
    inTheMorning: '⭐ ¡Ganaste una calcomanía! Ponla en tu página por la mañana.',
    done: 'Listo',
    readItToMe: 'Léemelo',
  },
  zh: {
    title: '我的贴纸',
    earned: {
      aloud: '你大声朗读了，所以得到两张贴纸！太棒了！',
      listened: '你读完了一本书，所以得到一张贴纸！',
      tryAloud: '这本书你已经很熟啦！下次大声读一页，就能得到贴纸。',
    },
    open: '⭐ 去我的贴纸页',
    newSticker: '新贴纸！',
    drag: '拖到你喜欢的地方吧。',
    friend: (name, gold) => `${gold ? '金色的' : ''}${name}贴纸`,
    progress: (count) => `10张贴纸里有${count}张。十张贴纸换一颗星星。`,
    star: '十张贴纸换一颗星星！',
    goOn: '太棒了！',
    empty: '读完一本书，就能得到第一张贴纸。',
    move: '动动你的贴纸，玩一玩吧！',
    before: '上一页',
    after: '下一页',
    inTheMorning: '⭐ 你得到了一张贴纸！明天早上把它贴到页面上吧。',
    done: '好了',
    readItToMe: '读给我听',
  },
};
