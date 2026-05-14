import React from 'react';
import { SEO } from '../components/common/SEO';
import { Pricing as PricingGrid } from '../components/sections/Pricing';
import { FAQ as FAQSection } from '../components/sections/FAQ';
import { ContactForm } from '../components/sections/ContactForm';

import { Breadcrumbs } from '../components/common/Breadcrumbs';

export const PricingPage: React.FC = () => {
  return (
    <>
      <SEO 
        title="Pricing Plans"
        description="Affordable and transparent pricing for businesses of all sizes. Choose the perfect email marketing plan for your needs."
      />
      <main className="pt-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10">
          <Breadcrumbs />
        </div>
        <PricingGrid />
        
        {/* Comparison Section Placeholder or additional info */}
        <section className="py-20 bg-gray-50 border-t border-b border-gray-100">
           <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
             <h3 className="text-2xl font-bold text-gray-900 mb-6">Frequently Asked About Pricing</h3>
             <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-left">
               <div>
                 <h4 className="font-bold text-gray-900 mb-2">Can I change plans later?</h4>
                 <p className="text-gray-600 text-sm font-sans">Yes, you can upgrade or downgrade your plan at any time from your dashboard settings. Changes take effect on the next billing cycle.</p>
               </div>
               <div>
                 <h4 className="font-bold text-gray-900 mb-2">Are there any hidden fees?</h4>
                 <p className="text-gray-600 text-sm font-sans">No. What you see is what you pay. We don't charge for list imports, storage, or basic template usage.</p>
               </div>
             </div>
           </div>
        </section>

        <FAQSection />
        <ContactForm />
      </main>
    </>
  );
};
