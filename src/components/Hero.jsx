import { ArrowRight, CalendarHeart, MapPin, ShieldCheck, ShoppingBag, Star } from 'lucide-react';
import Button from './Button.jsx';
import heroImage from '../assets/images/hero-bliss-beauty-plus.jpg';
import heroVideo from '../assets/videos/hero-beauty-video.mp4';

export default function Hero() {
  return (
    <section id="home" className="relative isolate overflow-hidden bg-charcoal" aria-labelledby="hero-title">
      <video
        className="absolute inset-0 h-full w-full object-cover opacity-70"
        poster={heroImage}
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        aria-label="Bliss Beauty Plus makeup artistry video"
      >
        <source src={heroVideo} type="video/mp4" />
      </video>
      <div className="absolute inset-0 bg-gradient-to-br from-charcoal/40 via-charcoal/60 to-espresso/90" />
      <div className="relative mx-auto grid min-h-[calc(100vh-76px)] max-w-7xl content-end px-4 pb-10 pt-28 sm:px-6 lg:px-8 lg:pb-14">
        <div className="max-w-4xl reveal">
          <p className="mb-4 text-xs font-bold uppercase tracking-[0.3em] text-champagne">
            Inspiring Confidence & Enhancing Beauty
          </p>
          <h1 id="hero-title" className="font-display text-5xl font-bold leading-[0.96] text-white sm:text-7xl lg:text-8xl">
            Premium makeup artistry in Accra for every defining moment.
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-white/85 sm:text-xl">
            Book soft glam, bridal glam, photoshoot makeup, classes, and beauty products from Bliss Beauty Plus in East Legon.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button
              href="#contact"
              variant="secondary"
              className="border-white/80 bg-white text-charcoal shadow-glow hover:bg-cream hover:text-charcoal"
            >
              <CalendarHeart size={18} /> Book Your Glam
            </Button>
            <Button href="#shop" variant="outline" className="border-white/40 text-white hover:border-white hover:text-white">
              <ShoppingBag size={18} /> Shop Products
            </Button>
          </div>
          <div className="mt-7 flex flex-wrap gap-x-5 gap-y-2 text-sm font-semibold text-white/80">
            <span className="inline-flex items-center gap-2"><MapPin size={16} className="text-champagne" /> 13 Mulberry Street, East Legon</span>
            <span className="inline-flex items-center gap-2"><Star size={16} className="text-champagne" /> Trusted for bridal, events, and shoots</span>
          </div>
        </div>

        <div className="mt-12 grid gap-3 sm:grid-cols-3 reveal-delay">
          {[
            ['Cruelty-free and vegan options', ShieldCheck],
            ['WhatsApp booking support', CalendarHeart],
            ['East Legon studio access', MapPin],
          ].map(([item, Icon]) => (
            <div key={item} className="rounded-[8px] border border-white/20 bg-white/10 p-4 text-sm font-semibold text-white backdrop-blur">
              <Icon size={17} className="mb-3 text-champagne" />
              <span className="flex items-center justify-between gap-3">
                {item}
                <ArrowRight size={15} className="text-white/50" />
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
