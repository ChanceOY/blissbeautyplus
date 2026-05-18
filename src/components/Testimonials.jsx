import { Quote } from 'lucide-react';
import Card from './Card.jsx';
import SectionHeader from './SectionHeader.jsx';
import { testimonials } from '../data/testimonials.js';

export default function Testimonials() {
  return (
    <section className="bg-charcoal px-4 py-20 text-white sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionHeader
          tone="dark"
          eyebrow="Client Love"
          title="Confidence you can feel in the room."
          text="Warm words from clients who booked glam, shopped products, and trusted Bliss Beauty Plus for their beauty moments."
        />
        <div className="grid gap-5 md:grid-cols-3">
          {testimonials.map((item) => (
            <Card key={item.name} className="bg-white/10 p-6 text-white shadow-none ring-1 ring-white/15">
              <Quote size={28} className="mb-5 text-champagne" />
              <p className="text-base leading-8 text-white/80">"{item.quote}"</p>
              <div className="mt-6">
                <p className="font-display text-2xl font-bold">{item.name}</p>
                <p className="text-sm text-white/60">{item.detail}</p>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
