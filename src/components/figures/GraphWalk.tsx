import React, { useState } from 'react';
import styles from './figures.module.scss';
import Choice from './Choice';

const NODES = [
  { name: 'AuthService', x: 60, y: 30 },
  { name: 'SessionStore', x: 60, y: 150 },
  { name: 'Redis', x: 245, y: 30 },
  { name: 'Postgres', x: 245, y: 150 },
  { name: 'ADR-12', x: 400, y: 90 },
];

const EDGES = [
  { from: 0, to: 1, label: 'uses', on: 'both' },
  { from: 1, to: 2, label: 'stored in', on: '10 march' },
  { from: 1, to: 3, label: 'stored in', on: 'today' },
  { from: 4, to: 2, label: 'replaces', on: 'today' },
  { from: 4, to: 3, label: 'chooses', on: 'today' },
];

const DATES = ['10 march', 'today'] as const;
const HOPS = ['1 hop', '2 hops', '3 hops'] as const;
type When = typeof DATES[number];

const neighbours = (when: When, node: number): number[] =>
  EDGES.filter((e) => (e.on === 'both' || e.on === when) && (e.from === node || e.to === node)).map(
    (e) => (e.from === node ? e.to : e.from)
  );

/** The same walk the sql query does: node index -> hops from AuthService. */
function walk(when: When, limit: number): Map<number, number> {
  const step = (found: Map<number, number>, depth: number): Map<number, number> => {
    if (depth > limit) return found;
    const next = Array.from(found.keys())
      .flatMap((node) => neighbours(when, node))
      .filter((node) => !found.has(node));
    return step(new Map([...Array.from(found), ...next.map((n) => [n, depth] as const)]), depth + 1);
  };
  return step(new Map([[0, 0]]), 1);
}

/** Pick a date and a number of hops; see what the query reaches. */
function GraphWalk() {
  const [when, setWhen] = useState<When>('today');
  const [hops, setHops] = useState<typeof HOPS[number]>('2 hops');
  const found = walk(when, parseInt(hops, 10));
  const rows = Array.from(found).map(([node, depth]) => `${NODES[node].name} (${depth})`);

  return (
    <>
      <div className={styles.controls}>
        <Choice label="date" options={DATES} value={when} onChange={setWhen} />
        <Choice label="distance" options={HOPS} value={hops} onChange={setHops} />
      </div>
      <svg className={styles.graph} viewBox="0 0 460 180" aria-hidden="true">
        {EDGES.filter((e) => e.on === 'both' || e.on === when).map((e) => {
          const [a, b] = [NODES[e.from], NODES[e.to]];
          return (
            <g key={`${e.from}-${e.to}`} data-found={found.has(e.from) && found.has(e.to)}>
              <line x1={a.x} y1={a.y} x2={b.x} y2={b.y} />
              <text x={(a.x + b.x) / 2} y={(a.y + b.y) / 2 + 5}>
                {e.label}
              </text>
            </g>
          );
        })}
        {NODES.map(({ name, x, y }, i) => (
          <g key={name} data-found={found.has(i)}>
            <rect x={x - 56} y={y - 16} width="112" height="32" rx="16" />
            <text x={x} y={y + 5}>
              {name}
            </text>
          </g>
        ))}
      </svg>
      <p className={styles.result} aria-live="polite">
        the query returns: <strong>{rows.join(', ')}</strong>
      </p>
    </>
  );
}

export default GraphWalk;
