import { Instagram } from 'lucide-react';
import Button from './Button.jsx';
import SectionHeader from './SectionHeader.jsx';
import { galleryItems } from '../data/gallery.js';

export default function Gallery() {
  return (
    <section id="gallery" className="bg-charcoal px-4 py-20 text-white sm:px-6 lg:px-8" aria-labelledby="gallery-title">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-end">
          <SectionHeader
            id="gallery-title"
            align="left"
            tone="dark"
            eyebrow="Portfolio"
            title="A polished portfolio space for real client transformations."
            text="Built to swap in Instagram photos, reels covers, client selfies, bridal mornings, before-and-after transformations, and behind-the-scenes moments."
          />
          <div className="mb-10 flex justify-start lg:justify-end">
            <Button href="https://www.instagram.com/blissbeautyplus/" target="_blank" rel="noreferrer" variant="outline" className="border-white/25 text-white hover:border-white hover:text-white">
              <Instagram size={18} /> View Instagram
            </Button>
          </div>
        </div>

        <div className="masonry">
          {galleryItems.map((item) => (
            <figure key={item.title} className="mb-4 break-inside-avoid overflow-hidden rounded-[8px] bg-white/10 shadow-soft ring-1 ring-white/10">
              {item.video ? (
                <video
                  className={`${item.height} w-full object-cover`}
                  poster={item.poster}
                  muted
                  loop
                  playsInline
                  controls
                  preload="metadata"
                  aria-label={item.alt}
                >
                  <source src={item.video} type="video/mp4" />
                </video>
              ) : (
                <img src={item.image} alt={item.alt} className={`${item.height} w-full object-cover transition duration-500 hover:scale-[1.03]`} loading="lazy" />
              )}
              <figcaption className="flex items-center justify-between gap-3 px-4 py-3 text-sm font-semibold text-white">
                {item.title}
                <span className="text-xs uppercase tracking-[0.18em] text-champagne">{item.video ? 'Video' : 'Portfolio'}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
