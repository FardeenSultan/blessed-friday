import { Mail, Phone, MapPin, Clock, Facebook, Twitter, Instagram, Youtube } from 'lucide-react';
// eslint-disable-next-line no-unused-vars
import { motion } from 'motion/react';

export const ContactInfo = () => {
  return (
    <motion.div 
      initial={{ opacity: 0, x: 20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      className="space-y-12"
    >
      <div>
        <h2 className="text-3xl font-black mb-8 uppercase tracking-tight">Contact Information</h2>
        <p className="text-zinc-400 leading-relaxed mb-8">
          Have questions about our Blessed Friday deals? Our team is here to help you get the best savings of the year.
        </p>
        
        <div className="space-y-6">
          <div className="flex items-start gap-4">
            <div className="bg-brand-red/10 p-3 rounded-lg text-brand-red">
              <Phone size={24} />
            </div>
            <div>
              <h4 className="font-bold uppercase text-sm tracking-wider">Phone</h4>
              <p className="text-zinc-400">+1 (555) 000-1234</p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="bg-brand-red/10 p-3 rounded-lg text-brand-red">
              <Mail size={24} />
            </div>
            <div>
              <h4 className="font-bold uppercase text-sm tracking-wider">Email</h4>
              <p className="text-zinc-400">support@blessedfriday.com</p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="bg-brand-red/10 p-3 rounded-lg text-brand-red">
              <MapPin size={24} />
            </div>
            <div>
              <h4 className="font-bold uppercase text-sm tracking-wider">Address</h4>
              <p className="text-zinc-400">123 Savings Blvd, Discount City, NY 10001</p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="bg-brand-red/10 p-3 rounded-lg text-brand-red">
              <Clock size={24} />
            </div>
            <div>
              <h4 className="font-bold uppercase text-sm tracking-wider">Support Hours</h4>
              <p className="text-zinc-400">Mon - Fri: 9am - 6pm EST</p>
              <p className="text-zinc-400 font-bold text-brand-red mt-1">24/7 Support during Blessed Friday week!</p>
            </div>
          </div>
        </div>
      </div>

      <div>
        <h4 className="font-bold uppercase text-sm tracking-wider mb-4">Follow Us</h4>
        <div className="flex gap-4">
          {[Facebook, Twitter, Instagram, Youtube].map((Icon, i) => (
            <a 
              key={i} 
              href="#" 
              className="w-12 h-12 bg-zinc-900 rounded-full flex items-center justify-center border border-white/5 hover:bg-brand-red hover:text-white transition-all"
            >
              <Icon size={20} />
            </a>
          ))}
        </div>
      </div>
    </motion.div>
  );
};
