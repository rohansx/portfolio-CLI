import { Component, ReactNode, Suspense } from "react";
import { Tweet as TweetEmbed, TweetSkeleton } from "react-tweet";
import styles from "../App/App.module.scss";

interface TweetProps {
  id: string;
  caption?: string;
}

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

/**
 * Extracts tweet ID from a URL if needed
 */
function extractTweetId(idOrUrl: string): string {
  // Check if the id is actually a URL
  const twitterUrlMatch = idOrUrl.match(
    /https?:\/\/(x\.com|twitter\.com)\/[^\/]+\/status\/(\d+)/
  );

  if (twitterUrlMatch && twitterUrlMatch[2]) {
    return twitterUrlMatch[2];
  }

  return idOrUrl;
}

const Tweet: React.FC<TweetProps> = ({ id, caption }) => {
  // Extract ID from URL if needed
  const tweetId = extractTweetId(id);

  return (
    <div className={styles.tweetEmbed}>
      <TweetBoundary
        fallback={
          <p>
            <a
              href={`https://x.com/i/status/${tweetId}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              view this post on x ↗
            </a>
          </p>
        }
      >
        <Suspense
          fallback={
            <div className={styles.tweetSkeleton}>
              <TweetSkeleton />
            </div>
          }
        >
          <TweetEmbed id={tweetId} />
        </Suspense>
      </TweetBoundary>
      {caption && <div className={styles.tweetCaption}>{caption}</div>}
    </div>
  );
};

export default Tweet;
