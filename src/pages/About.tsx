import React from 'react';
import { SEO } from '../components/common/SEO';
import { motion } from 'motion/react';
import { Users, Target, Shield, Zap } from 'lucide-react';
import { Breadcrumbs } from '../components/common/Breadcrumbs';

export const About: React.FC = () => {
  return (
    <>
      <SEO 
        title="About Us"
        description="Learn more about Emails Blaster - the leading email marketing platform for high-speed delivery and reliable outreach."
      />
      <main className="pt-32 pb-20">
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs />
          <div className="text-center max-w-3xl mx-auto mb-20">
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-4xl sm:text-5xl font-extrabold text-gray-900 mb-6"
            >
              Driving Connection Through <span className="text-blue-600">Smart Communication</span>
            </motion.h1>
            <p className="text-gray-600 text-lg font-sans">
              Emails Blaster was founded with a simple goal: to make high-volume, professional email marketing accessible and affordable for every business.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center mb-32">
            <div className="space-y-8">
              <h2 className="text-3xl font-bold text-gray-900 leading-tight">
                Our Mission: Empowering Businesses to Reach Their Full Potential
              </h2>
              <p className="text-gray-600 font-sans leading-relaxed">
                We believe that email is the most powerful way to build a brand and drive sales. In a world of fleeting social media trends, the inbox remains the most personal and direct space to connect with your audience.
              </p>
              <p className="text-gray-600 font-sans leading-relaxed">
                Our platform is engineered for one thing: performance. We've stripped away the bloat to focus on deliverability, speed, and actionable insights.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-6">
              {[
                { icon: Users, label: '10K+', sub: 'Active Users' },
                { icon: Zap, label: '1B+', sub: 'Emails Sent' },
                { icon: Target, label: '99.9%', sub: 'Deliverability' },
                { icon: Shield, label: '24/7', sub: 'Security' },
              ].map((item, i) => (
                <div key={i} className="bg-gray-50 p-8 rounded-3xl text-center border border-gray-100 transition-hover hover:border-blue-100 hover:bg-white hover:shadow-xl hover:shadow-blue-500/5">
                  <item.icon className="w-8 h-8 text-blue-600 mx-auto mb-4" />
                  <div className="text-2xl font-bold text-gray-900">{item.label}</div>
                  <div className="text-sm text-gray-500 font-medium font-sans uppercase tracking-widest">{item.sub}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-blue-600 rounded-[40px] p-10 sm:p-20 text-white relative overflow-hidden">
             <div className="absolute top-0 right-0 opacity-10">
               <Users className="w-64 h-64 -translate-y-1/2 translate-x-1/2" />
             </div>
             <div className="relative z-10 max-w-2xl">
               <h3 className="text-3xl sm:text-4xl font-bold mb-6">Our Philosophy</h3>
               <p className="text-blue-100 text-lg sm:text-xl font-sans leading-relaxed mb-8 italic">
                 "We don't just send emails. We build the infrastructure that allows businesses to scale their voice without limits."
               </p>
               <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-blue-500 rounded-full" />
                  <div>
                    <div className="font-bold">Johnathan Blaster</div>
                    <div className="text-blue-200 text-sm">CEO & Founder</div>
                  </div>
               </div>
             </div>
          </div>
        </section>
      </main>
    </>
  );
};
