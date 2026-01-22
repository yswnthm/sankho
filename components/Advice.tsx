import React from 'react';
import { motion } from 'framer-motion';
import { ADVICE } from '../constants';
import { MessageCircleHeart } from 'lucide-react';

const Advice: React.FC = () => {
    return (
        <section className="py-24 bg-stone-950 relative overflow-hidden">
            {/* Background Gradients */}
            <div className="absolute top-0 left-0 w-1/2 h-full bg-gradient-to-r from-stone-900 to-transparent opacity-30" />

            <div className="max-w-3xl mx-auto px-6 text-center relative z-10">
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="text-center"
                >
                    <div className="inline-flex items-center justify-center p-3 bg-stone-900/50 rounded-full mb-6 text-brand-500 border border-stone-800">
                        <MessageCircleHeart size={24} />
                    </div>

                    <h2 className="text-3xl md:text-4xl font-serif font-bold text-white mb-8">
                        {ADVICE.title}
                    </h2>

                    <div className="prose prose-invert prose-lg text-stone-300 mx-auto text-center leading-relaxed">
                        {ADVICE.content.split('\n\n').map((paragraph, idx) => (
                            <p key={idx} className="mb-6">
                                {paragraph}
                            </p>
                        ))}
                    </div>

                    <div className="mt-12 text-stone-500 text-sm font-mono tracking-widest uppercase">
                        — Sankho, to his past self
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default Advice;
