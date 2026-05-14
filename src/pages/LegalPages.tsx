import React from 'react';
import { SEO } from '../components/common/SEO';

const LegalLayout = ({ title, children }: { title: string, children: React.ReactNode }) => (
  <>
    <SEO title={title} description={`${title} for Emails Blaster email marketing services.`} />
    <main className="pt-32 pb-20">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-extrabold text-gray-900 mb-10">{title}</h1>
        <div className="prose prose-blue max-w-none prose-sm sm:prose-base font-sans text-gray-600 leading-relaxed space-y-6">
          {children}
        </div>
      </div>
    </main>
  </>
);

export const PrivacyPolicy: React.FC = () => (
  <LegalLayout title="Privacy Policy">
    <p>Last updated: May 14, 2026</p>
    <section>
      <h2 className="text-xl font-bold text-gray-900 mt-8 mb-4">1. Information We Collect</h2>
      <p>We collect information you provide directly to us, such as when you create an account, subscribe to our newsletter, or contact us for support. This includes your name, email address, company name, and payment information.</p>
    </section>
    <section>
      <h2 className="text-xl font-bold text-gray-900 mt-8 mb-4">2. How We Use Your Information</h2>
      <p>We use the information we collect to provide, maintain, and improve our services, to process transactions, and to send you technical notices, updates, and security alerts.</p>
    </section>
    <section>
      <h2 className="text-xl font-bold text-gray-900 mt-8 mb-4">3. Data Retention</h2>
      <p>We retain your personal data for as long as necessary to fulfill the purposes for which we collected it, including for the purposes of satisfying any legal, accounting, or reporting requirements.</p>
    </section>
    <section>
      <h2 className="text-xl font-bold text-gray-900 mt-8 mb-4">4. Your Rights</h2>
      <p>Depending on your location, you may have certain rights regarding your personal data, including the right to access, correct, or delete the personal data we hold about you.</p>
    </section>
  </LegalLayout>
);

export const TermsOfService: React.FC = () => (
  <LegalLayout title="Terms of Service">
    <p>Last updated: May 14, 2026</p>
    <section>
      <h2 className="text-xl font-bold text-gray-900 mt-8 mb-4">1. Acceptance of Terms</h2>
      <p>By accessing or using Emails Blaster, you agree to be bound by these Terms of Service. If you do not agree to all of these terms, do not use our services.</p>
    </section>
    <section>
      <h2 className="text-xl font-bold text-gray-900 mt-8 mb-4">2. Description of Service</h2>
      <p>Emails Blaster provides email marketing tools, including bulk email sending, automation, and analytics. We reserve the right to modify or discontinue any part of our service at any time.</p>
    </section>
    <section>
      <h2 className="text-xl font-bold text-gray-900 mt-8 mb-4">3. Acceptable Use Policy</h2>
      <p>You agree not to use Emails Blaster for any unlawful purpose or in violation of any local, state, national, or international law. You must not send spam or any unsolicited commercial emails.</p>
    </section>
    <section>
      <h2 className="text-xl font-bold text-gray-900 mt-8 mb-4">4. Limitation of Liability</h2>
      <p>Emails Blaster shall not be liable for any indirect, incidental, special, consequential, or punitive damages resulting from your use of or inability to use our services.</p>
    </section>
  </LegalLayout>
);

export const CookiePolicy: React.FC = () => (
  <LegalLayout title="Cookie Policy">
    <p>Last updated: May 14, 2026</p>
    <section>
      <h2 className="text-xl font-bold text-gray-900 mt-8 mb-4">1. What Are Cookies</h2>
      <p>Cookies are small text files that are stored on your device when you visit a website. They are used to remember your preferences and improve your browsing experience.</p>
    </section>
    <section>
      <h2 className="text-xl font-bold text-gray-900 mt-8 mb-4">2. How We Use Cookies</h2>
      <p>We use cookies to understand how you use our site, to remember your login details, and to personalize content and advertisements.</p>
    </section>
    <section>
      <h2 className="text-xl font-bold text-gray-900 mt-8 mb-4">3. Managing Cookies</h2>
      <p>You can choose to disable cookies through your browser settings. However, doing so may affect your ability to use certain features of our website.</p>
    </section>
  </LegalLayout>
);
