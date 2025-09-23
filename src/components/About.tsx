import React, { useEffect, useState, useRef } from 'react';
import { Award, Users, Clock, Target } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

export const About: React.FC = () => {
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

  const features = [
    {
      icon: Award,
      title: 'Expert Trainers',
      description: 'Certified professionals with years of experience',
    },
    {
      icon: Users,
      title: 'Community',
      description: 'Join a supportive fitness community',
    },
    {
      icon: Clock,
      title: '24/7 Access',
      description: 'Train whenever it fits your schedule',
    },
    {
      icon: Target,
      title: 'Results Driven',
      description: 'Personalized programs for your goals',
    },
  ];

  return (
    <section ref={sectionRef} id="about" className="py-20 bg-gray-900 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Content Side */}
          <div
            className={`transform transition-all duration-1000 ${
              isVisible ? 'translate-x-0 opacity-100' : '-translate-x-8 opacity-0'
            }`}
          >
            <h2 className="text-4xl md:text-5xl mb-6 text-white text-center lg:text-left">
              About <span className="text-red-600">Ceylon Fitness</span>
            </h2>
            
            <p className="text-lg text-gray-300 mb-8 leading-relaxed text-center lg:text-left">
              At Ceylon Fitness, we believe fitness is not just about physical transformation—it's about 
              building confidence, discipline, and a lifestyle that empowers you to achieve anything. 
              Since 2015, we've been helping thousands of Sri Lankans discover their strength and transform their lives.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {features.map((feature, index) => (
                <div
                  key={feature.title}
                  className={`bg-black/40 backdrop-blur-sm border border-gray-700 p-6 rounded-xl hover:bg-black/60 hover:border-red-600/50 transition-all duration-300 transform hover:scale-105 ${
                    isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
                  }`}
                  style={{ transitionDelay: `${index * 100}ms` }}
                >
                  <feature.icon className="w-8 h-8 text-red-600 mb-4" />
                  <h3 className="text-xl mb-2 text-white text-center">{feature.title}</h3>
                  <p className="text-gray-400 text-center">{feature.description}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Image Side */}
          <div
            className={`relative transform transition-all duration-1000 delay-300 ${
              isVisible ? 'translate-x-0 opacity-100' : 'translate-x-8 opacity-0'
            }`}
          >
            <div className="relative overflow-hidden rounded-2xl">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1591291621060-89264efbeaed?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxneW0lMjBlcXVpcG1lbnQlMjB3ZWlnaHRzfGVufDF8fHx8MTc1ODI5NzAxNHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Gym Equipment"
                className="w-full h-96 object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
            </div>

            {/* Floating Achievement Card */}
            <div className="absolute -bottom-8 -left-8 bg-black/80 backdrop-blur-md border border-red-600/30 p-6 rounded-xl">
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-red-600 rounded-full flex items-center justify-center">
                  <Award className="w-6 h-6 text-white" />
                </div>
                <div className="text-center">
                  <div className="text-2xl text-red-600">9+</div>
                  <div className="text-sm text-gray-300">Years Experience</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};