import { useController, useSuspense } from '@data-client/react';
import { a11yState, Input, Pressable, Text } from '@reactive/silk-native';
import { useRef, useState, type ReactNode } from 'react';
import { ScrollView, StyleSheet, useWindowDimensions, View } from 'react-native';

import { useGrownUpQuestion } from '@/family/useGrownUpQuestion';
import { choosePhoto, takePhoto } from '@/photo/photo';
import { storybook } from '@/theme/palette';
import { ReadToMe } from '@/ui/ReadToMe';

import type { AddToyProps } from './AddToy';
import { loadCutter } from './cutter';
import { startCutting, type Cutting, type FoundToy, type Place } from './cutToy';
import { getFavoriteToy, removeFavoriteToy, saveFavoriteToy, type ToyValues } from './toy';
import { ToyPicture } from './ToyInHand';
import { TracePad } from './TracePad';

type Step =
  | { readonly at: 'invite' | 'grownUp' | 'camera' }
  | {
      readonly at: 'color';
      readonly photo: string;
      readonly cutting: Cutting;
    }
  | { readonly at: 'ready'; readonly toy: ToyValues };

/**
 * "Add your own": the child's favorite toy becomes something their character
 * carries. A grown-up okays the camera each time this opens, the child colors over the
 * toy in the photo, and it is cut out and repainted on this device. The photo
 * is only ever held here, so leaving any step throws it away.
 */
export function AddToy({ onAdded, onRemoved, onClose }: AddToyProps) {
  const ctrl = useController();
  const { toy: had } = useSuspense(getFavoriteToy);
  const [step, setStep] = useState<Step>({ at: 'invite' });
  const [busy, setBusy] = useState(false);
  const [problem, setProblem] = useState<string | null>(null);

  /** Runs one thing at a time, saying `sorry` when it fails. */
  const work = async (job: () => Promise<void>, sorry: string) => {
    if (busy) return;
    setBusy(true);
    setProblem(null);
    try {
      await job();
    } catch {
      setProblem(sorry);
    } finally {
      setBusy(false);
    }
  };
  const openWith = (get: () => Promise<string | undefined>) =>
    work(async () => {
      const photo = await get();
      if (!photo) return;
      setStep({ at: 'color', photo, cutting: await startCutting(photo) });
    }, 'That didn’t work. Check the internet, then try again.');

  switch (step.at) {
    case 'invite':
      return (
        <Page
          title={had ? 'Bring a new toy?' : 'Add your own!'}
          says={
            had
              ? 'You can bring one favorite toy at a time. A new one takes this one’s place.'
              : 'Take a picture of your favorite toy, and it can become part of this world!'
          }
          onClose={onClose}
        >
          {had ? (
            <ToyOnShow toy={had} side={150} />
          ) : (
            <Text style={styles.icon} accessible={false}>
              🧸
            </Text>
          )}
          <Big
            label="📷  Yes, take a picture!"
            onPress={() => {
              setStep({ at: 'grownUp' });
              // Fetched while the grown-up reads. If it fails, the photo step asks again.
              loadCutter().catch(() => {});
            }}
          />
          <Quiet label="Not now" onPress={onClose} />
          {had ? (
            <Quiet
              label="Take my toy away"
              onPress={() =>
                work(async () => {
                  await ctrl.fetch(removeFavoriteToy);
                  onRemoved();
                }, 'That didn’t work. Try again.')
              }
            />
          ) : null}
        </Page>
      );
    case 'grownUp':
      return (
        <Page
          title="Get your grown-up!"
          says="A grown-up says yes to the camera."
          onClose={onClose}
        >
          <CameraOk onOk={() => setStep({ at: 'camera' })} />
        </Page>
      );
    case 'camera':
      return (
        <Page
          title="Take the picture"
          says="Put your toy somewhere bright, all by itself."
          problem={problem}
          onClose={onClose}
        >
          <Text style={styles.icon} accessible={false}>
            📷
          </Text>
          <Big
            label={busy ? 'Getting ready…' : 'Open the camera'}
            disabled={busy}
            onPress={() => openWith(takePhoto)}
          />
          <Quiet
            label="Choose a photo we have"
            disabled={busy}
            onPress={() => openWith(choosePhoto)}
          />
        </Page>
      );
    case 'color':
      return (
        <ColorOver
          step={step}
          onToy={(toy) => setStep({ at: 'ready', toy })}
          onAgain={() => setStep({ at: 'camera' })}
          onClose={onClose}
        />
      );
    case 'ready':
      return (
        <Page
          title="Ta-da!"
          says="Your toy is part of this world now!"
          problem={problem}
          onClose={onClose}
        >
          <ToyOnShow toy={step.toy} side={230} />
          <Big
            label="I love it!"
            disabled={busy}
            onPress={() =>
              work(async () => {
                await ctrl.fetch(saveFavoriteToy, step.toy);
                onAdded();
              }, 'Your toy couldn’t be saved. Try again.')
            }
          />
          <Quiet label="Try another picture" onPress={() => setStep({ at: 'camera' })} />
        </Page>
      );
  }
}

