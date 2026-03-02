import Header from './components/navigation/Header';
import Hero from './components/sections/Hero';
import Features from './components/sections/Features';
import CTA from './components/sections/CTA';
import Footer from './components/layout/Footer';

const App = () => {
  return (
    <div className="min-h-screen bg-[#F5F1EA] relative overflow-hidden">
      {/* Groq-style subtle background texture */}
      <div className="fixed inset-0 bg-gradient-to-br from-orange-50/30 via-transparent to-pink-50/20" />

      <div className="relative z-10">
        <Header />
        <main>
          <Hero />
          <Features />
          <CTA />
        </main>
        <Footer />
      </div>
    </div>
  );
};

export default App;
