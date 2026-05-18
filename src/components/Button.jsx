export default function Button({
  as = 'a',
  href,
  children,
  variant = 'primary',
  className = '',
  ...props
}) {
  const Component = as;
  const variants = {
    primary: 'bg-charcoal text-white hover:bg-espresso shadow-soft',
    secondary: 'bg-white text-charcoal hover:bg-petal border border-charcoal/10',
    outline: 'border border-charcoal/20 text-charcoal hover:border-rosewood hover:text-rosewood',
  };

  return (
    <Component
      href={href}
      className={`inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition duration-300 hover:-translate-y-0.5 focus:outline-none focus:ring-4 focus:ring-blush/60 ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </Component>
  );
}
