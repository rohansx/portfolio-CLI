import React, { useState } from 'react';
import styles from './figures.module.scss';
import Choice from './Choice';

const ANSWERS = ['remind them', 'stay quiet'] as const;

// Scores printed by classifier.Analyze in github.com/rohansx/commitment-engine
const LINES = [
  { line: 'i’ll ship it by friday.', score: '0.88', why: 'a clear promise with a date.' },
  { line: 'i’ll try to ship it by friday.', score: '0.53', why: 'it spots “try to” and gets less sure.' },
  { line: 'we could probably ship it by friday.', score: '0.15', why: 'barely a promise at all.' },
  {
    line: 'i’ll try by friday.',
    score: '0.88',
    why: 'the same score as a firm promise. my rule looks for “try to”, and this line never says “to”.',
  },
];

/** Decide first, then see how my rules scored the same line. */
function Promises() {
  const [picks, setPicks] = useState<Record<string, typeof ANSWERS[number]>>({});
  return (
    <ol className={styles.quiz}>
      {LINES.map(({ line, score, why }) => (
        <li key={line}>
          <q>{line}</q>
          <Choice
            label={line}
            options={ANSWERS}
            value={picks[line]}
            onChange={(value) => setPicks((prev) => ({ ...prev, [line]: value }))}
          />
          <p aria-live="polite">
            {picks[line] && (
              <>
                <strong>my rules: {score} out of 1</strong>. {why}
              </>
            )}
          </p>
        </li>
      ))}
    </ol>
  );
}

export default Promises;
