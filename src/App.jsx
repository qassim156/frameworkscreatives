import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import Portfolio from './components/Portfolio';
import Retainers from './components/Retainers';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  const [selectedTier, setSelectedTier] = useState('Growth Retainer');

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 selection:bg-emerald-500 selection:text-zinc-950">
      <Navbar />
      <main>
        <Hero />
        <Services />
        <Portfolio />
        <Retainers onSelectTier={(tierName) => setSelectedTier(tierName)} />
        <Contact preselectedTier={selectedTier} />
      </main>
      <Footer />
    </div>
  );
}