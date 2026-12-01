// Simplified scene pictograms for the demo. Development placeholders: replace with licensed
// photographs (see README → Before publishing) — the component API stays the same.
import { BookOpen, Briefcase, Bus, ChefHat, Clapperboard, Coffee, CookingPot, GraduationCap, Mail, Moon, PenLine, Popcorn, Trees, Trophy, Users, type LucideIcon } from 'lucide-react';

import { cx } from '@/components/ui/primitives';

const SCENES: Record<string, { icons: LucideIcon[]; tint: string }> = {
  reading: { icons: [GraduationCap, BookOpen], tint: 'from-sky-100 to-blue-50 dark:from-sky-950 dark:to-blue-950' },
  coffee: { icons: [Coffee], tint: 'from-amber-100 to-orange-50 dark:from-amber-950 dark:to-orange-950' },
  letter: { icons: [PenLine, Mail], tint: 'from-violet-100 to-indigo-50 dark:from-violet-950 dark:to-indigo-950' },
  cinema: { icons: [Clapperboard, Popcorn, Moon], tint: 'from-rose-100 to-pink-50 dark:from-rose-950 dark:to-pink-950' },
  bus: { icons: [Briefcase, Bus], tint: 'from-teal-100 to-emerald-50 dark:from-teal-950 dark:to-emerald-950' },
  football: { icons: [Users, Trophy, Trees], tint: 'from-lime-100 to-green-50 dark:from-lime-950 dark:to-green-950' },
  cooking: { icons: [ChefHat, CookingPot], tint: 'from-orange-100 to-red-50 dark:from-orange-950 dark:to-red-950' },
};

export function Scene({ scene, label, className }: { scene: string; label: string; className?: string }) {
  const s = SCENES[scene] ?? SCENES.reading;
  return (
    <figure className={cx('relative flex aspect-[4/3] flex-col items-center justify-center overflow-hidden rounded-2xl bg-gradient-to-br', s.tint, className)}>
      <div role="img" aria-label={label} className="flex items-end gap-4 text-text/80">
        {s.icons.map((Icon, i) => (
          <Icon key={i} aria-hidden strokeWidth={1.4} className={i === 0 ? 'size-20 sm:size-24' : 'size-12 sm:size-14 opacity-70'} />
        ))}
      </div>
      <figcaption className="absolute inset-x-3 bottom-3 rounded-xl bg-surface/85 px-3 py-2 text-center text-sm font-medium text-text backdrop-blur">{label}</figcaption>
    </figure>
  );
}
