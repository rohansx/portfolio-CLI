import React, { useEffect, useState } from 'react';

const clock = new Intl.DateTimeFormat('en-US', {
  timeZone: 'Asia/Kolkata',
  hour: 'numeric',
  minute: '2-digit',
});

const now = (): string => clock.format(new Date()).toLowerCase();

/** The time where i am, so people know if i'm likely to be awake. */
function LocalTime() {
  const [time, setTime] = useState(now);

  useEffect(() => {
    // re-renders only when the minute changes
    const timer = setInterval(() => setTime(now()), 1000);
    return () => clearInterval(timer);
  }, []);

  return <span title="my local time">{time} in india</span>;
}

export default LocalTime;
