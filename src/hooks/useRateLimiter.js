import { useState, useEffect, useRef, useCallback } from "react";

// Caps how many submissions can happen inside a rolling time window.
// Pure client-side — good for stopping accidental double-submits and
// casual spam-bots, not a substitute for a server-side limiter if this
// form is ever wired to a real backend.
export function useRateLimiter(maxAttempts = 3, windowMs = 5 * 60 * 1000) {
  const attemptsRef = useRef([]); // timestamps of past submissions
  const [cooldownMs, setCooldownMs] = useState(0);

  useEffect(() => {
    if (cooldownMs <= 0) return undefined;
    const id = setInterval(() => {
      setCooldownMs((prev) => Math.max(0, prev - 1000));
    }, 1000);
    return () => clearInterval(id);
  }, [cooldownMs]);

  const registerAttempt = useCallback(() => {
    const now = Date.now();
    attemptsRef.current = attemptsRef.current.filter(
      (t) => now - t < windowMs
    );

    if (attemptsRef.current.length >= maxAttempts) {
      const oldest = attemptsRef.current[0];
      const wait = windowMs - (now - oldest);
      setCooldownMs(wait);
      return { allowed: false, waitMs: wait };
    }

    attemptsRef.current.push(now);
    return { allowed: true, waitMs: 0 };
  }, [maxAttempts, windowMs]);

  return {
    isBlocked: cooldownMs > 0,
    cooldownSeconds: Math.ceil(cooldownMs / 1000),
    registerAttempt,
  };
}
