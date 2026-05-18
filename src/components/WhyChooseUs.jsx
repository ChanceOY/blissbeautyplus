import { Gem, Leaf, MapPin, Sparkles } from 'lucide-react';
import SectionHeader from './SectionHeader.jsx';

const reasons = [
  {
    title: 'Professional artistry',
    text: 'Polished looks for weddings, shoots, classes, and events, shaped around your features and occasion.',
    icon: Sparkles,
  },
  {
    title: 'Premium products',
    text: 'Carefully selected makeup essentials with comfortable wear, flattering finishes, and camera-ready payoff.',
    icon: Gem,
  },
  {
    title: 'Cruelty-free beauty',
    text: 'Beauty choices that feel good on the skin and align with thoughtful cruelty-free and vegan positioning.',
    icon: Leaf,
  },
  {
    title: 'East Legon location',
    text: 'A convenient Accra studio at 13 Mulberry Street, East Legon, with WhatsApp-first booking support.',
    icon: MapPin,
  },
];

export default function WhyChooseUs() {
  return (
    <section className="bg-white px-4 py-16 sm:px-6 sm:py-20 lg:px-8" aria-labelledby="why-clients-choose-us">
      <div className="mx-auto max-w-7xl">
        <SectionHeader
          id="why-clients-choose-us"
          eyebrow="Why clients choose us"
          title="Refined glam with care behind every detail."
          text="Bliss Beauty Plus combines artistry, product knowledge, and a warm Accra studio experience so every booking feels considered from first message to final look."
        />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {reasons.map(({ title, text, icon: Icon }) => (
            <article key={title} className="rounded-[8px] border border-charcoal/10 bg-cream p-6 shadow-soft">
              <span className="grid h-12 w-12 place-items-center rounded-full bg-charcoal text-champagne">
                <Icon size={20} />
              </span>
              <h3 className="mt-5 font-display text-2xl font-bold leading-tight text-charcoal">{title}</h3>
              <p className="mt-3 text-sm leading-7 text-charcoal/70">{text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
