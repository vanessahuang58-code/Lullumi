import type { ReactNode } from 'react';

import dream from '@/assets/crew/cutout/dream.webp';
import lumi from '@/assets/crew/cutout/lumi.webp';
import luna from '@/assets/crew/cutout/luna.webp';
import nova from '@/assets/crew/cutout/nova.webp';
import { mainRoles } from '@/crew/roles';
import { storageKey } from '@/storage/key';
import { brand, sans } from '@/theme/palette';

/** The four main friends, and what each wait tells about them: first one thing, next time another. */
const friends = [
  {
    name: 'Lumi',
    title: mainRoles.lumi,
    picture: lumi,
    lines: [
      'His tail glows brighter when something important is near.',
      'He learned that the best leaders say, “Can you help me?”',
    ],
  },
  {
    name: 'Luna',
    title: mainRoles.luna,
    picture: luna,
    lines: [
      'Small but brave, she makes sure nobody gets left behind.',
      'She knows every goodnight is really a “see you tomorrow.”',
    ],
  },
  {
    name: 'Dream',
    title: mainRoles.dream,
    picture: dream,
    lines: [
      'Far from someone you love? You’re both under the same moon.',
      'So full of joy, one happy hop can reach the moon.',
    ],
  },
  {
    name: 'Nova',
    title: mainRoles.nova,
    picture: nova,
    lines: [
      'She finds the hidden way in, and always lands on her feet.',
      'She doesn’t cuddle often. When she does, it means the world.',
    ],
  },
] as const;

const cards = [0, 1].flatMap((n) =>
  friends.map((friend) => ({ ...friend, line: friend.lines[n] })),
);

/**
 * Picks the friend the next night wait shows, so each one shows somebody else. It also runs as a
 * script of its own in the page (`startNightFriends`), so it can't use anything from around it.
 */
function pick(key: string, count: number) {
  let n = 0;
  try {
    n = (Number(localStorage.getItem(key)) || 0) % count;
    localStorage.setItem(key, String(n + 1));
  } catch {
    // Storage can be switched off (private browsing).
  }
  document.documentElement.dataset.nightFriend = String(n);
}

const key = storageKey('night-friend');

export const pickNightFriend = () => pick(key, cards.length);

/**
 * Notes on the page which pictures have come in whole, so none shows half drawn on slow internet.
 * The page keeps the note, not the picture, so the app's own copy of a friend shows at once. It
 * runs in the page like `pick`, before the app does.
 */
function noteWholePictures() {
  const whole = document.documentElement.dataset;
  document.addEventListener(
    'load',
    (event) => {
      const picture = event.target as Element;
      const card = picture.closest('.night-friend-card');
      if (!card) return;
      const name =
        picture.className === 'night-friend-self' ? card.className.split('-').pop() : 'cloud';
      const noted = whole.wholePictures || '';
      if (!noted.includes(` ${name}`)) whole.wholePictures = `${noted} ${name}`;
    },
    true,
  );
}

/** For every page, before anything shows; one that opens on a book also needs its first friend. */
export const startNightFriends = `(${noteWholePictures})();if(location.pathname.endsWith('/read'))(${pick})(${JSON.stringify(key)},${cards.length})`;

/** A friend on a cloud, under a sky of their own, who they are, and a bar that fills: what Night mode shows in a wait. */
export function NightFriend({
  text,
  sky,
  cloud,
  art,
}: {
  readonly text: string;
  readonly sky: ReactNode;
  readonly cloud: ReactNode;
  readonly art: (source: number, className: string) => ReactNode;
}) {
  return (
    <div className="night-friend">
      {sky}
      {cards.map(({ name, title, picture, line }, n) => (
        <div
          key={n}
          className={`night-friend-card night-friend-${n} night-friend-${name.toLowerCase()}`}
        >
          <i className="night-friend-place" />
          <div className="night-friend-picture">
            {cloud}
            {cloud}
            {cloud}
            {art(picture, 'night-friend-self')}
          </div>
          <b>{name}</b>
          <strong>{title}</strong>
          <p>{line}</p>
        </div>
      ))}
      <div className="night-friend-bar">
        <div>
          <i />
        </div>
        <i />
      </div>
      {/* `Waiting` already says it to screen readers. */}
      <span aria-hidden>{text}</span>
    </div>
  );
}

const notWholeYet = friends
  .map(({ name }) => name.toLowerCase())
  .map(
    (name) => `html:not([data-whole-pictures~="${name}"]) .night-friend-${name} .night-friend-self`,
  )
  .concat(
    'html:not([data-whole-pictures~="cloud"]) .night-friend-picture img:not(.night-friend-self)',
  )
  .join();

const which = cards
  .map((_, n) => `[data-night-friend="${n}"] .night-friend-${n}`)
  .concat('html:not([data-night-friend]) .night-friend-0')
  .join();

