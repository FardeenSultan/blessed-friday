import React from 'react';
import { ShoppingBag, Menu, X } from 'lucide-react';
// eslint-disable-next-line no-unused-vars
import { motion } from 'motion/react';
import { Link, useLocation } from 'react-router-dom';

export const Navbar = () => {
  const [isOpen, setIsOpen] = React.useState(false);
  const location = useLocation();

  const navLinks = [
    { name: 'HOME', path: '/' },
    { name: 'SHOP', path: '/shop' },
    { name: 'ABOUT', path: '/about' },
    { name: 'CONTACT', path: '/contact' },
  ];

  const isActive = (path) => location.pathname === path;

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-black/80 backdrop-blur-md border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <div className="flex items-center">
            <Link to="/" className="text-2xl font-black tracking-tighter text-white uppercase">
              Blessed<span className="text-brand-red">Friday</span>
            </Link>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className={`text-sm font-bold tracking-widest transition-colors hover:text-brand-red ${
                  isActive(link.path) ? 'text-brand-red' : 'text-white'
                }`}
              >
                {link.name}
              </Link>
            ))}
            <button className="bg-brand-red text-white px-6 py-2.5 rounded-full text-sm font-bold hover:bg-red-600 transition-all flex items-center gap-2">
              <ShoppingBag size={18} />
              CART (0)
            </button>
          </div>

          {/* Mobile Button */}
          <div className="md:hidden flex items-center">
            <button onClick={() => setIsOpen(!isOpen)} className="text-white">
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden bg-black border-b border-white/10 px-4 pt-2 pb-6 space-y-4"
        >
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              onClick={() => setIsOpen(false)}
              className={`block text-lg font-bold ${
                isActive(link.path) ? 'text-brand-red' : 'text-white'
              }`}
            >
              {link.name}
            </Link>
          ))}
          <button className="w-full bg-brand-red text-white px-6 py-3 rounded-full text-sm font-bold flex items-center justify-center gap-2">
            <ShoppingBag size={18} />
            CART (0)
          </button>
        </motion.div>
      )}
    </nav>
  );
};
