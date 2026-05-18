export default function SectionHeader({ eyebrow, title, text, align = 'center', id, tone = 'light' }) {
  const dark = tone === 'dark';

  return (
    <div className={`mx-auto mb-10 max-w-3xl ${align === 'center' ? 'text-center' : 'text-left'}`}>
      {eyebrow && (
        <p className={`mb-3 text-xs font-bold uppercase tracking-[0.28em] ${dark ? 'text-champagne' : 'text-rosewood'}`}>{eyebrow}</p>
      )}
      <h2 id={id} className={`font-display text-4xl font-bold leading-tight sm:text-5xl ${dark ? 'text-white' : 'text-charcoal'}`}>{title}</h2>
      {text && <p className={`mt-4 text-base leading-8 sm:text-lg ${dark ? 'text-white/72' : 'text-charcoal/70'}`}>{text}</p>}
    </div>
  );
}
