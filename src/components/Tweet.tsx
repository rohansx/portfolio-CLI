import React, { Component, ReactNode } from 'react';
import { Tweet as TweetEmbed } from 'react-tweet';
import styles from './Blog.module.scss';

// react-tweet throws on tweets whose data it doesn't recognise. Without this,
// one such tweet blanks the whole page.
class TweetBoundary extends Component<
  { fallback: ReactNode; children: ReactNode },
  { failed: boolean }
> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  render() {
    return this.state.failed ? this.props.fallback : this.props.children;
  }
}

interface TweetProps {
  id: string;
  url: string;
  handle: string;
}

/** A post from x. While it loads, or if x won't share it, there's a plain link. */
function Tweet({ id, url, handle }: TweetProps) {
  const link = (
    <p>
      <a href={url} target="_blank" rel="noopener noreferrer">
        see @{handle}’s post on x
      </a>
    </p>
  );
  return (
    <div className={styles.tweet}>
      <TweetBoundary fallback={link}>
        <TweetEmbed id={id} fallback={link} components={{ TweetNotFound: () => link }} />
      </TweetBoundary>
    </div>
  );
}

export default Tweet;
