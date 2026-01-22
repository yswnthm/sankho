import React from 'react';
import { motion } from 'framer-motion';
import { HARD_LESSONS } from '../constants';
import { AlertTriangle, XCircle, Droplets, BatteryWarning } from 'lucide-react';

const HardLessons: React.FC = () => {

    const getIcon = (idx: number) => {
        const icons = [BatteryWarning, XCircle, AlertTriangle, Droplets];
        const Icon = icons[idx % icons.length];
        return <Icon className="text-stone-500 mb-4" size={32} />;
    }

    return (
        <section className="py-24 bg-stone-900">
            <div className="max-w-5xl mx-auto px-6">
                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    className="mb-12"
                >
                    <h2 className="text-3xl font-serif font-bold text-white mb-2">Lessons Learned the Hard Way</h2>
                    <p className="text-stone-400">The blooper reel you don't see.</p>
                </motion.div>

                <div className="grid md:grid-cols-2 gap-8">
                    {HARD_LESSONS.map((lesson, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, x: idx % 2 === 0 ? -20 : 20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: idx * 0.1 }}
                            className="bg-stone-950/50 p-8 rounded-2xl border border-stone-800 hover:border-red-900/30 transition-colors"
                        >
                            {getIcon(idx)}
                            <h3 className="text-xl font-bold text-white mb-3">{lesson.title}</h3>
                            <p className="text-stone-400 leading-relaxed">
                                {lesson.content}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default HardLessons;