/** The middle of the photo, where a toy most often is: the first guess, before any coloring. */
const guess: readonly (readonly Place[])[] = [[[0.5, 0.5]]];

function ColorOver({
  step: { photo, cutting },
  onToy,
  onAgain,
  onClose,
}: {
  readonly step: Extract<Step, { at: 'color' }>;
  readonly onToy: (toy: ToyValues) => void;
  readonly onAgain: () => void;
  readonly onClose: () => void;
}) {
  const { width, height } = useWindowDimensions();
  const [strokes, setStrokes] = useState<readonly (readonly Place[])[]>([]);
  const [found, setFound] = useState<FoundToy | null>(null);
  const [painting, setPainting] = useState(false);
  const [problem, setProblem] = useState<string | null>(null);
  /** The latest search: an earlier one that ends later is out of date. */
  const latest = useRef(0);

  const find = async (next: readonly (readonly Place[])[]) => {
    const turn = ++latest.current;
    setProblem(null);
    try {
      const toy = await cutting.find(next);
      if (turn !== latest.current) return;
      setFound(toy);
      if (!toy) setProblem('I can’t see a toy there yet. Color a bit more of it.');
    } catch {
      if (turn === latest.current) setProblem('That didn’t work. Try again.');
    }
  };
  const { shape } = cutting;
  const w = Math.min(width - 40, 460, Math.max(180, height - 390) / shape);
  return (
    <Page
      title="Color over your toy"
      says="Rub your finger all over your toy, even its arms and ears. The rest goes dark!"
      problem={problem}
      onClose={onClose}
    >
      <TracePad
        photo={photo}
        width={Math.round(w)}
        height={Math.round(w * shape)}
        strokes={strokes}
        veil={found?.veil ?? null}
        onStroke={(stroke) => {
          const next = [...strokes, stroke];
          setStrokes(next);
          void find(next);
        }}
      />
      <View style={styles.row}>
        <Quiet label="✨ Find it for me" onPress={() => find(strokes.length ? strokes : guess)} />
        <Quiet
          label="Start over"
          disabled={!strokes.length && !found}
          onPress={() => {
            latest.current++;
            setStrokes([]);
            setFound(null);
            setProblem(null);
          }}
        />
      </View>
      <Big
        label={painting ? 'Painting your toy…' : 'That’s my toy!'}
        disabled={!found || painting}
        onPress={async () => {
          if (!found) return;
          setPainting(true);
          // Lets the button say so before the painting, which holds the page for a moment.
          await new Promise((done) => setTimeout(done, 50));
          try {
            onToy(found.paint());
          } catch {
            setProblem('That didn’t work. Try again.');
            setPainting(false);
          }
        }}
      />
      <Quiet label="Take another picture" onPress={onAgain} />
    </Page>
  );
}

/** The grown-up reads what happens to the photo, then answers a sum a young child can't. */
function CameraOk({ onOk }: { readonly onOk: () => void }) {
  const { question, answer, setAnswer, wrong, check } = useGrownUpQuestion(onOk);
  return (
    <View style={styles.card}>
      <Text role="label" style={styles.cardTitle}>
        For the grown-up
      </Text>
      <Text role="body" style={styles.cardText}>
        Is it OK to use the camera to take a picture of a toy? The photo stays on this device. We
        cut out the toy, then throw the photo away. Nothing is sent to us or anyone else. Please
        keep people out of the picture.
      </Text>
      <Text role="label" nativeID="camera-sum" style={styles.sum}>
        To say yes: what is {question}?
      </Text>
      <Input
        size="lg"
        value={answer}
        onChangeText={(text) => setAnswer(text.replace(/[^0-9]/g, ''))}
        onSubmitEditing={check}
        inputMode="numeric"
        keyboardType="number-pad"
        maxLength={3}
        accessibilityLabelledBy="camera-sum"
        placeholder="Answer"
      />
      {wrong ? (
        <Text role="bodySm" style={styles.cardText}>
          Not quite. Here’s a new one to try.
        </Text>
      ) : null}
      <Big label="Yes, the camera is OK" disabled={answer === ''} onPress={check} />
    </View>
  );
}

