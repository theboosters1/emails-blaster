import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Plus, Minus, HelpCircle } from 'lucide-react';

const faqs = [
  {
    question: 'What is email marketing?',
    answer: 'Email marketing is a digital marketing strategy that involves sending emails to prospects and customers. It’s a powerful tool for building relationships, promoting products, and driving sales by providing valuable content directly to an inbox.',
  },
  {
    question: 'How does bulk email marketing work?',
    answer: 'Bulk email marketing allows you to send a single message to a large group of recipients simultaneously. Our platform ensures high deliverability by using optimized server clusters and smart scheduling to avoid being flagged as spam.',
  },
  {
    question: 'Is email marketing effective for businesses?',
    answer: 'Yes! Email marketing consistently provides one of the highest ROIs in digital marketing, often returning $36-$40 for every $1 spent. It’s excellent for customer retention and direct conversions.',
  },
  {
    question: 'How much does email marketing cost?',
    answer: 'Pricing varies based on your list size and sending volume. Emails Blaster offers affordable plans starting from basic tiers for small businesses to enterprise-grade solutions for bulk senders.',
  },
  {
    question: 'What is email automation?',
    answer: 'Email automation is the process of setting up triggered sequences that send automatically based on user behavior (like signing up) or specific dates. This saves time while ensuring timely communication.',
  },
  {
    question: 'How can email marketing improve sales?',
    answer: 'It keeps your brand top-of-mind, allows for highly targeted promotions, and nurtures leads through the sales funnel with personalized content that addresses their specific needs.',
  },
  {
    question: 'Is cold email outreach legal?',
    answer: 'Yes, provided it complies with laws like CAN-SPAM (US) or GDPR (EU). This includes providing a clear way to opt-out, identifying yourself, and sending relevant business-to-business messages.',
  },
  {
    question: 'How fast can I see results?',
    answer: 'Email campaigns often see immediate engagement within minutes of sending. However, long-term brand building and lead nurturing typically show significant ROI over 3-6 months.',
  },
];

const paaQuestions = [
  {
    question: 'What is the best email marketing platform?',
    answer: 'The "best" platform depends on your needs, but Emails Blaster is designed specifically for high-speed, high-volume delivery with a focus on simplicity and ROI.',
  },
  {
    question: 'How do I improve email open rates?',
    answer: 'Focus on compelling subject lines, personalize the "From" name, optimize for mobile, and use A/B testing to find what resonates with your audience.',
  },
  {
    question: 'What is a good email CTR?',
    answer: 'Average click-through rates (CTR) hover around 2-3%. Anything above 5% is considered excellent for most industries.',
  },
  {
    question: 'How often should businesses send emails?',
    answer: 'Consistency is key. For most, 1-2 times per week is a sweet spot. Avoid daily emails unless you are a news organization or have extremely high-value daily offers.',
  },
  {
    question: 'What makes an email campaign successful?',
    answer: 'A clear objective, a segmented list, valuable content, and a strong call-to-action (CTA) are the foundations of success.',
  },
  {
    question: 'How do I avoid spam folders?',
    answer: 'Maintain a healthy sender reputation, authenticate your domain (SPF/DKIM/DMARC), avoid "spammy" keywords, and always include an unsubscribe link.',
  },
  {
    question: 'What industries benefit from email marketing?',
    answer: 'Almost every industry, including E-commerce, B2B SaaS, Real Estate, Healthcare, and Professional Services, benefits from direct inbox access.',
  },
  {
    question: 'What is the ROI of email marketing?',
    answer: 'On average, businesses earn $36 for every $1 spent on email marketing, making it the most profitable digital channel available.',
  },
];

const AccordionItem = ({ question, answer, isOpen, onClick }: any) => (
  <div className="border-b border-gray-100 last:border-0">
    <button
      onClick={onClick}
      className="w-full py-6 flex items-center justify-between text-left focus:outline-none group"
    >
      <span className={`text-lg font-bold transition-colors ${isOpen ? 'text-blue-600' : 'text-gray-900 group-hover:text-blue-600'}`}>
        {question}
      </span>
      <div className={`shrink-0 ml-4 p-1 rounded-full transition-colors ${isOpen ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-400 group-hover:bg-blue-50 group-hover:text-blue-600'}`}>
        {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
      </div>
    </button>
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: 'auto', opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="overflow-hidden"
        >
          <div className="pb-6 text-gray-600 leading-relaxed font-sans">
            {answer}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  </div>
);

export const FAQ: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const [openPaaIndex, setOpenPaaIndex] = useState<number | null>(null);

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": faqs.map(faq => ({
      "@type": "Question",
      "name": faq.question,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": faq.answer
      }
    }))
  };

  return (
    <section id="faq" className="py-24 bg-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="inline-flex items-center space-x-2 bg-blue-50 text-blue-700 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider mb-4">
            <HelpCircle className="w-4 h-4" />
            <span>Got Questions?</span>
          </div>
          <h2 className="text-4xl font-extrabold text-gray-900">
            Frequently Asked <span className="text-blue-600">Questions</span>
          </h2>
        </div>

        <div className="space-y-2 mb-20 bg-gray-50/50 rounded-3xl p-4 sm:p-8 border border-gray-100">
          {faqs.map((faq, index) => (
            <AccordionItem
              key={index}
              question={faq.question}
              answer={faq.answer}
              isOpen={openIndex === index}
              onClick={() => setOpenIndex(openIndex === index ? null : index)}
            />
          ))}
        </div>

        <div className="text-center mb-12">
          <h3 className="text-2xl font-bold text-gray-900">People Also Ask</h3>
          <p className="text-gray-500 mt-2 font-sans">Insights from around the web</p>
        </div>

        <div className="space-y-2 bg-white rounded-3xl p-4 sm:p-8 border-2 border-gray-50">
          {paaQuestions.map((paa, index) => (
            <AccordionItem
              key={index}
              question={paa.question}
              answer={paa.answer}
              isOpen={openPaaIndex === index}
              onClick={() => setOpenPaaIndex(openPaaIndex === index ? null : index)}
            />
          ))}
        </div>
      </div>
    </section>
  );
};
