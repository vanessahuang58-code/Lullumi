import { useController, useSuspense } from '@data-client/react';

import { getLanguage, languageNames, languages, setLanguage } from '@/language/language';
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
          help={
            language === 'en'
              ? `After each book ${child} says too easy, just right or too hard. The words adjust.`
              : 'Works with books in English for now.'
          }
          checked={settings.autopilot}
          disabled={language !== 'en'}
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
      </Group>
    </>
  );
}
