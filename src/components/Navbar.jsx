import { Menu, X } from 'lucide-react';
import { useState } from 'react';
import Button from './Button.jsx';
import { whatsappUrl } from '../utils/whatsapp.js';

const links = [
  ['Home', '#home'],
  ['About', '#about'],
  ['Services', '#services'],
  ['Shop', '#shop'],
  ['Gallery', '#gallery'],
  ['How it works', '#booking'],
  ['Contact', '#contact'],
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-white/70 bg-cream/90 backdrop-blur-xl">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <a href="#home" className="group flex items-center gap-3" aria-label="Bliss Beauty Plus home">
          <span className="grid h-11 w-11 place-items-center rounded-full bg-charcoal font-display text-xl font-bold text-white transition group-hover:bg-rosewood">
            BB
          </span>
          <span>
            <span className="block font-display text-xl font-bold leading-none text-charcoal">Bliss Beauty Plus</span>
            <span className="text-xs font-semibold uppercase tracking-[0.22em] text-rosewood">Accra</span>
          </span>
        </a>

        <div className="hidden items-center gap-7 lg:flex">
          {links.map(([label, href]) => (
            <a key={href} href={href} className="text-sm font-semibold text-charcoal/75 transition hover:text-rosewood">
              {label}
            </a>
          ))}
        </div>

        <div className="hidden items-center gap-3 lg:flex">
          <Button href={whatsappUrl('Hello Bliss Beauty Plus, I would like to chat about your services and products. I am interested in: Preferred date/product: Please share availability and next steps.')} variant="secondary">
            Chat on WhatsApp
          </Button>
        </div>

        <button
          type="button"
          aria-label="Toggle navigation"
          className="grid h-11 w-11 place-items-center rounded-full border border-charcoal/10 bg-white text-charcoal lg:hidden"
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </nav>

      {open && (
        <div className="border-t border-charcoal/10 bg-cream px-4 pb-5 lg:hidden">
          <div className="mx-auto grid max-w-7xl gap-1 py-3">
            {links.map(([label, href]) => (
              <a
                key={href}
                href={href}
                onClick={() => setOpen(false)}
                className="rounded-[8px] px-3 py-3 text-sm font-semibold text-charcoal transition hover:bg-white"
              >
                {label}
              </a>
            ))}
          </div>
          <Button
            href={whatsappUrl('Hello Bliss Beauty Plus, I would like to chat about your services and products. I am interested in: Preferred date/product: Please share availability and next steps.')}
            className="w-full"
          >
            Chat on WhatsApp
          </Button>
        </div>
      )}
    </header>
  );
}
