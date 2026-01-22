import React from 'react';
import { motion } from 'framer-motion';
import { LONG_GAME } from '../constants';
import { Telescope, Infinity } from 'lucide-react';

const LongGame: React.FC = () => {
    return (
        <section className="py-24 bg-stone-900 relative overflow-hidden">
            {/* Background Gradients */}
            <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-stone-900 to-transparent opacity-30" />

            <div className="max-w-4xl mx-auto px-6 relative z-10">
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="text-center"
                >
                    <div className="inline-flex items-center gap-2 text-brand-500 mb-6 mx-auto">
                        <Telescope size={20} />
                        <span className="font-mono text-sm tracking-widest uppercase">{LONG_GAME.subtitle}</span>
                    </div>

                    <h2 className="text-3xl md:text-5xl font-serif font-bold text-white mb-8">
                        {LONG_GAME.title}
                    </h2>

                    <div className="prose prose-invert prose-lg text-stone-300 mx-auto leading-relaxed">
                        {LONG_GAME.content.split('\n\n').map((paragraph, idx) => (
                            <p key={idx} className="mb-6">
                                {paragraph}
                            </p>
                        ))}
                    </div>

                    <div className="mt-12 flex justify-center">
                        <Infinity className="text-stone-800" size={64} strokeWidth={1} />
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default LongGame;
