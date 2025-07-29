import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Check, Crown, Sparkles, Star } from 'lucide-react';

const Premium: React.FC = () => {
  const navigate = useNavigate();

  const plans = [
    {
      name: "1 Month",
      price: "₹299",
      duration: "month",
      features: [
        "Faster response",
        "Better generation",
        "7 outfits per session",
        "Basic styling",
        "Email support"
      ],
      gradient: "from-purple-400 to-pink-400",
      popular: false
    },
    {
      name: "3 Months",
      price: "₹759",
      duration: "3 months",
      features: [
        "Tailored by body shape",
        "12-15 outfits per session",
        "Advanced AI styling",
        "Priority support",
        "Seasonal recommendations",
        "Virtual try-on"
      ],
      gradient: "from-pink-400 to-orange-400",
      popular: true
    },
    {
      name: "6 Months",
      price: "₹999",
      duration: "6 months",
      features: [
        "Tailored to body shape + complexion",
        "All premium features",
        "12-15 outfits per session",
        "Makeup recommendations",
        "Personal stylist chat",
        "Early access to new features"
      ],
      gradient: "from-orange-400 to-yellow-400",
      popular: false
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-orange-50 py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="flex items-center justify-center mb-6">
            <Crown className="w-12 h-12 text-yellow-500 mr-4" />
            <h1 className="text-4xl lg:text-5xl font-bold text-gray-900">
              Upgrade to Fashion Genie Premium
            </h1>
          </div>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Unlock better styling, faster results, and advanced outfit generation. 
            Take your fashion journey to the next level.
          </p>
        </div>

        {/* Action Buttons */}
        <div className="flex justify-center space-x-4 mb-16">
          <button className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-8 py-3 rounded-full transition-all duration-300 transform hover:scale-105 shadow-lg">
            Get Premium →
          </button>
          <button
            onClick={() => navigate('/')}
            className="bg-gray-200 hover:bg-gray-300 text-gray-800 font-semibold px-8 py-3 rounded-full transition-all duration-300"
          >
            Continue Free →
          </button>
        </div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {plans.map((plan, index) => (
            <div
              key={index}
              className={`relative bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 ${
                plan.popular ? 'ring-4 ring-pink-400 scale-105' : ''
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <div className="bg-gradient-to-r from-pink-400 to-orange-400 text-white px-6 py-2 rounded-full text-sm font-semibold flex items-center">
                    <Star className="w-4 h-4 mr-1" />
                    Most Popular
                  </div>
                </div>
              )}

              <div className="text-center mb-8">
                <div className={`w-20 h-20 bg-gradient-to-r ${plan.gradient} rounded-full flex items-center justify-center mx-auto mb-4`}>
                  <Sparkles className="w-10 h-10 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-2">{plan.name}</h3>
                <div className="text-4xl font-bold text-gray-900 mb-2">{plan.price}</div>
                <p className="text-gray-600">per {plan.duration}</p>
              </div>

              <ul className="space-y-4 mb-8">
                {plan.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="flex items-center">
                    <Check className="w-5 h-5 text-green-500 mr-3 flex-shrink-0" />
                    <span className="text-gray-700">{feature}</span>
                  </li>
                ))}
              </ul>

              <button
                className={`w-full py-3 rounded-full font-semibold transition-all duration-300 transform hover:scale-105 ${
                  plan.popular
                    ? 'bg-gradient-to-r from-pink-400 to-orange-400 text-white shadow-lg'
                    : 'bg-gray-100 hover:bg-gray-200 text-gray-800'
                }`}
              >
                Choose Plan
              </button>
            </div>
          ))}
        </div>

        {/* Feature Comparison */}
        <div className="bg-white rounded-2xl p-8 shadow-lg">
          <h3 className="text-2xl font-bold text-center mb-8">Why Choose Premium?</h3>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full flex items-center justify-center mx-auto mb-4">
                <Sparkles className="w-8 h-8 text-white" />
              </div>
              <h4 className="text-lg font-semibold mb-2">AI-Powered Precision</h4>
              <p className="text-gray-600">
                Advanced algorithms analyze your body shape, complexion, and style preferences 
                for incredibly accurate recommendations.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-r from-pink-400 to-orange-400 rounded-full flex items-center justify-center mx-auto mb-4">
                <Crown className="w-8 h-8 text-white" />
              </div>
              <h4 className="text-lg font-semibold mb-2">Exclusive Features</h4>
              <p className="text-gray-600">
                Access makeup recommendations, seasonal styling, and personal stylist chat 
                available only to premium members.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-r from-orange-400 to-yellow-400 rounded-full flex items-center justify-center mx-auto mb-4">
                <Star className="w-8 h-8 text-white" />
              </div>
              <h4 className="text-lg font-semibold mb-2">Priority Support</h4>
              <p className="text-gray-600">
                Get faster response times, priority customer support, and early access 
                to new features and styling tools.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Premium;