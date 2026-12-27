import { ReactNode, useEffect, useRef } from 'react';
import styles from './Home.module.scss';

interface ScreenshotProps {
  label: string;
  src: string;
  alt: string;
  children: ReactNode; // caption under the picture
}

const OPEN_DELAY = 100; // passing over a quote doesn't open it
const CLOSE_DELAY = 200; // time to cross from the quote to the popup
const EDGE = 16;
const MIN_SIDE_WIDTH = 380; // narrower than this, the screenshots are hard to read

// In the empty space right of the quote, so it covers nothing. On narrower
// screens: under the quote if there's room, else over it, else as low as fits.
function place(popup: HTMLElement, quote: HTMLElement) {
  const { top, bottom, left, right, width } = quote.getBoundingClientRect();
  const side = document.documentElement.clientWidth - right - 2 * EDGE;
  const beside = side >= MIN_SIDE_WIDTH;
  popup.style.left = `${beside ? right + EDGE : left}px`;
  popup.style.width = `${beside ? Math.min(side, width) : width}px`;

  const height = popup.offsetHeight;
  const lowest = window.innerHeight - height - EDGE;
  const over = top - height;
  let y = bottom <= lowest || over < EDGE ? bottom : over;
  if (beside) y = (top + bottom - height) / 2;
  popup.style.top = `${Math.max(EDGE, Math.min(y, lowest))}px`;
}

// A "+" link that shows the original in a popup. With a mouse, hovering the quote
// around it opens the same popup beside it. Clicking opens it as a real modal,
// where the native dialog handles Escape, focus and the backdrop.
function Screenshot({ label, src, alt, children }: ScreenshotProps) {
  const dialog = useRef<HTMLDialogElement>(null);
  const timer = useRef<number>();
  const dismissed = useRef(false); // closed by hand: stay closed until the mouse comes back

  const close = () => {
    window.clearTimeout(timer.current);
    dismissed.current = true;
    dialog.current?.close();
  };

  const openModal = () => {
    window.clearTimeout(timer.current);
    if (!dialog.current) return;
    dialog.current.open = false;
    dialog.current.removeAttribute('style');
    dialog.current.showModal();
  };

  useEffect(() => {
    const popup = dialog.current;
    const quote = popup?.closest('figure');
    if (!popup || !quote) return undefined;

    const hovering = () => popup.open && !popup.matches(':modal');
    const show = () => {
      // the attribute, not show(), which would move the keyboard focus
      popup.open = true;
      place(popup, quote);
    };
    const hide = () => {
      window.clearTimeout(timer.current);
      timer.current = undefined;
      if (hovering()) popup.open = false;
    };
    const onEnter = () => {
      dismissed.current = false;
      window.clearTimeout(timer.current);
      timer.current = undefined;
    };
    const onMove = (e: PointerEvent) => {
      // scrolling also sends moves, but with no distance
      const moved = e.movementX !== 0 || e.movementY !== 0;
      if (e.pointerType !== 'mouse' || !moved || dismissed.current) return;
      if (!popup.open && !timer.current) timer.current = window.setTimeout(show, OPEN_DELAY);
    };
    const onLeave = () => {
      window.clearTimeout(timer.current);
      timer.current = window.setTimeout(hide, CLOSE_DELAY);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && hovering()) close();
    };

    quote.addEventListener('pointerenter', onEnter);
    quote.addEventListener('pointermove', onMove);
    quote.addEventListener('pointerleave', onLeave);
    document.addEventListener('keydown', onKey);
    window.addEventListener('scroll', hide, { passive: true });
    return () => {
      window.clearTimeout(timer.current);
      quote.removeEventListener('pointerenter', onEnter);
      quote.removeEventListener('pointermove', onMove);
      quote.removeEventListener('pointerleave', onLeave);
      document.removeEventListener('keydown', onKey);
      window.removeEventListener('scroll', hide);
    };
  }, []);

  return (
    <>
      <button
        type="button"
        className={styles.shotOpen}
        aria-label={`${label}: ${alt}`}
        aria-haspopup="dialog"
        onClick={openModal}
      >
        {label} +
      </button>
      <dialog
        ref={dialog}
        className={styles.shot}
        aria-label={alt}
        onClose={() => {
          dismissed.current = true;
        }}
        // the content fills the dialog, so a click on the dialog itself is the backdrop
        onClick={(e) => e.target === e.currentTarget && close()}
      >
        <div>
          {/* small files, loaded with the page so the popup never opens empty */}
          <img src={src} alt={alt} decoding="sync" />
          <p>
            <span>{children}</span>
            <button type="button" onClick={close}>
              close
            </button>
          </p>
        </div>
      </dialog>
    </>
  );
}

export default Screenshot;
