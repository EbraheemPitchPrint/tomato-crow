'use client';

import React, { useState } from 'react';

export function Newsletter() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    setStatus('success');
    setEmail('');
    
    setTimeout(() => setStatus('idle'), 3000);
  };

  return (
    <section className="relative py-20 bg-gradient-to-br from-[#632ef1] via-[#7c3aed] to-[#8b5cf6] overflow-hidden">
      {/* Decorative Background Elements */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-10 left-10 w-64 h-64 bg-white rounded-full blur-3xl" />
        <div className="absolute bottom-10 right-10 w-96 h-96 bg-white rounded-full blur-3xl" />
      </div>

      <div className="container relative z-10 px-4 mx-auto max-w-4xl text-center">
        {/* Icon */}
        <div className="inline-flex items-center justify-center w-16 h-16 mb-6 bg-white/20 backdrop-blur-sm rounded-full">
          <svg 
            className="w-8 h-8 text-white" 
            fill="none" 
            stroke="currentColor" 
            viewBox="0 0 24 24"
          >
            <path 
              strokeLinecap="round" 
              strokeLinejoin="round" 
              strokeWidth={2} 
              d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" 
            />
          </svg>
        </div>

        {/* Headline */}
        <h2 className="mb-4 text-4xl md:text-5xl font-bold text-white leading-tight">
          Before You Leave...
        </h2>

        {/* Subheadline */}
        <p className="mb-10 text-lg md:text-xl text-white/90 max-w-2xl mx-auto leading-relaxed">
          Grab your free <span className="font-semibold">Print Shop Growth Guide</span> sent directly to your inbox.
        </p>

        {/* Email Form */}
        <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-4 max-w-xl mx-auto">
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your email address"
            required
            disabled={status === 'loading' || status === 'success'}
            className="flex-1 px-6 py-4 text-base text-slate-900 placeholder-slate-400 bg-white rounded-full border-2 border-transparent focus:outline-none focus:border-white/50 focus:ring-4 focus:ring-white/20 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
          />
          <button
            type="submit"
            disabled={status === 'loading' || status === 'success'}
            className="px-8 py-4 text-base font-bold tracking-wide text-[#632ef1] uppercase bg-white rounded-full shadow-lg hover:bg-white/95 hover:shadow-xl transition-all transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none whitespace-nowrap"
          >
            {status === 'loading' ? 'Sending...' : status === 'success' ? '✓ Sent!' : 'Get Free Guide'}
          </button>
        </form>

        {/* Success Message */}
        {status === 'success' && (
          <div className="mt-6 p-4 bg-white/20 backdrop-blur-sm border border-white/30 rounded-xl">
            <p className="text-white font-medium">
              🎉 Check your inbox! Your Print Shop Growth Guide is on its way.
            </p>
          </div>
        )}

        {/* Trust Badge */}
        <div className="mt-8 flex items-center justify-center gap-2 text-white/80 text-sm">
          <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clipRule="evenodd" />
          </svg>
          <span>We respect your privacy. Unsubscribe anytime.</span>
        </div>
      </div>
    </section>
  );
}

export default Newsletter;
