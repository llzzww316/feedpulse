export default function Hero() {
  return (
    <section className="relative py-32 px-6 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-emerald-950/50 to-transparent pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-emerald-500/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="relative max-w-4xl mx-auto text-center">
        <div className="inline-block px-4 py-1.5 rounded-full bg-emerald-950/80 border border-emerald-500/30 text-sm text-emerald-400 mb-8">
          AI-Powered Feedback Intelligence
        </div>

        <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
          Stop Guessing,<br />
          <span className="gradient-text">Start Listening</span>
        </h1>

        <p className="text-xl md:text-2xl text-gray-400 mb-12 max-w-2xl mx-auto">
          AI-powered feedback analysis that tells you exactly what your users want.
          Turn scattered feedback into clear product roadmap.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="#waitlist"
            className="px-8 py-4 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 text-white font-semibold hover:opacity-90 transition-opacity"
          >
            Join the Waitlist
          </a>
          <a
            href="#how-it-works"
            className="px-8 py-4 rounded-xl border border-gray-700 text-gray-300 font-semibold hover:border-gray-500 transition-colors"
          >
            See How It Works
          </a>
        </div>
      </div>
    </section>
  );
}
