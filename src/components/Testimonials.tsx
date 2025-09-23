import React, { useEffect, useState, useRef } from 'react';
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

export const Testimonials: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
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

  const testimonials = [
    {
      name: 'Priya Wickramasinghe',
      role: 'Marketing Manager',
      image: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b21hbiUyMHBvcnRyYWl0fGVufDB8fHx8MTY3ODg5Njc4NXww&ixlib=rb-4.1.0&q=80&w=400',
      rating: 5,
      testimonial: "Ceylon Fitness transformed my life completely. The trainers are incredibly knowledgeable and supportive. I've achieved goals I never thought possible!",
    },
    {
      name: 'Nuwan Fernando',
      role: 'Software Engineer',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYW4lMjBwb3J0cmFpdHxlbnwwfHx8fDE2Nzg4OTY3ODV8MA&ixlib=rb-4.1.0&q=80&w=400',
      rating: 5,
      testimonial: "The atmosphere at Ceylon Fitness is unmatched. Everyone is so welcoming and encouraging. It's like having a second family that genuinely cares about your success.",
    },
    {
      name: 'Samantha Perera',
      role: 'Nurse',
      image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b21hbiUyMHNtaWxpbmd8ZW58MHx8fHwxNjc4ODk2Nzg1fDA&ixlib=rb-4.1.0&q=80&w=400',
      rating: 5,
      testimonial: "I love the variety of classes and the flexibility of the 24/7 access. The equipment is top-notch and always well-maintained. Best gym I've ever joined!",
    },
    {
      name: 'Rohan Silva',
      role: 'Business Owner',
      image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYW4lMjBidXNpbmVzcyUyMHN1aXR8ZW58MHx8fHwxNjc4ODk2Nzg1fDA&ixlib=rb-4.1.0&q=80&w=400',
      rating: 4,
      testimonial: "Professional environment with excellent facilities. The personal training sessions have been game-changing for my fitness routine and overall health.",
    },
  ];

  const nextTestimonial = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentIndex((prevIndex) => (prevIndex - 1 + testimonials.length) % testimonials.length);
  };

  useEffect(() => {
    if (isVisible) {
      const interval = setInterval(nextTestimonial, 5000);
      return () => clearInterval(interval);
    }
  }, [isVisible]);

  return (
    <section ref={sectionRef} id="testimonials" className="py-20 bg-black relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0 bg-gradient-to-br from-red-600/10 to-transparent"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Section Header */}
        <div
          className={`text-center mb-16 transform transition-all duration-1000 ${
            isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
          }`}
        >
          <h2 className="text-4xl md:text-5xl mb-6 text-white">
            What Our <span className="text-red-600">Members Say</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Don't just take our word for it. Hear from real members who have transformed 
            their lives at Ceylon Fitness.
          </p>
        </div>

        {/* Testimonial Carousel */}
        <div className="relative max-w-4xl mx-auto">
          <div
            className={`bg-gray-900/50 backdrop-blur-sm border border-gray-700 rounded-2xl p-8 md:p-12 text-center transform transition-all duration-1000 ${
              isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
            }`}
          >
            {/* Quote Icon */}
            <div className="flex justify-center mb-6">
              <div className="w-16 h-16 bg-red-600/20 backdrop-blur-sm rounded-full flex items-center justify-center border border-red-600/30">
                <Quote className="w-8 h-8 text-red-600" />
              </div>
            </div>

            {/* Testimonial Content */}
            <div key={currentIndex} className="animate-fade-in">
              <p className="text-xl md:text-2xl text-gray-300 mb-8 italic leading-relaxed">
                "{testimonials[currentIndex].testimonial}"
              </p>

              {/* Rating */}
              <div className="flex justify-center mb-6">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`w-6 h-6 ${
                      i < testimonials[currentIndex].rating
                        ? 'text-yellow-400 fill-current'
                        : 'text-gray-600'
                    }`}
                  />
                ))}
              </div>

              {/* Member Info */}
              <div className="flex items-center justify-center space-x-4">
                <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-red-600/30">
                  <ImageWithFallback
                    src={testimonials[currentIndex].image}
                    alt={testimonials[currentIndex].name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="text-left">
                  <h4 className="text-lg text-white">{testimonials[currentIndex].name}</h4>
                  <p className="text-gray-400">{testimonials[currentIndex].role}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Navigation Buttons */}
          <div className="flex justify-center space-x-4 mt-8">
            <button
              onClick={prevTestimonial}
              className="w-12 h-12 bg-gray-800/50 backdrop-blur-sm border border-gray-600 hover:border-red-600/50 rounded-full flex items-center justify-center text-gray-400 hover:text-white transition-all duration-300 hover:bg-red-600/20"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
            
            <button
              onClick={nextTestimonial}
              className="w-12 h-12 bg-gray-800/50 backdrop-blur-sm border border-gray-600 hover:border-red-600/50 rounded-full flex items-center justify-center text-gray-400 hover:text-white transition-all duration-300 hover:bg-red-600/20"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </div>

          {/* Dots Indicator */}
          <div className="flex justify-center space-x-2 mt-6">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  index === currentIndex
                    ? 'bg-red-600 scale-125'
                    : 'bg-gray-600 hover:bg-gray-500'
                }`}
              />
            ))}
          </div>
        </div>

        {/* Stats Section */}
        <div
          className={`grid grid-cols-2 md:grid-cols-4 gap-8 mt-20 transform transition-all duration-1000 delay-500 ${
            isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
          }`}
        >
          <div className="text-center">
            <div className="text-3xl md:text-4xl text-red-600 mb-2">98%</div>
            <div className="text-gray-400">Member Satisfaction</div>
          </div>
          <div className="text-center">
            <div className="text-3xl md:text-4xl text-red-600 mb-2">500+</div>
            <div className="text-gray-400">Happy Members</div>
          </div>
          <div className="text-center">
            <div className="text-3xl md:text-4xl text-red-600 mb-2">4.9</div>
            <div className="text-gray-400">Average Rating</div>
          </div>
          <div className="text-center">
            <div className="text-3xl md:text-4xl text-red-600 mb-2">9+</div>
            <div className="text-gray-400">Years of Excellence</div>
          </div>
        </div>
      </div>


    </section>
  );
};