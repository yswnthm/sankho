import React from 'react';
import { HARD_LESSONS } from '../constants';

const HardLessons: React.FC = () => {
    return (
        <section className="py-24 bg-stone-900 border-t border-stone-800/50">
            <div className="max-w-4xl mx-auto px-6">
                <div className="mb-20">
                    <h2 className="text-3xl md:text-4xl font-serif font-bold text-white mb-4">
                        Lessons Learned the Hard Way
                    </h2>
                    <p className="text-stone-400 text-lg">
                        The blooper reel you don't see.
                    </p>
                </div>

                <div className="space-y-16">
                    {HARD_LESSONS.map((lesson, idx) => (
                        <div
                            key={idx}
                            className="flex flex-col md:flex-row gap-6 md:gap-12 items-start group"
                        >
                            <span className="shrink-0 text-6xl font-serif font-bold text-stone-800 group-hover:text-stone-700 transition-colors select-none">
                                0{idx + 1}
                            </span>
                            <div className="pt-3">
                                <h3 className="text-xl md:text-2xl font-bold text-white mb-3">
                                    {lesson.title}
                                </h3>
                                <p className="text-stone-400 leading-relaxed text-lg">
                                    {lesson.content}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default HardLessons;
