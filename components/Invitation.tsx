import React from 'react';
import { INVITATION } from '../constants';
import { Mail, ArrowRight } from 'lucide-react';

const Invitation: React.FC = () => {
    return (
        <section className="py-32 bg-stone-900 border-t border-stone-800">
            <div className="max-w-4xl mx-auto px-6 text-center">
                <div>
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

                    <a
                        href={`mailto:${INVITATION.email}`}
                        className="inline-flex items-center gap-3 px-8 py-4 bg-brand-500 text-stone-950 font-bold rounded-full text-lg hover:bg-brand-400 transition-colors"
                    >
                        <Mail size={20} />
                        Email Me
                        <ArrowRight size={20} />
                    </a>
                </div>
            </div>
        </section>
    );
};

export default Invitation;
