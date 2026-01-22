import React from 'react';
import { THEMES } from '../constants';
import { motion } from 'framer-motion';

const Themes: React.FC = () => {
  return (
    <section id="themes" className="py-24 bg-stone-900 border-y border-stone-800">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-stone-100 mb-4">Core Themes</h2>
          <p className="text-stone-400 max-w-2xl mx-auto">
            From the desk of a student to the studio of a founder.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {THEMES.map((theme, index) => {
            const Icon = theme.icon;
            return (
              <motion.div
                key={theme.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group p-6 bg-stone-950 rounded-xl border border-stone-800 hover:border-brand-500/30 transition-all duration-300 hover:-translate-y-1"
              >
                <div className={`mb-6 p-3 rounded-lg inline-block bg-stone-900 group-hover:bg-stone-800 transition-colors ${theme.color}`}>
                  <Icon size={28} />
                </div>
                <h3 className="text-xl font-medium text-stone-200 mb-3 group-hover:text-brand-400 transition-colors">
                  {theme.title}
                </h3>
                <p className="text-stone-400 text-sm leading-relaxed">
                  {theme.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Themes;
