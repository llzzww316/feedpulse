export default function HowItWorks() {
  const steps = [
    {
      number: '01',
      title: 'Connect Your Sources',
      description: 'Import feedback from Intercom, Zendesk, Typeform, or direct API. We integrate with all major platforms in minutes.',
    },
    {
      number: '02',
      title: 'AI Analyzes Everything',
      description: 'Our AI reads every piece of feedback, categorizes it, scores the impact, and identifies patterns you would have missed.',
    },
    {
      number: '03',
      title: 'Take Action',
      description: 'Get a prioritized roadmap with clear recommendations. Build what matters most, faster than ever before.',
    },
  ];

  return (
    <section id="how-it-works" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">
            From chaos to <span className="gradient-text">clarity</span> in 3 steps
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Setting up FeedPulse takes less than 5 minutes. No credit card required.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-12">
          {steps.map((step, index) => (
            <div key={index} className="relative">
              <div className="text-8xl font-bold text-emerald-500/10 absolute -top-4 -left-2">
                {step.number}
              </div>
              <div className="relative pt-12">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-emerald-500 to-teal-500 flex items-center justify-center text-white font-bold mb-6">
                  {index + 1}
                </div>
                <h3 className="text-xl font-semibold mb-3">{step.title}</h3>
                <p className="text-gray-400 leading-relaxed">{step.description}</p>
              </div>
              {index < steps.length - 1 && (
                <div className="hidden md:block absolute top-16 right-0 translate-x-1/2 w-24 h-px bg-gradient-to-r from-emerald-500/50 to-transparent" />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
