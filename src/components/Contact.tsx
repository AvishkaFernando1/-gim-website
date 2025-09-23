import React, { useEffect, useState, useRef } from 'react';
import { MapPin, Phone, Mail, Clock, Send, CheckCircle } from 'lucide-react';

export const Contact: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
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

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value,
    }));
    
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: '',
      }));
    }
  };

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Email is invalid';
    }

    if (!formData.message.trim()) {
      newErrors.message = 'Message is required';
    } else if (formData.message.trim().length < 10) {
      newErrors.message = 'Message must be at least 10 characters long';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (validateForm()) {
      // Simulate form submission
      setTimeout(() => {
        setIsSubmitted(true);
        setFormData({ name: '', email: '', message: '' });
        setTimeout(() => setIsSubmitted(false), 3000);
      }, 1000);
    }
  };

  const contactInfo = [
    {
      icon: MapPin,
      title: 'Visit Us',
      info: '123 Galle Road, Colombo 03, Sri Lanka',
    },
    {
      icon: Phone,
      title: 'Call Us',
      info: '+94 11 234 5678',
    },
    {
      icon: Mail,
      title: 'Email Us',
      info: 'info@ceylonfitness.lk',
    },
    {
      icon: Clock,
      title: 'Hours',
      info: '24/7 Access for Members',
    },
  ];

  return (
    <section ref={sectionRef} id="contact" className="py-20 bg-gray-900 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div
          className={`text-center mb-16 transform transition-all duration-1000 ${
            isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
          }`}
        >
          <h2 className="text-4xl md:text-5xl mb-6 text-white text-center">
            Get In <span className="text-red-600">Touch</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto text-center">
            Ready to start your fitness journey? Contact us today to learn more about our 
            programs, schedule a tour, or ask any questions you might have.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Contact Form */}
          <div
            className={`bg-black/40 backdrop-blur-sm border border-gray-700 rounded-2xl p-8 transform transition-all duration-1000 ${
              isVisible ? 'translate-x-0 opacity-100' : '-translate-x-8 opacity-0'
            }`}
          >
            <h3 className="text-2xl text-white mb-6 text-center">Send Us a Message</h3>
            
            {isSubmitted ? (
              <div className="text-center py-12">
                <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
                <h4 className="text-xl text-white mb-2">Message Sent!</h4>
                <p className="text-gray-300">Thank you for contacting us. We'll get back to you soon!</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-sm text-gray-300 mb-2">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    className={`w-full bg-gray-800/50 border ${
                      errors.name ? 'border-red-500' : 'border-gray-600'
                    } rounded-lg px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:border-red-600 transition-colors duration-300`}
                    placeholder="Enter your full name"
                  />
                  {errors.name && (
                    <p className="text-red-500 text-sm mt-1">{errors.name}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm text-gray-300 mb-2">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    className={`w-full bg-gray-800/50 border ${
                      errors.email ? 'border-red-500' : 'border-gray-600'
                    } rounded-lg px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:border-red-600 transition-colors duration-300`}
                    placeholder="Enter your email address"
                  />
                  {errors.email && (
                    <p className="text-red-500 text-sm mt-1">{errors.email}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm text-gray-300 mb-2">
                    Message *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    rows={5}
                    className={`w-full bg-gray-800/50 border ${
                      errors.message ? 'border-red-500' : 'border-gray-600'
                    } rounded-lg px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:border-red-600 transition-colors duration-300 resize-none`}
                    placeholder="Tell us how we can help you..."
                  />
                  {errors.message && (
                    <p className="text-red-500 text-sm mt-1">{errors.message}</p>
                  )}
                </div>

                <button
                  type="submit"
                  className="w-full bg-red-600 hover:bg-red-700 text-white py-4 rounded-lg transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-red-600/30 flex items-center justify-center space-x-2 group text-center"
                >
                  <Send className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-200" />
                  <span>Send Message</span>
                </button>
              </form>
            )}
          </div>

          {/* Contact Info & Map */}
          <div
            className={`space-y-8 transform transition-all duration-1000 delay-300 ${
              isVisible ? 'translate-x-0 opacity-100' : 'translate-x-8 opacity-0'
            }`}
          >
            {/* Contact Info Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {contactInfo.map((item, index) => (
                <div
                  key={item.title}
                  className={`bg-black/40 backdrop-blur-sm border border-gray-700 rounded-xl p-6 hover:border-red-600/50 transition-all duration-300 hover:transform hover:scale-105 ${
                    isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
                  }`}
                  style={{ transitionDelay: `${300 + index * 100}ms` }}
                >
                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-red-600/20 backdrop-blur-sm rounded-full flex items-center justify-center border border-red-600/30">
                      <item.icon className="w-6 h-6 text-red-600" />
                    </div>
                    <div className="text-center flex-1">
                      <h4 className="text-lg text-white mb-1">{item.title}</h4>
                      <p className="text-gray-400">{item.info}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Embedded Map */}
            <div className="bg-black/40 backdrop-blur-sm border border-gray-700 rounded-2xl overflow-hidden">
              <div className="h-64 bg-gray-800 flex items-center justify-center">
                <div className="text-center">
                  <MapPin className="w-12 h-12 text-red-600 mx-auto mb-4" />
                  <p className="text-gray-300 text-center">Interactive Map</p>
                  <p className="text-sm text-gray-500 text-center">123 Galle Road, Colombo 03</p>
                </div>
              </div>
            </div>

            {/* Call to Action */}
            <div className="bg-gradient-to-br from-red-600/20 to-transparent border border-red-600/30 rounded-2xl p-6 backdrop-blur-sm">
              <h4 className="text-xl text-white mb-2 text-center">Ready to Join?</h4>
              <p className="text-gray-300 mb-4 text-center">
                Visit us today for a free tour and consultation. Our team is ready to help you achieve your fitness goals!
              </p>
              <div className="text-center">
                <button className="bg-red-600 hover:bg-red-700 text-white px-6 py-3 rounded-lg transition-all duration-300 hover:scale-105 inline-flex items-center justify-center">
                  Schedule a Tour
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};