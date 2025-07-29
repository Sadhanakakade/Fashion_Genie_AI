import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Play } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-orange-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Section */}
          <div className="space-y-8">
            <div className="space-y-4">
              <h1 className="text-5xl lg:text-6xl font-bold text-gray-900 leading-tight">
                Fashion Genie AI
              </h1>
              <p className="text-xl text-gray-600 leading-relaxed">
                Your Personal AI Stylist
              </p>
              <p className="text-lg text-gray-500 leading-relaxed">
                Discover outfits tailored to your body, style, and mood. Upload your photo, 
                get personalized recommendations, and shop from top brands.
              </p>
            </div>
            
            <Link
              to="/login"
              className="inline-flex items-center px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-full transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl"
            >
              Style Now!
              <ArrowRight className="ml-2 w-5 h-5" />
            </Link>

            <div className="grid grid-cols-3 gap-6 pt-8">
              <div className="text-center">
                <div className="text-2xl font-bold text-purple-600">10K+</div>
                <div className="text-sm text-gray-600">Happy Users</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-pink-600">50K+</div>
                <div className="text-sm text-gray-600">Outfits Generated</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-orange-600">98%</div>
                <div className="text-sm text-gray-600">Satisfaction</div>
              </div>
            </div>
          </div>

          {/* Right Section - Video Placeholder */}
          <div className="relative">
            <div className="aspect-[4/3] bg-gradient-to-br from-purple-200 to-pink-200 rounded-2xl shadow-2xl overflow-hidden">
              <div className="w-full h-full flex items-center justify-center bg-gray-100">
                <div className="text-center space-y-4">
                  <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center mx-auto shadow-lg">
                    <Play className="w-8 h-8 text-purple-600 ml-1" />
                  </div>
                  <div className="text-gray-600">
                    <div className="font-semibold">Demo Video Placeholder</div>
                    <div className="text-sm">See Fashion Genie AI in action</div>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Floating elements */}
            <div className="absolute -top-4 -right-4 w-20 h-20 bg-gradient-to-r from-yellow-200 to-orange-200 rounded-full opacity-80 animate-pulse"></div>
            <div className="absolute -bottom-6 -left-6 w-16 h-16 bg-gradient-to-r from-purple-200 to-pink-200 rounded-full opacity-60 animate-pulse delay-1000"></div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;