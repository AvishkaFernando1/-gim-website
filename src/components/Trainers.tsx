import React, { useEffect, useState, useRef } from 'react';
import { Instagram, Twitter, Facebook, Star } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

export const Trainers: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);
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

  const trainers = [
    {
      name: 'Ravindu Silva',
      specialties: ['Strength Training', 'Powerlifting', 'Nutrition'],
      image: 'https://images.unsplash.com/photo-1544972917-3529b113a469?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmaXRuZXNzJTIwdHJhaW5lciUyMHBvcnRyYWl0fGVufDF8fHx8MTc1ODI2MDY4MHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      rating: 4.9,
      experience: '7 years',
    },
    {
      name: 'Chamindi Perera',
      specialties: ['Yoga', 'Pilates', 'Mindfulness'],
      image: 'https://images.unsplash.com/photo-1751456357786-68c278e9063c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmZW1hbGUlMjBmaXRuZXNzJTIwdHJhaW5lcnxlbnwxfHx8fDE3NTgyOTk5NjV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      rating: 5.0,
      experience: '5 years',
    },
    {
      name: 'Kasun Fernando',
      specialties: ['CrossFit', 'HIIT', 'Cardio'],
      image: 'https://images.unsplash.com/photo-1704223523169-52feeed90365?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYWxlJTIwcGVyc29uYWwlMjB0cmFpbmVyfGVufDF8fHx8MTc1ODI5OTk2NXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      rating: 4.8,
      experience: '8 years',
    },
  ];

  return (
    <section ref={sectionRef} id="trainers" className="py-20 bg-gray-900 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div
          className={`text-center mb-16 transform transition-all duration-1000 ${
            isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
          }`}
        >
          <h2 className="text-4xl md:text-5xl mb-6 text-white text-center">
            Meet Our <span className="text-red-600">Trainers</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto text-center">
            Our certified fitness professionals are here to guide you on your journey. 
            Each trainer brings unique expertise and passion to help you achieve your goals.
          </p>
        </div>

        {/* Trainers Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {trainers.map((trainer, index) => (
            <div
              key={trainer.name}
              className={`group relative overflow-hidden rounded-2xl bg-black/40 backdrop-blur-sm border border-gray-700 hover:border-red-600/50 transition-all duration-500 hover:transform hover:scale-105 hover:shadow-2xl hover:shadow-red-600/20 ${
                isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
              }`}
              style={{ transitionDelay: `${index * 150}ms` }}
            >
              {/* Image */}
              <div className="relative h-80 overflow-hidden">
                <ImageWithFallback
                  src={trainer.image}
                  alt={trainer.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-60"></div>
                
                {/* Social Media Icons (Initially Hidden) */}
                <div className="absolute top-4 right-4 flex flex-col space-y-2 transform translate-x-12 group-hover:translate-x-0 transition-transform duration-300">
                  <a
                    href="#"
                    className="w-10 h-10 bg-red-600/20 backdrop-blur-sm rounded-full flex items-center justify-center border border-red-600/30 hover:bg-red-600 transition-colors duration-200"
                  >
                    <Instagram className="w-5 h-5 text-white" />
                  </a>
                  <a
                    href="#"
                    className="w-10 h-10 bg-red-600/20 backdrop-blur-sm rounded-full flex items-center justify-center border border-red-600/30 hover:bg-red-600 transition-colors duration-200"
                  >
                    <Twitter className="w-5 h-5 text-white" />
                  </a>
                  <a
                    href="#"
                    className="w-10 h-10 bg-red-600/20 backdrop-blur-sm rounded-full flex items-center justify-center border border-red-600/30 hover:bg-red-600 transition-colors duration-200"
                  >
                    <Facebook className="w-5 h-5 text-white" />
                  </a>
                </div>

                {/* Experience Badge */}
                <div className="absolute top-4 left-4 bg-red-600 text-white px-3 py-1 rounded-full text-sm">
                  {trainer.experience}
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-xl text-white group-hover:text-red-600 transition-colors duration-300 text-center flex-1">
                    {trainer.name}
                  </h3>
                  <div className="flex items-center space-x-1">
                    <Star className="w-4 h-4 text-yellow-400 fill-current" />
                    <span className="text-yellow-400">{trainer.rating}</span>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2 mb-4 justify-center">
                  {trainer.specialties.map((specialty) => (
                    <span
                      key={specialty}
                      className="px-3 py-1 bg-gray-800 text-gray-300 rounded-full text-sm border border-gray-600 group-hover:border-red-600/30 transition-colors duration-300 text-center"
                    >
                      {specialty}
                    </span>
                  ))}
                </div>

                <button className="w-full bg-red-600/20 hover:bg-red-600 text-red-600 hover:text-white border border-red-600 py-3 rounded-lg transition-all duration-300 group-hover:scale-105 flex items-center justify-center text-center">
                  Book Session
                </button>
              </div>

              {/* Hover Effect Overlay */}
              <div className="absolute inset-0 bg-gradient-to-br from-red-600/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>
            </div>
          ))}
        </div>

        {/* Call to Action */}
        <div
          className={`text-center mt-16 transform transition-all duration-1000 delay-500 ${
            isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
          }`}
        >
          <p className="text-gray-300 mb-6 text-center">
            Ready to work with our expert trainers?
          </p>
          <button className="bg-red-600 hover:bg-red-700 text-white px-8 py-3 rounded-lg transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-red-600/30 flex items-center justify-center mx-auto">
            Find Your Trainer
          </button>
        </div>
      </div>
    </section>
  );
};