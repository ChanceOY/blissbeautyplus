import { Clock, Sparkles } from 'lucide-react';
import Card from './Card.jsx';
import Button from './Button.jsx';
import SectionHeader from './SectionHeader.jsx';
import { services } from '../data/services.js';
import { whatsappUrl } from '../utils/whatsapp.js';

export default function Services() {
  return (
    <section id="services" className="bg-cream px-4 py-20 sm:px-6 lg:px-8" aria-labelledby="services-title">
      <div className="mx-auto max-w-7xl">
        <SectionHeader
          id="services-title"
          eyebrow="Services"
          title="Makeup artistry for weddings, events, shoots, and everyday confidence."
          text="Scan the most requested services, then send your preferred date and time on WhatsApp for availability, prep notes, and pricing."
        />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <Card key={service.name} className="group overflow-hidden bg-white">
              <div className="relative overflow-hidden">
                <img
                  src={service.image}
                  alt={service.alt}
                  className="h-56 w-full object-cover transition duration-500 group-hover:scale-105"
                  loading="lazy"
                />
                <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-xs font-bold uppercase tracking-[0.14em] text-rosewood">
                  {service.duration}
                </span>
              </div>
              <div className="p-5">
                <div className="mb-3 flex items-center justify-between gap-3">
                  <h3 className="font-display text-2xl font-bold text-charcoal">{service.name}</h3>
                  <Sparkles size={18} className="shrink-0 text-rosewood" />
                </div>
                <p className="min-h-20 text-sm leading-7 text-charcoal/70">{service.description}</p>
                <div className="my-5 flex items-center justify-between rounded-[8px] border border-charcoal/10 bg-cream px-4 py-3 text-sm font-semibold text-charcoal">
                  <span>{service.price}</span>
                  <span className="flex items-center gap-1 text-charcoal/65">
                    <Clock size={15} /> {service.duration}
                  </span>
                </div>
                <Button
                  href={whatsappUrl(`Hello Bliss Beauty Plus, I would like to book ${service.name}. Preferred date: Preferred time: Occasion: Studio or event location: Please confirm availability, price, and prep details.`)}
                  className="w-full"
                >
                  Book {service.name}
                </Button>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
