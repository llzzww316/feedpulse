'use client';

import { useState } from 'react';

export default function WaitlistForm() {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    if (!email) {
      setError('Please enter your email address');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError('Please enter a valid email address');
      return;
    }

    // Save to localStorage
    const waitlist = JSON.parse(localStorage.getItem('feedpulse_waitlist') || '[]');
    if (!waitlist.includes(email)) {
      waitlist.push(email);
      localStorage.setItem('feedpulse_waitlist', JSON.stringify(waitlist));
    }

    setSubmitted(true);
  };

  return (
    <section id="waitlist" className="py-24 px-6">
      <div className="max-w-2xl mx-auto text-center">
        <div className="p-12 rounded-3xl bg-gradient-to-b from-emerald-950/50 to-gray-900 border border-emerald-500/30">
          {submitted ? (
            <div className="py-8">
              <div className="w-16 h-16 rounded-full bg-emerald-500/20 flex items-center justify-center mx-auto mb-6">
                <svg className="w-8 h-8 text-emerald-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold mb-2">You&apos;re on the list!</h3>
              <p className="text-gray-400">
                Thanks for joining. We&apos;ll be in touch when FeedPulse is ready for you.
              </p>
            </div>
          ) : (
            <>
              <h2 className="text-3xl font-bold mb-4">
                Join the <span className="gradient-text">Waitlist</span>
              </h2>
              <p className="text-gray-400 mb-8">
                Be the first to know when we launch. Early access members get 3 months of Pro free.
              </p>

              <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-4">
                <input
                  type="email"
                  placeholder="you@yourproduct.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="flex-1 px-6 py-4 rounded-xl bg-gray-800 border border-gray-700 text-white placeholder-gray-500 focus:outline-none focus:border-emerald-500 transition-colors"
                />
                <button
                  type="submit"
                  className="px-8 py-4 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 text-white font-semibold hover:opacity-90 transition-opacity"
                >
                  Join Waitlist
                </button>
              </form>

              {error && (
                <p className="mt-4 text-red-400 text-sm">{error}</p>
              )}

              <p className="mt-6 text-gray-500 text-sm">
                No spam, ever. We&apos;ll only email you about FeedPulse.
              </p>
            </>
          )}
        </div>
      </div>
    </section>
  );
}
