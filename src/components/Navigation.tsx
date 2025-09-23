import React, { useState, useEffect } from 'react';
import { Menu, X, Dumbbell } from 'lucide-react';
import { PaymentGateway } from './PaymentGateway';

export const Navigation: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isPaymentOpen, setIsPaymentOpen] = useState(false);
  const [selectedPlan] = useState({
    name: 'Standard',
    price: 8500,
    period: 'month',
    features: [
      'Everything in Basic',
      'Group fitness classes',
      'Nutrition consultation',
      '2 guest passes per month',
      'Sauna & steam room',
      'Personal training discount',
    ],
  });

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { href: '#home', label: 'Home' },
    { href: '#about', label: 'About' },
    { href: '#services', label: 'Services' },
    { href: '#trainers', label: 'Trainers' },
    { href: '#membership', label: 'Membership' },
    { href: '#gallery', label: 'Gallery' },
    { href: '#contact', label: 'Contact' },
  ];

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMenuOpen(false);
  };

  const handleJoinNow = () => {
    setIsPaymentOpen(true);
    setIsMenuOpen(false);
  };

  const handleClosePayment = () => {
    setIsPaymentOpen(false);
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-black/80 backdrop-blur-md shadow-lg'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center space-x-2">
            <Dumbbell className="w-8 h-8 text-primary" />
            <span className="font-bold text-white">Ceylon Fitness</span>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              <button
                key={item.href}
                onClick={() => scrollToSection(item.href)}
                className="text-gray-300 hover:text-primary transition-colors duration-200 relative group"
              >
                {item.label}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all duration-200 group-hover:w-full"></span>
              </button>
            ))}
          </div>

          {/* Join Button */}
          <button 
            onClick={handleJoinNow}
            className="hidden md:block bg-primary hover:bg-primary/90 text-white px-6 py-2 rounded-lg transition-all duration-200 hover:scale-105 hover:shadow-lg hover:shadow-primary/30 flex items-center justify-center text-center"
          >
            Join Now
          </button>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden text-white p-2"
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`md:hidden fixed inset-0 bg-black/95 backdrop-blur-md transition-transform duration-300 ${
          isMenuOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
        style={{ top: '64px' }}
      >
        <div className="flex flex-col items-center justify-center space-y-8 h-full">
          {navItems.map((item) => (
            <button
              key={item.href}
              onClick={() => scrollToSection(item.href)}
              className="text-2xl text-gray-300 hover:text-primary transition-colors duration-200"
            >
              {item.label}
            </button>
          ))}
          <button 
            onClick={handleJoinNow}
            className="bg-primary hover:bg-primary/90 text-white px-8 py-3 rounded-lg transition-all duration-200 hover:scale-105 hover:shadow-lg hover:shadow-primary/30 flex items-center justify-center text-center"
          >
            Join Now
          </button>
        </div>
      </div>

      {/* Payment Gateway Modal */}
      <PaymentGateway 
        selectedPlan={selectedPlan}
        isOpen={isPaymentOpen}
        onClose={handleClosePayment}
      />
    </nav>
  );
};