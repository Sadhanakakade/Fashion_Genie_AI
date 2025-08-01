import React, { useState, useEffect, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { User, LogOut, Settings, ChevronDown } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import logo from '../assets/Logo.jpg';

const Navbar: React.FC = () => {
  const { user, isAuthenticated, logout } = useAuth();
  const [showUserMenu, setShowUserMenu] = useState(false);
  const userMenuRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (userMenuRef.current && !userMenuRef.current.contains(event.target as Node)) {
        setShowUserMenu(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const handleSignOut = async () => {
    try {
      await logout();
      navigate('/');
    } catch (error) {
      console.error('Logout failed:', error);
    }
  };

  return (
    <nav className="bg-white shadow-sm border-b border-gray-100 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex items-center space-x-3">
            <img 
              src={logo} 
              alt="FashionGenie Logo" 
              className="w-12 h-12 object-contain rounded-full border-2 border-black"
            />
            <span className="text-xl font-bold text-gray-800">Fashion Genie AI</span>
          </div>

          {/* Navigation Links */}
          <div className="hidden md:flex items-center space-x-6">
            <Link to="/" className="text-xs text-gray-800 hover:text-gray-600 transition-colors">
              Home
            </Link>
            <Link to="/features" className="text-xs text-gray-800 hover:text-gray-600 transition-colors">
              Features
            </Link>
            <Link to="/about" className="text-xs text-gray-800 hover:text-gray-600 transition-colors">
              About Us
            </Link>
            <Link to="/how-it-works" className="text-xs text-gray-800 hover:text-gray-600 transition-colors">
              How It Works
            </Link>
            <Link to="/demo" className="text-xs text-gray-800 hover:text-gray-600 transition-colors">
              Try/Demo
            </Link>
            <Link to="/contact" className="text-xs text-gray-800 hover:text-gray-600 transition-colors">
              Contact Us
            </Link>
            
            {isAuthenticated ? (
              <div className="relative" ref={userMenuRef}>
                <button
                  onClick={() => setShowUserMenu(!showUserMenu)}
                  className="flex items-center space-x-2 text-xs text-gray-800 hover:text-gray-600 transition-colors"
                  title={user?.email || 'User'}
                >
                  <div className="w-8 h-8 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full flex items-center justify-center overflow-hidden">
                    {/* Profile photo would be displayed here if available */}
                    <span className="text-white text-sm font-semibold">
                      {user?.email?.charAt(0).toUpperCase() || 'U'}
                    </span>
                  </div>
                  <span className="max-w-32 truncate">{user?.email || 'User'}</span>
                  <ChevronDown className="w-4 h-4" />
                </button>
                
                {showUserMenu && (
                  <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border border-gray-200 py-2 z-50">
                    <div className="px-4 py-2 border-b border-gray-100">
                      <p className="text-sm font-medium text-gray-900 break-all">{user?.email}</p>
                      <p className="text-xs text-gray-500">Fashion Genie User</p>
                    </div>
                    <Link
                      to="/profile"
                      className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 flex items-center space-x-2"
                    >
                      <User className="w-4 h-4" />
                      <span>Profile</span>
                    </Link>
                    <button
                      onClick={handleSignOut}
                      className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 flex items-center space-x-2"
                    >
                      <LogOut className="w-4 h-4" />
                      <span>Log out</span>
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <Link to="/login" className="text-xs text-gray-800 hover:text-gray-600 transition-colors">
                Log in / Sign up
              </Link>
            )}
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <Link to="/login" className="text-gray-800 hover:text-gray-600">
              <User className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;