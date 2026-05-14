import React from 'react';
import { SEO } from '../components/common/SEO';
import { ContactForm } from '../components/sections/ContactForm';
import { Mail, MessageSquare } from 'lucide-react';
import { Breadcrumbs } from '../components/common/Breadcrumbs';

export const ContactPage: React.FC = () => {
  return (
    <>
      <SEO 
        title="Contact Us"
        description="Get in touch with Emails Blaster. Our team of email marketing experts is ready to help you grow your business."
      />
      <main className="pt-32">
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-10">
          <Breadcrumbs />
          <div className="text-center max-w-3xl mx-auto mb-10">
              <div className="inline-flex items-center space-x-2 bg-green-50 text-green-700 px-4 py-1.5 rounded-full text-sm font-bold mb-6">
                <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                <span>Support is currently online</span>
              </div>
              <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-900 mb-6">
                How Can We <span className="text-blue-600">Help You?</span>
              </h1>
              <p className="text-gray-600 text-lg font-sans">
                Whether you have a question about features, pricing, or need a demo, our team is ready to answer all your questions.
              </p>
           </div>
        </section>

        <ContactForm />
        
        <section className="py-24 bg-white">
           <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-12">
              <div className="p-8 rounded-3xl bg-gray-50 border border-gray-100 flex flex-col items-center text-center">
                 <div className="w-12 h-12 bg-white rounded-xl shadow-sm flex items-center justify-center mb-6 text-blue-600 border border-gray-100">
                    <Mail className="w-6 h-6" />
                 </div>
                 <h3 className="font-bold text-gray-900 mb-2">Technical Support</h3>
                 <p className="text-sm text-gray-500 font-sans mb-6">Need help with your campaign setup or API integration?</p>
                 <a href="mailto:support@emailsblaster.com" className="text-blue-600 font-bold hover:underline">support@emailsblaster.com</a>
              </div>
              <div className="p-8 rounded-3xl bg-gray-50 border border-gray-100 flex flex-col items-center text-center">
                 <div className="w-12 h-12 bg-white rounded-xl shadow-sm flex items-center justify-center mb-6 text-blue-600 border border-gray-100">
                    <MessageSquare className="w-6 h-6" />
                 </div>
                 <h3 className="font-bold text-gray-900 mb-2">Sales Inquiries</h3>
                 <p className="text-sm text-gray-500 font-sans mb-6">Looking for enterprise plans or custom volume discounts?</p>
                 <a href="mailto:sales@emailsblaster.com" className="text-blue-600 font-bold hover:underline">sales@emailsblaster.com</a>
              </div>
           </div>
        </section>
      </main>
    </>
  );
};
