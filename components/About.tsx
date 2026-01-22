import React from 'react';
import { motion } from 'framer-motion';
import { BIO_TEXT, MISSION_STATEMENT } from '../constants';
import { Quote } from 'lucide-react';

const About: React.FC = () => {
  return (
    <section id="about" className="py-24 bg-stone-950 relative">
      <div className="max-w-6xl mx-auto px-6">
        
        <div className="grid md:grid-cols-12 gap-12 items-start">
          
          {/* Main Bio */}
          <div className="md:col-span-7 space-y-8">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-3xl font-serif font-bold text-white mb-6">The Journey</h2>
              <div className="prose prose-invert prose-lg text-stone-300">
                {BIO_TEXT.split('\n\n').map((paragraph, index) => (
                  <p key={index} className="mb-4 leading-relaxed">
                    {paragraph}
                  </p>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Mission Card */}
          <div id="mission" className="md:col-span-5 sticky top-24">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ y: -5 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="bg-stone-900/40 p-8 rounded-2xl border border-stone-800 backdrop-blur-sm"
            >
              <Quote className="text-brand-500 mb-6" size={32} />
              <h3 className="text-xl font-semibold text-stone-200 mb-6">Mission Statement</h3>
              <ul className="space-y-4">
                {MISSION_STATEMENT.map((mission, idx) => (
                  <li key={idx} className="flex gap-4 text-stone-300">
                    <span className="w-1.5 h-1.5 rounded-full bg-brand-500 mt-2.5 flex-shrink-0" />
                    <span className="text-sm leading-relaxed">{mission}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default About;
