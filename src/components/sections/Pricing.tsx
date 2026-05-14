import React from 'react';
import { motion } from 'motion/react';
import { Check, Rocket, Zap, Globe } from 'lucide-react';
import { Link } from 'react-router-dom';

const plans = [
  {
    name: 'Starter',
    icon: Zap,
    price: '49',
    description: 'Perfect for small businesses and new entrepreneurs.',
    features: [
      'Up to 5,000 Emails/Mo',
      'Basic Automation',
      'Standard Templates',
      'Email Support',
      'Real-time Analytics',
    ],
    cta: 'Start with Starter',
    popular: false,
    color: 'blue',
  },
  {
    name: 'Pro',
    icon: Rocket,
    price: '99',
    description: 'Our most popular plan for growing marketing teams.',
    features: [
      'Up to 25,000 Emails/Mo',
      'Advanced Automation',
      'Premium Templates',
      'Priority 24/7 Support',
      'A/B Testing Tools',
      'White-label Reports',
    ],
    cta: 'Upgrade to Pro',
    popular: true,
    color: 'blue',
  },
  {
    name: 'Enterprise',
    icon: Globe,
    price: '299',
    description: 'Scalable solutions for large-scale bulk campaigns.',
    features: [
      'Unlimited Emails/Mo',
      'Custom Dedicated IP',
      'Enterprise API Access',
      'Personal Account Manager',
      'Advanced ISP Delivery',
      'SLA Guarantee',
    ],
    cta: 'Contact for Enterprise',
    popular: false,
    color: 'gray',
  },
];

export const Pricing: React.FC = () => {
  return (
    <section id="pricing" className="py-24 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h2 className="text-blue-600 font-bold tracking-wider uppercase text-sm mb-4">Pricing Plans</h2>
          <p className="text-4xl font-extrabold text-gray-900 mb-6">
            Simple, Transparent <span className="text-blue-600">Pricing for Everyone</span>
          </p>
          <p className="text-gray-600 text-lg font-sans">
            Choose the plan that fits your business goals. All plans include our core high-deliverability features.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
          {plans.map((plan, index) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={`relative flex flex-col p-8 rounded-3xl border-2 transition-all hover:scale-[1.02] ${
                plan.popular 
                  ? 'border-blue-600 bg-white shadow-2xl shadow-blue-200' 
                  : 'border-gray-100 bg-gray-50 hover:bg-white hover:border-blue-100 hover:shadow-xl hover:shadow-gray-200/50'
              }`}
            >
              {plan.popular && (
                <div className="absolute top-0 right-1/2 translate-x-1/2 -translate-y-1/2 bg-blue-600 text-white px-4 py-1 rounded-full text-xs font-bold uppercase tracking-widest shadow-lg shadow-blue-200">
                  Most Popular
                </div>
              )}

              <div className="mb-8">
                <div className={`w-12 h-12 rounded-2xl flex items-center justify-center mb-6 shadow-xl ${
                  plan.popular ? 'bg-blue-600 text-white' : 'bg-white text-blue-600 border border-gray-100'
                }`}>
                  <plan.icon className="w-6 h-6" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-2">{plan.name}</h3>
                <div className="flex items-baseline mb-4">
                  <span className="text-4xl font-extrabold text-gray-900 tracking-tight">${plan.price}</span>
                  <span className="text-gray-500 font-medium ml-1">/month</span>
                </div>
                <p className="text-sm text-gray-600 font-sans leading-relaxed">{plan.description}</p>
              </div>

              <ul className="space-y-4 mb-10 flex-grow">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start space-x-3 text-sm text-gray-600">
                    <div className={`mt-0.5 p-0.5 rounded-full ${plan.popular ? 'bg-blue-100 text-blue-600' : 'bg-gray-100 text-gray-400'}`}>
                      <Check className="w-3.5 h-3.5" />
                    </div>
                    <span className="font-sans leading-tight">{feature}</span>
                  </li>
                ))}
              </ul>

              <Link
                to="/contact"
                className={`w-full py-4 px-6 rounded-xl font-bold text-center transition-all ${
                  plan.popular 
                    ? 'bg-blue-600 text-white hover:bg-blue-700 shadow-xl shadow-blue-200' 
                    : 'bg-white text-gray-700 border-2 border-gray-100 hover:border-blue-600 hover:text-blue-600'
                }`}
              >
                {plan.cta}
              </Link>
            </motion.div>
          ))}
        </div>

        <div className="mt-16 text-center">
            <p className="text-gray-500 text-sm font-sans">
                Need a custom plan for larger volumes? <Link to="/contact" className="text-blue-600 font-bold hover:underline">Contact our sales team</Link>
            </p>
        </div>
      </div>
    </section>
  );
};
