// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";
import {
  ArrowRight,
  Zap,
  Shield,
  Truck,
  Star,
  Plus,
  Minus,
} from "lucide-react";
import { Link } from "react-router-dom";
import React from "react";

const CountdownTimer = () => {
  const [timeLeft, setTimeLeft] = React.useState({
    days: 12,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  React.useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev.seconds > 0) return { ...prev, seconds: prev.seconds - 1 };
        if (prev.minutes > 0)
          return {
            ...prev,
            minutes: 59,
            seconds: 59,
            hours: prev.hours - 1,
          };
        if (prev.hours > 0)
          return {
            ...prev,
            hours: 23,
            minutes: 59,
            seconds: 59,
          };
        return prev;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="flex gap-4 md:gap-8 justify-center">
      {Object.entries(timeLeft).map(([unit, value]) => (
        <div key={unit} className="text-center">
          <div className="text-4xl md:text-6xl font-black text-white bg-zinc-900 border border-white/10 w-20 h-20 md:w-28 md:h-28 flex items-center justify-center rounded-2xl mb-2">
            {value.toString().padStart(2, "0")}
          </div>
          <span className="text-[10px] font-black uppercase tracking-[0.2em] text-zinc-500">
            {unit}
          </span>
        </div>
      ))}
    </div>
  );
};

const FAQItem = ({ question, answer }) => {
  const [isOpen, setIsOpen] = React.useState(false);
  return (
    <div className="border-b border-white/10">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full py-6 flex justify-between items-center text-left hover:text-brand-red transition-colors"
      >
        <span className="text-lg font-bold uppercase tracking-tight">
          {question}
        </span>
        {isOpen ? <Minus size={20} /> : <Plus size={20} />}
      </button>
      {isOpen && (
        <motion.div
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: "auto", opacity: 1 }}
          className="pb-6 text-zinc-400 leading-relaxed"
        >
          {answer}
        </motion.div>
      )}
    </div>
  );
};

