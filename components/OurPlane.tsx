import React from 'react'
import { Check, X } from 'lucide-react'

const plans = [
  {
    name: 'Basic',
    price: '$1,500',
    description: 'Perfect for beginners and small projects',
    features: [
      '3-5 Custom Pages',
      'Responsive Design',
      'React + Tailwind',
      'Basic SEO',
      'Fast Delivery (7-10 Days)',
      '7-Day Support After Delivery',
    ],
    notIncluded: ['Backend / API', 'CMS', 'Advanced Animations'],
    popular: false,
  },
  {
    name: 'Standard',
    price: '$5,000',
    description: 'Most Popular - Ideal Balance of Price & Features',
    features: [
      '6-12 Custom Pages',
      'Animations + Interactions',
      'Simple Blog or CMS',
      'Form Integrations (EmailJS or Similar)',
      'Advanced SEO + Analytics',
      'Delivery in 2-4 Weeks',
      '30-Day Support',
    ],
    notIncluded: ['Full Backend', 'User Authentication'],
    popular: true,
  },
  {
    name: 'Premium',
    price: '$12,000+',
    description: 'Complete Solution for Large & Advanced Projects',
    features: [
      'Full Custom Design',
      'Full-stack (Node/Express or Firebase)',
      'User Login + Dashboard',
      'E-commerce or Advanced Features',
      'Performance & Security Optimization',
      'Monthly Maintenance (Optional)',
      'Extended Support + Training',
    ],
    notIncluded: [],
    popular: false,
  },
]

const Pricing: React.FC = () => {
  return (
    <section className="py-20">
      <div className="container mx-auto px-6">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-4 text-light-heading dark:text-lightest-slate">
          Pricing Plans
        </h2>
        <p className="text-xl text-center text-light-text dark:text-light-slate mb-12 max-w-3xl mx-auto">
          Choose the plan that fits your project - all plans include modern design, clean code,
          and fast delivery.
        </p>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`relative rounded-2xl overflow-hidden border ${
                plan.popular
                  ? 'border-cyan-500 shadow-2xl shadow-cyan-500/20 scale-105'
                  : 'border-gray-600/50'
              } bg-light-bg/80 dark:bg-light-navy/80 backdrop-blur-sm p-8 transition-all duration-300 hover:shadow-xl hover:bg-light-bg/90 dark:hover:bg-light-navy/90`}
            >
              {plan.popular && (
                <span className="absolute top-0 right-0 bg-cyan-500 text-white text-xs font-bold px-4 py-1 rounded-bl-lg">
                  Most Popular
                </span>
              )}

              <h3 className="text-2xl font-bold text-light-heading dark:text-lightest-slate mb-4">
                {plan.name}
              </h3>
              <div className="text-4xl font-extrabold text-cyan-400 mb-2">
                {plan.price}
              </div>
              <p className="text-light-text dark:text-light-slate mb-8">{plan.description}</p>

              <ul className="space-y-4 mb-8">
                {plan.features.map((feature, idx) => (
                  <li key={idx} className="flex items-center text-light-text dark:text-light-slate">
                    <Check className="w-5 h-5 text-green-400 mr-3 flex-shrink-0" />
                    {feature}
                  </li>
                ))}
                {plan.notIncluded.map((item, idx) => (
                  <li
                    key={idx}
                    className="flex items-center text-light-text/50 dark:text-light-slate/50 line-through"
                  >
                    <X className="w-5 h-5 text-red-400 mr-3 flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>

              <a
                href="https://wa.me/+971553472783"
                target="_blank"
                rel="noopener noreferrer"
                className={`block text-center py-4 rounded-lg font-semibold transition-all duration-300 ${
                  plan.popular
                    ? 'bg-cyan-500 hover:bg-cyan-600 text-gray-900'
                    : 'bg-light-accent/10 dark:bg-accent/10 hover:bg-light-accent/20 dark:hover:bg-accent/20 text-light-accent dark:text-accent'
                }`}
              >
                Get Started
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Pricing
