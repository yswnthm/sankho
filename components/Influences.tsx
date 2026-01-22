import React from 'react';
import { motion } from 'framer-motion';
import { INFLUENCES } from '../constants';
import { Book, Film, User, Hash } from 'lucide-react';

const Influences: React.FC = () => {
    const getIcon = (type: string) => {
        switch (type) {
            case 'Book': return <Book size={16} />;
            case 'Film': return <Film size={16} />;
            case 'Creator': return <User size={16} />;
            default: return <Hash size={16} />;
        }
    };

    return (
        <section className="py-24 bg-stone-900">
            <div className="max-w-6xl mx-auto px-6">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <h2 className="text-3xl md:text-4xl font-serif font-bold text-white mb-4">Creative Influences</h2>
                    <p className="text-stone-400">The giants whose shoulders I stand on.</p>
                </motion.div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {INFLUENCES.map((influence, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: idx * 0.1 }}
                            whileHover={{ y: -5 }}
                            className="bg-stone-800 p-6 rounded-xl border border-stone-700/50 hover:border-brand-500/30 transition-all group"
                        >
                            <div className="flex items-center gap-2 mb-4">
                                <span className="p-2 bg-stone-950 rounded-lg text-brand-500 group-hover:text-white group-hover:bg-brand-500 transition-colors">
                                    {getIcon(influence.type)}
                                </span>
                                <span className="text-xs font-mono text-stone-500 uppercase tracking-wider">{influence.type}</span>
                            </div>

                            <h3 className="text-xl font-bold text-stone-200 mb-1">{influence.title}</h3>
                            <p className="text-sm text-stone-400 mb-4 italic">by {influence.author}</p>

                            <p className="text-stone-300 text-sm leading-relaxed border-t border-stone-700 pt-4">
                                "{influence.insight}"
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Influences;
