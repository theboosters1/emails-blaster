import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Quote, ChevronLeft, ChevronRight, Star } from 'lucide-react';

const testimonials = [
  {
    name: 'Sarah Johnson',
    role: 'Marketing Director, TechFlow',
    content: 'Emails Blaster has completely transformed our outreach. Their deliverability is unmatched, and the interface is incredibly intuitive.',
    avatar: 'https://i.pravatar.cc/150?u=sarah',
    rating: 5,
  },
  {
    name: 'Mark Thompson',
    role: 'Founder, GrowthPro',
    content: 'I have used many email tools, but none are as fast as this. The automation features saved us 20+ hours a week.',
    avatar: 'https://i.pravatar.cc/150?u=mark',
    rating: 5,
  },
  {
    name: 'Elena Rodriguez',
    role: 'E-commerce Manager, EcoStyle',
    content: 'The smart analytics helped us increase our open rates by 40%. Highly recommend for any serious business.',
    avatar: 'https://i.pravatar.cc/150?u=elena',
    rating: 5,
  },
];

export const Testimonials: React.FC = () => {
  const [current, setCurrent] = useState(0);

  const next = () => setCurrent((prev) => (prev + 1) % testimonials.length);
  const prev = () => setCurrent((prev) => (prev - 1 + testimonials.length) % testimonials.length);

  return (
    <section className="py-24 bg-gray-50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-blue-600 font-bold tracking-wider uppercase text-sm mb-4">Testimonials</h2>
          <p className="text-4xl font-extrabold text-gray-900">
            Trusted by Thousands of <span className="text-blue-600">Global Brands</span>
          </p>
        </div>

        <div className="relative max-w-4xl mx-auto">
          {/* Decorative Quote */}
          <div className="absolute top-0 left-0 -translate-x-1/2 -translate-y-1/2 opacity-10">
            <Quote className="w-32 h-32 text-blue-600" />
          </div>

          <div className="relative bg-white rounded-[40px] p-8 sm:p-16 shadow-2xl shadow-blue-900/5 border border-gray-100">
            <AnimatePresence mode="wait">
              <motion.div
                key={current}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.4 }}
                className="text-center"
              >
                <div className="flex justify-center space-x-1 mb-8">
                  {[...Array(testimonials[current].rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-yellow-400 fill-yellow-400" />
                  ))}
                </div>
                <blockquote className="text-xl sm:text-2xl font-bold text-gray-900 mb-10 leading-relaxed font-sans italic">
                  "{testimonials[current].content}"
                </blockquote>
                <div className="flex flex-col items-center">
                  <img 
                    src={testimonials[current].avatar} 
                    alt={testimonials[current].name} 
                    className="w-16 h-16 rounded-full mb-4 border-4 border-blue-50 object-cover"
                    loading="lazy"
                  />
                  <div>
                    <h4 className="text-lg font-bold text-gray-900">{testimonials[current].name}</h4>
                    <p className="text-gray-500 text-sm font-medium font-sans uppercase tracking-widest">{testimonials[current].role}</p>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Controls */}
            <div className="absolute top-1/2 -translate-y-1/2 left-4 right-4 flex justify-between pointer-events-none">
              <button
                onClick={prev}
                className="p-3 rounded-full bg-white shadow-lg text-gray-400 hover:text-blue-600 transition-all border border-gray-100 pointer-events-auto hover:scale-110 active:scale-95"
                aria-label="Previous testimonial"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>
              <button
                onClick={next}
                className="p-3 rounded-full bg-white shadow-lg text-gray-400 hover:text-blue-600 transition-all border border-gray-100 pointer-events-auto hover:scale-110 active:scale-95"
                aria-label="Next testimonial"
              >
                <ChevronRight className="w-6 h-6" />
              </button>
            </div>
          </div>

          <div className="flex justify-center space-x-3 mt-10">
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrent(i)}
                className={`w-3 h-3 rounded-full transition-all ${
                  current === i ? 'bg-blue-600 w-8' : 'bg-gray-300'
                }`}
                aria-label={`Go to testimonial ${i + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
