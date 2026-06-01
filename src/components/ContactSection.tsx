// components/ContactSection.tsx
"use client";

import { useState, FormEvent } from 'react';

export const ContactSection = () => {
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setStatus('sending');
    
    // Simulate API call
    setTimeout(() => {
      setStatus('sent');
      setEmail('');
      setMessage('');
      setTimeout(() => setStatus('idle'), 3000);
    }, 1500);
  };

  return (
    <section id="contact" className="relative mx-auto max-w-7xl px-4 sm:px-6 py-16 md:py-32 overflow-hidden">
      {/* Ambient Background */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[min(800px,100vw)] h-[min(800px,100vw)] bg-emerald-500/5 rounded-full blur-[150px] -z-10" />
      
      <div className="glass rounded-3xl md:rounded-[4rem] p-6 sm:p-8 md:p-12 lg:p-20 relative overflow-hidden">
        {/* Animated Grid Background */}
        <div 
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `
              linear-gradient(90deg, rgba(16, 185, 129, 0.3) 1px, transparent 1px),
              linear-gradient(180deg, rgba(16, 185, 129, 0.3) 1px, transparent 1px)
            `,
            backgroundSize: '50px 50px',
          }}
        />

        <div className="relative z-10">
          {/* Header */}
          <div className="text-center mb-10 md:mb-16">
            <span className="inline-block px-4 py-1.5 rounded-full border border-emerald-500/20 bg-emerald-500/5 text-xs font-black tracking-widest text-emerald-400 uppercase mb-4 md:mb-6">
              Get In Touch
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-8xl font-black tracking-tighter text-white mb-4 md:mb-6">
              Let's Build
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-blue-400">
                Something Great
              </span>
            </h2>
            <p className="text-base sm:text-lg md:text-xl text-zinc-400 max-w-2xl mx-auto px-2">
              Have a project in mind? Let's discuss how we can work together to bring your vision to life.
            </p>
          </div>

          {/* Contact Options */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6 mb-10 md:mb-16">
            <a 
              href="mailto:tummyisrael@gmail.com"
              className="group glass rounded-2xl md:rounded-3xl p-6 sm:p-8 transition-all duration-500 hover:bg-white/5 hover:border-emerald-500/30 md:hover:-translate-y-2"
            >
              <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-emerald-500/10 flex items-center justify-center mb-4 sm:mb-6 group-hover:bg-emerald-500/20 transition-all duration-500 group-hover:scale-110">
                <svg className="w-6 h-6 sm:w-7 sm:h-7 text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </div>
              <h3 className="text-lg font-bold text-white mb-2">Email</h3>
              <p className="text-sm text-zinc-500 break-all">tummyisrael@gmail.com</p>
            </a>

            <a 
              href="https://linkedin.com/in/yourusername"
              target="_blank"
              rel="noopener noreferrer"
              className="group glass rounded-2xl md:rounded-3xl p-6 sm:p-8 transition-all duration-500 hover:bg-white/5 hover:border-emerald-500/30 md:hover:-translate-y-2"
            >
              <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-blue-500/10 flex items-center justify-center mb-4 sm:mb-6 group-hover:bg-blue-500/20 transition-all duration-500 group-hover:scale-110">
                <svg className="w-6 h-6 sm:w-7 sm:h-7 text-blue-400" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                </svg>
              </div>
              <h3 className="text-lg font-bold text-white mb-2">LinkedIn</h3>
              <p className="text-sm text-zinc-500">Connect professionally</p>
            </a>

            <a 
              href="https://github.com/TummyIsrael"
              target="_blank"
              rel="noopener noreferrer"
              className="group glass rounded-2xl md:rounded-3xl p-6 sm:p-8 transition-all duration-500 hover:bg-white/5 hover:border-emerald-500/30 md:hover:-translate-y-2 sm:col-span-2 md:col-span-1"
            >
              <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-purple-500/10 flex items-center justify-center mb-4 sm:mb-6 group-hover:bg-purple-500/20 transition-all duration-500 group-hover:scale-110">
                <svg className="w-6 h-6 sm:w-7 sm:h-7 text-purple-400" fill="currentColor" viewBox="0 0 24 24">
                  <path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd" />
                </svg>
              </div>
              <h3 className="text-lg font-bold text-white mb-2">GitHub</h3>
              <p className="text-sm text-zinc-500">github.com/TummyIsrael</p>
            </a>
          </div>

          {/* Quick Contact Form */}
          <form onSubmit={handleSubmit} className="max-w-2xl mx-auto">
            <div className="space-y-6">
              <div className="relative">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Your email address"
                  required
                  className="w-full px-5 py-4 sm:px-8 sm:py-5 rounded-2xl bg-white/5 border border-white/10 text-white placeholder-zinc-500 focus:border-emerald-500/50 focus:bg-white/10 transition-all duration-300 outline-none text-base"
                />
              </div>

              <div className="relative">
                <textarea
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell me about your project..."
                  required
                  rows={5}
                  className="w-full px-5 py-4 sm:px-8 sm:py-5 rounded-2xl bg-white/5 border border-white/10 text-white placeholder-zinc-500 focus:border-emerald-500/50 focus:bg-white/10 transition-all duration-300 outline-none resize-none text-base"
                />
              </div>

              <button
                type="submit"
                disabled={status === 'sending'}
                className="group relative w-full px-8 py-5 sm:py-6 rounded-2xl bg-emerald-500 text-black font-bold text-base sm:text-lg transition-all duration-500 hover:shadow-[0_0_40px_rgba(16,185,129,0.6)] md:hover:scale-[1.02] active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed overflow-hidden"
              >
                {/* Animated Background */}
                <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent translate-x-[-200%] group-hover:translate-x-[200%] transition-transform duration-1000" />
                
                <span className="relative">
                  {status === 'idle' && 'Send Message'}
                  {status === 'sending' && 'Sending...'}
                  {status === 'sent' && '✓ Message Sent!'}
                  {status === 'error' && 'Try Again'}
                </span>
              </button>
            </div>

            {status === 'sent' && (
              <p className="text-center text-emerald-400 mt-6 animate-fadeIn">
                Thanks for reaching out! I'll get back to you soon.
              </p>
            )}
          </form>
        </div>

        {/* Decorative Elements */}
        <div className="absolute top-10 right-10 w-40 h-40 bg-emerald-500/5 rounded-full blur-3xl" />
        <div className="absolute bottom-10 left-10 w-40 h-40 bg-blue-500/5 rounded-full blur-3xl" />
      </div>
    </section>
  );
};
