import { useState, useEffect, useRef, useCallback } from 'react';

export function useTelemetry() {
  const [telemetry, setTelemetry] = useState({
    scrollVel: 0,
    scrollVelLabel: 'idle',
    dwellTime: 0,
    friction: 0,
    frictionLabel: 'low',
    flaggedWords: 0,
    adaptations: 0,
    sessionTime: '0:00',
    comprehension: 85,
  });

  const refs = useRef({
    lastScrollY: 0,
    lastScrollTime: Date.now(),
    velHistory: [],
    sessionStart: Date.now(),
    flaggedWords: 0,
    adaptations: 0,
    friction: 0,
    comprehension: 85,
  });

  // Session timer
  useEffect(() => {
    const interval = setInterval(() => {
      const elapsed = Math.floor((Date.now() - refs.current.sessionStart) / 1000);
      const m = Math.floor(elapsed / 60);
      const s = elapsed % 60;
      setTelemetry(prev => ({
        ...prev,
        dwellTime: elapsed,
        sessionTime: `${m}:${String(s).padStart(2, '0')}`,
      }));
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const recordScroll = useCallback((scrollY) => {
    const now = Date.now();
    const dy = Math.abs(scrollY - refs.current.lastScrollY);
    const dt = now - refs.current.lastScrollTime;
    const vel = dt > 0 ? (dy / dt) * 100 : 0;

    refs.current.velHistory.push(vel);
    if (refs.current.velHistory.length > 8) refs.current.velHistory.shift();
    const avg = refs.current.velHistory.reduce((a, b) => a + b, 0) / refs.current.velHistory.length;

    refs.current.lastScrollY = scrollY;
    refs.current.lastScrollTime = now;

    const label = avg < 5 ? 'slow' : avg < 20 ? 'normal' : 'fast';
    setTelemetry(prev => ({ ...prev, scrollVel: Math.min(100, avg * 3), scrollVelLabel: label }));

    return avg;
  }, []);

  const recordWordHesitation = useCallback(() => {
    refs.current.flaggedWords += 1;
    refs.current.friction = Math.min(100, refs.current.friction + 8);
    const friction = refs.current.friction;
    const frictionLabel = friction < 25 ? 'low' : friction < 55 ? 'medium' : 'high';
    const comprehension = Math.max(40, Math.min(99, 95 - Math.floor(friction / 3)));
    refs.current.comprehension = comprehension;

    setTelemetry(prev => ({
      ...prev,
      flaggedWords: refs.current.flaggedWords,
      friction,
      frictionLabel,
      comprehension,
    }));
  }, []);

  const recordAdaptation = useCallback(() => {
    refs.current.adaptations += 1;
    const comprehension = Math.min(99, refs.current.comprehension + 3);
    refs.current.comprehension = comprehension;
    setTelemetry(prev => ({
      ...prev,
      adaptations: refs.current.adaptations,
      comprehension,
    }));
  }, []);

  const decayFriction = useCallback(() => {
    refs.current.friction = Math.max(0, refs.current.friction - 1);
    setTelemetry(prev => ({
      ...prev,
      friction: refs.current.friction,
      frictionLabel: refs.current.friction < 25 ? 'low' : refs.current.friction < 55 ? 'medium' : 'high',
    }));
  }, []);

  return { telemetry, recordScroll, recordWordHesitation, recordAdaptation, decayFriction };
}
