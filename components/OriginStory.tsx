import React from 'react';
import { motion } from 'framer-motion';
import { ORIGIN_STORY } from '../constants';
import { Camera } from 'lucide-react';

const OriginStory: React.FC = () => {
    return (
        <section className="py-24 bg-stone-900 relative overflow-hidden">
            <div className="max-w-4xl mx-auto px-6 relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="text-center mb-16"
                >
                    <div className="inline-flex items-center justify-center p-3 bg-stone-800/50 rounded-full mb-6 text-brand-500">
                        <Camera size={24} />
                    </div>
                    <h2 className="text-4xl md:text-5xl font-serif font-bold text-white mb-4">
                        {ORIGIN_STORY.title}
                    </h2>
                    <p className="text-xl text-stone-400 font-light tracking-wide">
                        {ORIGIN_STORY.subtitle}
                    </p>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="prose prose-invert prose-lg mx-auto text-stone-300 leading-relaxed"
                >
                    {ORIGIN_STORY.content.split('\n\n').map((paragraph, idx) => (
                        <p key={idx} className="mb-6 first-letter:text-6xl first-letter:font-serif first-letter:text-brand-500 first-letter:mr-3 first-letter:float-left">
                            {paragraph}
                        </p>
                    ))}
                </motion.div>
            </div>

            {/* Decorative background element */}
            <div className="absolute top-0 left-0 w-full h-full pointer-events-none opacity-5">
                <div className="absolute -top-32 -left-32 w-96 h-96 bg-brand-500 rounded-full blur-3xl opacity-20 filter" />
            </div>
        </section>
    );
};

export default OriginStory;
