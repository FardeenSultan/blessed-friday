// eslint-disable-next-line no-unused-vars
import { motion } from 'motion/react';
import { ShoppingCart, Star, Filter } from 'lucide-react';

const products = [
  { id: 1, name: "Premium Headphones", price: 199, oldPrice: 399, image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&q=80&w=600", tag: "Best Seller" },
  { id: 2, name: "Smart Watch Series X", price: 299, oldPrice: 599, image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&q=80&w=600", tag: "New" },
  { id: 3, name: "Wireless Speaker", price: 149, oldPrice: 299, image: "https://images.unsplash.com/photo-1608156639585-34a0a56ee6c9?auto=format&fit=crop&q=80&w=600", tag: "-50%" },
  { id: 4, name: "Gaming Mouse", price: 79, oldPrice: 159, image: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?auto=format&fit=crop&q=80&w=600", tag: "Hot" },
  { id: 5, name: "Mechanical Keyboard", price: 129, oldPrice: 249, image: "https://images.unsplash.com/photo-1511467687858-23d96c32e4ae?auto=format&fit=crop&q=80&w=600", tag: "Limited" },
  { id: 6, name: "4K Action Camera", price: 199, oldPrice: 399, image: "https://images.unsplash.com/photo-1526170315870-ef6d82f58396?auto=format&fit=crop&q=80&w=600", tag: "-50%" },
];

export const Shop = () => {
  return (
    <div className="min-h-screen pt-20">
      {/* Shop Header */}
      <section className="bg-zinc-950 py-20 border-b border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-end gap-8">
            <div>
              <h1 className="text-5xl md:text-7xl font-black uppercase tracking-tighter mb-4">
                THE <span className="text-brand-red">SHOP</span>
              </h1>
              <p className="text-zinc-500 max-w-md">
                Browse our curated collection of premium electronics at unbeatable Blessed Friday prices.
              </p>
            </div>
            <button className="flex items-center gap-2 bg-zinc-900 border border-white/10 px-6 py-3 rounded-full text-sm font-bold uppercase tracking-widest hover:bg-zinc-800 transition-all">
              <Filter size={18} /> Filters
            </button>
          </div>
        </div>
      </section>

      {/* Product Grid */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
            {products.map((product, i) => (
              <motion.div 
                key={product.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                viewport={{ once: true }}
                className="group"
              >
                <div className="relative aspect-square overflow-hidden rounded-2xl bg-zinc-900 mb-6">
                  <img 
                    src={product.image} 
                    alt={product.name} 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 grayscale group-hover:grayscale-0"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="bg-brand-red text-white text-[10px] font-black uppercase tracking-widest px-3 py-1 rounded-full">
                      {product.tag}
                    </span>
                  </div>
                  <button className="absolute bottom-4 right-4 w-12 h-12 bg-white text-black rounded-full flex items-center justify-center opacity-0 translate-y-4 transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0 hover:bg-brand-red hover:text-white">
                    <ShoppingCart size={20} />
                  </button>
                </div>
                <div className="flex justify-between items-start mb-2">
                  <h3 className="font-bold text-lg uppercase tracking-tight">{product.name}</h3>
                  <div className="flex items-center gap-1 text-brand-red">
                    <Star size={14} fill="currentColor" />
                    <span className="text-xs font-bold">4.9</span>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-2xl font-black text-white">${product.price}</span>
                  <span className="text-zinc-600 line-through text-sm">${product.oldPrice}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
