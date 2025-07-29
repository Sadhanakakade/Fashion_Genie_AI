import React from 'react';
import { Sparkles, ShoppingBag, Camera, Star, Calendar, TrendingUp, Palette } from 'lucide-react';

const Features: React.FC = () => {
  const features = [
    {
      icon: <Sparkles className="w-8 h-8" />,
      title: "AI Powered Styling",
      description: "Smart outfit generation based on body, face, skin tone, and personal preferences.",
      gradient: "from-purple-200 to-pink-200"
    },
    {
      icon: <ShoppingBag className="w-8 h-8" />,
      title: "Shop Smart – Online + Nearby",
      description: "Get links to Amazon, Myntra, Zara, or nearby boutiques & tailors.",
      gradient: "from-pink-200 to-orange-200"
    },
    {
      icon: <Camera className="w-8 h-8" />,
      title: "Virtual Try-On",
      description: "Preview your outfit on your uploaded photo or a 3D avatar.",
      gradient: "from-orange-200 to-yellow-200"
    },
    {
      icon: <Star className="w-8 h-8" />,
      title: "Outfit Rating & Suggestions",
      description: "Instant AI feedback for color harmony, trend score & improvements.",
      gradient: "from-yellow-200 to-green-200"
    },
    {
      icon: <Calendar className="w-8 h-8" />,
      title: "Occasion-Specific Recommendations",
      description: "Outfits for college fests, weddings, dates, interviews, vacations.",
      gradient: "from-green-200 to-blue-200"
    },
    {
      icon: <TrendingUp className="w-8 h-8" />,
      title: "Trendy & Seasonal Looks",
      description: "See updated outfits based on global fashion trends, summer 2025, winter 2025, etc.",
      gradient: "from-blue-200 to-purple-200"
    },
    {
      icon: <Palette className="w-8 h-8" />,
      title: "Custom Aesthetic Looks",
      description: "Victorian elegance, Winter Sunday mornings, Soft Girl, Streetwear, Cottagecore — choose your aesthetic.",
      gradient: "from-purple-200 to-pink-200"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-orange-50 py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            Powerful Features
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Discover how Fashion Genie AI transforms your style journey with cutting-edge 
            technology and personalized recommendations.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 group"
            >
              <div className={`w-16 h-16 bg-gradient-to-r ${feature.gradient} rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                <div className="text-gray-700">
                  {feature.icon}
                </div>
              </div>
              
              <h3 className="text-xl font-bold text-gray-900 mb-4">
                {feature.title}
              </h3>
              
              <p className="text-gray-600 leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>

        {/* CTA Section */}
        <div className="text-center mt-16">
          <div className="bg-white rounded-2xl p-8 shadow-lg max-w-2xl mx-auto">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              Ready to Transform Your Style?
            </h3>
            <p className="text-gray-600 mb-6">
              Join thousands of users who have discovered their perfect style with Fashion Genie AI.
            </p>
            <button className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-8 py-3 rounded-full transition-all duration-300 transform hover:scale-105">
              Start Your Style Journey
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Features;