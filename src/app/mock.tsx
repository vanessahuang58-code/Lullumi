import { SilkProvider, Text } from '@reactive/silk-native';
import { useLocalSearchParams } from 'expo-router';
import { View, useWindowDimensions } from 'react-native';
import cloud from '@/assets/mock/cloud.webp';
import crew from '@/assets/mock/crew.webp';
import games from '@/assets/mock/games.webp';
import asleep from '@/assets/mock/asleep.webp';
import library from '@/assets/mock/library.webp';
import make from '@/assets/mock/make.webp';
import night from '@/assets/mock/night.webp';
import shop from '@/assets/mock/shop.webp';
import { MyHero } from '@/avatar/MyHero';
import { crewPictures } from '@/crew/friends';
import { Sky } from '@/dashboard/Sky';
import { places } from '@/dashboard/places';
import { SettingsButton } from '@/modes/MusicButton';
import { themes } from '@/theme/themes';
import { Image } from '@/ui/Image';
import { StarIcon } from '@/ui/StarIcon';
import { Loaded } from '@/ui/Loaded';

const icon = (h: string) => places.find((p) => p.href === h)!.icon;
const all: Record<string, any> = {
  night: { art: night, name: 'Nighttime', glow: '#5aa0ff', emoji: '🌙' },
  day: { art: asleep, name: 'Daytime', glow: '#8d8ac0', emoji: '☀️', dim: true },
  library: { art: library, name: 'Library', glow: '#8f80ff', icon: icon('/library') },
  games: { art: games, name: 'Games', glow: '#38e0c0', icon: icon('/arcade') },
  shop: { art: shop, name: 'Star Shop', glow: '#ffb52e', icon: icon('/shop') },
  make: { art: make, name: 'Make a Story', glow: '#ff6cc8', icon: icon('/make') },
  crew: { art: crew, name: 'Companions', glow: '#c070ff', icon: icon('/crew') },
};
function G({ id, x, y, s, t = -14 }: any) {
  const g = all[id];
  const f = s * 0.155;
  return (
    <View style={{ position: 'absolute', left: x - s / 2, top: y - s / 2, width: s, height: s, alignItems: 'center', justifyContent: 'center' }}>
      <View style={{ position: 'absolute', width: s, height: s, transform: [{ rotate: `${t}deg` }, { scaleY: 0.62 }] }}>
        <Image source={g.art} style={{ width: s, height: s, transform: [{ rotate: `${x % 360}deg` }] }} />
      </View>
      {g.icon ? <Image source={g.icon} style={{ width: f * 1.35, height: f * 1.35 }} /> : <Text style={{ fontSize: f * 1.05, lineHeight: f * 1.4, opacity: g.dim ? 0.45 : 1 }}>{g.emoji}</Text>}
      <Text style={{ fontFamily: 'Fredoka', fontWeight: 600, fontSize: f, lineHeight: f * 1.3, color: g.dim ? '#c9c8ea' : '#fff', whiteSpace: 'nowrap', textAlign: 'center', textShadow: `0 0 4px #1a0c4a, 0 0 9px ${g.glow}, 0 0 20px ${g.glow}, 0 0 38px ${g.glow}`, opacity: g.dim ? 0.8 : 1 } as any}>
        {g.name}
      </Text>
    </View>
  );
}
function Meter({ x, y, w }: any) {
  return (
    <View style={{ position: 'absolute', left: x - w / 2, top: y, width: w, height: 46, borderRadius: 23, borderWidth: 1.5, borderColor: 'rgba(255,214,140,.8)', backgroundImage: 'linear-gradient(180deg, rgba(58,44,130,.9), rgba(30,22,84,.92))', flexDirection: 'row', alignItems: 'center', gap: 10, paddingHorizontal: 14, boxShadow: '0 0 22px rgba(160,120,255,.5)' } as any}>
      <View style={{ flex: 1, height: 14, borderRadius: 7, backgroundColor: 'rgba(255,255,255,.2)' }}>
        <View style={{ width: '70%', height: 14, borderRadius: 7, backgroundImage: 'linear-gradient(90deg,#ffb52e,#ffe9a0)', boxShadow: '0 0 12px #ffb52e' } as any} />
      </View>
      <Text style={{ fontFamily: 'Fredoka', color: '#fff', fontSize: 17 }}>7 of 10</Text>
      <StarIcon size={30} />
    </View>
  );
}
function Pair({ x, foot, h }: any) {
  return (
    <>
      <View style={{ position: 'absolute', left: x - h * 0.75, top: foot - h * 1.02, width: h * 1.5, height: h * 1.15, borderRadius: 999, backgroundImage: 'radial-gradient(closest-side, rgba(255,214,150,.42), rgba(190,120,255,.2) 55%, transparent)' } as any} />
      <View style={{ position: 'absolute', left: x - h * 0.36, top: foot - h }}><MyHero show="whole" size={h} /></View>
      <Image source={crewPictures.luna} contentFit="contain" style={{ position: 'absolute', left: x + h * 0.08, top: foot - h * 0.5, width: h * 0.52, height: h * 0.52 }} />
    </>
  );
}
function Moon({ x, y, w }: any) {
  return <Image source={cloud} contentFit="contain" style={{ position: 'absolute', left: x - w / 2, top: y - w * 0.09, width: w, height: w * 0.42 }} />;
}
export default function Mock() {
  const { v = '1' } = useLocalSearchParams<{ v: string }>();
  const { width: W, height: H } = useWindowDimensions();
  const tall = H > W;
  const c = W / 2;
  const ids = ['library', 'night', 'games', 'shop', 'make', 'crew', 'day'];
  let body;
  if (v === '1') {
    const s = tall ? 158 : 262;
    const spots = tall
      ? [[0.26, 0.22], [0.75, 0.22], [0.19, 0.37], [0.81, 0.37], [0.24, 0.76], [0.76, 0.76], [0.5, 0.9]]
      : ids.map((_, i) => { const a = (-90 + (i + 0.5) * (360 / 7)) * Math.PI / 180; return [0.5 + 0.385 * Math.cos(a), 0.525 + 0.365 * Math.sin(a)]; });
    const o = tall ? ['night', 'day', 'library', 'games', 'make', 'shop', 'crew'] : ['night', 'library', 'games', 'shop', 'make', 'crew', 'day'];
    body = (<>
      {!tall && <View style={{ position: 'absolute', left: W * 0.115, top: H * 0.16, width: W * 0.77, height: H * 0.73, borderRadius: '50%', borderWidth: 2, borderStyle: 'dotted', borderColor: 'rgba(255,225,180,.45)' }} />}
      <Moon x={c + (tall ? 14 : 26)} y={H * (tall ? 0.615 : 0.66)} w={tall ? 250 : 400} />
      <Pair x={c} foot={H * (tall ? 0.665 : 0.735)} h={tall ? 265 : 370} />
      {o.map((id, i) => <G key={id} id={id} x={spots[i]![0]! * W} y={spots[i]![1]! * H} s={s} />)}
      <Meter x={c} y={tall ? 70 : 26} w={tall ? 260 : 360} />
    </>);
  } else if (v === '2') {
    const o = ['library', 'make', 'day', 'night', 'games', 'shop', 'crew'];
    body = (<>
      <View style={{ position: 'absolute', left: c - W * 0.75, top: H * 0.8, width: W * 1.5, height: W * 1.5, borderRadius: 9999, backgroundImage: 'radial-gradient(circle at 50% 2%, #ffe6c4 0, #d79bff 7%, #7f5be6 20%, #3a2a9a 45%, #1b1460 70%)', boxShadow: '0 0 70px rgba(214,160,255,.75)' } as any} />
      <Pair x={c} foot={H * 0.86} h={H * 0.46} />
      {o.map((id, i) => { const a = Math.PI * (1.02 + (i / 6) * 0.96); const big = 1; return <G key={id} id={id} x={c + Math.cos(a) * W * 0.415} y={H * 0.7 + Math.sin(a) * H * 0.505} s={(id === 'night' ? 270 : 240) * big} t={-14 + (i - 3) * 5} />; })}
      <Meter x={c} y={H * 0.905} w={400} />
    </>);
  } else {
    body = (<>
      <Moon x={c + 26} y={H * 0.625} w={420} />
      <Pair x={c} foot={H * 0.7} h={H * 0.5} />
      <G id="day" x={W * 0.185} y={H * 0.4} s={400} />
      <G id="night" x={W * 0.815} y={H * 0.4} s={400} t={14} />
      {['library', 'make', 'games', 'shop', 'crew'].map((id, i) => <G key={id} id={id} x={W * (0.12 + i * 0.19)} y={H * (0.86 - (i === 2 ? 0 : 0) + Math.abs(i - 2) * -0.022)} s={222} />)}
      <Meter x={c} y={26} w={400} />
    </>);
  }
  return (
    <SilkProvider theme={themes.dark}>
      <View style={{ flex: 1, height: H, overflow: 'hidden', backgroundColor: '#0b0e36' }}>
        <Sky />
        <View style={{ position: 'absolute', inset: 0, backgroundColor: 'rgba(12,8,44,.45)' } as any} />
        <Loaded>{body}<View style={{ position: 'absolute', right: 20, top: 24 }}><SettingsButton /></View></Loaded>
      </View>
    </SilkProvider>
  );
}
