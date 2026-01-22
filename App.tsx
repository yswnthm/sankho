import React, { Suspense } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Themes from './components/Themes';
import Analytics from './components/Analytics';
import Tools from './components/Tools';
import AIChat from './components/AIChat';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-stone-950 text-stone-200">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Themes />
        <Analytics />
        <Tools />
      </main>
      <Footer />
      <AIChat />
    </div>
  );
}

export default App;
