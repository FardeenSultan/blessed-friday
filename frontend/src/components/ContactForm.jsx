import { useForm } from 'react-hook-form';
// eslint-disable-next-line no-unused-vars
import { motion } from 'motion/react';

export const ContactForm = () => {
  const { register, handleSubmit, formState: { errors } } = useForm();

  const onSubmit = (data) => {
    console.log(data);
    alert('Message sent successfully!');
  };

  return (
    <motion.div 
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      className="bg-zinc-900/50 p-8 rounded-2xl border border-white/5"
    >
      <h2 className="text-3xl font-black mb-8 uppercase tracking-tight">Send us a message</h2>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-xs font-bold uppercase tracking-widest text-zinc-500 mb-2">Full Name</label>
            <input
              {...register('name', { required: true })}
              className="w-full bg-zinc-800 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-brand-red transition-colors"
              placeholder="John Doe"
            />
            {errors.name && <span className="text-brand-red text-xs mt-1">Required</span>}
          </div>
          <div>
            <label className="block text-xs font-bold uppercase tracking-widest text-zinc-500 mb-2">Email Address</label>
            <input
              {...register('email', { required: true, pattern: /^\S+@\S+$/i })}
              className="w-full bg-zinc-800 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-brand-red transition-colors"
              placeholder="john@example.com"
            />
            {errors.email && <span className="text-brand-red text-xs mt-1">Valid email required</span>}
          </div>
        </div>
        <div>
          <label className="block text-xs font-bold uppercase tracking-widest text-zinc-500 mb-2">Subject</label>
          <input
            {...register('subject', { required: true })}
            className="w-full bg-zinc-800 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-brand-red transition-colors"
            placeholder="How can we help?"
          />
        </div>
        <div>
          <label className="block text-xs font-bold uppercase tracking-widest text-zinc-500 mb-2">Message</label>
          <textarea
            {...register('message', { required: true })}
            rows={5}
            className="w-full bg-zinc-800 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-brand-red transition-colors resize-none"
            placeholder="Your message here..."
          />
        </div>
        <button
          type="submit"
          className="w-full bg-brand-red text-white py-4 rounded-xl font-black uppercase tracking-widest hover:bg-red-600 transition-all transform hover:scale-[1.02] active:scale-[0.98]"
        >
          Send Message
        </button>
      </form>
    </motion.div>
  );
};
