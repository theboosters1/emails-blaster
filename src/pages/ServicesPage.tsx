import React from 'react';
import { SEO } from '../components/common/SEO';
import { Services as ServicesGrid } from '../components/sections/Services';
import { Workflow } from '../components/sections/Workflow';
import { ContactForm } from '../components/sections/ContactForm';
import { CheckCircle2, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Breadcrumbs } from '../components/common/Breadcrumbs';

export const ServicesPage: React.FC = () => {
  return (
    <>
      <SEO 
        title="Services"
        description="Comprehensive email marketing services including bulk email campaigns, cold outreach, automation, and lead generation."
      />
      <main className="pt-32">
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-24">
          <Breadcrumbs />
          <div className="text-center max-w-3xl mx-auto">
            <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-900 mb-6">
              Our Professional <span className="text-blue-600">Marketing Services</span>
            </h1>
            <p className="text-gray-600 text-lg font-sans">
              From high-volume bulk campaigns to precision-targeted cold outreach, we provide the tools and expertise to help your business dominate the inbox.
            </p>
          </div>
        </section>

        <ServicesGrid />
        
        <section className="py-24 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="lg:grid lg:grid-cols-2 lg:gap-16 items-center">
              <div>
                <h2 className="text-3xl font-bold text-gray-900 mb-8">
                  Custom Solutions for Scaling Your Outreach
                </h2>
                <div className="space-y-6">
                  {[
                    'Dedicated IP addresses for maximum reputation control',
                    'Custom SMTP integration for your existing apps',
                    'Advanced segmentation based on user behavior',
                    'Dynamic content personalization for higher engagement',
                    'Automated bounce and complaint handling',
                    'API access for seamless workflow integration',
                  ].map((item) => (
                    <div key={item} className="flex items-start space-x-3">
                      <CheckCircle2 className="w-6 h-6 text-blue-600 shrink-0" />
                      <p className="text-gray-700 font-sans">{item}</p>
                    </div>
                  ))}
                </div>
                <div className="mt-12">
                   <Link 
                    to="/contact" 
                    className="inline-flex items-center space-x-2 bg-blue-600 text-white px-8 py-4 rounded-xl font-bold shadow-xl shadow-blue-200 hover:bg-blue-700 transition-colors"
                   >
                     <span>Get a Custom Quote</span>
                     <ArrowRight className="w-5 h-5" />
                   </Link>
                </div>
              </div>
              <div className="mt-16 lg:mt-0 relative">
                 <div className="aspect-square bg-gray-50 rounded-[40px] border-2 border-gray-100 flex items-center justify-center p-12">
                    <div className="grid grid-cols-2 gap-8 w-full">
                       {[1, 2, 3, 4].map(i => (
                         <div key={i} className="aspect-square bg-white rounded-3xl shadow-sm border border-gray-50 p-6 flex flex-col justify-between">
                            <div className="w-8 h-8 bg-blue-100 rounded-lg animate-pulse" />
                            <div className="space-y-2">
                               <div className="h-2 bg-gray-100 rounded w-full" />
                               <div className="h-2 bg-gray-100 rounded w-2/3" />
                            </div>
                         </div>
                       ))}
                    </div>
                 </div>
                 {/* Decorative background blur */}
                 <div className="absolute inset-0 bg-blue-600/5 blur-3xl -z-10" />
              </div>
            </div>
          </div>
        </section>

        <Workflow />
        <ContactForm />
      </main>
    </>
  );
};
