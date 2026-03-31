export default function Pricing() {
  const plans = [
    {
      name: 'Free',
      price: '$0',
      period: 'forever',
      description: 'Perfect for solo founders just getting started with feedback analysis.',
      features: ['50 feedbacks per month', 'Auto-categorization', 'Basic priority scoring', '1 product'],
      cta: 'Get Started',
      highlighted: false,
    },
    {
      name: 'Pro',
      price: '$9',
      period: '/month',
      description: 'For indie hackers who need unlimited feedback analysis.',
      features: ['Unlimited feedbacks', 'Advanced AI insights', 'Priority scoring', '1 product', 'Export reports'],
      cta: 'Join Waitlist',
      highlighted: true,
    },
    {
      name: 'Team',
      price: '$29',
      period: '/month',
      description: 'For growing teams managing multiple SaaS products.',
      features: ['Everything in Pro', 'Multiple products', 'Team collaboration', 'API access', 'Priority support'],
      cta: 'Join Waitlist',
      highlighted: false,
    },
  ];

  return (
    <section id="pricing" className="py-24 px-6 bg-gray-900/50">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">
            Simple, transparent <span className="gradient-text">pricing</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Start free, upgrade when you need more. No hidden fees, cancel anytime.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {plans.map((plan, index) => (
            <div
              key={index}
              className={`relative p-8 rounded-2xl border transition-colors hover-glow ${
                plan.highlighted
                  ? 'bg-gradient-to-b from-emerald-950/80 to-gray-900 border-emerald-500/50'
                  : 'bg-gray-900 border-gray-800 hover:border-emerald-500/30'
              }`}
            >
              {plan.highlighted && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-gradient-to-r from-emerald-500 to-teal-500 text-sm font-semibold">
                  Most Popular
                </div>
              )}

              <h3 className="text-xl font-semibold mb-2">{plan.name}</h3>
              <div className="flex items-baseline gap-1 mb-4">
                <span className="text-4xl font-bold">{plan.price}</span>
                <span className="text-gray-500">{plan.period}</span>
              </div>
              <p className="text-gray-400 text-sm mb-6">{plan.description}</p>

              <ul className="space-y-3 mb-8">
                {plan.features.map((feature, i) => (
                  <li key={i} className="flex items-center gap-3 text-sm">
                    <svg className="w-5 h-5 text-emerald-500 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span className="text-gray-300">{feature}</span>
                  </li>
                ))}
              </ul>

              <a
                href="#waitlist"
                className={`block text-center py-3 px-6 rounded-xl font-semibold transition-opacity ${
                  plan.highlighted
                    ? 'bg-gradient-to-r from-emerald-500 to-teal-500 text-white hover:opacity-90'
                    : 'bg-gray-800 text-gray-300 hover:bg-gray-700'
                }`}
              >
                {plan.cta}
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
