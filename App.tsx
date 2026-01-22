import React, { Suspense } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Analytics from './components/Analytics';
import Tools from './components/Tools';
import AIChat from './components/AIChat';
import Footer from './components/Footer';

import OriginStory from './components/OriginStory';
import BehindVideo from './components/BehindVideo';
import Influences from './components/Influences';
import LongGame from './components/LongGame';
import HardLessons from './components/HardLessons';
import Advice from './components/Advice';

function App() {
  return (
    <div className="min-h-screen bg-stone-950 text-stone-200">
      <Navbar />
      <main>
        <Hero />
        <OriginStory />
        <About />
        <BehindVideo />
        <Influences />
        <Analytics />
        <HardLessons />
        <Advice />
        <Tools />
        <LongGame />
      </main>
      <Footer />
      <AIChat />
    </div>
  );
}

export default App;
