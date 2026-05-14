import React from 'react';
import { motion } from 'motion/react';
import { 
  Send, 
  Target, 
  MailCheck, 
  Zap, 
  BarChart3, 
  Users, 
  Layout, 
  RefreshCw 
} from 'lucide-react';

const services = [
  {
    icon: Send,
    title: 'Bulk Email Marketing',
    description: 'Reach thousands of subscribers instantly with our high-speed mailing architecture.',
    color: 'bg-blue-500',
  },
  {
    icon: Target,
    title: 'Cold Email Outreach',
    description: 'Sophisticated tools for personalized cold outreach that bypasses spam filters.',
    color: 'bg-indigo-500',
  },
  {
    icon: RefreshCw,
    title: 'Email Automation',
    description: 'Set it and forget it. Automate your customer journey with smart drip campaigns.',
    color: 'bg-purple-500',
  },
  {
    icon: MailCheck,
    title: 'Newsletter Campaigns',
    description: 'Design and send stunning newsletters that keep your audience engaged.',
    color: 'bg-emerald-500',
  },
  {
    icon: Zap,
    title: 'Transactional Emails',
    description: 'Fast and reliable delivery for receipts, notifications, and alerts.',
    color: 'bg-orange-500',
  },
  {
    icon: BarChart3,
    title: 'Smart Analytics',
    description: 'Get deep insights into opens, clicks, and conversion rates in real-time.',
    color: 'bg-cyan-500',
  },
  {
    icon: Users,
    title: 'Lead Nurturing',
    description: 'Turn prospects into loyal customers with tailored email sequences.',
    color: 'bg-pink-500',
  },
  {
    icon: Layout,
    title: 'Email Template Design',
    description: 'Mobile-responsive, beautiful templates optimized for every device.',
    color: 'bg-amber-500',
  },
];

export const Services: React.FC = () => {
  return (
    <section id="services" className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h2 className="text-blue-600 font-bold tracking-wider uppercase text-sm mb-4">Our Services</h2>
          <p className="text-4xl font-extrabold text-gray-900 mb-6">
            Everything You Need for <span className="text-blue-600">Successful Email Marketing</span>
          </p>
          <p className="text-gray-600 text-lg font-sans">
            Streamline your outreach and maximize your ROI with our comprehensive suite of powerful email tools.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-xl hover:shadow-blue-500/5 transition-all group border border-gray-100"
            >
              <div className={`${service.color} w-12 h-12 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform shadow-lg shadow-gray-200`}>
                <service.icon className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">{service.title}</h3>
              <p className="text-gray-600 text-sm leading-relaxed font-sans">
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
