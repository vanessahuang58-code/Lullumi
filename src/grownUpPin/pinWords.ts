import { createContext, useContext } from 'react';

import type { Language } from '@/language/language';

/** What the PIN pad and its pages say, in each book language. */
export interface PinWords {
  readonly type: string;
  readonly notQuite: (triesLeft: number) => string;
  readonly tooMany: (wait: string) => string;
  readonly forgot: string;
  readonly makeTitle: string;
  readonly signInFirst: string;
  readonly logInOrSignUp: string;
  readonly logInAgain: string;
  readonly back: string;
  readonly forgotNoAccounts: string;
  readonly forgotOwner: string;
  readonly forgotSignedIn: (email: string) => string;
  readonly forgotSignedOut: string;
  readonly pick: string;
  readonly pickAbout: string;
  readonly again: string;
  readonly againAbout: string;
  readonly newPin: string;
  readonly newPinAgain: string;
  readonly mismatch: string;
  readonly deleteDigit: string;
  readonly typed: (count: number, of: number) => string;
  readonly confirmTitle: string;
  readonly confirmPassword: (email: string) => string;
  readonly confirmGoogle: (email: string) => string;
  readonly password: string;
  readonly confirm: string;
  readonly google: string;
  readonly notPassword: string;
  readonly seconds: (n: number) => string;
  readonly minutes: (n: number) => string;
}

const stay = 'Your child’s stories stay on this device.';

