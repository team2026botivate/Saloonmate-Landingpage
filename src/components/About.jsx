import React from 'react';
import { Check, ArrowRight } from 'lucide-react';

const About = () => {
  const targetBusinesses = [
    "Boutique Salons",
    "Spas & Wellness Clinics", 
    "Unisex Beauty Studios",
    "Barbershops",
    "Franchise Chains",
    "Multi-Location Businesses"
  ];

  const trustReasons = [
    "Reduce No-Shows & Manual Work",
    "Boost Revenue & Staff Efficiency",
    "Re-Engage Clients Automatically", 
    "Make Informed Business Decisions",
    "Save Time — Operate like a CEO"
  ];

  const mainBenefits = [
    "Turn more bookings into repeat clients",
    "Reduce no-shows with smart WhatsApp reminders",
    "Auto-track staff commissions & productivity",
    "Sell more services with AI-backed upsell insights",
    "Keep your shelves stocked & your revenue flowing"
  ];

  return (
    <section id="about" className="py-12 md:py-16 lg:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-blue-100 text-blue-800 px-4 py-2 rounded-full text-sm font-medium mb-8 w-fit">
          Why SaloonMate
        </div>

        <div className="grid lg:grid-cols-3 gap-12">
          {/* Main Content */}
          <div className="lg:col-span-2">
            <h2 className="text-4xl font-bold text-gray-900 mb-6">
              SaloonMate: Your Salon's Money-Making Machine
            </h2>
            
            <p className="text-xl text-gray-600 mb-8 leading-relaxed">
              Running a salon is no small task — managing staff, handling bookings, tracking 
              payments, and keeping clients happy. SaloonMate isn't just software — it's your 
              silent partner, business booster, and money-making machine.
            </p>

            <ul className="space-y-4 mb-10">
              {mainBenefits.map((benefit, index) => (
                <li key={index} className="flex items-start">
                  <Check className="h-6 w-6 text-blue-500 mr-4 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-700 text-lg">{benefit}</span>
                </li>
              ))}
            </ul>

            <div className="flex flex-col sm:flex-row gap-4">
              <button className="bg-blue-500 text-white px-8 py-4 rounded-lg hover:bg-blue-500 transition-all duration-300 font-semibold text-lg shadow-lg hover:shadow-xl transform hover:-translate-y-1 flex items-center justify-center">
                Book FREE Demo
                <ArrowRight className="ml-2 h-5 w-5" />
              </button>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-8">
            {/* Who Is SaloonMate For */}
            <div className="bg-white rounded-xl p-4 md:p-6 shadow-lg border border-gray-100 hover:border-blue-500 transition-all duration-300">
              <h3 className="text-lg md:text-xl font-bold text-gray-900 mb-4">
                Who Is SaloonMate For?
              </h3>
              <ul className="space-y-3">
                {targetBusinesses.map((business, index) => (
                  <li key={index} className="flex items-center">
                    <Check className="h-4 w-4 text-blue-500 mr-3 flex-shrink-0" />
                    <span className="text-gray-700">{business}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Why Salon Owners Trust Us */}
            <div className="bg-white rounded-xl p-4 md:p-6 shadow-lg border border-gray-100 hover:border-blue-500 transition-all duration-300">
              <h3 className="text-lg md:text-xl font-bold text-gray-900 mb-4">
                Why Salon Owners Trust Us
              </h3>
              <ul className="space-y-3">
                {trustReasons.map((reason, index) => (
                  <li key={index} className="flex items-start">
                    <Check className="h-4 w-4 text-blue-500 mr-3 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-700">{reason}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;