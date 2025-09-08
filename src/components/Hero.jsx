import React from 'react';
import { Shield, Zap, BarChart3, Sparkles, ArrowRight } from 'lucide-react';

const Hero = () => {
  const topFeatures = [
    { icon: Shield, text: "Secure & Cloud-based" },
    { icon: Zap, text: "AI-Optimized Workflows" },
    { icon: BarChart3, text: "Real-time Analytics" },
    { icon: Sparkles, text: "Premium Experience" }
  ];

  return (
    <section className="bg-blue-50 py-12 md:py-16 lg:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 xl:px-12">
        {/* Top Features Bar */}
        <div className="flex flex-wrap justify-center gap-6 md:gap-8 mb-12 md:mb-16">
          {topFeatures.map((feature, index) => (
            <div key={index} className="flex items-center space-x-2 bg-blue-100 px-4 py-2 rounded-full shadow-sm">
              <feature.icon className="h-4 w-4 md:h-5 md:w-5 text-blue-500" />
              <span className="font-medium text-sm md:text-base text-gray-700">{feature.text}</span>
            </div>
          ))}
        </div>

        <div className="text-center mb-8 md:mb-12">
          <div className="inline-flex items-center bg-blue-500 hover:bg-blue-500 px-3 py-1 md:px-4 md:py-2 rounded-full text-xs md:text-sm font-medium mb-4 md:mb-6">
            <Sparkles className="h-3 w-3 md:h-4 md:w-4 mr-2" />
            Smart Features That Work for You
          </div>
          
          <h1 className="text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold text-gray-900 mb-4 md:mb-6 leading-tight">
            Everything you need to grow —{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-blue-500">on autopilot</span>
          </h1>
          
          <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto mb-6 md:mb-10 leading-relaxed px-4">
            We automate the boring stuff so you can focus on what matters most — growing your 
            brand and delighting your clients.
          </p>
        </div>

        {/* Hero Image Placeholder */}
        <div className="relative max-w-6xl mx-auto mt-12 md:mt-16">
          <div className="bg-gradient-to-r from-blue-500 to-blue-600 rounded-xl md:rounded-2xl shadow-2xl p-6 md:p-8 text-white">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
              <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4 md:p-6 text-center md:text-left">
                <h3 className="font-semibold text-base md:text-lg mb-2">Staff Management</h3>
                <p className="text-blue-100 text-sm md:text-base">Automated scheduling & tracking</p>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4 md:p-6 text-center md:text-left">
                <h3 className="font-semibold text-base md:text-lg mb-2">Smart Booking</h3>
                <p className="text-blue-100 text-sm md:text-base">AI-powered appointments</p>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4 md:p-6 text-center md:text-left">
                <h3 className="font-semibold text-base md:text-lg mb-2">Analytics</h3>
                <p className="text-blue-100 text-sm md:text-base">Real-time insights</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;