export const Home = () => {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center overflow-hidden -mt-20 pt-30">
        {" "}
        {/* Fixed Background Image */}
        <div
          className="absolute inset-0 z-0 bg-fixed bg-cover bg-center grayscale opacity-50"
          style={{
            backgroundImage:
              'url("https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?auto=format&fit=crop&q=80&w=2000")',
            backgroundAttachment: "fixed",
          }}
        />
        <div className="absolute inset-0 from-black via-black/90 to-transparent z-[1]" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-12">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="max-w-2xl"
            >
              <span className="inline-block px-4 py-1 bg-brand-red text-white text-xs font-black uppercase tracking-[0.3em] rounded-full mb-6">
                Limited Time Offer
              </span>
              <h1 className="text-6xl md:text-8xl lg:text-9xl font-black uppercase tracking-tighter leading-[0.9] mb-6">
                THE BIGGEST <br />
                <span className="text-stroke">SALE IS HERE</span>
              </h1>
              <p className="text-zinc-400 text-lg md:text-xl mb-10 max-w-lg leading-relaxed">
                Up to 70% off on all items. Experience the ultimate shopping
                bonanza this Blessed Friday.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link
                  to="/shop"
                  className="bg-brand-red text-white px-10 py-4 rounded-full font-black uppercase tracking-widest hover:bg-red-600 transition-all flex items-center gap-2"
                >
                  Shop Now <ArrowRight size={20} />
                </Link>
                <Link
                  to="/about"
                  className="bg-white/10 backdrop-blur-md text-white px-10 py-4 rounded-full font-black uppercase tracking-widest hover:bg-white/20 transition-all"
                >
                  Learn More
                </Link>
              </div>
            </motion.div>

            {/* Floating 70% OFF Badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.5, rotate: -20 }}
              animate={{ opacity: 1, scale: 1, rotate: 12 }}
              transition={{ duration: 1, delay: 0.5 }}
              className="relative hidden lg:block"
            >
              <div className="w-64 h-64 bg-brand-red rounded-full flex flex-col items-center justify-center text-white shadow-2xl shadow-brand-red/20 border-8 border-white/10">
                <span className="text-8xl font-black leading-none">70%</span>
                <span className="text-2xl font-black uppercase tracking-widest">
                  OFF
                </span>
              </div>
              <div className="absolute -top-4 -right-4 bg-white text-black px-4 py-2 rounded-lg font-black uppercase text-xs rotate-12">
                Sale Now On
              </div>
            </motion.div>
          </div>
        </div>
        {/* Background Large Text */}
        <div className="absolute bottom-10 right-10 hidden xl:block opacity-10 pointer-events-none">
          <span className="text-[250px] font-black text-white uppercase tracking-tighter leading-none select-none">
            SALE
          </span>
        </div>
      </section>

      {/* Countdown Section */}
      <section className="py-24 bg-black border-y border-white/5">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-black uppercase tracking-widest mb-12">
            Flash Sale Ends In
          </h2>
          <CountdownTimer />
        </div>
      </section>

      {/* Categories Bento Grid */}
      <section className="py-24 bg-zinc-950">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 h-auto md:h-[600px]">
            <div className="md:col-span-2 md:row-span-2 relative group overflow-hidden rounded-3xl">
              <img
                src="https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&q=80&w=1000"
                className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 group-hover:scale-110"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 from-black via-transparent to-transparent opacity-60" />
              <div className="absolute bottom-8 left-8">
                <h3 className="text-4xl font-black uppercase mb-2">
                  Electronics
                </h3>
                <Link
                  to="/shop"
                  className="text-brand-red font-bold uppercase tracking-widest flex items-center gap-2"
                >
                  Explore <ArrowRight size={16} />
                </Link>
              </div>
            </div>
            <div className="md:col-span-2 relative group overflow-hidden rounded-3xl h-[300px] md:h-auto">
              <img
                src="https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&q=80&w=1000"
                className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 group-hover:scale-110"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 from-black via-transparent to-transparent opacity-60" />
              <div className="absolute bottom-8 left-8">
                <h3 className="text-3xl font-black uppercase mb-2">Audio</h3>
                <Link
                  to="/shop"
                  className="text-brand-red font-bold uppercase tracking-widest flex items-center gap-2"
                >
                  Explore <ArrowRight size={16} />
                </Link>
              </div>
            </div>
            <div className="relative group overflow-hidden rounded-3xl h-[300px] md:h-auto">
              <img
                src="https://images.unsplash.com/photo-1526170315870-ef6d82f58396?auto=format&fit=crop&q=80&w=1000"
                className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 group-hover:scale-110"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-60" />
              <div className="absolute bottom-6 left-6">
                <h3 className="text-xl font-black uppercase mb-1">Cameras</h3>
                <Link
                  to="/shop"
                  className="text-brand-red text-xs font-bold uppercase tracking-widest"
                >
                  Explore
                </Link>
              </div>
            </div>
            <div className="relative group overflow-hidden rounded-3xl h-[300px] md:h-auto">
              <img
                src="https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?auto=format&fit=crop&q=80&w=1000"
                className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 group-hover:scale-110"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-60" />
              <div className="absolute bottom-6 left-6">
                <h3 className="text-xl font-black uppercase mb-1">
                  Accessories
                </h3>
                <Link
                  to="/shop"
                  className="text-brand-red text-xs font-bold uppercase tracking-widest"
                >
                  Explore
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Best Sellers Section */}
      <section className="py-24 bg-black">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex justify-between items-end mb-16">
            <div>
              <span className="text-brand-red font-black uppercase tracking-[0.3em] text-xs mb-4 block">
                Top Picks
              </span>
              <h2 className="text-5xl font-black uppercase tracking-tighter">
                Best <span className="text-stroke">Sellers</span>
              </h2>
            </div>
            <Link
              to="/shop"
              className="text-zinc-500 hover:text-white font-bold uppercase tracking-widest text-sm transition-colors"
            >
              View All Products
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                name: "Smart Watch X",
                price: 299,
                old: 599,
                img: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&q=80&w=600",
              },
              {
                name: "Pro Headphones",
                price: 199,
                old: 399,
                img: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&q=80&w=600",
              },
              {
                name: "Action Cam 4K",
                price: 149,
                old: 299,
                img: "https://images.unsplash.com/photo-1526170315870-ef6d82f58396?auto=format&fit=crop&q=80&w=600",
              },
              {
                name: "Gaming Mouse",
                price: 89,
                old: 159,
                img: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?auto=format&fit=crop&q=80&w=600",
              },
            ].map((p, i) => (
              <motion.div key={i} whileHover={{ y: -10 }} className="group">
                <div className="relative aspect-square rounded-2xl overflow-hidden bg-zinc-900 mb-6">
                  <img
                    src={p.img}
                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-4 right-4 bg-brand-red text-white text-[10px] font-black px-3 py-1 rounded-full uppercase tracking-widest">
                    -50% OFF
                  </div>
                </div>
                <h4 className="font-bold uppercase mb-2">{p.name}</h4>
                <div className="flex items-center gap-3">
                  <span className="text-xl font-black text-white">
                    ${p.price}
                  </span>
                  <span className="text-zinc-600 line-through text-sm">
                    ${p.old}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Limited Time Offer Section */}
      <section className="py-24 bg-zinc-950 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4">
          <div className="bg-zinc-900 rounded-[40px] overflow-hidden border border-white/5 flex flex-col lg:flex-row items-center">
            <div className="w-full lg:w-1/2 p-12 lg:p-20">
              <span className="text-brand-red font-black uppercase tracking-[0.3em] text-xs mb-6 block">
                Deal of the Day
              </span>
              <h2 className="text-5xl lg:text-7xl font-black uppercase tracking-tighter leading-none mb-8">
                PREMIUM <br /> <span className="text-stroke">HEADPHONES</span>
              </h2>
              <p className="text-zinc-400 text-lg mb-10 leading-relaxed">
                Experience sound like never before with our flagship
                noise-cancelling headphones. Now at the lowest price ever for
                Blessed Friday.
              </p>
              <div className="flex items-center gap-6 mb-10">
                <span className="text-5xl font-black text-white">$199</span>
                <span className="text-zinc-600 line-through text-2xl">
                  $499
                </span>
              </div>
              <Link
                to="/shop"
                className="inline-block bg-brand-red text-white px-12 py-5 rounded-full font-black uppercase tracking-widest hover:bg-red-600 transition-all"
              >
                Grab The Deal
              </Link>
            </div>
            <div className="w-full lg:w-1/2 h-[400px] lg:h-[600px] relative">
              <img
                src="https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&q=80&w=1000"
                className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-1000"
                referrerPolicy="no-referrer"
              />
              <div className="absolute top-10 right-10 bg-white text-black w-24 h-24 rounded-full flex flex-col items-center justify-center font-black leading-none rotate-12">
                <span className="text-2xl">60%</span>
                <span className="text-[10px] uppercase">OFF</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Brand Logos Section */}
      <section className="py-20 bg-black border-y border-white/5">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-wrap justify-center items-center gap-12 md:gap-24 opacity-30 grayscale contrast-125">
            <span className="text-2xl font-black tracking-tighter uppercase">
              SONY
            </span>
            <span className="text-2xl font-black tracking-tighter uppercase">
              APPLE
            </span>
            <span className="text-2xl font-black tracking-tighter uppercase">
              SAMSUNG
            </span>
            <span className="text-2xl font-black tracking-tighter uppercase">
              BOSE
            </span>
            <span className="text-2xl font-black tracking-tighter uppercase">
              BEATS
            </span>
          </div>
        </div>
      </section>

      {/* New Arrivals Section */}
      <section className="py-24 bg-black">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-black uppercase tracking-tighter">
              New <span className="text-stroke">Arrivals</span>
            </h2>
            <p className="text-zinc-500 mt-4 uppercase tracking-widest text-xs font-bold">
              Fresh deals added daily
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
            {[
              {
                name: "Smart Speaker G2",
                price: 129,
                img: "https://images.unsplash.com/photo-1608156639585-34a0a56ee6c9?auto=format&fit=crop&q=80&w=600",
              },
              {
                name: "Mechanical Keyboard",
                price: 159,
                img: "https://images.unsplash.com/photo-1511467687858-23d96c32e4ae?auto=format&fit=crop&q=80&w=600",
              },
              {
                name: "Wireless Earbuds",
                price: 89,
                img: "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?auto=format&fit=crop&q=80&w=600",
              },
            ].map((p, i) => (
              <motion.div
                key={i}
                whileHover={{ scale: 1.02 }}
                className="group"
              >
                <div className="relative rounded-3xl overflow-hidden bg-zinc-900 mb-6">
                  <img
                    src={p.img}
                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-all" />
                  <div className="absolute bottom-6 left-6 opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 transition-all">
                    <button className="bg-white text-black px-6 py-2 rounded-full font-bold text-xs uppercase tracking-widest">
                      Add to Cart
                    </button>
                  </div>
                </div>
                <h4 className="font-bold uppercase text-lg mb-1">{p.name}</h4>
                <span className="text-brand-red font-black text-xl">
                  ${p.price}
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 bg-zinc-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              {
                icon: Zap,
                title: "Fast Delivery",
                desc: "Get your items within 24-48 hours of ordering.",
              },
              {
                icon: Shield,
                title: "Secure Payment",
                desc: "100% secure payment processing for your peace of mind.",
              },
              {
                icon: Truck,
                title: "Free Shipping",
                desc: "Free shipping on all orders over $100 during sale week.",
              },
            ].map((feature, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                viewport={{ once: true }}
                className="p-8 bg-zinc-900/50 rounded-2xl border border-white/5 hover:border-brand-red/30 transition-all group"
              >
                <div className="w-14 h-14 bg-brand-red/10 rounded-xl flex items-center justify-center text-brand-red mb-6 group-hover:bg-brand-red group-hover:text-white transition-all">
                  <feature.icon size={28} />
                </div>
                <h3 className="text-xl font-bold uppercase mb-4">
                  {feature.title}
                </h3>
                <p className="text-zinc-500 leading-relaxed">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-24 bg-black relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-black uppercase tracking-tighter mb-4">
              What Our <span className="text-stroke">Customers Say</span>
            </h2>
            <div className="flex justify-center gap-1 text-brand-red">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={20} fill="currentColor" />
              ))}
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                name: "Alex Johnson",
                text: "The best Blessed Friday deals I've ever seen. The shipping was incredibly fast!",
              },
              {
                name: "Sarah Miller",
                text: "Incredible quality products at half the price. I'm definitely coming back next year.",
              },
              {
                name: "Mike Ross",
                text: "Customer support was very helpful when I had questions about my order. 10/10!",
              },
            ].map((t, i) => (
              <div
                key={i}
                className="p-8 bg-zinc-900/50 rounded-3xl border border-white/5 italic text-zinc-400"
              >
                <p className="mb-6">"{t.text}"</p>
                <div className="flex items-center gap-4 not-italic">
                  <div className="w-10 h-10 bg-zinc-800 rounded-full" />
                  <span className="font-bold text-white uppercase text-sm tracking-widest">
                    {t.name}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-24 bg-zinc-950 border-b border-white/5">
        <div className="max-w-3xl mx-auto px-4">
          <h2 className="text-4xl font-black uppercase tracking-tighter mb-12 text-center">
            Frequently Asked <span className="text-stroke">Questions</span>
          </h2>
          <div className="space-y-2">
            <FAQItem
              question="When does the sale start?"
              answer="Our Blessed Friday Bonanza officially starts at midnight on Friday, but early access is available for newsletter subscribers."
            />
            <FAQItem
              question="Do you offer international shipping?"
              answer="Yes, we ship to over 50 countries worldwide. Shipping times and costs vary by location."
            />
            <FAQItem
              question="What is your return policy?"
              answer="We offer a 30-day money-back guarantee on all products purchased during the Blessed Friday week."
            />
            <FAQItem
              question="Are the deals available in-store?"
              answer="This is an online-exclusive event to ensure everyone gets a fair chance at the limited stock."
            />
          </div>
        </div>
      </section>

      {/* Blog / Latest News Section */}
      <section className="py-24 bg-black">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex justify-between items-end mb-16">
            <div>
              <span className="text-brand-red font-black uppercase tracking-[0.3em] text-xs mb-4 block">
                Our Blog
              </span>
              <h2 className="text-5xl font-black uppercase tracking-tighter">
                Latest <span className="text-stroke">News</span>
              </h2>
            </div>
            <button className="text-zinc-500 hover:text-white font-bold uppercase tracking-widest text-sm transition-colors">
              Read All Articles
            </button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: "Top 10 Tech Gifts for 2024",
                date: "Oct 24, 2024",
                img: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&q=80&w=600",
              },
              {
                title: "How to Choose the Right Headphones",
                date: "Oct 20, 2024",
                img: "https://images.unsplash.com/photo-1484704849700-f032a568e944?auto=format&fit=crop&q=80&w=600",
              },
              {
                title: "Blessed Friday Survival Guide",
                date: "Oct 15, 2024",
                img: "https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?auto=format&fit=crop&q=80&w=600",
              },
            ].map((post, i) => (
              <motion.div
                key={i}
                whileHover={{ y: -10 }}
                className="group cursor-pointer"
              >
                <div className="aspect-video rounded-2xl overflow-hidden mb-6">
                  <img
                    src={post.img}
                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <span className="text-brand-red text-[10px] font-black uppercase tracking-widest mb-2 block">
                  {post.date}
                </span>
                <h4 className="text-xl font-bold uppercase leading-tight group-hover:text-brand-red transition-colors">
                  {post.title}
                </h4>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 relative overflow-hidden">
        <div
          className="absolute inset-0 z-0 bg-fixed bg-cover bg-center opacity-20 grayscale mix-blend-overlay"
          style={{
            backgroundImage:
              'url("https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?auto=format&fit=crop&q=80&w=2000")',
          }}
        />
        <div className="absolute inset-0 bg-brand-red" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <h2 className="text-5xl md:text-7xl font-black text-white uppercase tracking-tighter mb-8">
            DON'T MISS THE <br /> BONANZA!
          </h2>
          <p className="text-white/80 text-xl mb-12 max-w-2xl mx-auto">
            Subscribe to our newsletter and get an extra 10% off on your first
            purchase during the Blessed Friday week.
          </p>
          <form className="max-w-lg mx-auto flex gap-4">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-grow bg-white/20 border border-white/30 rounded-full px-6 py-4 text-white placeholder:text-white/50 focus:outline-none focus:bg-white/30 transition-all"
            />
            <button className="bg-black text-white px-8 py-4 rounded-full font-black uppercase tracking-widest hover:bg-zinc-900 transition-all">
              Join
            </button>
          </form>
        </div>
      </section>
    </div>
  );
};
