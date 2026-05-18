import Navbar from './components/Navbar.jsx';
import Hero from './components/Hero.jsx';
import Services from './components/Services.jsx';
import WhyChooseUs from './components/WhyChooseUs.jsx';
import ProductGrid from './components/ProductGrid.jsx';
import Gallery from './components/Gallery.jsx';
import About from './components/About.jsx';
import Testimonials from './components/Testimonials.jsx';
import HowItWorks from './components/HowItWorks.jsx';
import ContactBooking from './components/ContactBooking.jsx';
import Footer from './components/Footer.jsx';
import WhatsAppButton from './components/WhatsAppButton.jsx';

export default function App() {
  return (
    <div className="min-h-screen bg-cream text-charcoal">
      <Navbar />
      <main>
        <Hero />
        <About />
        <WhyChooseUs />
        <Services />
        <ProductGrid />
        <Gallery />
        <Testimonials />
        <HowItWorks />
        <ContactBooking />
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
}
