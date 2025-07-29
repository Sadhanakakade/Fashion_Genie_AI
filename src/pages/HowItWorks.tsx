import React from 'react';
import { Upload, Sparkles, ShoppingBag, ArrowRight } from 'lucide-react';
import Chatbot from '../components/Chatbot';

const HowItWorks: React.FC = () => {
  const steps = [
    {
      icon: <Upload className="w-12 h-12" />,
      title: "Upload Your Details",
      description: "Share your photo, body measurements, and style preferences. Our AI analyzes everything to understand your unique needs.",
      gradient: "from-purple-400 to-pink-400"
    },
    {
      icon: <Sparkles className="w-12 h-12" />,
      title: "AI Generates Personalized Outfits",
      description: "Our advanced AI creates outfit combinations tailored to your body shape, complexion, occasion, and personal style.",
      gradient: "from-pink-400 to-orange-400"
    },
    {
      icon: <ShoppingBag className="w-12 h-12" />,
      title: "Try Them, Rate Them, and Shop",
      description: "Preview outfits with virtual try-on, rate your favorites, and get shopping links to purchase from your preferred stores.",
      gradient: "from-orange-400 to-yellow-400"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-orange-50 py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            How It Works
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Getting your perfect outfit is as easy as 1-2-3. Our AI-powered platform 
            makes personal styling accessible to everyone.
          </p>
        </div>

        {/* Steps */}
        <div className="space-y-16">
          {steps.map((step, index) => (
            <div key={index} className="relative">
              <div className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${
                index % 2 === 1 ? 'lg:grid-flow-col-dense' : ''
              }`}>
                {/* Content */}
                <div className={`space-y-6 ${index % 2 === 1 ? 'lg:col-start-2' : ''}`}>
                  <div className="flex items-center space-x-4">
                    <div className={`w-16 h-16 bg-gradient-to-r ${step.gradient} rounded-full flex items-center justify-center text-white`}>
                      {step.icon}
                    </div>
                    <div className="text-4xl font-bold text-gray-300">
                      {String(index + 1).padStart(2, '0')}
                    </div>
                  </div>
                  
                  <h2 className="text-3xl font-bold text-gray-900">
                    {step.title}
                  </h2>
                  
                  <p className="text-lg text-gray-600 leading-relaxed">
                    {step.description}
                  </p>

                  {index < steps.length - 1 && (
                    <div className="flex items-center text-purple-600 font-semibold">
                      <span>Next Step</span>
                      <ArrowRight className="w-5 h-5 ml-2" />
                    </div>
                  )}
                </div>

                {/* Illustration */}
                <div className={`${index % 2 === 1 ? 'lg:col-start-1' : ''}`}>
                  <div className={`aspect-square bg-gradient-to-br ${step.gradient} rounded-2xl shadow-2xl overflow-hidden`}>
                    <div className="w-full h-full flex items-center justify-center bg-white/10 backdrop-blur-sm">
                      <div className="text-center text-white">
                        <div className="text-6xl mb-4">
                          {step.icon}
                        </div>
                        <div className="text-xl font-semibold">Step {index + 1}</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Connector Line */}
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute left-1/2 transform -translate-x-1/2 mt-8">
                  <div className="w-1 h-16 bg-gradient-to-b from-gray-300 to-transparent rounded-full"></div>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* AI Assistant Section */}
        <div className="text-center mt-20 mb-16">
          <div className="bg-gradient-to-r from-purple-600 to-pink-600 rounded-2xl p-8 shadow-lg max-w-3xl mx-auto text-white">
            <div className="flex items-center justify-center mb-4">
              <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mr-4">
                <Sparkles className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-3xl font-bold">AI-Powered Style Assistant</h3>
            </div>
            <p className="text-lg mb-6 opacity-90">
              Have questions about fashion or our platform? Chat with our AI assistant! 
              Get instant answers about styling tips, platform features, and personalized fashion advice.
            </p>
            <div className="flex items-center justify-center space-x-4 text-sm opacity-80">
              <span>💬 Ask about styling</span>
              <span>•</span>
              <span>🎯 Platform features</span>
              <span>•</span>
              <span>👗 Fashion advice</span>
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="text-center mt-20">
          <div className="bg-white rounded-2xl p-8 shadow-lg max-w-2xl mx-auto">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              Ready to Get Started?
            </h3>
            <p className="text-gray-600 mb-6">
              Join thousands of users who have transformed their style with Fashion Genie AI.
            </p>
            <button className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-8 py-3 rounded-full transition-all duration-300 transform hover:scale-105 shadow-lg">
              Start Your Style Journey
            </button>
          </div>
        </div>
      </div>
      
      {/* Chatbot */}
      <Chatbot />
    </div>
  );
};

export default HowItWorks;