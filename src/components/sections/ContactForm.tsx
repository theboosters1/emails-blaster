import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Send, CheckCircle2, AlertCircle, Phone, Mail, MapPin } from 'lucide-react';

export const ContactForm: React.FC = () => {
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    companyName: '',
    service: 'bulk',
    message: '',
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');
    
    // Simulate API call
    setTimeout(() => {
      setStatus('success');
      setFormData({
        fullName: '',
        email: '',
        phone: '',
        companyName: '',
        service: 'bulk',
        message: '',
      });
    }, 1500);
  };

  return (
    <section id="contact" className="py-24 bg-gray-50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="lg:grid lg:grid-cols-2 lg:gap-16 items-start">
          {/* Info Side */}
          <div className="mb-16 lg:mb-0">
            <h2 className="text-blue-600 font-bold tracking-wider uppercase text-sm mb-4">Contact Us</h2>
            <p className="text-4xl font-extrabold text-gray-900 mb-8 leading-tight">
              Ready to Grow Your Business with <span className="text-blue-600">Email Marketing?</span>
            </p>
            <p className="text-gray-600 text-lg mb-10 font-sans">
              Have questions about our enterprise plans or need a custom solution? 
              Our team of email marketing specialists is here to help you scale.
            </p>

            <div className="space-y-8">
              {[
                { icon: Phone, label: 'Call Us', value: '+1 (123) 456-7890', sub: 'Mon-Fri from 8am to 6pm' },
                { icon: Mail, label: 'Email Us', value: 'contact@emailsblaster.com', sub: 'Online support 24/7' },
                { icon: MapPin, label: 'Visit Us', value: '123 Marketing Ave, NY 10001, USA', sub: 'Come say hello!' },
              ].map((item, i) => (
                <div key={i} className="flex items-start space-x-4">
                  <div className="bg-blue-600 p-3 rounded-xl shadow-lg shadow-blue-100">
                    <item.icon className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h4 className="text-gray-900 font-bold">{item.label}</h4>
                    <p className="text-gray-900 font-medium">{item.value}</p>
                    <p className="text-gray-500 text-sm font-sans">{item.sub}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Google Maps Placeholder */}
            <div className="mt-12 rounded-2xl overflow-hidden shadow-xl border-4 border-white h-48 relative bg-gray-200">
               <div className="absolute inset-0 flex items-center justify-center text-gray-400 font-medium italic">
                 [Interactive Google Map Embed Ready]
               </div>
            </div>
          </div>

          {/* Form Side */}
          <div className="relative">
            <div className="absolute inset-0 bg-blue-600/5 blur-3xl -z-10 rounded-full" />
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-white p-8 sm:p-10 rounded-3xl shadow-2xl shadow-blue-900/5 border border-gray-100"
            >
              {status === 'success' ? (
                <div className="text-center py-12">
                  <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                    <CheckCircle2 className="w-12 h-12 text-green-600" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">Message Sent!</h3>
                  <p className="text-gray-600 mb-8 font-sans">
                    Thank you for reaching out. One of our experts will contact you shortly.
                  </p>
                  <button
                    onClick={() => setStatus('idle')}
                    className="text-blue-600 font-bold hover:underline"
                  >
                    Send another message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="fullName" className="block text-sm font-bold text-gray-700 mb-2">Full Name</label>
                      <input
                        type="text"
                        id="fullName"
                        required
                        className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 transition-all font-sans"
                        placeholder="John Doe"
                        value={formData.fullName}
                        onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                      />
                    </div>
                    <div>
                      <label htmlFor="email" className="block text-sm font-bold text-gray-700 mb-2">Email Address</label>
                      <input
                        type="email"
                        id="email"
                        required
                        className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 transition-all font-sans"
                        placeholder="john@example.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="phone" className="block text-sm font-bold text-gray-700 mb-2">Phone Number</label>
                      <input
                        type="tel"
                        id="phone"
                        className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 transition-all font-sans"
                        placeholder="+1 (555) 000-0000"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      />
                    </div>
                    <div>
                      <label htmlFor="company" className="block text-sm font-bold text-gray-700 mb-2">Company Name</label>
                      <input
                        type="text"
                        id="company"
                        className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 transition-all font-sans"
                        placeholder="Acme Inc."
                        value={formData.companyName}
                        onChange={(e) => setFormData({ ...formData, companyName: e.target.value })}
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="service" className="block text-sm font-bold text-gray-700 mb-2">Service Required</label>
                    <select
                      id="service"
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 transition-all font-sans bg-white"
                      value={formData.service}
                      onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                    >
                      <option value="bulk">Bulk Email Marketing</option>
                      <option value="cold">Cold Outreach</option>
                      <option value="automation">Email Automation</option>
                      <option value="newsletter">Newsletter Management</option>
                      <option value="other">Other Inquiry</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-sm font-bold text-gray-700 mb-2">Message</label>
                    <textarea
                      id="message"
                      required
                      rows={4}
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 transition-all font-sans resize-none"
                      placeholder="Tell us about your project..."
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    ></textarea>
                  </div>

                  <button
                    type="submit"
                    disabled={status === 'loading'}
                    className={`w-full bg-blue-600 text-white font-bold py-4 rounded-xl shadow-xl shadow-blue-200 transition-all flex items-center justify-center space-x-2 ${
                      status === 'loading' ? 'opacity-70 cursor-not-allowed' : 'hover:bg-blue-700'
                    }`}
                  >
                    <span>{status === 'loading' ? 'Sending...' : 'Send Message'}</span>
                    <Send className={`w-5 h-5 ${status === 'loading' ? 'animate-bounce' : ''}`} />
                  </button>

                  <div className="text-center text-xs text-gray-400 font-sans italic">
                    By submitting this form, you agree to our Privacy Policy.
                  </div>
                </form>
              )}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};
