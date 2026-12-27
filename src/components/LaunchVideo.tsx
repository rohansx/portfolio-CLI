import React, { useRef, useState } from 'react';
import styles from './Home.module.scss';
import { trackEvent } from '../analytics';
import { LAUNCH_VIDEO_FILE, LAUNCH_VIDEO_POSTER, LAUNCH_POST_URL } from '../data/home';

const MILESTONES = [25, 50, 75];

// The file is only requested once the reader opens it. Umami gets one play,
// each milestone and one complete per page load.
function LaunchVideo() {
  const [open, setOpen] = useState(false);
  const sent = useRef(new Set<string>());

  const trackOnce = (event: string) => {
    if (sent.current.has(event)) return;
    sent.current.add(event);
    trackEvent(event, { video: 'leadecho-launch' });
  };

  const trackProgress = ({ currentTarget: video }: React.SyntheticEvent<HTMLVideoElement>) => {
    const percent = (video.currentTime / video.duration) * 100;
    MILESTONES.filter((m) => percent >= m).forEach((m) => trackOnce(`video-${m}%`));
  };

  return (
    <details className={styles.watch} onToggle={(e) => setOpen(e.currentTarget.open)}>
      <summary>
        <strong>see my recent launch video of leadecho</strong>
        <span>
          1:28
          <svg viewBox="0 0 24 24" aria-hidden="true">
            {open ? (
              <path d="M6 7.4 7.4 6 12 10.6 16.6 6 18 7.4 13.4 12l4.6 4.6-1.4 1.4-4.6-4.6L7.4 18 6 16.6l4.6-4.6z" />
            ) : (
              <path d="M8 5v14l11-7z" />
            )}
          </svg>
        </span>
      </summary>
      {open && (
        <div className={styles.video}>
          {/* captions are part of the picture */}
          <video
            src={LAUNCH_VIDEO_FILE}
            poster={LAUNCH_VIDEO_POSTER}
            aria-label="leadecho launch video"
            controls
            autoPlay
            playsInline
            onPlay={() => trackOnce('video-play')}
            onTimeUpdate={trackProgress}
            onEnded={() => trackOnce('video-complete')}
          />
          <a href={LAUNCH_POST_URL} target="_blank" rel="noopener noreferrer">
            see the launch post on linkedin
          </a>
        </div>
      )}
    </details>
  );
}

export default LaunchVideo;
