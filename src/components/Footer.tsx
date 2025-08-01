import React from 'react';
import { Link } from 'react-router-dom';
import { Instagram, Twitter, Linkedin } from 'lucide-react';
import logo from '../assets/Logo.jpg';

const Footer: React.FC = () => {
  return (
    <footer className="bg-gradient-to-r from-purple-50 to-pink-50 py-12 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Logo and description */}
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center space-x-3 mb-4">
              <img 
                src={logo} 
                alt="FashionGenie Logo" 
                className="w-12 h-12 object-contain rounded-full border-2 border-black"
              />
              <span className="text-xl font-bold text-gray-800">Fashion Genie AI</span>
            </div>
            <p className="text-gray-600 text-sm leading-relaxed">
              Your personal AI stylist that learns your body, mood, and wardrobe to deliver 
              hyper-personalized outfit recommendations.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold text-gray-800 mb-4">Quick Links</h3>
            <div className="space-y-2">
              <Link to="/" className="block text-sm text-gray-600 hover:text-pink-400 transition-colors">
                Home
              </Link>
              <Link to="/features" className="block text-sm text-gray-600 hover:text-pink-400 transition-colors">
                Features
              </Link>
              <Link to="/demo" className="block text-sm text-gray-600 hover:text-pink-400 transition-colors">
                Try Demo
              </Link>
              <Link to="/contact" className="block text-sm text-gray-600 hover:text-pink-400 transition-colors">
                Contact
              </Link>
            </div>
          </div>

          {/* Social Links */}
          <div>
            <h3 className="font-semibold text-gray-800 mb-4">Follow Us</h3>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-600 hover:text-pink-400 transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-600 hover:text-pink-400 transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-600 hover:text-pink-400 transition-colors">
                <Linkedin className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-200 mt-8 pt-8 text-center">
          <p className="text-sm text-gray-600">
            © 2025 Fashion GenAI. Built with ❤️ for you.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;