import React from 'react';
import { SEO } from '../components/common/SEO';
import { Hero } from '../components/sections/Hero';
import { Services } from '../components/sections/Services';
import { Workflow } from '../components/sections/Workflow';
import { Testimonials } from '../components/sections/Testimonials';
import { FAQ } from '../components/sections/FAQ';
import { ContactForm } from '../components/sections/ContactForm';
import { Pricing } from '../components/sections/Pricing';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';

const homeKeywords = [
  'Email Marketing Services',
  'Bulk Email Marketing',
  'Cold Email Outreach',
  'Newsletter Marketing',
  'Email Automation Services',
  'Lead Generation Emails',
  'Email Campaign Management',
  'Affordable Email Marketing'
];

export const Home: React.FC = () => {
  return (
    <>
      <SEO 
        title="Home"
        description="Powerful email marketing solutions that drive real results. Bulk email campaigns, cold outreach, and automation for modern businesses."
        keywords={homeKeywords}
      />
      
      <main>
        <Hero />
        
        {/* Why Choose Us Section */}
        <section className="py-24 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
             <div className="text-center max-w-3xl mx-auto mb-20">
              <h2 className="text-blue-600 font-bold tracking-wider uppercase text-sm mb-4">Why Choose Us</h2>
              <p className="text-4xl font-extrabold text-gray-900 mb-6">
                Engineered for <span className="text-blue-600">High Performance</span>
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
              {[
                { title: 'Fast Delivery', desc: 'Our multi-threaded architecture sends millions of emails per hour.' },
                { title: 'Affordable Pricing', desc: 'Pay only for what you send. Lower overhead, better ROI.' },
                { title: 'High Inbox Rate', desc: 'Smart reputation management ensures your emails land in the inbox.' },
                { title: 'Real-Time Analytics', desc: 'Monitor your campaign performance as it happens with live tracking.' },
                { title: 'Responsive Support', desc: 'Our experts are available around the clock to help you succeed.' },
                { title: 'Scalable Solutions', desc: 'From startup to enterprise, our infra grows with your volume.' },
              ].map((item, i) => (
                <div key={i} className="flex space-x-4">
                  <div className="flex-shrink-0 w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-bold">
                    {i + 1}
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-gray-900 mb-2">{item.title}</h3>
                    <p className="text-gray-600 text-sm font-sans leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <Services />
        <Workflow />
        <Pricing />
        <Testimonials />
        <FAQ />
        
        {/* CTA Banner */}
        <section className="py-20 bg-blue-600 relative overflow-hidden">
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-0 left-0 w-96 h-96 bg-white blur-3xl -translate-x-1/2 -translate-y-1/2 rounded-full" />
            <div className="absolute bottom-0 right-0 w-96 h-96 bg-white blur-3xl translate-x-1/2 translate-y-1/2 rounded-full" />
          </div>
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white mb-8">
              Ready to Grow Your Business with Email Marketing?
            </h2>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
              <Link 
                to="/contact" 
                className="w-full sm:w-auto bg-white text-blue-600 px-10 py-4 rounded-xl font-bold text-lg hover:bg-gray-50 transition-colors shadow-2xl flex items-center justify-center space-x-2"
              >
                <span>Start Campaign Now</span>
                <ArrowRight className="w-5 h-5" />
              </Link>
              <Link to="/pricing" className="text-white font-bold hover:underline">
                View Pricing Plans
              </Link>
            </div>
          </div>
        </section>

        <ContactForm />
      </main>
    </>
  );
};
