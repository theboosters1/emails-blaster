import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { Link } from 'react-router-dom';

export const Hero: React.FC = () => {
  return (
    <section className="relative overflow-hidden pt-32 pb-20 lg:pt-48 lg:pb-32 bg-white">
      {/* Background Ornaments */}
      <div className="absolute top-0 right-0 -translate-y-1/4 translate-x-1/4 w-[600px] h-[600px] bg-blue-50 rounded-full blur-3xl opacity-50 -z-10" />
      <div className="absolute bottom-0 left-0 translate-y-1/4 -translate-x-1/4 w-[400px] h-[400px] bg-indigo-50 rounded-full blur-3xl opacity-50 -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="lg:grid lg:grid-cols-2 lg:gap-16 items-center">
          {/* Content */}
          <div className="max-w-2xl mx-auto lg:mx-0 text-center lg:text-left">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <span className="inline-block px-4 py-1.5 rounded-full bg-blue-50 text-blue-700 text-sm font-semibold mb-6">
                🚀 #1 Email Marketing Platform
              </span>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-gray-900 leading-[1.1] mb-6">
                Powerful Email Marketing Solutions That <span className="text-blue-600">Drive Real Results</span>
              </h1>
              <p className="text-lg sm:text-xl text-gray-600 mb-10 leading-relaxed font-sans">
                Experience ultra-fast delivery, high deliverability rates, and advanced automation. 
                Start growing your business today with the world's leanest email blaster tool.
              </p>

              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 mb-10">
                <Link
                  to="/contact"
                  className="w-full sm:w-auto bg-blue-600 text-white px-8 py-4 rounded-xl font-bold text-lg hover:bg-blue-700 transition-all flex items-center justify-center space-x-2 shadow-xl shadow-blue-200 group"
                >
                  <span>Start Free Campaign</span>
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Link>
                <Link
                  to="/pricing"
                  className="w-full sm:w-auto bg-white text-gray-700 border-2 border-gray-100 px-8 py-4 rounded-xl font-bold text-lg hover:border-blue-100 hover:bg-blue-50/30 transition-all text-center"
                >
                  View Pricing
                </Link>
              </div>

              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 sm:gap-8">
                {['99.9% Deliverability', 'No Credit Card Required', 'High Inbox Rate'].map((item) => (
                  <div key={item} className="flex items-center space-x-2 text-sm text-gray-500 font-medium font-sans">
                    <CheckCircle2 className="w-5 h-5 text-green-500 shrink-0" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Illustration */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="hidden lg:block relative"
          >
            <div className="relative bg-white rounded-3xl shadow-2xl p-4 border border-gray-100 overflow-hidden">
              {/* Mock Dashboard UI */}
              <div className="space-y-4">
                <div className="h-4 bg-gray-100 rounded w-1/4 animate-pulse" />
                <div className="grid grid-cols-3 gap-4">
                  {[1, 2, 3].map((i) => (
                    <div key={i} className="h-24 bg-blue-50 rounded-xl" />
                  ))}
                </div>
                <div className="h-64 bg-gray-50 rounded-xl flex items-end justify-between p-6 space-x-2">
                  {[40, 70, 45, 90, 60, 80, 55, 95].map((h, i) => (
                    <div 
                      key={i} 
                      className="w-full bg-blue-600 rounded-t-lg transition-all duration-1000"
                      style={{ height: `${h}%`, opacity: 0.3 + (i * 0.1) }}
                    />
                  ))}
                </div>
              </div>
              <div className="absolute inset-0 bg-gradient-to-tr from-blue-600/10 to-transparent pointer-events-none" />
            </div>
            
            {/* Decals */}
            <div className="absolute -top-6 -right-6 w-24 h-24 bg-indigo-600 rounded-2xl rotate-12 shadow-xl flex items-center justify-center text-white font-bold text-xl">
              +150%
            </div>
            <div className="absolute -bottom-10 -left-6 bg-white p-6 rounded-2xl shadow-xl border border-gray-100 max-w-[200px]">
              <div className="flex items-center space-x-3 mb-2">
                <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                  <CheckCircle2 className="w-6 h-6 text-green-600" />
                </div>
                <div>
                  <div className="text-xs text-gray-500">Total Leads</div>
                  <div className="font-bold text-gray-900">12,482</div>
                </div>
              </div>
              <div className="w-full bg-gray-100 h-1.5 rounded-full overflow-hidden">
                <div className="bg-green-500 h-full w-[85%]" />
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
