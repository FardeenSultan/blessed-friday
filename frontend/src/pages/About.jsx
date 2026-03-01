// eslint-disable-next-line no-unused-vars
import { motion } from 'motion/react';

export const About = () => {
  return (
    <div className="min-h-screen pt-20">
      {/* About Hero */}
      <section className="py-32 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-brand-red/5 -skew-x-12 translate-x-1/4" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
            >
              <span className="text-brand-red font-black uppercase tracking-[0.3em] text-xs mb-6 block">Our Story</span>
              <h1 className="text-6xl md:text-8xl font-black uppercase tracking-tighter leading-none mb-8">
                DEFINING THE <br />
                <span className="text-stroke">FUTURE OF RETAIL</span>
              </h1>
              <p className="text-zinc-400 text-lg leading-relaxed mb-8">
                Started in 2010, Blessed Friday Bonanza has grown from a small local event to a global shopping phenomenon. 
                We believe in making premium products accessible to everyone through our massive annual sales.
              </p>
              <div className="grid grid-cols-2 gap-8">
                <div>
                  <h4 className="text-4xl font-black text-white mb-2">14+</h4>
                  <p className="text-zinc-500 text-sm uppercase font-bold tracking-widest">Years of Savings</p>
                </div>
                <div>
                  <h4 className="text-4xl font-black text-white mb-2">2M+</h4>
                  <p className="text-zinc-500 text-sm uppercase font-bold tracking-widest">Happy Customers</p>
                </div>
              </div>
            </motion.div>
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="relative"
            >
              <div className="aspect-square rounded-2xl overflow-hidden border border-white/10">
                <img 
                  src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&q=80&w=1000" 
                  alt="Our Warehouse" 
                  className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="absolute -bottom-10 -left-10 bg-brand-red p-10 rounded-2xl hidden md:block">
                <p className="text-white font-black text-2xl uppercase tracking-tighter leading-none">
                  QUALITY <br /> GUARANTEED
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-24 bg-zinc-950">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-4xl font-black uppercase mb-12">Our Mission</h2>
          <p className="text-2xl text-zinc-300 leading-relaxed italic font-serif">
            "To provide an unparalleled shopping experience by combining cutting-edge technology, 
            exclusive deals, and world-class customer service."
          </p>
        </div>
      </section>
    </div>
  );
};
