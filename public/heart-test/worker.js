// Test only: Heart (Kokoro 82M, Apache 2.0) saying any words on this device.
// eslint-disable-next-line import/no-unresolved
import * as ort from 'https://cdn.jsdelivr.net/npm/onnxruntime-web@1.31.1/dist/ort.wasm.min.mjs';

ort.env.wasm.wasmPaths = 'https://cdn.jsdelivr.net/npm/onnxruntime-web@1.31.1/dist/';
ort.env.wasm.numThreads = self.crossOriginIsolated ? 4 : 1;
const hub = 'https://huggingface.co/onnx-community/Kokoro-82M-v1.0-ONNX/resolve/main/';

/** Fetches a file once, then keeps it on the device. */
async function kept(url, onPart) {
  const store = await caches.open('heart-test').catch(() => undefined);
  const saved = await store?.match(url).catch(() => undefined);
  if (saved) return saved.arrayBuffer();
  const answer = await fetch(url);
  if (!answer.ok) throw new Error(`${answer.status} for ${url}`);
  const all = Number(answer.headers.get('content-length')) || 92_361_116;
  const parts = [];
  let got = 0;
  const reader = answer.body.getReader();
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    parts.push(value);
    onPart?.((got += value.length) / all);
  }
  const blob = new Blob(parts);
  await store?.put(url, new Response(blob)).catch(() => undefined);
  return blob.arrayBuffer();
}

// prettier-ignore
const ids = {" ":16,"!":5,"\"":11,"(":12,")":13,",":3,".":4,":":2,";":1,"?":6,"A":24,"I":25,"O":31,"Q":33,"T":36,"W":39,"Y":41,"b":44,"d":46,"f":48,"h":50,"i":51,"j":52,"k":53,"l":54,"m":55,"n":56,"p":58,"s":61,"t":62,"u":63,"v":64,"w":65,"z":68,"æ":72,"ð":81,"ŋ":112,"ɐ":70,"ɑ":69,"ɔ":76,"ə":83,"ɛ":86,"ɜ":87,"ɡ":92,"ɪ":102,"ɹ":123,"ɾ":125,"ʃ":131,"ʊ":135,"ʌ":138,"ʒ":147,"ʔ":148,"ʤ":82,"ʧ":133,"ˈ":156,"ˌ":157,"ː":158,"θ":119,"ᵊ":42,"ᵻ":177,"—":9,"“":14,"”":15,"…":10};

const small = {
  a: 'ɐ',
  an: 'ən',
  and: 'ænd',
  of: 'ʌv',
  to: 'tə',
  i: 'ˈI',
  for: 'fɔɹ',
  is: 'ɪz',
  live: 'lˈɪv',
  lives: 'lˈɪvz',
  named: 'nˈAmd',
};

/** Letters to sounds, for words no list has. The longest spellings come first. */
// prettier-ignore
const spelled = [['tion','ʃən'],['igh','I'],['tch','ʧ'],['eigh','A'],['ch','ʧ'],['sh','ʃ'],['th','θ'],['ph','f'],['wh','w'],['ck','k'],['ng','ŋ'],['qu','kw'],['ee','i'],['ea','i'],['oo','u'],['ai','A'],['ay','A'],['oa','O'],['ow','W'],['ou','W'],['oi','Y'],['oy','Y'],['au','ɔ'],['aw','ɔ'],['ar','ɑɹ'],['or','ɔɹ'],['er','əɹ'],['ir','əɹ'],['ur','əɹ'],['bb','b'],['dd','d'],['ff','f'],['gg','ɡ'],['ll','l'],['mm','m'],['nn','n'],['pp','p'],['rr','ɹ'],['ss','s'],['tt','t'],['zz','z'],['a','æ'],['b','b'],['c','k'],['d','d'],['e','ɛ'],['f','f'],['g','ɡ'],['h','h'],['i','ɪ'],['j','ʤ'],['k','k'],['l','l'],['m','m'],['n','n'],['o','ɑ'],['p','p'],['q','k'],['r','ɹ'],['s','s'],['t','t'],['u','ʌ'],['v','v'],['w','w'],['x','ks'],['y','i'],['z','z']];
const vowel = /[AIOWYQæɑɐəɛɪiɔʊuʌ]/;
const long = { a: 'A', e: 'i', i: 'I', o: 'O', u: 'u' };