export const nightFriendCss = `
.night-friend{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:0 24px;font-size:17px}
.night-friend-card{display:none;flex-direction:column;align-items:center;max-width:440px}
:is(${which}){display:flex}
.night-friend-place{position:absolute;inset:0}
.night-friend-lumi .night-friend-place{background:radial-gradient(90% 16% at 20% 13%,#5fe0b066,transparent),radial-gradient(80% 13% at 75% 21%,#ff9a5a55,transparent),radial-gradient(120% 45% at 50% 105%,#c9622f77,transparent)}
.night-friend-luna .night-friend-place{background:radial-gradient(circle at 16% 12%,#fff 0 3px,transparent 4px),radial-gradient(circle at 34% 7%,#fff 0 3px,transparent 4px),radial-gradient(circle at 52% 13%,#fff 0 4px,transparent 5px),radial-gradient(circle at 70% 8%,#fff 0 3px,transparent 4px),radial-gradient(circle at 86% 15%,#fff 0 3px,transparent 4px),linear-gradient(#17357dbb,#2b62a855)}
.night-friend-dream .night-friend-place{background:radial-gradient(circle at var(--moon,86% 11%),#fff3d6 0 34px,#fff3d655 36px,transparent 130px),linear-gradient(#5a2a7a55,#c25a9a77)}
.night-friend-nova .night-friend-place{background:radial-gradient(ellipse 16px 20px at 14% 13%,#ffd27a 0 70%,transparent),radial-gradient(ellipse 12px 15px at 33% 7%,#ff9d5c 0 70%,transparent),radial-gradient(ellipse 14px 18px at 68% 9%,#ffc46b 0 70%,transparent),radial-gradient(ellipse 18px 22px at 88% 16%,#ff9d5c 0 70%,transparent),radial-gradient(100% 22% at 50% 10%,#ffb45a33,transparent),linear-gradient(#0d2b4faa,#14606877)}
.night-friend-picture,.night-friend b,.night-friend strong,.night-friend p,.night-friend>span{position:relative}
.night-friend-picture{width:min(300px,68vw,36vh);aspect-ratio:1;margin-bottom:26px;display:flex;align-items:flex-end;justify-content:center}
.night-friend-picture::before{content:"";position:absolute;inset:-22%;background:radial-gradient(closest-side,${brand.moonlight}55,transparent)}
.night-friend-picture img{position:absolute;width:62%;bottom:-15%;left:19%;filter:var(--cloud)}
.night-friend-lumi .night-friend-picture{--cloud:brightness(.85) sepia(.35)}
.night-friend-luna .night-friend-picture{--cloud:brightness(.75) hue-rotate(-60deg) saturate(1.4)}
.night-friend-dream .night-friend-picture{--cloud:brightness(.85) saturate(2.6)}
.night-friend-nova .night-friend-picture{--cloud:brightness(.8) sepia(.2) hue-rotate(-20deg)}
.night-friend-picture img:nth-child(1){left:-12%;bottom:-13%}
.night-friend-picture img:nth-child(2){left:50%;bottom:-13%}
.night-friend-picture img:nth-child(3){left:14%;width:72%;bottom:-21%}
.night-friend-picture img:last-child{position:relative;left:0;bottom:4%;width:84%;filter:brightness(.94);animation:night-friend-breathe 5s ease-in-out infinite alternate;transform-origin:50% 100%}
.night-friend-picture img{transition:opacity .4s}
:is(${notWholeYet}){opacity:0}
.night-friend-card b{font-size:46px;line-height:1.15}
.night-friend-card strong{font-size:21px;font-weight:700;opacity:.92}
.night-friend-card p{margin:12px 0 0;min-height:3.1em;font-size:20px;line-height:1.5;text-wrap:balance;text-shadow:0 0 6px ${brand.night},0 0 12px ${brand.night}}
.night-friend-bar{position:relative;width:min(300px,76vw);height:20px;margin:18px 0 12px}
.night-friend-bar>div{position:absolute;inset:0;overflow:hidden;border-radius:10px;background:${brand.night};border:2px solid ${brand.moonlight}88}
.night-friend-bar i{position:absolute;inset:0;font-style:normal;transform:translateX(-50%);animation:night-friend-fill 30s cubic-bezier(.08,.6,.3,1) .5s both}
.night-friend-bar div i{background:linear-gradient(90deg,#f0a94a,#ffe09a)}
.night-friend-bar>i::after{content:"★";position:absolute;right:-17px;top:-8px;font:700 34px/34px ${sans};color:#ffe9a8;text-shadow:0 0 10px #ffc95c}
@media (orientation:landscape) and (min-width:480px){
.night-friend{display:grid;grid-template:1fr repeat(5,auto) 1fr/auto min(520px,42vw);justify-content:center;column-gap:clamp(48px,8vw,120px)}
:is(${which}){display:contents}
.night-friend-dream{--moon:93% 16%}
.night-friend-picture{grid-area:1/1/-1;align-self:center;width:min(600px,38vw,58vh);margin:0}
.night-friend-card b{grid-area:2/2;font-size:clamp(44px,11vh,96px)}
.night-friend-card strong{grid-area:3/2;font-size:clamp(21px,4.4vh,32px)}
.night-friend-card p{grid-area:4/2;font-size:clamp(19px,3.6vh,27px)}
.night-friend-bar{grid-area:5/2;justify-self:center;width:min(400px,100%)}
.night-friend>span{grid-area:6/2;justify-self:center;font-size:clamp(17px,2.6vh,20px)}
}
@keyframes night-friend-fill{from{transform:translateX(-94%)}to{transform:translateX(-8%)}}
@keyframes night-friend-breathe{from{transform:none}to{transform:scale(1.015,1.03)}}
`;
