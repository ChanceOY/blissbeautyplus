export default function Card({ children, className = '' }) {
  return (
    <article className={`rounded-[8px] border border-white/70 bg-white/80 shadow-soft backdrop-blur ${className}`}>
      {children}
    </article>
  );
}
