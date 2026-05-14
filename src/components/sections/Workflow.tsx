import React from 'react';
import { motion } from 'motion/react';
import { Lightbulb, Settings, Rocket, BarChart2 } from 'lucide-react';

const steps = [
  {
    icon: Lightbulb,
    title: 'Strategy',
    description: 'We help you define your audience and campaign objectives for maximum impact.',
  },
  {
    icon: Settings,
    title: 'Campaign Setup',
    description: 'Design beautiful, conversion-focused templates and import your targeted lists.',
  },
  {
    icon: Rocket,
    title: 'Launch',
    description: 'Your campaign is scheduled and delivered precisely when your audience is active.',
  },
  {
    icon: BarChart2,
    title: 'Reporting',
    description: 'Track real-time performance and optimize based on actionable data insights.',
  },
];

export const Workflow: React.FC = () => {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h2 className="text-blue-600 font-bold tracking-wider uppercase text-sm mb-4">Our Process</h2>
          <p className="text-4xl font-extrabold text-gray-900 mb-6">
            Simple 4-Step <span className="text-blue-600">Campaign Success</span>
          </p>
        </div>

        <div className="relative">
          {/* Connector Line (Desktop) */}
          <div className="hidden lg:block absolute top-[60px] left-[15%] right-[15%] h-0.5 bg-gray-100 -z-10" />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
            {steps.map((step, index) => (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="text-center"
              >
                <div className="relative inline-block mb-8">
                   <div className="w-16 h-16 bg-blue-600 rounded-2xl flex items-center justify-center text-white shadow-xl shadow-blue-200 relative z-10 mx-auto">
                    <step.icon className="w-8 h-8" />
                  </div>
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-24 h-24 bg-blue-50 rounded-full blur-xl -z-0 opacity-0 group-hover:opacity-100 transition-opacity" />
                  <div className="absolute -top-3 -right-3 w-8 h-8 bg-white border-4 border-gray-50 rounded-full flex items-center justify-center text-xs font-bold text-gray-400">
                    {index + 1}
                  </div>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">{step.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed font-sans px-4">
                  {step.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
