import { CalendarCheck, Clock3, Home, MessageCircle } from 'lucide-react';
import Button from './Button.jsx';
import SectionHeader from './SectionHeader.jsx';
import { whatsappUrl } from '../utils/whatsapp.js';

const steps = [
  ['01', 'Choose your service', 'Select bridal, soft glam, full glam, event makeup, a class, or a consultation.', CalendarCheck],
  ['02', 'Send your preferred date/time', 'Share your occasion, date, time, location, and how many faces need glam.', Clock3],
  ['03', 'Get confirmed on WhatsApp', 'We reply with availability, next steps, studio details, and any prep notes.', MessageCircle],
  ['04', 'Visit the studio or prepare for your event', 'Come to East Legon or get ready for your event with a clear plan in place.', Home],
];

export default function HowItWorks() {
  return (
    <section id="booking" className="bg-cream px-4 py-16 sm:px-6 sm:py-20 lg:px-8" aria-labelledby="booking-process">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-end">
          <SectionHeader
            id="booking-process"
            align="left"
            eyebrow="How it works"
            title="Booking your glam is simple."
            text="A WhatsApp-first process keeps your service, timing, and event details clear before your appointment."
          />
          <div className="mb-10 flex lg:justify-end">
            <Button href={whatsappUrl('Hello Bliss Beauty Plus, I would like to book a makeup appointment. Service: Preferred date: Preferred time: Occasion: Location:')}>
              <MessageCircle size={18} /> Start Booking
            </Button>
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {steps.map(([number, title, text, Icon]) => (
            <article key={title} className="relative rounded-[8px] border border-white/80 bg-white p-6 shadow-soft">
              <span className="absolute right-5 top-5 font-display text-4xl font-bold text-petal">{number}</span>
              <span className="grid h-11 w-11 place-items-center rounded-full bg-petal text-rosewood">
                <Icon size={19} />
              </span>
              <h3 className="mt-6 font-display text-2xl font-bold leading-tight text-charcoal">{title}</h3>
              <p className="mt-3 text-sm leading-7 text-charcoal/70">{text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
