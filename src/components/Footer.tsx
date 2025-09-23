import React from 'react';
import { Dumbbell, MapPin, Phone, Mail, Instagram, Twitter, Facebook, Youtube } from 'lucide-react';

export const Footer: React.FC = () => {
  const quickLinks = [
    { label: 'Home', href: '#home' },
    { label: 'About', href: '#about' },
    { label: 'Services', href: '#services' },
    { label: 'Trainers', href: '#trainers' },
    { label: 'Membership', href: '#membership' },
    { label: 'Gallery', href: '#gallery' },
    { label: 'Contact', href: '#contact' },
  ];

  const programs = [
    'Strength Training',
    'Cardio Fitness',
    'CrossFit',
    'Yoga & Wellness',
    'Personal Training',
    'Group Classes',
  ];

  const socialLinks = [
    { icon: Instagram, href: '#', label: 'Instagram' },
    { icon: Facebook, href: '#', label: 'Facebook' },
    { icon: Twitter, href: '#', label: 'Twitter' },
    { icon: Youtube, href: '#', label: 'YouTube' },
  ];

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-black border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand Section */}
          <div className="space-y-6">
            <div className="flex items-center space-x-2 justify-center md:justify-start">
              <Dumbbell className="w-8 h-8 text-red-600" />
              <span className="text-2xl text-white">Ceylon Fitness</span>
            </div>
            
            <p className="text-gray-400 leading-relaxed text-center md:text-left">
              Transform your life at Ceylon Fitness - where fitness meets community. 
              Join us and discover your strength, build confidence, and achieve your goals.
            </p>

            <div className="space-y-3">
              <div className="flex items-center space-x-3 text-gray-400 hover:text-white transition-colors duration-200">
                <MapPin className="w-5 h-5 text-red-600" />
                <span>123 Galle Road, Colombo 03, Sri Lanka</span>
              </div>
              
              <div className="flex items-center space-x-3 text-gray-400 hover:text-white transition-colors duration-200">
                <Phone className="w-5 h-5 text-red-600" />
                <span>+94 11 234 5678</span>
              </div>
              
              <div className="flex items-center space-x-3 text-gray-400 hover:text-white transition-colors duration-200">
                <Mail className="w-5 h-5 text-red-600" />
                <span>info@ceylonfitness.lk</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-6 text-center md:text-left">
            <h3 className="text-xl text-white">Quick Links</h3>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <button
                    onClick={() => scrollToSection(link.href)}
                    className="text-gray-400 hover:text-red-600 transition-colors duration-200 text-left"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Programs */}
          <div className="space-y-6 text-center md:text-left">
            <h3 className="text-xl text-white">Programs</h3>
            <ul className="space-y-3">
              {programs.map((program) => (
                <li key={program}>
                  <span className="text-gray-400 hover:text-red-600 transition-colors duration-200 cursor-pointer">
                    {program}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter & Social */}
          <div className="space-y-6 text-center md:text-left">
            <h3 className="text-xl text-white">Stay Connected</h3>
            
            <p className="text-gray-400">
              Subscribe to our newsletter for fitness tips, special offers, and gym updates.
            </p>

            <div className="flex justify-center md:justify-start">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 bg-gray-800 border border-gray-700 rounded-l-lg px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:border-red-600 transition-colors duration-300 text-center md:text-left"
              />
              <button className="bg-red-600 hover:bg-red-700 text-white px-6 py-3 rounded-r-lg transition-colors duration-300 flex items-center justify-center">
                Subscribe
              </button>
            </div>

            {/* Social Media */}
            <div>
              <h4 className="text-lg text-white mb-4">Follow Us</h4>
              <div className="flex space-x-4 justify-center md:justify-start">
                {socialLinks.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    className="w-10 h-10 bg-gray-800 border border-gray-700 rounded-full flex items-center justify-center text-gray-400 hover:text-white hover:bg-red-600 hover:border-red-600 transition-all duration-300 hover:scale-110"
                    aria-label={social.label}
                  >
                    <social.icon className="w-5 h-5" />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-gray-800 mt-16 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="text-gray-400 text-center md:text-left">
              <p>&copy; 2024 Ceylon Fitness. All rights reserved.</p>
            </div>
            
            <div className="flex space-x-6 text-sm text-gray-400">
              <a href="#" className="hover:text-red-600 transition-colors duration-200">
                Privacy Policy
              </a>
              <a href="#" className="hover:text-red-600 transition-colors duration-200">
                Terms of Service
              </a>
              <a href="#" className="hover:text-red-600 transition-colors duration-200">
                Cookie Policy
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-t from-red-600/5 to-transparent pointer-events-none"></div>
    </footer>
  );
};