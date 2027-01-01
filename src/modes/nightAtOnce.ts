import { storageKey } from '@/storage/key';

import { usualHours, usualHoursAt, weekendDays } from './time';

/** On the page's root element when it opened in Night mode. */
export const openedAtNight = 'opened-at-night';

const { nightFrom, dayFrom } = usualHours;

/**
 * Marks a page that opens in Night mode before anything shows, for what can't wait for the app's
 * scripts to say so. It goes by the same saved settings, hours and age as `getModeSettings`.
 */
export const markNight = `(()=>{let modes={},family={};try{modes=JSON.parse(localStorage.getItem(${key('mode-settings')}))||{};family=JSON.parse(localStorage.getItem(${key('family')}))||{}}catch{}
const now=new Date(),time=now.getHours()+now.getMinutes()/60,{birthMonth,birthYear}=family;
const young=birthMonth&&birthYear&&now.getFullYear()-birthYear-(now.getMonth()+1<birthMonth?1:0)<5;
const from=(${JSON.stringify(weekendDays)}.includes(now.getDay())?modes.weekendNightFrom:null)??modes.nightFrom??(young?${usualHoursAt(0).nightFrom}:${nightFrom}),to=modes.dayFrom??${dayFrom};
if(modes.choice==='night'||modes.choice!=='day'&&(time>=from||time<to))document.documentElement.classList.add('${openedAtNight}')})()`;

function key(name: string) {
  return JSON.stringify(storageKey(name));
}
