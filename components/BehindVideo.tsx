import React from 'react';
import { motion } from 'framer-motion';
import { BEHIND_VIDEO } from '../constants';
import { Play, Clock, Video, Coffee, FileText } from 'lucide-react';

const BehindVideo: React.FC = () => {
    return (
        <section className="py-24 bg-stone-950">
            <div className="max-w-6xl mx-auto px-6">
                <div className="grid md:grid-cols-2 gap-12 items-center">

                    {/* Text Content */}
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                    >
                        <span className="text-brand-500 font-mono text-sm tracking-wider uppercase mb-2 block">Case Study</span>
                        <h2 className="text-3xl md:text-4xl font-serif font-bold text-white mb-2">
                            {BEHIND_VIDEO.title}
                        </h2>
                        <p className="text-stone-400 mb-8">{BEHIND_VIDEO.subtitle}</p>

                        <div className="prose prose-invert text-stone-300 mb-8">
                            {BEHIND_VIDEO.content.split('\n\n').map((paragraph, idx) => (
                                <p key={idx} className="mb-4 text-sm md:text-base leading-relaxed opacity-90">
                                    {paragraph}
                                </p>
                            ))}
                        </div>

                        {/* Stats Grid */}
                        <div className="grid grid-cols-2 gap-4">
                            {BEHIND_VIDEO.stats.map((stat, idx) => (
                                <div key={idx} className="bg-stone-900/50 p-4 rounded-xl border border-stone-800">
                                    <div className="text-2xl font-bold text-white mb-1">{stat.value}</div>
                                    <div className="text-xs text-stone-500 uppercase tracking-wide">{stat.label}</div>
                                </div>
                            ))}
                        </div>
                    </motion.div>

                    {/* Visual/Placeholder */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="relative"
                    >
                        <div className="aspect-video bg-stone-900 rounded-2xl border border-stone-800 flex items-center justify-center relative overflow-hidden group">
                            {/* Abstract Video Timeline UI */}
                            <div className="absolute inset-x-0 bottom-0 h-16 bg-stone-800/50 border-t border-stone-700 p-2 flex gap-1 items-end">
                                {[...Array(20)].map((_, i) => (
                                    <div key={i} className={`flex-1 bg-stone-600 rounded-sm ${i % 3 === 0 ? 'h-8 bg-brand-500/50' : 'h-4'}`} style={{ opacity: Math.random() * 0.5 + 0.3 }} />
                                ))}
                            </div>

                            <div className="text-center z-10">
                                <div className="w-16 h-16 bg-white/10 backdrop-blur-md rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-white/20 transition-colors cursor-pointer">
                                    <Play className="text-white fill-current ml-1" size={24} />
                                </div>
                                <p className="text-stone-400 font-mono text-xs">Video ID: {BEHIND_VIDEO.videoId}</p>
                            </div>
                        </div>
                    </motion.div>

                </div>
            </div>
        </section>
    );
};

export default BehindVideo;
