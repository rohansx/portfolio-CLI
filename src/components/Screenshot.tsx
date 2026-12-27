import { ReactNode, useEffect, useRef } from 'react';
import styles from './Home.module.scss';

interface ScreenshotProps {
  label: string;
  src: string;
  alt: string;
  children: ReactNode; // caption under the picture
}

const OPEN_DELAY = 350; // long enough to pass over a quote without opening it
const CLOSE_DELAY = 150; // time to cross from the quote to the popup

// A "+" link that shows the original in a popup. With a mouse, resting on the
// quote around it opens the same popup until the mouse leaves. Clicking opens it
// as a real modal, where the native dialog handles Escape, focus and the backdrop.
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
    if (dialog.current) dialog.current.open = false;
    dialog.current?.showModal();
  };

  useEffect(() => {
    const popup = dialog.current;
    const quote = popup?.closest('figure');
    if (!popup || !quote) return undefined;

    const later = (open: boolean, delay: number) => {
      window.clearTimeout(timer.current);
      timer.current = window.setTimeout(() => {
        // the attribute, not show(), which would move the keyboard focus
        if (!popup.matches(':modal')) popup.open = open;
      }, delay);
    };
    const onMove = (e: PointerEvent) => {
      // scrolling also sends moves, but with no distance
      const moved = e.movementX !== 0 || e.movementY !== 0;
      if (e.pointerType !== 'mouse' || !moved || dismissed.current) return;
      if (popup.open) window.clearTimeout(timer.current);
      else later(true, OPEN_DELAY);
    };
    const onEnter = () => {
      dismissed.current = false;
    };
    const onLeave = () => later(false, CLOSE_DELAY);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && popup.open && !popup.matches(':modal')) close();
    };

    quote.addEventListener('pointerenter', onEnter);
    quote.addEventListener('pointermove', onMove);
    quote.addEventListener('pointerleave', onLeave);
    document.addEventListener('keydown', onKey);
    return () => {
      window.clearTimeout(timer.current);
      quote.removeEventListener('pointerenter', onEnter);
      quote.removeEventListener('pointermove', onMove);
      quote.removeEventListener('pointerleave', onLeave);
      document.removeEventListener('keydown', onKey);
    };
  }, []);

  return (
    <>
      <button
        type="button"
        className={styles.shotOpen}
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
          {/* lazy: not downloaded until the dialog opens */}
          <img src={src} alt={alt} loading="lazy" />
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
