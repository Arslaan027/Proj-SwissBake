// useCountdown.js
import { useState, useEffect } from 'react';

/**
 * Given a future timestamp, calculate remaining time.
 * @param {number} futureTimeMs — target time in ms since epoch
 * @returns {{ total: number, hours: number, minutes: number, seconds: number, isComplete: boolean }}
 */
function calculateTimeLeft(futureTimeMs) {
  const total = futureTimeMs - Date.now();
  const isComplete = total <= 0;

  const totalSec = Math.max(Math.floor(total / 1000), 0);
  const hours   = Math.floor(totalSec / 3600);
  const minutes = Math.floor((totalSec % 3600) / 60);
  const seconds = totalSec % 60;

  return { total, hours, minutes, seconds, isComplete };
}

/**
 * useCountdown hook
 * @param {number} futureTimeMs — future time in ms
 * @param {number} [interval=1000] — update interval in ms
 * @returns {{ total: number, hours: number, minutes: number, seconds: number, isComplete: boolean }}
 */
export function useCountdown(futureTimeMs, interval = 1000) {
  const [timeLeft, setTimeLeft] = useState(() =>
    calculateTimeLeft(futureTimeMs)
  );

  useEffect(() => {
    // initialize
    setTimeLeft(calculateTimeLeft(futureTimeMs));

    const timerId = setInterval(() => {
      setTimeLeft(calculateTimeLeft(futureTimeMs));
    }, interval);

    return () => clearInterval(timerId);
  }, [futureTimeMs, interval]);

  return timeLeft;
}
