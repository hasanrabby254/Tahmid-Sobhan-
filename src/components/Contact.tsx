import { motion } from 'motion/react';
import { Mail, Phone, MapPin, Send } from 'lucide-react';
import React, { useState } from 'react';

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent'>('idle');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('sending');
    // Simulated form submission
    setTimeout(() => {
      setStatus('sent');
      setFormData({ name: '', email: '', message: '' });
      setTimeout(() => setStatus('idle'), 3000);
    }, 1500);
  };

  return (
    <section id="contact" className="py-24 bg-white dark:bg-[#030014] transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-10% 0px" }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="text-center mb-16"
        >
          <h2 className="font-poppins text-3xl md:text-4xl font-bold text-text-dark mb-4">
            Get In <span className="text-purple-deep">Touch</span>
          </h2>
          <div className="w-20 h-1 bg-gold-accent mx-auto rounded-full"></div>
        </motion.div>

        <div className="grid lg:grid-cols-5 gap-12 items-start">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-2 space-y-8"
          >
            <h3 className="font-poppins text-2xl font-bold text-text-dark mb-2">Let's Connect</h3>
            <p className="text-slate-600 dark:text-slate-400 mb-8">
              Whether you have an event to plan, a marketing strategy to discuss, or just want to say hi, my inbox is always open.
            </p>

            <div className="space-y-6">
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-bg-lavender dark:bg-white/[0.03] flex items-center justify-center text-purple-deep dark:text-purple-300 rounded-lg shadow-sm border border-bg-lavender dark:border-white/5">
                  <Phone size={20} />
                </div>
                <div>
                  <p className="text-sm text-slate-500 dark:text-slate-400 font-medium">Call Me</p>
                  <p className="text-lg font-semibold text-text-dark">01764962538</p>
                </div>
              </div>

              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-bg-lavender dark:bg-white/[0.03] flex items-center justify-center text-purple-deep dark:text-purple-300 rounded-lg shadow-sm border border-bg-lavender dark:border-white/5">
                  <Mail size={20} />
                </div>
                <div>
                  <p className="text-sm text-slate-500 dark:text-slate-400 font-medium">Email Me</p>
                  <a href="mailto:tahmidsami31135@gmail.com" className="text-lg font-semibold text-text-dark hover:text-purple-deep dark:hover:text-purple-300 transition-colors">
                    tahmidsami31135@gmail.com
                  </a>
                </div>
              </div>

              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-bg-lavender dark:bg-white/[0.03] flex items-center justify-center text-purple-deep dark:text-purple-300 rounded-lg shadow-sm border border-bg-lavender dark:border-white/5">
                  <MapPin size={20} />
                </div>
                <div>
                  <p className="text-sm text-slate-500 dark:text-slate-400 font-medium">Location</p>
                  <p className="text-lg font-semibold text-text-dark">Dhaka, Bangladesh</p>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="lg:col-span-3 bg-white dark:bg-white/[0.02] p-8 md:p-10 rounded-2xl border border-bg-lavender dark:border-white/5 shadow-[0_4px_20px_-4px_rgba(237,233,254,1)] dark:shadow-[inset_0_1px_0_0_rgba(255,255,255,0.05)]"
          >
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label htmlFor="name" className="text-sm font-medium text-slate-700 dark:text-slate-300">Your Name</label>
                  <input
                    type="text"
                    id="name"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-4 py-3 bg-white dark:bg-white/[0.03] border border-bg-lavender dark:border-white/10 rounded-lg outline-none focus:border-purple-deep focus:ring-2 focus:ring-bg-lavender dark:focus:ring-white/20 transition-all text-text-dark dark:text-white dark:placeholder-gray-400"
                    placeholder="John Doe"
                  />
                </div>
                <div className="space-y-2">
                  <label htmlFor="email" className="text-sm font-medium text-slate-700 dark:text-slate-300">Your Email</label>
                  <input
                    type="email"
                    id="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-4 py-3 bg-white dark:bg-white/[0.03] border border-bg-lavender dark:border-white/10 rounded-lg outline-none focus:border-purple-deep focus:ring-2 focus:ring-bg-lavender dark:focus:ring-white/20 transition-all text-text-dark dark:text-white dark:placeholder-gray-400"
                    placeholder="john@example.com"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label htmlFor="message" className="text-sm font-medium text-slate-700 dark:text-slate-300">Message</label>
                <textarea
                  id="message"
                  required
                  rows={5}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full px-4 py-3 bg-white dark:bg-white/[0.03] border border-bg-lavender dark:border-white/10 rounded-lg outline-none focus:border-purple-deep focus:ring-2 focus:ring-bg-lavender dark:focus:ring-white/20 transition-all text-text-dark dark:text-white dark:placeholder-gray-400 resize-none"
                  placeholder="How can I help you?"
                ></textarea>
              </div>
              <button
                type="submit"
                disabled={status !== 'idle'}
                className="w-full py-4 bg-gold-accent hover:bg-gold-dark text-white font-semibold rounded-lg transition-all duration-300 flex items-center justify-center space-x-2 disabled:opacity-70"
              >
                {status === 'idle' ? (
                  <>
                    <span>Send Message</span>
                    <Send size={18} />
                  </>
                ) : status === 'sending' ? (
                  <span>Sending...</span>
                ) : (
                  <span>Message Sent!</span>
                )}
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
