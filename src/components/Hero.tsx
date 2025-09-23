import React, { useEffect, useState } from 'react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { PaymentGateway } from './PaymentGateway';

export const Hero: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);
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
    setIsVisible(true);
  }, []);

  const handleJoinNow = () => {
    setIsPaymentOpen(true);
  };

  const handleClosePayment = () => {
    setIsPaymentOpen(false);
  };

  return (
    <section id="home" className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <ImageWithFallback
          src="https://images.unsplash.com/photo-1637870473618-8c9fa7d11f0a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBneW0lMjBpbnRlcmlvciUyMGRhcmt8ZW58MXx8fHwxNzU4Mjk5OTYxfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
          alt="Modern Gym Interior"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/60"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 text-center max-w-4xl mx-auto px-4">
        <div
          className={`transform transition-all duration-1000 ${
            isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
          }`}
        >
          <h1 className="mb-6 text-white">
            <span className="block">TRANSFORM</span>
            <span className="block text-primary">YOUR LIFE</span>
          </h1>
          
          <p
            className={`text-gray-300 mb-8 max-w-2xl mx-auto transform transition-all duration-1000 delay-300 ${
              isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
            }`}
          >
            Join Sri Lanka's premier fitness experience. State-of-the-art equipment, expert trainers, and a community that pushes you to achieve your goals.
          </p>

          <div
            className={`flex flex-col sm:flex-row gap-4 justify-center items-center transform transition-all duration-1000 delay-500 ${
              isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
            }`}
          >
            <button 
              onClick={handleJoinNow}
              className="bg-primary hover:bg-primary/90 text-white px-8 py-4 rounded-lg transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-primary/30 group flex items-center justify-center text-center min-w-[160px]"
            >
              <span className="inline-block transition-transform group-hover:scale-110">
                JOIN NOW
              </span>
            </button>
            <a 
              href="#about" 
              className="border-2 border-white text-white hover:bg-white hover:text-black px-8 py-4 rounded-lg transition-all duration-300 hover:scale-105 backdrop-blur-sm flex items-center justify-center text-center min-w-[160px]"
            >
              LEARN MORE
            </a>
          </div>
        </div>

        {/* Floating Stats */}
        <div
          className={`absolute bottom-20 left-1/2 transform -translate-x-1/2 flex space-x-8 md:space-x-16 transition-all duration-1000 delay-700 ${
            isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
          }`}
        >
          <div className="text-center bg-black/30 backdrop-blur-sm p-4 rounded-lg border border-white/10">
            <div className="text-primary counter">500+</div>
            <div className="text-sm text-gray-300">Members</div>
          </div>
          <div className="text-center bg-black/30 backdrop-blur-sm p-4 rounded-lg border border-white/10">
            <div className="text-primary counter">50+</div>
            <div className="text-sm text-gray-300">Trainers</div>
          </div>
          <div className="text-center bg-black/30 backdrop-blur-sm p-4 rounded-lg border border-white/10">
            <div className="text-primary counter">24/7</div>
            <div className="text-sm text-gray-300">Access</div>
          </div>
        </div>
      </div>

      {/* Payment Gateway Modal */}
      <PaymentGateway 
        selectedPlan={selectedPlan}
        isOpen={isPaymentOpen}
        onClose={handleClosePayment}
      />

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-white rounded-full flex justify-center">
          <div className="w-1 h-3 bg-white rounded-full mt-2 animate-pulse"></div>
        </div>
      </div>
    </section>
  );
};