function guess(word) {
  let out = '';
  for (let at = 0; at < word.length;) {
    const rest = word.slice(at);
    // A silent e makes the vowel before it long, and a last vowel is long too: "zade", "ziko".
    const magic = /^([aeiou])[bcdfgklmnprstvz]e$/.exec(rest) ?? /^([aeio])$/.exec(rest);
    if (rest === 'e' && out && vowel.test(out)) break;
    if (magic && !(rest === 'a')) out += long[magic[1]];
    else if (rest === 'a') out += 'ə';
    const [from, to] = spelled.find(([s]) => rest.startsWith(s)) ?? [rest[0], ''];
    if (!magic) out += to;
    at += from.length;
  }
  const first = out.search(vowel);
  return first < 0 ? out : `${out.slice(0, first)}ˈ${out.slice(first)}`;
}

let words;
function sound(word) {
  const known = (w) => (Object.hasOwn(small, w) ? small[w] : words.get(w));
  const w = word.toLowerCase().replaceAll('’', "'");
  if (known(w)) return known(w);
  const ends = (stem, add) => known(stem) && known(stem) + add(known(stem).at(-1));
  const s = (l) => (/[szʃʒʧʤ]/.test(l) ? 'ᵻz' : /[ptkfθ]/.test(l) ? 's' : 'z');
  const ed = (l) => (/[td]/.test(l) ? 'ᵻd' : /[pkfθsʃʧ]/.test(l) ? 't' : 'd');
  const ing = () => 'ɪŋ';
  const y = () => 'i';
  const er = () => 'əɹ';
  return (
    (/'?s$/.test(w) &&
      (ends(w.replace(/'?s$/, ''), s) ??
        ends(w.replace(/es$/, ''), s) ??
        ends(w.replace(/ies$/, 'y'), s))) ||
    (/ed$/.test(w) &&
      (ends(w.slice(0, -1), ed) ??
        ends(w.slice(0, -2), ed) ??
        ends(w.slice(0, -3), ed) ??
        ends(w.replace(/ied$/, 'y'), ed))) ||
    (/ing$/.test(w) &&
      (ends(w.slice(0, -3), ing) ??
        ends(`${w.slice(0, -3)}e`, ing) ??
        ends(w.slice(0, -4), ing))) ||
    (/y$/.test(w) &&
      (ends(w.slice(0, -1), y) ?? ends(w.slice(0, -2), y) ?? ends(`${w.slice(0, -1)}e`, y))) ||
    (/er$/.test(w) &&
      (ends(w.slice(0, -2), er) ?? ends(w.slice(0, -1), er) ?? ends(w.slice(0, -3), er))) ||
    guess(w)
  );
}

function sounds(text) {
  const found = text.match(/[\p{L}'’]+|[.,!?;:…—“”]|\s+|-/gu) ?? [];
  return found
    .map((bit, at) => {
      if (/^(\s+|-)$/.test(bit)) return ' ';
      if (!/\p{L}/u.test(bit)) return bit;
      const next = found.slice(at + 1).find((b) => /\p{L}/u.test(b));
      const open = next && vowel.test(sound(next).replace(/[ˈˌ]/g, '')[0] ?? '');
      if (/^the$/i.test(bit)) return open ? 'ði' : 'ðə';
      return sound(bit);
    })
    .join('');
}

let session;
let voice;
async function ready() {
  const started = performance.now();
  const list = await (await fetch('words.txt')).text();
  words = new Map(list.split('\n').map((line) => line.split('\t')));
  voice = new Float32Array(await kept(`${hub}voices/af_heart.bin`));
  const model = await kept(`${hub}onnx/model_quantized.onnx`, (part) => postMessage({ part }));
  postMessage({ part: 1 });
  session = await ort.InferenceSession.create(new Uint8Array(model), {
    executionProviders: ['wasm'],
  });
  return performance.now() - started;
}

onmessage = async ({ data }) => {
  try {
    if (data.get) return postMessage({ ready: await ready() });
    const lines = data.say.match(/[^.!?…]+[.!?…]*[”"]?/g) ?? [data.say];
    for (const [at, line] of lines.entries()) {
      const said = sounds(line.trim());
      const input = [...said]
        .map((s) => ids[s])
        .filter((id) => id !== undefined)
        .slice(0, 500);
      const started = performance.now();
      const style = voice.slice(input.length * 256, input.length * 256 + 256);
      const result = await session.run({
        input_ids: new ort.Tensor('int64', BigInt64Array.from([0, ...input, 0], BigInt), [
          1,
          input.length + 2,
        ]),
        style: new ort.Tensor('float32', style, [1, 256]),
        speed: new ort.Tensor('float32', [0.84], [1]),
      });
      const wave = Object.values(result)[0].data;
      postMessage({ wave, took: performance.now() - started, said, last: at === lines.length - 1 });
    }
  } catch (error) {
    postMessage({ error: String(error?.message ?? error) });
  }
};
