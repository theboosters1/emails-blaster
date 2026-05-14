import React from 'react';
import { Link } from 'react-router-dom';
import { Rocket, Mail, Phone, MapPin, Facebook, Twitter, Linkedin, Instagram } from 'lucide-react';

const footerLinks = {
  about: [
    { name: 'Our Story', path: '/about' },
    { name: 'Pricing Plans', path: '/pricing' },
    { name: 'FAQ', path: '/faq' },
    { name: 'Contact Us', path: '/contact' },
  ],
  services: [
    { name: 'Bulk Email Marketing', path: '/services#bulk' },
    { name: 'Cold Outreach', path: '/services#cold' },
    { name: 'Newsletter Campaigns', path: '/services#newsletter' },
    { name: 'Email Automation', path: '/services#automation' },
  ],
  legal: [
    { name: 'Privacy Policy', path: '/privacy' },
    { name: 'Terms of Service', path: '/terms' },
    { name: 'Cookie Policy', path: '/cookies' },
  ],
};

export const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-50 pt-20 pb-10 border-t border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand and Info */}
          <div className="space-y-6">
            <Link to="/" className="flex items-center space-x-2">
              <div className="bg-blue-600 p-2 rounded-lg">
                <Rocket className="w-6 h-6 text-white" />
              </div>
              <span className="text-2xl font-bold tracking-tight text-gray-900 font-sans">
                Emails<span className="text-blue-600">Blaster</span>
              </span>
            </Link>
            <p className="text-gray-600 text-sm leading-relaxed">
              Powerful email marketing solutions that drive real business growth. 
              High deliverability, smart automation, and actionable analytics.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="p-2 bg-white rounded-full text-gray-400 hover:text-blue-600 shadow-sm transition-colors border border-gray-100">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="p-2 bg-white rounded-full text-gray-400 hover:text-blue-600 shadow-sm transition-colors border border-gray-100">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="p-2 bg-white rounded-full text-gray-400 hover:text-blue-600 shadow-sm transition-colors border border-gray-100">
                <Linkedin className="w-5 h-5" />
              </a>
              <a href="#" className="p-2 bg-white rounded-full text-gray-400 hover:text-blue-600 shadow-sm transition-colors border border-gray-100">
                <Instagram className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* About Links */}
          <div>
            <h4 className="text-gray-900 font-semibold mb-6 uppercase tracking-wider text-xs">About</h4>
            <ul className="space-y-4">
              {footerLinks.about.map((link) => (
                <li key={link.name}>
                  <Link to={link.path} className="text-gray-600 hover:text-blue-600 text-sm transition-colors">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services Links */}
          <div>
            <h4 className="text-gray-900 font-semibold mb-6 uppercase tracking-wider text-xs">Services</h4>
            <ul className="space-y-4">
              {footerLinks.services.map((link) => (
                <li key={link.name}>
                  <Link to={link.path} className="text-gray-600 hover:text-blue-600 text-sm transition-colors">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-gray-900 font-semibold mb-6 uppercase tracking-wider text-xs">Contact Us</h4>
            <ul className="space-y-4 text-sm text-gray-600">
              <li className="flex items-start space-x-3">
                <MapPin className="w-5 h-5 text-blue-600 shrink-0" />
                <span>123 Marketing Ave, Success Plaza, NY 10001, USA</span>
              </li>
              <li className="flex items-center space-x-3">
                <Mail className="w-5 h-5 text-blue-600 shrink-0" />
                <a href="mailto:contact@emailsblaster.com" className="hover:text-blue-600">contact@emailsblaster.com</a>
              </li>
              <li className="flex items-center space-x-3">
                <Phone className="w-5 h-5 text-blue-600 shrink-0" />
                <a href="tel:+11234567890" className="hover:text-blue-600">+1 (123) 456-7890</a>
              </li>
            </ul>
          </div>
          {/* Newsletter Signup */}
          <div className="md:col-span-2 lg:col-span-1">
            <h4 className="text-gray-900 font-semibold mb-6 uppercase tracking-wider text-xs">Newsletter</h4>
            <p className="text-gray-600 text-sm mb-4 font-sans">Get the latest email marketing tips and tricks.</p>
            <form className="space-y-3" onSubmit={(e) => e.preventDefault()}>
              <input 
                type="email" 
                placeholder="Your email address" 
                className="w-full px-4 py-3 bg-white border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-blue-600 font-sans"
              />
              <button 
                type="submit"
                className="w-full bg-blue-600 text-white py-3 rounded-xl text-sm font-bold hover:bg-blue-700 transition-colors shadow-lg shadow-blue-100"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-gray-200">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="flex space-x-6">
              {footerLinks.legal.map((link) => (
                <Link key={link.name} to={link.path} className="text-gray-500 hover:text-blue-600 text-xs transition-colors">
                  {link.name}
                </Link>
              ))}
            </div>
            <p className="text-gray-500 text-xs text-center">
              © {new Date().getFullYear()} Emails Blaster. All rights reserved. 
              Built for speed and SEO.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};
