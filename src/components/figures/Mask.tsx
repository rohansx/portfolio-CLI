import React, { useState } from 'react';
import styles from './figures.module.scss';
import Choice from './Choice';

const MODES = ['as written', 'one label for everyone', 'a name that sticks'] as const;
type Mode = typeof MODES[number];

const LABELS: Record<Mode, Record<string, string>> = {
  'as written': { Dana: 'Dana Reyes', Omar: 'Omar Haddad' },
  'one label for everyone': { Dana: '[PERSON]', Omar: '[PERSON]' },
  'a name that sticks': { Dana: 'PERSON_1', Omar: 'PERSON_2' },
};

const VERDICT: Record<Mode, string> = {
  'as written': 'who asked for the refund? Dana. but now the model knows two customers by name.',
  'one label for everyone': 'who asked for the refund? no idea. the two people became one.',
  'a name that sticks': 'who asked for the refund? PERSON_1, the same person in both documents.',
};

/** Two documents, and three ways to hide the names in them. */
function Mask() {
  const [mode, setMode] = useState<Mode>('as written');
  const name = (who: string) => <mark>{LABELS[mode][who]}</mark>;
  return (
    <>
      <Choice label="how names are hidden" options={MODES} value={mode} onChange={setMode} />
      <div className={styles.pages}>
        <p>
          <small>support ticket</small>
          {name('Dana')} says the kettle arrived cracked and wants the money back.
        </p>
        <p>
          <small>delivery log</small>
          {name('Omar')} signed for parcel 11. {name('Dana')} signed for parcel 12, marked damaged.
        </p>
      </div>
      <p className={styles.result} aria-live="polite">
        {VERDICT[mode]}
      </p>
    </>
  );
}

export default Mask;
