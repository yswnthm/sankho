import React from 'react';
import { Youtube, Instagram, Twitter, Mail } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-stone-950 pt-20 pb-10 border-t border-stone-900">
      <div className="max-w-7xl mx-auto px-6 text-center">
        <h2 className="text-2xl font-serif font-bold text-white mb-6">Sankho Kun</h2>
        <p className="text-stone-400 max-w-lg mx-auto mb-10 text-sm leading-relaxed">
          Challenging audiences to think, feel, and act differently in their own lives.
          Building a generation of intentional designers of life.
        </p>

        <div className="flex justify-center gap-8 mb-12">
          <a href="http://www.youtube.com/@Sankhokun" target="_blank" rel="noopener noreferrer" className="text-stone-400 hover:text-brand-500 transition-colors transform hover:scale-110">
            <Youtube size={24} />
          </a>
          <a href="https://www.instagram.com/sankhokun/?hl=en" target="_blank" rel="noopener noreferrer" className="text-stone-400 hover:text-rose-500 transition-colors transform hover:scale-110">
            <Instagram size={24} />
          </a>
          <a href="http://www.youtube.com/@Sankhokun" target="_blank" rel="noopener noreferrer" className="text-stone-400 hover:text-sky-500 transition-colors transform hover:scale-110">
            <Twitter size={24} />
          </a>
          <a href="http://www.youtube.com/@Sankhokun" target="_blank" rel="noopener noreferrer" className="text-stone-400 hover:text-white transition-colors transform hover:scale-110">
            <Mail size={24} />
          </a>
        </div>

        <div className="border-t border-stone-900 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-stone-600">
          <p>© 2026 Sankho Kun. All rights reserved.</p>
          <div className="mt-4 md:mt-0 space-x-6">
            <a href="#" className="hover:text-stone-400">Privacy</a>
            <a href="#" className="hover:text-stone-400">Terms</a>
            <a href="#" className="hover:text-stone-400">Contact</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
