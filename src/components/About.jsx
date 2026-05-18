import { Heart, Leaf, MapPin, Sparkles } from 'lucide-react';
import SectionHeader from './SectionHeader.jsx';
import founderImage from '../assets/images/founder-team-1.jpg';
import studioImage from '../assets/images/studio-interior-1.jpg';

const values = [
  ['Cruelty-free', Leaf],
  ['Vegan beauty', Heart],
  ['Professional artistry', Sparkles],
  ['Warm confidence', MapPin],
];

export default function About() {
  return (
    <section id="about" className="bg-cream px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.92fr_1.08fr] lg:items-center">
        <div className="grid gap-4 sm:grid-cols-2">
          <img src={founderImage} alt="Bliss Beauty Plus founder and team" className="h-96 w-full rounded-[8px] object-cover shadow-soft sm:mt-12" loading="lazy" />
          <img src={studioImage} alt="Bliss Beauty Plus studio interior in East Legon" className="h-96 w-full rounded-[8px] object-cover shadow-soft" loading="lazy" />
        </div>
        <div>
          <SectionHeader
            align="left"
            eyebrow="About Bliss"
            title="Beauty that feels personal, polished, and empowering."
            text="Bliss Beauty Plus brings professional makeup artistry and beauty essentials together for clients who want to look refined, radiant, and confidently themselves."
          />
          <p className="text-base leading-8 text-charcoal/72">
            From bridal mornings to event glam and everyday beauty products, the brand is built around care,
            warmth, and elevated service. Our mission is to help customers feel confident, beautiful, and
            empowered through flattering artistry and thoughtfully selected cruelty-free products.
          </p>
          <div className="mt-8 grid gap-3 sm:grid-cols-2">
            {values.map(([label, Icon]) => (
              <div key={label} className="flex items-center gap-3 rounded-[8px] bg-white p-4 shadow-soft">
                <span className="grid h-10 w-10 place-items-center rounded-full bg-petal text-rosewood">
                  <Icon size={18} />
                </span>
                <span className="font-semibold text-charcoal">{label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
