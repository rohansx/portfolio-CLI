import React from 'react';
import ColorScheme from './ColorScheme';
import SEO from './SEO';
import { pages } from '../data/seo';
import styles from './ResumePage.module.scss';
import { resumeMarkdown } from '../data/resume';

interface ResumePageProps {
  onClose: () => void;
}

// Simple markdown renderer for resume
const renderResumeMarkdown = (markdown: string): React.ReactNode => {
  const lines = markdown.split('\n');
  const elements: React.ReactNode[] = [];
  let currentList: string[] = [];
  let key = 0;

  const flushList = () => {
    if (currentList.length > 0) {
      elements.push(
        <ul key={key++}>
          {currentList.map((item, i) => (
            <li key={i} dangerouslySetInnerHTML={{ __html: parseInline(item) }} />
          ))}
        </ul>
      );
      currentList = [];
    }
  };

  // Parse inline markdown (bold, italic, links)
  const parseInline = (text: string): string => {
    return text
      // Links [text](url)
      .replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2" target="_blank" rel="noopener noreferrer">$1</a>')
      // Bold **text**
      .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
      // Italic *text*
      .replace(/\*([^*]+)\*/g, '<em>$1</em>');
  };

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    const trimmed = line.trim();

    // Skip empty lines
    if (!trimmed) {
      flushList();
      continue;
    }

    // Section headers
    if (trimmed.startsWith('# ') || trimmed.startsWith('## ')) {
      flushList();
      const Tag = trimmed.startsWith('## ') ? 'h2' : 'h1';
      elements.push(
        <Tag key={key++} dangerouslySetInnerHTML={{ __html: parseInline(trimmed.replace(/^#+ /, '')) }} />
      );
      continue;
    }

    // Two-column row: "left || right"
    if (trimmed.includes(' || ')) {
      flushList();
      const [left, right] = trimmed.split(' || ');
      elements.push(
        <div key={key++} className={styles.row}>
          <span dangerouslySetInnerHTML={{ __html: parseInline(left) }} />
          <span dangerouslySetInnerHTML={{ __html: parseInline(right) }} />
        </div>
      );
      continue;
    }

    // List items
    if (trimmed.startsWith('- ')) {
      currentList.push(trimmed.slice(2));
      continue;
    }

    // Regular paragraph
    flushList();
    elements.push(
      <p key={key++} dangerouslySetInnerHTML={{ __html: parseInline(trimmed) }} />
    );
  }

  flushList();
  return elements;
};

const ResumePage: React.FC<ResumePageProps> = ({ onClose }) => {
  const handleDownload = () => {
    window.print();
  };

  return (
    <div className={styles.container}>
      <SEO {...pages['/resume']} />
      <div className={styles.actions}>
        <button onClick={onClose} className={styles.btn}>&larr; home</button>
        <button onClick={handleDownload} className={styles.btn}>download pdf</button>
        <ColorScheme />
      </div>

      <div className={styles.resume}>{renderResumeMarkdown(resumeMarkdown)}</div>
    </div>
  );
};

export default ResumePage;
