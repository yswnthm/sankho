import React from 'react';
import { motion } from 'framer-motion';
import { INVITATION } from '../constants';
import { Mail, ArrowRight } from 'lucide-react';

const Invitation: React.FC = () => {
    return (
        <section className="py-32 bg-stone-900 border-t border-stone-800">
            <div className="max-w-4xl mx-auto px-6 text-center">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                >
                    <h2 className="text-4xl md:text-6xl font-serif font-bold text-white mb-8 tracking-tight">
                        {INVITATION.title}
                    </h2>

                    <div className="prose prose-invert prose-xl text-stone-300 mx-auto mb-12 leading-relaxed">
                        {INVITATION.content.split('\n\n').map((paragraph, idx) => (
                            <p key={idx} className="mb-6">
                                {paragraph}
                            </p>
                        ))}
                    </div>

                    <motion.a
                        href={`mailto:${INVITATION.email}`}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="inline-flex items-center gap-3 px-8 py-4 bg-brand-500 text-stone-950 font-bold rounded-full text-lg hover:bg-brand-400 transition-colors"
                    >
                        <Mail size={20} />
                        Email Me
                        <ArrowRight size={20} />
                    </motion.a>
                </motion.div>
            </div>
        </section>
    );
};

export default Invitation;
