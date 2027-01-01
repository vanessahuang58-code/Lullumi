import { useController, useSuspense } from '@data-client/react';

import { getLanguage, languageNames, languages, setLanguage } from '@/language/language';
import { getModeSettings, saveModeSettings, unfinishedBooksChoices } from '@/modes/settings';
import { wordGradeOf } from '@/reader/autopilot';
import {
  bookLookOf,
  bookLooks,
  getReaderSettings,
  saveReaderSettings,
  type ReaderSettingsValues,
} from '@/reader/settings';
import { stretchFor } from '@/stories/starter/reading';
import { useWide } from '@/ui/wide';
import { schoolGradeLabels, schoolGrades, type SchoolGrade } from '@/words/grades';

import { Group, OpenRow, Pick, Row, SwitchRow } from './controls';
import { LookPreview, looks } from './LookPreview';
import { gradeInWords, wordsFor } from './words';

const gradeOptions = schoolGrades.map((grade: SchoolGrade) => ({
  value: grade,
  text: grade === 'pre' ? 'Pre' : grade,
  label: schoolGradeLabels[grade],
}));

/** The child's grade and language, and how books read and look. Each choice saves as it is made. */
export function ChildPreferences() {
  const ctrl = useController();
  const settings = useSuspense(getReaderSettings);
  const { language } = useSuspense(getLanguage);
  const { readByDay, unfinishedBooks } = useSuspense(getModeSettings);
  const wide = useWide();
  const { child } = wordsFor(settings.name);
  const look = bookLookOf(settings);
  const save = (changes: Partial<ReaderSettingsValues>) =>
    void ctrl.fetch(saveReaderSettings, changes);

  return (
    <>
      <Group title={`About ${child}`}>
        <OpenRow label="School grade" value={gradeInWords(settings.grade)}>
          <Pick
            label="School grade"
            options={gradeOptions}
            value={settings.grade}
            onChange={(grade) => save({ grade, words: stretchFor(grade, settings.words) })}
          />
        </OpenRow>
        {/* In all three languages, so a grown-up who reads any of them finds it. */}
        <OpenRow label="Language · Idioma · 语言" value={languageNames[language]}>
          <Pick
            label="Language"
            options={languages.map((each) => ({ value: each, text: languageNames[each] }))}
            value={language}
            onChange={(picked) => void ctrl.fetch(setLanguage, { language: picked })}
          />
        </OpenRow>
      </Group>
      <Group title="Reading">
        <SwitchRow
          label="Autopilot"
          // Books not translated yet stay in English, so it still counts in another language.
          help={`After each ${language === 'en' ? 'book' : 'book in English'} ${child} says too easy, just right or too hard. The words adjust.`}
          checked={settings.autopilot}
          onChange={(autopilot) => save({ autopilot })}
        />
        {settings.autopilot ? null : (
          <Row label="How hard the words are" help="By school grade." under>
            <Pick
              label="How hard the words are"
              options={gradeOptions}
              value={wordGradeOf(settings)}
              onChange={(wordLevel) => save({ wordLevel, feltInARow: 0 })}
            />
          </Row>
        )}
        <Row label="How books look" under>
          <Pick
            label="How books look"
            options={bookLooks.map((each) => ({ value: each, text: looks[each].name }))}
            value={look}
            onChange={(bookLook) => save({ bookLook })}
          />
          {wide ? null : <LookPreview look={look} name={child} />}
        </Row>
        <SwitchRow
          label="Page wait"
          help="5 seconds before a page can turn."
          checked={settings.pageWait}
          onChange={(pageWait) => save({ pageWait })}
        />
        <SwitchRow
          label="Read daytime books aloud"
          help="Bedtime books always are."
          checked={readByDay}
          onChange={(readByDay) => void ctrl.fetch(saveModeSettings, { readByDay })}
        />
        <Row
          label="Unfinished books at a time"
          help={`Then ${child} finishes one before a new one opens. Day and bedtime count apart.`}
          under
        >
          <Pick
            label="Unfinished books at a time"
            options={unfinishedBooksChoices.map((most) => ({
              value: String(most),
              text: most === null ? 'No limit' : String(most),
            }))}
            value={String(unfinishedBooks)}
            onChange={(picked) =>
              void ctrl.fetch(saveModeSettings, {
                unfinishedBooks: picked === 'null' ? null : Number(picked),
              })
            }
          />
        </Row>
      </Group>
    </>
  );
}
