import { useState, useEffect, useCallback } from 'react';

export function useCountdown(initialSeconds = 7) {
  const [secondsLeft, setSecondsLeft] = useState(initialSeconds);

  useEffect(() => {
    if (secondsLeft <= 0) return;

    const timer = setInterval(() => {
      setSecondsLeft((prev) => prev - 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [secondsLeft > 0]);

  const extend = useCallback(() => {
    setSecondsLeft((prev) => Number(prev) + 30);
  }, []);

  const reset = useCallback(() => {
    setSecondsLeft(initialSeconds);
  }, [initialSeconds]);

  return {
    secondsLeft,
    isFinished: secondsLeft === 0,
    extend,
    reset,
  };
}
