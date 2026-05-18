import { Instagram } from 'lucide-react';
import { whatsappUrl } from '../utils/whatsapp.js';

const quickLinks = [
  ['Home', '#home'],
  ['About', '#about'],
  ['Services', '#services'],
  ['Shop', '#shop'],
  ['Gallery', '#gallery'],
  ['Booking process', '#booking'],
  ['Contact', '#contact'],
];

export default function Footer() {
  return (
    <footer className="bg-charcoal px-4 py-12 text-white sm:px-6 lg:px-8">
      <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-4">
        <div>
          <p className="font-display text-3xl font-bold">Bliss Beauty Plus</p>
          <p className="mt-3 text-sm leading-7 text-white/65">
            Inspiring Confidence & Enhancing Beauty through makeup artistry, beauty products, and warm WhatsApp-first service in Accra.
          </p>
          <p className="mt-4 text-sm font-semibold text-champagne">13 Mulberry Street, East Legon, Accra</p>
        </div>
        <FooterList title="Quick links" items={quickLinks} />
        <FooterList title="Services" items={['Bridal Makeup', 'Soft Glam', 'Full Glam', 'Makeup Classes'].map((item) => [item, '#services'])} />
        <FooterList title="Shop categories" items={['Face', 'Lips', 'Eyes', 'Tools'].map((item) => [item, '#shop'])} />
      </div>
      <div className="mx-auto mt-10 flex max-w-7xl flex-col gap-4 border-t border-white/10 pt-6 text-sm text-white/60 sm:flex-row sm:items-center sm:justify-between">
        <p>Copyright {new Date().getFullYear()} Bliss Beauty Plus. All rights reserved.</p>
        <div className="flex flex-wrap gap-4">
          <a href={whatsappUrl('Hello Bliss Beauty Plus, I would like to chat about booking a makeup service or ordering beauty products.')} className="hover:text-white">
            +233 552 394 434
          </a>
          <a href="https://www.instagram.com/blissbeautyplus/" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 hover:text-white">
            <Instagram size={16} /> Instagram
          </a>
        </div>
      </div>
    </footer>
  );
}

function FooterList({ title, items }) {
  return (
    <div>
      <p className="mb-4 text-sm font-bold uppercase tracking-[0.2em] text-champagne">{title}</p>
      <ul className="grid gap-3 text-sm text-white/65">
        {items.map(([label, href]) => (
          <li key={`${title}-${label}`}>
            <a href={href} className="transition hover:text-white">
              {label}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
