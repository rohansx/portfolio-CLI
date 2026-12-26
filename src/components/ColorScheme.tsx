import React, { useState } from 'react';

type Scheme = 'light' | 'dark';

const currentScheme = (): Scheme => {
  const saved = document.documentElement.dataset.theme;
  if (saved === 'light' || saved === 'dark') return saved;
  return window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
};

// Light/dark toggle for the home page and blog. Follows the system until clicked.
function ColorScheme() {
  const [scheme, setScheme] = useState<Scheme>(currentScheme);
  const other: Scheme = scheme === 'dark' ? 'light' : 'dark';

  const toggle = () => {
    document.documentElement.dataset.theme = other;
    try {
      localStorage.setItem('site-theme', other);
    } catch {
      // private mode: the choice just won't survive a reload
    }
    setScheme(other);
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={`switch to ${other} mode`}
      title={`${other} mode`}
      style={{
        background: 'none',
        border: 0,
        padding: 8,
        margin: -8, // bigger target, same layout
        lineHeight: 0,
        color: 'inherit',
        cursor: 'pointer',
      }}
    >
      <svg
        width="16"
        height="16"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        {other === 'light' ? (
          <>
            <circle cx="12" cy="12" r="4" />
            <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
          </>
        ) : (
          <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />
        )}
      </svg>
    </button>
  );
}

export default ColorScheme;
