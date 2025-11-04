'use client'
import React, { useState, useEffect } from 'react';
import { ChevronRight, Code, Smartphone, Globe, Settings, Blocks } from 'lucide-react';

const VersatileSection = () => {
  const [activeSection, setActiveSection] = useState(0);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const sections = [
    {
      id: 'web-dev',
      title: 'Web Development',
      subtitle: 'Crafting Digital Experiences',
      description: 'We build stunning, responsive websites that captivate your audience and drive results. From modern React applications to full-stack solutions, we bring your vision to life with cutting-edge technologies.',
      features: ['React & Next.js', 'Full-Stack Development', 'Responsive Design', 'Performance Optimization'],
      icon: Globe,
      gradient: 'from-blue-600 via-purple-600 to-cyan-500',
      bgPattern: 'radial-gradient(circle at 30% 20%, rgba(59, 130, 246, 0.3) 0%, transparent 50%), radial-gradient(circle at 70% 80%, rgba(147, 51, 234, 0.3) 0%, transparent 50%)'
    },
    {
      id: 'app-dev',
      title: 'App Development',
      subtitle: 'Mobile-First Innovation',
      description: 'Transform your ideas into powerful mobile applications. We create native and cross-platform apps that deliver exceptional user experiences across all devices.',
      features: ['React Native', 'iOS & Android', 'Cross-Platform', 'Native Performance'],
      icon: Smartphone,
      gradient: 'from-emerald-500 via-teal-500 to-cyan-500',
      bgPattern: 'radial-gradient(circle at 20% 30%, rgba(16, 185, 129, 0.3) 0%, transparent 50%), radial-gradient(circle at 80% 70%, rgba(6, 182, 212, 0.3) 0%, transparent 50%)'
    },
    {
      id: 'software-consulting',
      title: 'Software Consulting',
      subtitle: 'Strategic Technology Solutions',
      description: 'Navigate complex technology challenges with our expert guidance. We help businesses make informed decisions and implement scalable solutions.',
      features: ['Architecture Design', 'Tech Stack Selection', 'Performance Audits', 'Digital Transformation'],
      icon: Settings,
      gradient: 'from-orange-500 via-red-500 to-pink-500',
      bgPattern: 'radial-gradient(circle at 40% 40%, rgba(249, 115, 22, 0.3) 0%, transparent 50%), radial-gradient(circle at 60% 60%, rgba(239, 68, 68, 0.3) 0%, transparent 50%)'
    },
    {
      id: 'blockchain',
      title: 'Blockchain Development',
      subtitle: 'Decentralized Future',
      description: 'Build the future with blockchain technology. From smart contracts to DeFi applications, we create secure and innovative decentralized solutions.',
      features: ['Smart Contracts', 'DeFi Applications', 'NFT Platforms', 'Web3 Integration'],
      icon: Blocks,
      gradient: 'from-violet-600 via-purple-600 to-indigo-600',
      bgPattern: 'radial-gradient(circle at 50% 20%, rgba(124, 58, 237, 0.3) 0%, transparent 50%), radial-gradient(circle at 30% 80%, rgba(99, 102, 241, 0.3) 0%, transparent 50%)'
    }
  ];

  const currentSection = sections[activeSection];
  const IconComponent = currentSection.icon;

  return (
    <div className="min-h-screen bg-black text-white overflow-hidden">
      {/* Navigation */}
      <div className="fixed top-8 left-1/2 transform -translate-x-1/2 z-50">
        <div className="flex space-x-2 bg-white/10 backdrop-blur-lg rounded-full p-2 border border-white/20">
          {sections.map((section, index) => (
            <button
              key={section.id}
              onClick={() => setActiveSection(index)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                activeSection === index
                  ? 'bg-white text-black'
                  : 'text-white/70 hover:text-white hover:bg-white/10'
              }`}
            >
              {section.title.split(' ')[0]}
            </button>
          ))}
        </div>
      </div>

      {/* Main Section */}
      <div className="flex min-h-screen">
        {/* Left Side - Visual */}
        <div className="flex-1 relative flex items-center justify-center overflow-hidden">
          {/* Animated Background */}
          <div 
            className="absolute inset-0 opacity-40 transition-all duration-1000"
            style={{ background: currentSection.bgPattern }}
          />
          
          {/* Floating Elements */}
          <div className="absolute inset-0">
            {[...Array(20)].map((_, i) => (
              <div
                key={i}
                className={`absolute w-2 h-2 bg-gradient-to-r ${currentSection.gradient} rounded-full animate-pulse`}
                style={{
                  left: `${Math.random() * 100}%`,
                  top: `${Math.random() * 100}%`,
                  animationDelay: `${Math.random() * 3}s`,
                  animationDuration: `${2 + Math.random() * 3}s`
                }}
              />
            ))}
          </div>

          {/* Main Visual Element */}
          <div className={`relative z-10 transform transition-all duration-1000 ${
            isVisible ? 'scale-100 opacity-100' : 'scale-50 opacity-0'
          }`}>
            <div className={`w-80 h-80 rounded-full bg-gradient-to-r ${currentSection.gradient} p-1 animate-spin-slow`}>
              <div className="w-full h-full rounded-full bg-black/90 backdrop-blur-xl flex items-center justify-center">
                <div className={`w-64 h-64 rounded-full bg-gradient-to-r ${currentSection.gradient} flex items-center justify-center`}>
                  <IconComponent size={120} className="text-white animate-pulse" />
                </div>
              </div>
            </div>
          </div>

          {/* Orbiting Elements */}
          <div className="absolute inset-0 flex items-center justify-center">
            {currentSection.features.map((feature, index) => (
              <div
                key={feature}
                className="absolute animate-orbit"
                style={{
                  animationDelay: `${index * 0.5}s`,
                  animationDuration: '8s'
                }}
              >
                <div className="w-4 h-4 bg-white rounded-full shadow-lg shadow-white/50" />
              </div>
            ))}
          </div>
        </div>

        {/* Right Side - Content */}
        <div className="flex-1 flex items-center justify-center p-12">
          <div className={`max-w-xl transform transition-all duration-1000 delay-300 ${
            isVisible ? 'translate-x-0 opacity-100' : 'translate-x-10 opacity-0'
          }`}>
            {/* Badge */}
            <div className={`inline-flex items-center px-4 py-2 rounded-full bg-gradient-to-r ${currentSection.gradient} bg-opacity-20 border border-white/20 mb-6`}>
              <IconComponent size={16} className="mr-2" />
              <span className="text-sm font-medium">{currentSection.subtitle}</span>
            </div>

            {/* Title */}
            <h1 className="text-6xl font-bold mb-6 leading-tight">
              <span className={`bg-gradient-to-r ${currentSection.gradient} bg-clip-text text-transparent`}>
                {currentSection.title}
              </span>
            </h1>

            {/* Description */}
            <p className="text-xl text-gray-300 mb-8 leading-relaxed">
              {currentSection.description}
            </p>

            {/* Features */}
            <div className="grid grid-cols-2 gap-4 mb-8">
              {currentSection.features.map((feature, index) => (
                <div 
                  key={feature}
                  className={`flex items-center space-x-3 transform transition-all duration-500 delay-${100 * (index + 1)}`}
                >
                  <div className={`w-2 h-2 rounded-full bg-gradient-to-r ${currentSection.gradient}`} />
                  <span className="text-gray-300">{feature}</span>
                </div>
              ))}
            </div>

            {/* CTA Button */}
            <button className={`group flex items-center space-x-3 px-8 py-4 bg-gradient-to-r ${currentSection.gradient} rounded-full font-semibold text-white hover:shadow-2xl hover:shadow-white/25 transition-all duration-300 hover:scale-105`}>
              <span>Get Started</span>
              <ChevronRight size={20} className="group-hover:translate-x-1 transition-transform duration-300" />
            </button>
          </div>
        </div>
      </div>

      {/* Custom Styles */}
      <style jsx>{`
        @keyframes spin-slow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        
        @keyframes orbit {
          from { 
            transform: rotate(0deg) translateX(200px) rotate(0deg); 
          }
          to { 
            transform: rotate(360deg) translateX(200px) rotate(-360deg); 
          }
        }
        
        .animate-spin-slow {
          animation: spin-slow 20s linear infinite;
        }
        
        .animate-orbit {
          animation: orbit 8s linear infinite;
        }
      `}</style>
    </div>
  );
};

export default VersatileSection;