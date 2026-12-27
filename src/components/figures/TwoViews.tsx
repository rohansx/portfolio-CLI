import React, { useState } from 'react';
import styles from './figures.module.scss';
import Choice from './Choice';

const PLACEHOLDER = 'wdn_placeholder_4f1117b4ba464406';

// Captured from wardn talking to a test server on my laptop. The key is made up.
const REQUESTS = {
  'a normal request': {
    api: 'Bearer demo-real-key-0000',
    back: `200, with the key swapped back to ${PLACEHOLDER}`,
    note: 'the api got the key. the agent never did.',
  },
  'to the wrong server': {
    api: 'nothing. the request never left',
    back: '403 domain_not_allowed',
    note: 'this key may only go to one address.',
  },
  'from another agent': {
    api: `Bearer ${PLACEHOLDER}`,
    back: '200 from my test server, which accepts anything. a real api would refuse it',
    note: 'the placeholder belongs to “writer”, so nothing was swapped in.',
  },
};
type Kind = keyof typeof REQUESTS;

/** One request, seen from both ends. */
function TwoViews() {
  const [kind, setKind] = useState<Kind>('a normal request');
  const { api, back, note } = REQUESTS[kind];
  return (
    <>
      <Choice
        label="request"
        options={Object.keys(REQUESTS) as Kind[]}
        value={kind}
        onChange={setKind}
      />
      <dl className={styles.views} aria-live="polite">
        <div>
          <dt>the agent sends</dt>
          <dd>Bearer {PLACEHOLDER}</dd>
        </div>
        <div>
          <dt>the api receives</dt>
          <dd>{api}</dd>
        </div>
        <div>
          <dt>the agent gets back</dt>
          <dd>{back}</dd>
        </div>
      </dl>
      <p className={styles.result}>{note}</p>
    </>
  );
}

export default TwoViews;
