// An endless band of everyday phrases in the languages of the PARLANCE roadmap. Decorative.
const PHRASES = [
  { text: 'Bonjour, ça va ?', lang: 'fr' },
  { text: 'Nice to meet you.', lang: 'en' },
  { text: 'مرحبًا، كيف حالك؟', lang: 'ar' },
  { text: '¿Dónde está la estación?', lang: 'es' },
  { text: 'Je voudrais un café, s’il vous plaît.', lang: 'fr' },
  { text: 'Wie spät ist es?', lang: 'de' },
  { text: 'Could you say that again?', lang: 'en' },
  { text: 'Mi piace molto!', lang: 'it' },
  { text: 'Muito obrigado!', lang: 'pt' },
  { text: 'شكرًا جزيلًا', lang: 'ar' },
  { text: 'On se voit demain ?', lang: 'fr' },
  { text: 'What do you think?', lang: 'en' },
];

export function PhraseBand() {
  const items = [...PHRASES, ...PHRASES];
  return (
    <div aria-hidden className="marquee relative overflow-hidden border-y border-border bg-surface py-5 [mask-image:linear-gradient(90deg,transparent,black_8%,black_92%,transparent)]">
      <ul className="marquee-track flex w-max gap-4">
        {items.map((p, i) => (
          <li key={i} lang={p.lang} dir={p.lang === 'ar' ? 'rtl' : 'ltr'} className="flex shrink-0 items-center gap-3 rounded-full border border-border bg-bg px-5 py-2.5 font-display text-sm2 font-semibold text-text">
            <span className="rounded-full bg-primary-soft px-2 py-0.5 text-xs font-bold uppercase text-primary">{p.lang}</span>
            {p.text}
          </li>
        ))}
      </ul>
    </div>
  );
}
