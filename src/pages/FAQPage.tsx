import React from 'react';
import { SEO } from '../components/common/SEO';
import { FAQ as FAQSection } from '../components/sections/FAQ';
import { ContactForm } from '../components/sections/ContactForm';
import { HelpCircle } from 'lucide-react';
import { Breadcrumbs } from '../components/common/Breadcrumbs';

export const FAQPage: React.FC = () => {
  return (
    <>
      <SEO 
        title="FAQ"
        description="Find answers to common questions about email marketing, bulk sending, automation, and how Emails Blaster can help your business."
      />
      <main className="pt-32">
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10">
          <Breadcrumbs />
          <div className="flex flex-col items-center text-center">
             <div className="bg-blue-100 p-4 rounded-3xl mb-6">
                <HelpCircle className="w-10 h-10 text-blue-600" />
             </div>
             <h1 className="text-4xl font-extrabold text-gray-900 mb-4">Help Center & FAQ</h1>
             <p className="text-gray-600 max-w-2xl font-sans">
               Everything you need to know about Emails Blaster. Can't find the answer you're looking for? Reach out to our support team.
             </p>
           </div>
        </section>

        <FAQSection />
        <ContactForm />
      </main>
    </>
  );
};
