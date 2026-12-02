'use client';
// Small animated pieces used across the site. All respect reduced-motion preferences.
import { animate, motion, useInView, useMotionValue, useScroll, useSpring, useTransform } from 'motion/react';
import { useEffect, useRef, useState, useSyncExternalStore, type ReactNode } from 'react';

/**
 * Reduced-motion preference that is identical on the server and during hydration (false),
 * then follows the visitor's setting. Avoids hydration mismatches that motion's own
 * useReducedMotion causes when the server and the first client render disagree.
 */
const RM_QUERY = '(prefers-reduced-motion: reduce)';
const subscribeRM = (cb: () => void) => {
  const mq = window.matchMedia(RM_QUERY);
  mq.addEventListener('change', cb);
  return () => mq.removeEventListener('change', cb);
};
export function useReducedMotion(): boolean {
  return useSyncExternalStore(subscribeRM, () => window.matchMedia(RM_QUERY).matches, () => false);
}

/** Thin progress bar under the header showing how far the page is scrolled. */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 30, mass: 0.3 });
  return <motion.div aria-hidden style={{ scaleX }} className="fixed inset-x-0 top-0 z-[60] h-[3px] origin-left bg-gradient-to-r from-primary via-accent to-secondary rtl:origin-right" />;
}

/** Counts up to a number when it scrolls into view. Non-numeric values render as is. */
export function CountUp({ value, className }: { value: string; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: '-40px' });
  const reduce = useReducedMotion();
  const match = value.match(/^(\d+)(.*)$/);
  const target = match ? Number(match[1]) : 0;
  const numeric = !!match;
  const count = useMotionValue(0);
  const rounded = useTransform(count, (v) => Math.round(v).toString());
  const [text, setText] = useState(match && !reduce ? '0' : String(target));

  useEffect(() => rounded.on('change', setText), [rounded]);
  useEffect(() => {
    if (!numeric || !inView || reduce) return;
    const controls = animate(count, target, { duration: 1.6, ease: [0.22, 1, 0.36, 1] });
    return () => controls.stop();
  }, [inView, reduce, target, count, numeric]);

  if (!match) return <span className={className}>{value}</span>;
  return (
    <span ref={ref} className={className}>
      {reduce ? target : text}
      {match[2]}
    </span>
  );
}

/** Cycles through words with a vertical slide. */
export function WordCycle({ words, interval = 2200, className }: { words: { text: string; lang: string }[]; interval?: number; className?: string }) {
  const [i, setI] = useState(0);
  const reduce = useReducedMotion();
  useEffect(() => {
    if (reduce) return;
    const id = setInterval(() => setI((n) => (n + 1) % words.length), interval);
    return () => clearInterval(id);
  }, [reduce, interval, words.length]);
  const w = words[i];
  return (
    <span className={`relative inline-flex h-[1.3em] overflow-hidden align-bottom ${className ?? ''}`} aria-live="off">
      <motion.span
        key={w.text}
        lang={w.lang}
        dir={w.lang === 'ar' ? 'rtl' : 'ltr'}
        initial={reduce ? false : { y: '100%', opacity: 0 }}
        animate={{ y: '0%', opacity: 1 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        className="inline-block whitespace-nowrap">
        {w.text}
      </motion.span>
    </span>
  );
}

/** Children appear one after another when the group scrolls into view. */
export function Stagger({ children, className, gap = 0.08 }: { children: ReactNode[]; className?: string; gap?: number }) {
  const reduce = useReducedMotion();
  if (reduce) return <div className={className}>{children}</div>;
  return (
    <motion.div className={className} initial="hidden" whileInView="show" viewport={{ once: true, margin: '-60px' }} variants={{ show: { transition: { staggerChildren: gap } } }}>
      {children.map((c, i) => (
        <motion.div key={i} variants={{ hidden: { opacity: 0, y: 22 }, show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] } } }}>
          {c}
        </motion.div>
      ))}
    </motion.div>
  );
}

/** Follows the pointer with a subtle 3D tilt (desktop only). */
export function Tilt({ children, className, max = 6 }: { children: ReactNode; className?: string; max?: number }) {
  const reduce = useReducedMotion();
  const rx = useSpring(0, { stiffness: 150, damping: 15 });
  const ry = useSpring(0, { stiffness: 150, damping: 15 });
  if (reduce) return <div className={className}>{children}</div>;
  return (
    <motion.div
      className={className}
      style={{ rotateX: rx, rotateY: ry, transformPerspective: 900 }}
      onPointerMove={(e) => {
        if (e.pointerType !== 'mouse') return;
        const r = e.currentTarget.getBoundingClientRect();
        ry.set(((e.clientX - r.left) / r.width - 0.5) * max * 2);
        rx.set(-((e.clientY - r.top) / r.height - 0.5) * max * 2);
      }}
      onPointerLeave={() => {
        rx.set(0);
        ry.set(0);
      }}>
      {children}
    </motion.div>
  );
}

/**
 * Smooth inertial scrolling (Lenis). Off for reduced-motion users and while the mobile menu
 * locks the page. Anchor links keep working and clear the sticky header.
 */
export function SmoothScroll() {
  const reduce = useReducedMotion();
  useEffect(() => {
    if (reduce) return;
    let lenis: { destroy: () => void } | undefined;
    let cancelled = false;
    import('lenis').then(({ default: Lenis }) => {
      if (cancelled) return;
      lenis = new Lenis({ autoRaf: true, anchors: { offset: -88 }, lerp: 0.11, prevent: (node: HTMLElement) => !!node.closest('#mobile-menu') });
    });
    return () => {
      cancelled = true;
      lenis?.destroy();
    };
  }, [reduce]);
  return null;
}

/**
 * Cursor light for cards: one passive listener for the whole page writes the pointer position
 * into --mx / --my on the card under the cursor (read by .card and .glow-card backgrounds).
 */
export function CardSpotlight() {
  useEffect(() => {
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    let frame = 0;
    let last: PointerEvent | null = null;
    const paint = () => {
      frame = 0;
      const e = last;
      if (!e) return;
      const card = (e.target as Element | null)?.closest?.('.card, .glow-card') as HTMLElement | null;
      if (!card) return;
      const r = card.getBoundingClientRect();
      card.style.setProperty('--mx', `${e.clientX - r.left}px`);
      card.style.setProperty('--my', `${e.clientY - r.top}px`);
    };
    const onMove = (e: PointerEvent) => {
      last = e;
      if (!frame) frame = requestAnimationFrame(paint);
    };
    document.addEventListener('pointermove', onMove, { passive: true });
    return () => {
      document.removeEventListener('pointermove', onMove);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);
  return null;
}
