import React, { useMemo } from 'react';
import styles from './Blog.module.scss';
import Tweet from './Tweet';
import { figures } from './figures';
import { parsePost } from '../utils/markdown';

interface MarkdownRendererProps {
  content: string;
}

function MarkdownRenderer({ content }: MarkdownRendererProps) {
  const blocks = useMemo(() => parsePost(content), [content]);
  return (
    <div className={styles.prose}>
      {blocks.map((block, i) => {
        if (block.type === 'html') {
          return <div key={i} dangerouslySetInnerHTML={{ __html: block.html }} />;
        }
        if (block.type === 'tweet') return <Tweet key={i} {...block} />;
        const Figure = figures[block.name];
        return (
          <figure key={i} className={styles.figure}>
            {Figure && <Figure />}
            <figcaption>
              {block.caption}
              <span className={styles.unseen}>{block.description}</span>
            </figcaption>
          </figure>
        );
      })}
    </div>
  );
}

export default MarkdownRenderer;
