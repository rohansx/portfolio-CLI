import React from 'react';
import styles from './figures.module.scss';

const STEPS = [
  { count: '~22,000', what: 'posts read' },
  { count: '~700', what: 'flagged as leads' },
  { count: '666', what: 'replies drafted' },
  { count: '0', what: 'recorded as sent' },
  { count: '?', what: 'conversations started', unknown: true },
];

/** How far the launch numbers go before they stop. */
export function LeadSteps() {
  return (
    <ol className={styles.steps}>
      {STEPS.map(({ count, what, unknown }) => (
        <li key={what} data-unknown={unknown}>
          <strong>{count}</strong> {what}
        </li>
      ))}
    </ol>
  );
}

const SOURCES = [
  { name: 'reddit', flagged: 603, read: 6800 },
  { name: 'x', flagged: 27, read: 4900 },
];
const WIDTH_PER_PERCENT = 5.5; // leaves room for the label

/** Share of the posts read that were flagged, by source. */
export function LeadRates() {
  return (
    <dl className={styles.bars}>
      {SOURCES.map(({ name, flagged, read }) => {
        const percent = (flagged / read) * 100;
        return (
          <div key={name} title={`${flagged} of about ${read.toLocaleString('en-US')} posts`}>
            <dt>{name}</dt>
            <dd>
              <i style={{ width: `${percent * WIDTH_PER_PERCENT}%` }} />
              <span>
                {percent.toPrecision(2)}% <small>{flagged} of ~{read.toLocaleString('en-US')}</small>
              </span>
            </dd>
          </div>
        );
      })}
    </dl>
  );
}
