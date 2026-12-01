'use client';
// Decorative background video: muted, looping, inline. Plays only while on screen, and never
// for visitors who ask for reduced motion (they see the poster image instead).

import { useEffect, useRef } from 'react';
import { useReducedMotion } from './motion';

export function AmbientVideo({ mp4, webm, poster, className }: { mp4: string; webm?: string; poster: string; className?: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    if (reduce) {
      v.pause();
      return;
    }
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) v.play().catch(() => {});
        else v.pause();
      },
      { threshold: 0.15 },
    );
    io.observe(v);
    return () => io.disconnect();
  }, [reduce]);

  return (
    <video ref={ref} className={className} poster={poster} muted loop playsInline preload="metadata" aria-hidden tabIndex={-1} disablePictureInPicture>
      {webm && <source src={webm} type="video/webm" />}
      <source src={mp4} type="video/mp4" />
    </video>
  );
}
