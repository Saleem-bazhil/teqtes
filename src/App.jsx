import Navbar from './components/Navbar';
import Hero from './components/Landingpage';
import Services from './components/Services';
import Products from './components/Product';
import Features from './components/Future';
import HowItWorks from './components/Howitsworks';
import Testimonials from './components/Testimonials';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-surface text-on-surface overflow-x-hidden">
      <Navbar />
      <main>
        <Hero />
        <Services />
        <Products />
        <Features />
        <HowItWorks />
        <Testimonials />
      </main>
      <Footer />
    </div>
  );
}
