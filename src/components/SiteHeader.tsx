import React, { useEffect, useState } from 'react';
import styles from './Home.module.scss';
import ColorScheme from './ColorScheme';

interface SiteHeaderProps {
  current: 'short' | 'long' | 'writing';
}

/** The bar at the top of the home page and the writing pages. */
function SiteHeader({ current }: SiteHeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const Name = current === 'writing' ? 'p' : 'h1'; // posts have their own heading
  const here = (tab: SiteHeaderProps['current']) => (current === tab ? 'page' : undefined);

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 0);
    update();
    window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, []);

  return (
    <header className={styles.bar} data-line={current !== 'short' && scrolled}>
      <div className={styles.barInner}>
        <Name className={styles.nameHeading}>
          <a href="/#short" className={styles.name}>
            rohan sharma
          </a>
        </Name>
        <nav className={styles.tabs} aria-label="main">
          <a href="/#short" aria-current={here('short')}>
            30 seconds
          </a>
          <a href="/#long" aria-current={here('long')}>
            everything
          </a>
          <a href="/blogs" aria-current={here('writing')}>
            writing
          </a>
          <ColorScheme />
        </nav>
      </div>
    </header>
  );
}

export default SiteHeader;