export const pinWords: Readonly<Record<Language, PinWords>> = {
  en: {
    type: 'Type your grown-up PIN',
    notQuite: (n) => `Not quite. ${n} more ${n === 1 ? 'try' : 'tries'} before a short wait.`,
    tooMany: (wait) => `Too many tries. Try again in ${wait}.`,
    forgot: 'Forgot your PIN?',
    makeTitle: 'Make your grown-up PIN',
    signInFirst:
      'Log in to your free grown-up account, or make one, then pick four numbers that open the grown-up things.',
    logInOrSignUp: 'Log in or sign up',
    logInAgain: 'Log in again',
    back: 'Back',
    forgotNoAccounts: 'Write to support@lullumi.app and we’ll help you pick a new one.',
    forgotOwner: `Log in to the grown-up account that made this PIN, then pick a new one. ${stay}`,
    forgotSignedIn: (email) =>
      `Log in again to your grown-up account (${email}), then pick a new PIN. ${stay}`,
    forgotSignedOut: `Log in to your free grown-up account, or make one, then pick a new PIN. ${stay}`,
    pick: 'Pick your grown-up PIN',
    pickAbout:
      'Four numbers only you know. You’ll type them to open settings, so little hands can’t change them.',
    again: 'Type it once more',
    againAbout: 'Just to be sure you remember it.',
    newPin: 'New PIN',
    newPinAgain: 'New PIN again',
    mismatch: 'Those didn’t match. Let’s start again.',
    deleteDigit: 'Delete the last digit',
    typed: (count, of) => `${count} of ${of} digits typed`,
    confirmTitle: 'First, show it’s you',
    confirmPassword: (email) => `Type the password for ${email}, so only a grown-up picks the PIN.`,
    confirmGoogle: (email) => `Sign in with Google as ${email}, so only a grown-up picks the PIN.`,
    password: 'Your password',
    confirm: 'That’s me',
    google: 'Continue with Google',
    notPassword: 'That didn’t work. Check the password and try again.',
    seconds: (n) => `${n} second${n === 1 ? '' : 's'}`,
    minutes: (n) => `${n} minute${n === 1 ? '' : 's'}`,
  },
  es: {
    type: 'Escribe tu PIN de adulto',
    notQuite: (n) =>
      `No es ese. ${n === 1 ? 'Queda 1 intento' : `Quedan ${n} intentos`} antes de una breve espera.`,
    tooMany: (wait) => `Demasiados intentos. Prueba otra vez en ${wait}.`,
    forgot: '¿Olvidaste tu PIN?',
    makeTitle: 'Crea tu PIN de adulto',
    signInFirst:
      'Entra en tu cuenta gratuita de adulto, o crea una, y luego elige cuatro números que abren las opciones para adultos.',
    logInOrSignUp: 'Entrar o crear cuenta',
    logInAgain: 'Entrar de nuevo',
    back: 'Atrás',
    forgotNoAccounts: 'Escribe a support@lullumi.app y te ayudaremos a elegir uno nuevo.',
    forgotOwner:
      'Entra en la cuenta de adulto con la que se creó este PIN y luego elige uno nuevo. Los cuentos de tu hijo se quedan en este dispositivo.',
    forgotSignedIn: (email) =>
      `Vuelve a entrar en tu cuenta de adulto (${email}) y luego elige un PIN nuevo. Los cuentos de tu hijo se quedan en este dispositivo.`,
    forgotSignedOut:
      'Entra en tu cuenta gratuita de adulto, o crea una, y luego elige un PIN nuevo. Los cuentos de tu hijo se quedan en este dispositivo.',
    pick: 'Elige tu PIN de adulto',
    pickAbout:
      'Cuatro números que solo tú conoces. Los escribirás para abrir los ajustes, así las manitas no pueden cambiarlos.',
    again: 'Escríbelo otra vez',
    againAbout: 'Solo para asegurarnos de que lo recuerdas.',
    newPin: 'PIN nuevo',
    newPinAgain: 'PIN nuevo otra vez',
    mismatch: 'No coinciden. Empecemos de nuevo.',
    deleteDigit: 'Borrar el último número',
    typed: (count, of) => `${count} de ${of} números escritos`,
    confirmTitle: 'Primero, demuestra que eres tú',
    confirmPassword: (email) =>
      `Escribe la contraseña de ${email}, para que solo un adulto elija el PIN.`,
    confirmGoogle: (email) =>
      `Entra con Google como ${email}, para que solo un adulto elija el PIN.`,
    password: 'Tu contraseña',
    confirm: 'Soy yo',
    google: 'Continuar con Google',
    notPassword: 'No funcionó. Revisa la contraseña y prueba otra vez.',
    seconds: (n) => `${n} segundo${n === 1 ? '' : 's'}`,
    minutes: (n) => `${n} minuto${n === 1 ? '' : 's'}`,
  },
  zh: {
    type: '请输入家长密码',
    notQuite: (n) => `不对哦。再错 ${n} 次就要稍等一会儿。`,
    tooMany: (wait) => `试了太多次。请 ${wait}后再试。`,
    forgot: '忘记密码了？',
    makeTitle: '设置家长密码',
    signInFirst: '请先登录你的免费家长账号，或注册一个，然后选四个数字，用来打开家长设置。',
    logInOrSignUp: '登录或注册',
    logInAgain: '重新登录',
    back: '返回',
    forgotNoAccounts: '请写信到 support@lullumi.app，我们会帮你设置新密码。',
    forgotOwner: '请登录设置这个密码的家长账号，然后选一个新密码。孩子的故事会留在这台设备上。',
    forgotSignedIn: (email) =>
      `请重新登录你的家长账号（${email}），然后选一个新密码。孩子的故事会留在这台设备上。`,
    forgotSignedOut:
      '请登录你的免费家长账号，或注册一个，然后选一个新密码。孩子的故事会留在这台设备上。',
    pick: '选一个家长密码',
    pickAbout: '只有你知道的四个数字。打开设置时要输入它，这样小朋友就改不了设置。',
    again: '再输入一次',
    againAbout: '确认一下你记住了。',
    newPin: '新密码',
    newPinAgain: '再输一次新密码',
    mismatch: '两次不一样。我们重新开始吧。',
    deleteDigit: '删除最后一个数字',
    typed: (count, of) => `已输入 ${count}/${of} 个数字`,
    confirmTitle: '先确认是你本人',
    confirmPassword: (email) => `请输入 ${email} 的密码，这样只有家长能设置密码。`,
    confirmGoogle: (email) => `请用 Google 以 ${email} 登录，这样只有家长能设置密码。`,
    password: '你的密码',
    confirm: '是我',
    google: '使用 Google 继续',
    notPassword: '没有成功。请检查密码后再试一次。',
    seconds: (n) => `${n} 秒`,
    minutes: (n) => `${n} 分钟`,
  },
};

/** A wait in words, such as "30 seconds" or "2 minutes". */
export function waitWords(words: PinWords, ms: number): string {
  const seconds = Math.ceil(ms / 1000);
  return seconds < 60 ? words.seconds(seconds) : words.minutes(Math.ceil(seconds / 60));
}

/** The language the PIN pages speak, set by a book in another language. */
export const PinLanguage = createContext<Language>('en');

export const usePinWords = () => pinWords[useContext(PinLanguage)];
