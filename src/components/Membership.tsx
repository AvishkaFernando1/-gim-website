import React, { useEffect, useState, useRef } from 'react';
import { Check, Star, Crown, Zap } from 'lucide-react';
import { PaymentGateway } from './PaymentGateway';

export const Membership: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState<any>(null);
  const [isPaymentOpen, setIsPaymentOpen] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const plans = [
    {
      name: 'Basic',
      price: 4500,
      period: 'month',
      icon: Zap,
      popular: false,
      features: [
        'Access to gym equipment',
        'Locker room access',
        'Basic fitness assessment',
        'Mobile app access',
        'Community support',
      ],
      color: 'from-gray-600 to-gray-800',
      buttonColor: 'bg-gray-600 hover:bg-gray-700',
    },
    {
      name: 'Standard',
      price: 8500,
      period: 'month',
      icon: Star,
      popular: true,
      features: [
        'Everything in Basic',
        'Group fitness classes',
        'Nutrition consultation',
        '2 guest passes per month',
        'Sauna & steam room',
        'Personal training discount',
      ],
      color: 'from-red-600 to-red-800',
      buttonColor: 'bg-red-600 hover:bg-red-700',
    },
    {
      name: 'Premium',
      price: 15000,
      period: 'month',
      icon: Crown,
      popular: false,
      features: [
        'Everything in Standard',
        '4 personal training sessions',
        'Priority class booking',
        'Towel service',
        'Massage therapy discount',
        'VIP parking',
        'Unlimited guest passes',
      ],
      color: 'from-yellow-500 to-yellow-700',
      buttonColor: 'bg-yellow-600 hover:bg-yellow-700',
    },
  ];

  const handleSelectPlan = (plan: any) => {
    setSelectedPlan(plan);
    setIsPaymentOpen(true);
  };

  const handleClosePayment = () => {
    setIsPaymentOpen(false);
    setSelectedPlan(null);
  };

  return (
    <section ref={sectionRef} id="membership" className="py-20 bg-black relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div
          className={`text-center mb-16 transform transition-all duration-1000 ${
            isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
          }`}
        >
          <h2 className="mb-6 text-white">
            Choose Your <span className="text-primary">Membership</span>
          </h2>
          <p className="text-gray-300 max-w-3xl mx-auto">
            Flexible membership options designed to fit your lifestyle and budget. 
            Start your fitness journey today with no commitment required.
          </p>
        </div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {plans.map((plan, index) => (
            <div
              key={plan.name}
              className={`relative group transform transition-all duration-500 hover:scale-105 ${
                isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
              } ${plan.popular ? 'lg:-mt-8' : ''}`}
              style={{ transitionDelay: `${index * 150}ms` }}
            >
              {/* Popular Badge */}
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 z-10">
                  <div className="bg-primary text-white px-4 py-2 rounded-full">
                    Most Popular
                  </div>
                </div>
              )}

              <div className="relative overflow-hidden rounded-2xl glass-effect hover:border-primary/50 transition-all duration-500 h-full">
                {/* Background Gradient */}
                <div className={`absolute inset-0 bg-gradient-to-br ${plan.color} opacity-5 group-hover:opacity-10 transition-opacity duration-500`}></div>

                <div className="relative p-8 h-full flex flex-col">
                  {/* Header */}
                  <div className="text-center mb-8">
                    <div className="inline-flex items-center justify-center w-16 h-16 bg-primary/20 backdrop-blur-sm rounded-full border border-primary/30 mb-4 group-hover:bg-primary/30 transition-colors duration-300">
                      <plan.icon className="w-8 h-8 text-primary" />
                    </div>
                    
                    <h3 className="text-2xl text-white mb-2 group-hover:text-red-600 transition-colors duration-300">
                      {plan.name}
                    </h3>
                    
                    <div className="flex items-baseline justify-center">
                      <span className="text-4xl text-white">Rs. {plan.price.toLocaleString()}</span>
                      <span className="text-gray-400 ml-2">/{plan.period}</span>
                    </div>
                  </div>

                  {/* Features */}
                  <div className="flex-1 mb-8">
                    <ul className="space-y-4">
                      {plan.features.map((feature, featureIndex) => (
                        <li
                          key={feature}
                          className={`flex items-center text-gray-300 transform transition-all duration-300 ${
                            isVisible ? 'translate-x-0 opacity-100' : 'translate-x-4 opacity-0'
                          }`}
                          style={{ transitionDelay: `${(index * 150) + (featureIndex * 50)}ms` }}
                        >
                          <div className="flex-shrink-0 w-6 h-6 bg-red-600/20 rounded-full flex items-center justify-center mr-3 border border-red-600/30">
                            <Check className="w-4 h-4 text-red-600" />
                          </div>
                          <span className="group-hover:text-white transition-colors duration-300">
                            {feature}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* CTA Button */}
                  <button
                    onClick={() => handleSelectPlan(plan)}
                    className={`w-full ${plan.buttonColor} text-white py-4 rounded-lg transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-red-600/30 group-hover:shadow-2xl`}
                  >
                    <span className="inline-block transition-transform group-hover:scale-110">
                      Select {plan.name} Plan
                    </span>
                  </button>
                </div>

                {/* Hover Glow Effect */}
                <div className="absolute inset-0 bg-gradient-to-br from-red-600/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div
          className={`text-center mt-16 transform transition-all duration-1000 delay-700 ${
            isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
          }`}
        >
          <p className="text-gray-300 mb-6 max-w-2xl mx-auto">
            All memberships include a 7-day free trial. No setup fees, no long-term contracts. 
            Cancel anytime.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button 
              onClick={() => handleSelectPlan(plans[1])} // Default to Standard plan for trial
              className="bg-transparent border-2 border-red-600 text-red-600 hover:bg-red-600 hover:text-white px-8 py-3 rounded-lg transition-all duration-300 hover:scale-105"
            >
              Start Free Trial
            </button>
            <button className="text-gray-400 hover:text-white px-8 py-3 transition-colors duration-300">
              Compare Plans →
            </button>
          </div>
        </div>
      </div>

      {/* Payment Gateway Modal */}
      <PaymentGateway 
        selectedPlan={selectedPlan}
        isOpen={isPaymentOpen}
        onClose={handleClosePayment}
      />
    </section>
  );
};