import React, { useEffect, useRef, useState } from 'react';
import styles from './Home.module.scss';
import { NoteKind } from '../data/home';

interface NoteProps {
  kind: NoteKind;
  title: string;
  body: string;
  link?: React.ReactNode;
  children: string;
}

const CARD_WIDTH = 320;
const CARD_ROOM = 200; // space a card needs below the phrase before it flips above

// An underlined phrase in a paragraph; hover, focus or tap opens a card beside it.
// The parent paragraph must use styles.prose, which positions the card and dims the text.
function Note({ kind, title, body, link, children }: NoteProps) {
  const [position, setPosition] = useState<React.CSSProperties | null>(null);
  const root = useRef<HTMLSpanElement>(null);
  const trigger = useRef<HTMLSpanElement>(null);
  const open = position !== null;
  const close = () => setPosition(null);

  // pointerY picks the right line when the phrase wraps
  const show = (pointerY?: number) => {
    const paragraph = root.current?.closest('p')?.getBoundingClientRect();
    const lines = Array.from(trigger.current?.getClientRects() ?? []);
    if (!paragraph || lines.length === 0) return;
    const line =
      lines.find((r) => pointerY !== undefined && pointerY >= r.top && pointerY <= r.bottom) ??
      lines[lines.length - 1];
    const left = Math.max(0, Math.min(line.left - paragraph.left, paragraph.width - CARD_WIDTH));
    const fitsBelow = window.innerHeight - line.bottom > CARD_ROOM || line.top < CARD_ROOM;
    setPosition(
      fitsBelow
        ? { left, top: line.bottom - paragraph.top }
        : { left, bottom: paragraph.bottom - line.top }
    );
  };

  useEffect(() => {
    if (!open) return undefined;
    const onPointerDown = (e: PointerEvent) => {
      if (!root.current?.contains(e.target as Node)) close();
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close();
    };
    document.addEventListener('pointerdown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('pointerdown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [open]);

  return (
    <span
      ref={root}
      className={styles[kind]}
      onMouseLeave={close}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) close();
      }}
    >
      {/* a span, not a <button>: buttons can't wrap across lines */}
      <span
        ref={trigger}
        role="button"
        tabIndex={0}
        aria-expanded={open}
        className={styles.note}
        onMouseEnter={(e) => show(e.clientY)}
        onFocus={() => {
          if (!open) show();
        }}
        onClick={(e) => show(e.clientY)}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            show();
          }
        }}
      >
        {children}
      </span>
      {position && (
        <span className={styles.cardSlot} style={{ ...position, width: CARD_WIDTH }}>
          <span className={styles.card} role="status">
            <strong>{title}</strong>
            <span>{body}</span>
            {link}
          </span>
        </span>
      )}
    </span>
  );
}

export default Note;
