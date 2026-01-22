import React from 'react';
import { TOOLS } from '../constants';
import { motion } from 'framer-motion';

const Tools: React.FC = () => {
  return (
    <section id="tools" className="py-24 bg-stone-900 border-t border-stone-800">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div 
          className="mb-16"
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl font-serif font-bold text-white mb-4">The Toolkit</h2>
          <p className="text-stone-400">The gear and systems that power the workflow.</p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {TOOLS.map((category, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="space-y-4"
            >
              <h3 className="text-brand-500 font-medium border-b border-stone-800 pb-2">{category.category}</h3>
              <ul className="space-y-2">
                {category.items.map((item, i) => (
                  <li key={i} className="text-stone-300 text-sm hover:text-stone-200 transition-colors cursor-default">
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Tools;
