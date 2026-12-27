import React, { useState } from 'react';
import styles from './figures.module.scss';
import Choice from './Choice';

const MODES = ['git alone', 'separated'] as const;

const ROWS = [
  { what: 'files', a: 'own copy', b: 'own copy', clash: false },
  { what: 'port', a: '3000', b: '3000', clash: true, fixed: ['3010', '3020'] },
  { what: 'database', a: 'shop_dev', b: 'shop_dev', clash: true, fixed: ['login', 'checkout'] },
  { what: '.env', a: 'missing', b: 'missing', clash: true, fixed: ['copied', 'copied'] },
  { what: 'node_modules', a: 'missing', b: 'missing', clash: true, fixed: ['shared', 'shared'] },
];

/** Two branches running at once: what git separates and what it doesn't. */
function Branches() {
  const [mode, setMode] = useState<typeof MODES[number]>('git alone');
  const separated = mode === 'separated';
  return (
    <>
      <Choice label="setup" options={MODES} value={mode} onChange={setMode} />
      <table className={styles.sides}>
        <thead>
          <tr>
            <td />
            <th scope="col">feat/login</th>
            <th scope="col">feat/checkout</th>
          </tr>
        </thead>
        <tbody>
          {ROWS.map(({ what, a, b, clash, fixed }) => {
            const [left, right] = separated && fixed ? fixed : [a, b];
            return (
              <tr key={what} data-clash={clash && !separated}>
                <th scope="row">{what}</th>
                <td>{left}</td>
                <td>{right}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </>
  );
}

export default Branches;