function ToyOnShow({ toy, side }: { readonly toy: ToyValues; readonly side: number }) {
  const scale = side / Math.max(toy.width, toy.height);
  const [w, h] = [toy.width * scale, toy.height * scale];
  return (
    <View
      accessibilityRole="image"
      accessibilityLabel="Your toy, painted"
      style={{ width: w, height: h }}
    >
      <ToyPicture toy={toy} box={[0, 0, w, h]} />
    </View>
  );
}

function Page({
  title,
  says,
  problem = null,
  onClose,
  children,
}: {
  readonly title: string;
  readonly says: string;
  readonly problem?: string | null;
  readonly onClose: () => void;
  readonly children: ReactNode;
}) {
  return (
    <ScrollView contentContainerStyle={styles.page}>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel="Back to my character"
        onPress={onClose}
        style={({ pressed }) => [styles.close, pressed && styles.pressed]}
      >
        <Text style={styles.closeText} accessible={false}>
          ✕
        </Text>
      </Pressable>
      <View style={styles.ask}>
        <Text role="heading" style={styles.title}>
          {title}
        </Text>
        <ReadToMe size="small" text={`${title} ${says}`} />
      </View>
      <Text role="body" style={styles.says}>
        {says}
      </Text>
      {problem ? (
        <Text role="body" accessibilityLiveRegion="polite" style={styles.problem}>
          {problem}
        </Text>
      ) : null}
      {children}
    </ScrollView>
  );
}

function Big({ label, onPress, disabled = false }: ButtonProps) {
  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      disabled={disabled}
      {...a11yState({ disabled })}
      style={({ pressed }) => [styles.big, disabled && styles.dimmed, pressed && styles.pressed]}
    >
      <Text role="heading" style={styles.bigText}>
        {label}
      </Text>
    </Pressable>
  );
}

function Quiet({ label, onPress, disabled = false }: ButtonProps) {
  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      disabled={disabled}
      {...a11yState({ disabled })}
      style={({ pressed }) => [styles.quiet, disabled && styles.dimmed, pressed && styles.pressed]}
    >
      <Text role="label" style={styles.quietText}>
        {label}
      </Text>
    </Pressable>
  );
}

interface ButtonProps {
  readonly label: string;
  readonly onPress: () => void;
  readonly disabled?: boolean;
}

const styles = StyleSheet.create({
  page: {
    flexGrow: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 14,
    paddingHorizontal: 20,
    paddingTop: 64,
    paddingBottom: 32,
  },
  close: {
    position: 'absolute',
    top: 12,
    right: 12,
    width: 44,
    height: 44,
    borderRadius: 22,
    borderWidth: 1.5,
    borderColor: storybook.glassEdge,
    backgroundColor: storybook.glassCard,
    alignItems: 'center',
    justifyContent: 'center',
  },
  closeText: { color: storybook.onGlass, fontSize: 18, lineHeight: 24 },
  ask: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  title: {
    color: storybook.onGlass,
    fontSize: 28,
    lineHeight: 36,
    textAlign: 'center',
    flexShrink: 1,
  },
  says: {
    color: storybook.onGlass,
    fontSize: 18,
    lineHeight: 26,
    textAlign: 'center',
    maxWidth: 440,
  },
  icon: { fontSize: 84, lineHeight: 104 },
  problem: { color: storybook.gold, textAlign: 'center', maxWidth: 440 },
  row: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center', gap: 10 },
  card: {
    width: '100%',
    maxWidth: 440,
    gap: 12,
    padding: 18,
    borderRadius: 24,
    borderWidth: 1.5,
    borderColor: storybook.edge,
    backgroundColor: storybook.paper,
  },
  cardTitle: { color: storybook.accent, fontWeight: '700' },
  cardText: { color: storybook.ink },
  sum: { color: storybook.ink, fontSize: 18, lineHeight: 26, fontWeight: '700' },
  big: {
    minHeight: 54,
    paddingVertical: 10,
    paddingHorizontal: 26,
    borderRadius: 27,
    borderWidth: 2.5,
    borderColor: storybook.buttonEdge,
    backgroundColor: storybook.button,
    alignItems: 'center',
    justifyContent: 'center',
  },
  bigText: { color: storybook.buttonText, fontSize: 21, lineHeight: 28, textAlign: 'center' },
  quiet: {
    minHeight: 46,
    paddingHorizontal: 18,
    borderRadius: 23,
    borderWidth: 1.5,
    borderColor: storybook.glassEdge,
    backgroundColor: storybook.glassCard,
    alignItems: 'center',
    justifyContent: 'center',
  },
  quietText: { color: storybook.onGlass, fontSize: 16, lineHeight: 22 },
  dimmed: { opacity: 0.5 },
  pressed: { transform: [{ scale: 0.95 }] },
});
