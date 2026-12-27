import React, { useEffect, useState } from 'react';
import styles from './Home.module.scss';
import LocalTime from './LocalTime';
import { profileData } from '../data/resume';
import { countVisitor } from '../utils/portfolioApi';

const { contact } = profileData;
const PROFILES = { github: contact.github, x: contact.twitter, linkedin: contact.linkedin };

/** The footer of the home page and the writing pages. */
function SiteFooter() {
  const [visitors, setVisitors] = useState<number | null>(null);

  useEffect(() => {
    countVisitor().then(setVisitors);
  }, []);

  return (
    <footer className={styles.footer}>
      <div className={styles.footerInner}>
        <p className={styles.links}>
          {Object.entries(PROFILES).map(([label, href]) => (
            <a key={label} href={href} target="_blank" rel="noopener noreferrer">
              {label}
            </a>
          ))}
          <a href={`mailto:${contact.email}`}>email</a>
          <a href="/resume" target="_blank" rel="noreferrer">
            resume
          </a>
        </p>
        <p className={styles.footerMeta}>
          <LocalTime />
          {visitors !== null && visitors > 0 && (
            <span title="this month">
              {visitors.toLocaleString()} {visitors === 1 ? 'visitor' : 'visitors'}
            </span>
          )}
        </p>
      </div>
    </footer>
  );
}

export default SiteFooter;
