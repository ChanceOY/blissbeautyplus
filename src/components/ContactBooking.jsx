import { CalendarDays, Clock, Instagram, MapPin, MessageCircle, Phone } from 'lucide-react';
import { useState } from 'react';
import Button from './Button.jsx';
import SectionHeader from './SectionHeader.jsx';
import { services } from '../data/services.js';
import { whatsappUrl } from '../utils/whatsapp.js';
import studioImage from '../assets/images/studio-interior-1.jpg';

const initialForm = {
  name: '',
  phone: '',
  email: '',
  service: 'Bridal Makeup',
  date: '',
  time: '',
  message: '',
};

export default function ContactBooking() {
  const [form, setForm] = useState(initialForm);

  function updateField(event) {
    setForm((current) => ({ ...current, [event.target.name]: event.target.value }));
  }

  function submitBooking(event) {
    event.preventDefault();
    const message = [
      'Hello Bliss Beauty Plus, I would like to make a booking inquiry.',
      `Name: ${form.name}`,
      `Phone/WhatsApp: ${form.phone}`,
      `Email: ${form.email || 'Not provided'}`,
      `Service: ${form.service}`,
      `Preferred date: ${form.date || 'Flexible'}`,
      `Preferred time: ${form.time || 'Flexible'}`,
      `Occasion/location/details: ${form.message || 'Not provided yet'}`,
      'Please confirm availability, pricing, deposit requirements, and appointment prep details.',
    ].join('\n');

    window.open(whatsappUrl(message), '_blank', 'noopener,noreferrer');
  }

  return (
    <section id="contact" className="bg-white px-4 py-20 sm:px-6 lg:px-8" aria-labelledby="contact-title">
      <div className="mx-auto max-w-7xl">
        <SectionHeader
          id="contact-title"
          eyebrow="Booking & Contact"
          title="Ready for your next glam moment?"
          text="Send your service, date, time, and occasion. Bliss Beauty Plus will follow up on WhatsApp with availability, pricing, and prep guidance."
        />
        <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
          <form onSubmit={submitBooking} className="rounded-[8px] border border-charcoal/10 bg-cream p-5 shadow-soft sm:p-8">
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Name" name="name" value={form.name} onChange={updateField} required />
              <Field label="Phone/WhatsApp number" name="phone" value={form.phone} onChange={updateField} required />
              <Field label="Email" name="email" type="email" value={form.email} onChange={updateField} />
              <label className="grid gap-2 text-sm font-semibold text-charcoal">
                Service interested in
                <select
                  name="service"
                  value={form.service}
                  onChange={updateField}
                  className="min-h-12 rounded-[8px] border border-charcoal/10 bg-white px-4 text-sm outline-none transition focus:border-rosewood focus:ring-4 focus:ring-blush/50"
                >
                  {services.map((service) => (
                    <option key={service.name}>{service.name}</option>
                  ))}
                </select>
              </label>
              <Field label="Preferred date" name="date" type="date" value={form.date} onChange={updateField} />
              <Field label="Preferred time" name="time" type="time" value={form.time} onChange={updateField} />
              <label className="grid gap-2 text-sm font-semibold text-charcoal sm:col-span-2">
                Message
                <textarea
                  name="message"
                  value={form.message}
                  onChange={updateField}
                  rows="5"
                  placeholder="Tell us the occasion, location, number of faces, skin preferences, or product details."
                  className="rounded-[8px] border border-charcoal/10 bg-white px-4 py-3 text-sm outline-none transition focus:border-rosewood focus:ring-4 focus:ring-blush/50"
                />
              </label>
            </div>
            <Button as="button" type="submit" className="mt-6 w-full sm:w-auto">
              <MessageCircle size={18} /> Send Inquiry on WhatsApp
            </Button>
            <p className="mt-4 text-sm leading-6 text-charcoal/60">
              For fastest confirmation, include your event date, preferred start time, and whether you are coming to East Legon or need event-location service.
            </p>
          </form>

          <aside className="grid gap-4">
            <Info icon={Phone} title="Phone / WhatsApp" text="+233 552 394 434" />
            <Info icon={MapPin} title="Studio address" text="13 Mulberry Street, East Legon, Accra" />
            <Info icon={Clock} title="Opening hours" text="Mon-Sat: 9:00 AM - 7:00 PM, Sunday by appointment" />
            <Info icon={Instagram} title="Instagram" text="@blissbeautyplus" href="https://www.instagram.com/blissbeautyplus/" />
            <img
              src={studioImage}
              alt="Bliss Beauty Plus East Legon studio interior"
              className="h-56 w-full rounded-[8px] object-cover shadow-soft"
              loading="lazy"
            />
            <div className="grid min-h-64 place-items-center rounded-[8px] border border-dashed border-cocoa/30 bg-cream p-6 text-center shadow-soft">
              <CalendarDays className="mb-3 text-rosewood" size={32} />
              <p className="font-display text-2xl font-bold text-charcoal">East Legon Studio Map</p>
              <p className="mt-2 max-w-xs text-sm leading-6 text-charcoal/65">
                Replace this map placeholder with the live Google Maps embed for 13 Mulberry Street, East Legon, Accra.
              </p>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}

function Field({ label, name, type = 'text', value, onChange, required = false }) {
  return (
    <label className="grid gap-2 text-sm font-semibold text-charcoal">
      {label}
      <input
        name={name}
        type={type}
        value={value}
        onChange={onChange}
        required={required}
        className="min-h-12 rounded-[8px] border border-charcoal/10 bg-white px-4 text-sm outline-none transition focus:border-rosewood focus:ring-4 focus:ring-blush/50"
      />
    </label>
  );
}

function Info({ icon: Icon, title, text, href }) {
  const content = (
    <div className="flex gap-4 rounded-[8px] bg-white p-5 shadow-soft transition hover:-translate-y-0.5">
      <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-petal text-rosewood">
        <Icon size={19} />
      </span>
      <span>
        <span className="block text-sm font-bold uppercase tracking-[0.16em] text-rosewood">{title}</span>
        <span className="mt-1 block text-sm leading-6 text-charcoal/75">{text}</span>
      </span>
    </div>
  );

  return href ? (
    <a href={href} target="_blank" rel="noreferrer">
      {content}
    </a>
  ) : (
    content
  );
}
