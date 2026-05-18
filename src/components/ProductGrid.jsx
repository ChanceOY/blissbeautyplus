import { ShoppingBag } from 'lucide-react';
import Card from './Card.jsx';
import Button from './Button.jsx';
import SectionHeader from './SectionHeader.jsx';
import { products } from '../data/products.js';
import { whatsappUrl } from '../utils/whatsapp.js';

export default function ProductGrid() {
  return (
    <section id="shop" className="bg-white bg-beauty-radial px-4 py-20 sm:px-6 lg:px-8" aria-labelledby="shop-title">
      <div className="mx-auto max-w-7xl">
        <SectionHeader
          id="shop-title"
          eyebrow="Shop"
          title="Beauty essentials curated for polished, comfortable glam."
          text="Browse the starter catalog and order through WhatsApp with shade, quantity, and pickup or delivery details."
        />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {products.map((product) => (
            <Card key={product.name} className="group overflow-hidden">
              <div className="relative overflow-hidden bg-white">
                <img
                  src={product.image}
                  alt={product.alt}
                  className="h-52 w-full object-cover transition duration-500 group-hover:scale-105"
                  loading="lazy"
                />
                <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-xs font-bold uppercase tracking-[0.14em] text-rosewood">
                  {product.category}
                </span>
              </div>
              <div className="p-5">
                <div className="flex items-start justify-between gap-3">
                  <h3 className="font-display text-2xl font-bold text-charcoal">{product.name}</h3>
                  <p className="text-sm font-bold text-cocoa">{product.price}</p>
                </div>
                <p className="mt-3 min-h-20 text-sm leading-7 text-charcoal/70">{product.description}</p>
                <Button
                  href={whatsappUrl(`Hello Bliss Beauty Plus, I would like to order ${product.name}. Shade/style: Quantity: Pickup or delivery: Please confirm price, availability, and next steps.`)}
                  variant="secondary"
                  className="mt-5 w-full"
                >
                  <ShoppingBag size={17} /> Order on WhatsApp
                </Button>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
