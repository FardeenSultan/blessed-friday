import { Link } from 'react-router-dom';
import { ChevronUp } from 'lucide-react';

export const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-black py-8 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center">
          {/* Left: Navigation */}
          <div className="flex items-center space-x-12 mb-6 md:mb-0">
            <Link to="/" className="text-white text-base font-semibold hover:text-brand-red transition-colors">Home</Link>
            <Link to="/shop" className="text-white text-base font-semibold hover:text-brand-red transition-colors">Shop</Link>
            <Link to="/about" className="text-white text-base font-semibold hover:text-brand-red transition-colors">About</Link>
            <Link to="/contact" className="text-white text-base font-semibold hover:text-brand-red transition-colors">Contact</Link>
          </div>

          {/* Right: Copyright and Scroll Top */}
          <div className="flex items-center gap-6">
            <p className="text-zinc-400 text-base">
              Copyright © 2026 Blessed Friday.
            </p>
            <button 
              onClick={scrollToTop}
              className="bg-brand-red text-white w-10 h-10 flex items-center justify-center hover:bg-red-600 transition-all"
              aria-label="Scroll to top"
            >
              <ChevronUp size={20} strokeWidth={2.5} />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
