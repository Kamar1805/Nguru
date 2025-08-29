import React from 'react';
import { Helmet } from 'react-helmet';
import { useToast } from '@/components/ui/use-toast';
import { Toaster } from '@/components/ui/toaster';

import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import Hero from '@/components/sections/Hero';
import About from '@/components/sections/About';
import Services from '@/components/sections/Services';
import Mission from '@/components/sections/Mission';
import Board from '@/components/sections/Board';
import Management from '@/components/sections/Management';
import Contact from '@/components/sections/Contact';

function App() {
  const { toast } = useToast();

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleFeatureClick = () => {
    toast({
      title: "🚧 This feature isn't implemented yet—but don't worry! You can request it in your next prompt! 🚀"
    });
  };

  return (
    <>
      <Helmet>
        <title>Nguru Oil Mills - Pure Palm Oil Production</title>
        <meta name="description" content="Nguru Oil Mills Company (RC No: 9273) - A leader in sustainable palm oil extraction and processing since 1971. Discover our services and commitment to quality." />
      </Helmet>

      <div className="min-h-screen bg-white">
        <Navbar scrollToSection={scrollToSection} />
        
        <main>
          <Hero scrollToSection={scrollToSection} />
          <About />
          <Services handleFeatureClick={handleFeatureClick} />
          <Mission />
          <Board />
          <Management />
          <Contact />
        </main>
        
        <Footer />
        <Toaster />
      </div>
    </>
  );
}

export default App;