import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Play } from 'lucide-react';
import videoDemo from '../assets/Fashion Genie AI.mp4';

// Custom animation keyframes (to be added in index.css or a global CSS file)
// .animate-float {
//   animation: floatY 3s ease-in-out infinite alternate;
// }
// @keyframes floatY {
//   0% { transform: translateY(0); }
//   100% { transform: translateY(-20px); }
// }

const Hero: React.FC = () => {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.classList.add('opacity-0', 'scale-95');
      setTimeout(() => {
        videoRef.current?.classList.remove('opacity-0', 'scale-95');
        videoRef.current?.classList.add('opacity-100', 'scale-100');
        
        // Start playing the video
        if (videoRef.current) {
          videoRef.current.play().catch(error => {
            console.log('Autoplay prevented:', error);
          });
        }
      }, 200);
    }
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-orange-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Section */}
          <div className="space-y-8">
            <div className="space-y-4">
              <h1 className="text-5xl lg:text-6xl font-bold text-gray-900 leading-tight opacity-0 translate-y-8 animate-fade-in-up">
                Fashion Genie AI
              </h1>
              <p className="text-xl text-gray-600 leading-relaxed opacity-0 translate-y-8 animate-fade-in-up delay-100">
                Your Personal AI Stylist
              </p>
              <p className="text-lg text-gray-500 leading-relaxed opacity-0 translate-y-8 animate-fade-in-up delay-200">
                Discover outfits tailored to your body, style, and mood. Upload your photo, 
                get personalized recommendations, and shop from top brands.
              </p>
            </div>
            <Link
              to="/login"
              className="inline-flex items-center px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-full transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl focus:outline-none focus:ring-4 focus:ring-blue-300 animate-fade-in-up delay-300"
            >
              Style Now!
              <ArrowRight className="ml-2 w-5 h-5" />
            </Link>
            <div className="grid grid-cols-3 gap-6 pt-8 animate-fade-in-up delay-500">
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

          {/* Right Section - Video with Animation */}
          <div className="relative">
            <div className="aspect-[4/3] bg-gradient-to-br from-white via-gray-50 to-gray-100 rounded-2xl shadow-2xl overflow-hidden flex items-center justify-center relative">
              {/* Animated background elements */}
              <div className="absolute inset-0 overflow-hidden">
                <div className="absolute top-4 left-4 w-16 h-16 bg-gradient-to-r from-purple-200 to-pink-200 rounded-full opacity-60 animate-pulse"></div>
                <div className="absolute top-8 right-8 w-12 h-12 bg-gradient-to-r from-yellow-200 to-orange-200 rounded-full opacity-50 animate-bounce delay-1000"></div>
                <div className="absolute bottom-6 left-8 w-20 h-20 bg-gradient-to-r from-blue-200 to-purple-200 rounded-full opacity-40 animate-pulse delay-500"></div>
                <div className="absolute bottom-4 right-4 w-14 h-14 bg-gradient-to-r from-pink-200 to-red-200 rounded-full opacity-70 animate-bounce delay-2000"></div>
                
                {/* Floating geometric shapes */}
                <div className="absolute top-1/4 left-2 w-8 h-8 bg-gradient-to-r from-purple-300 to-pink-300 rounded-lg opacity-30 animate-float transform rotate-45"></div>
                <div className="absolute top-3/4 right-2 w-6 h-6 bg-gradient-to-r from-yellow-300 to-orange-300 rounded-full opacity-40 animate-float delay-1500"></div>
                <div className="absolute bottom-1/3 left-1/4 w-10 h-10 bg-gradient-to-r from-blue-300 to-purple-300 rounded-lg opacity-25 animate-float delay-3000 transform -rotate-12"></div>
              </div>
              
              <video
                ref={videoRef}
                src={videoDemo}
                controls
                autoPlay
                muted
                loop
                playsInline
                className="w-full h-full object-contain rounded-2xl transition-all duration-700 opacity-0 scale-95 relative z-10"
                poster=""
              >
                Your browser does not support the video tag.
              </video>
            </div>
            
            {/* Enhanced floating elements */}
            <div className="absolute -top-4 -right-4 w-20 h-20 bg-gradient-to-r from-yellow-200 to-orange-200 rounded-full opacity-80 animate-float shadow-lg"></div>
            <div className="absolute -bottom-6 -left-6 w-16 h-16 bg-gradient-to-r from-purple-200 to-pink-200 rounded-full opacity-60 animate-float delay-1000 shadow-lg"></div>
            <div className="absolute top-1/2 -right-8 w-12 h-12 bg-gradient-to-r from-blue-200 to-purple-200 rounded-full opacity-50 animate-float delay-2000 shadow-md"></div>
            <div className="absolute -top-8 left-1/2 w-14 h-14 bg-gradient-to-r from-pink-200 to-red-200 rounded-full opacity-70 animate-float delay-1500 shadow-md"></div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;