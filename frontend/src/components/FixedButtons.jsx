import React from 'react';
import { ShoppingBag, ArrowUp } from 'lucide-react';
// eslint-disable-next-line no-unused-vars
import { motion, AnimatePresence } from 'motion/react';
import { Link } from 'react-router-dom';

export const FixedButtons = () => {
  const [isVisible, setIsVisible] = React.useState(false);

  React.useEffect(() => {
    const toggleVisibility = () => {
      if (window.pageYOffset > 300) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener('scroll', toggleVisibility);
    return () => window.removeEventListener('scroll', toggleVisibility);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  return (
    <div className="fixed right-6 bottom-24 z-40 flex flex-col gap-3">
      <Link 
        to="/shop"
        className="bg-brand-red text-white w-14 h-14 rounded-full flex items-center justify-center shadow-2xl hover:scale-110 transition-transform group relative"
      >
        <ShoppingBag size={24} />
        <span className="absolute right-full mr-4 bg-black text-white text-[10px] font-black uppercase tracking-widest px-3 py-1 rounded-md opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
          Shop Now
        </span>
      </Link>

      <AnimatePresence>
        {isVisible && (
          <motion.button
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.5 }}
            onClick={scrollToTop}
            className="bg-zinc-900 text-white w-14 h-14 rounded-full flex items-center justify-center border border-white/10 shadow-2xl hover:bg-zinc-800 transition-colors group relative"
          >
            <ArrowUp size={24} />
            <span className="absolute right-full mr-4 bg-black text-white text-[10px] font-black uppercase tracking-widest px-3 py-1 rounded-md opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
              Back to Top
            </span>
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
};
