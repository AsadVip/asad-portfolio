import { useState } from 'react';
import { Footer } from './components/Footer';
import { Navbar } from './components/Navbar';
import { Preloader } from './components/Preloader';
import { About } from './sections/About';
import { Contact } from './sections/Contact';
import { Hero } from './sections/Hero';
import { Pricing } from './sections/Pricing';
import { Projects } from './sections/Projects';
import { Services } from './sections/Services';
import { Skills } from './sections/Skills';
import { Testimonials } from './sections/Testimonials';

export function App() {
  const [inquirySubject, setInquirySubject] = useState<string>('');

  return (
    <div className="min-h-screen bg-black text-white">
      <Preloader />
      <Navbar />
      <main id="main-content">
        {/* Exact visual & section rhythm from the reference portfolio video */}
        <Hero />
        <About />
        <Services onSelectService={setInquirySubject} />
        <Projects />
        <Skills />
        <Pricing onSelectPlan={setInquirySubject} />
        <Testimonials />
        <Contact subject={inquirySubject} onSubjectChange={setInquirySubject} />
      </main>
      <Footer />
    </div>
  );
}

export default App;
