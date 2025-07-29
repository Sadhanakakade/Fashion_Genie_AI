import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Upload, User, Palette, Camera, ShoppingBag } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const Demo: React.FC = () => {
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const [outfitCount, setOutfitCount] = useState(0);
  const [currentStep, setCurrentStep] = useState(1);

  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/login');
    }
  }, [isAuthenticated, navigate]);

  const generateOutfit = () => {
    if (outfitCount >= 7) {
      navigate('/premium');
      return;
    }
    setOutfitCount(prev => prev + 1);
  };

  const outfits = [
    { id: 1, title: "Casual Chic", description: "Perfect for weekend brunch", items: ["White blouse", "High-waisted jeans", "Sneakers", "Crossbody bag"] },
    { id: 2, title: "Office Professional", description: "Ideal for work meetings", items: ["Blazer", "Pencil skirt", "Heels", "Watch"] },
    { id: 3, title: "Date Night", description: "Romantic evening look", items: ["Little black dress", "Heels", "Statement jewelry", "Clutch"] },
    { id: 4, title: "Gym Ready", description: "Workout motivation outfit", items: ["Sports bra", "Leggings", "Sneakers", "Water bottle"] },
    { id: 5, title: "Beach Vibes", description: "Summer vacation ready", items: ["Sundress", "Sandals", "Sun hat", "Beach bag"] },
    { id: 6, title: "Winter Cozy", description: "Warm and stylish", items: ["Sweater", "Coat", "Boots", "Scarf"] },
    { id: 7, title: "Party Ready", description: "Night out ensemble", items: ["Sequin top", "Mini skirt", "Heels", "Statement earrings"] }
  ];

  if (!isAuthenticated) {
    return null;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-orange-50 py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            Style Demo
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Let's create your perfect outfits! Upload your details and get personalized recommendations.
          </p>
        </div>

        {/* Step Indicator */}
        <div className="flex justify-center mb-12">
          <div className="flex items-center space-x-4">
            <div className={`w-8 h-8 rounded-full flex items-center justify-center ${currentStep >= 1 ? 'bg-blue-600 text-white' : 'bg-gray-200'}`}>1</div>
            <div className="w-16 h-1 bg-gray-200"></div>
            <div className={`w-8 h-8 rounded-full flex items-center justify-center ${currentStep >= 2 ? 'bg-blue-600 text-white' : 'bg-gray-200'}`}>2</div>
            <div className="w-16 h-1 bg-gray-200"></div>
            <div className={`w-8 h-8 rounded-full flex items-center justify-center ${currentStep >= 3 ? 'bg-blue-600 text-white' : 'bg-gray-200'}`}>3</div>
          </div>
        </div>

        {currentStep === 1 && (
          <div className="max-w-4xl mx-auto">
            <h2 className="text-2xl font-bold text-center mb-8">Upload Your Details</h2>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Photo Upload */}
              <div className="bg-white rounded-2xl p-8 shadow-lg">
                <h3 className="text-xl font-semibold mb-4 flex items-center">
                  <Upload className="w-6 h-6 mr-2 text-purple-600" />
                  Upload Full-Body Photo
                </h3>
                <div className="border-2 border-dashed border-gray-300 rounded-xl p-8 text-center hover:border-purple-400 transition-colors">
                  <Camera className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                  <p className="text-gray-600 mb-4">Drag and drop your photo here, or click to browse</p>
                  <button className="bg-purple-600 text-white px-6 py-2 rounded-lg hover:bg-purple-700 transition-colors">
                    Choose Photo
                  </button>
                </div>
              </div>

              {/* Details Form */}
              <div className="bg-white rounded-2xl p-8 shadow-lg">
                <h3 className="text-xl font-semibold mb-4 flex items-center">
                  <User className="w-6 h-6 mr-2 text-purple-600" />
                  Personal Details
                </h3>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Body Shape</label>
                    <select className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500">
                      <option>Select body shape</option>
                      <option>Apple</option>
                      <option>Pear</option>
                      <option>Hourglass</option>
                      <option>Rectangle</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Complexion</label>
                    <select className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500">
                      <option>Select complexion</option>
                      <option>Fair</option>
                      <option>Medium</option>
                      <option>Olive</option>
                      <option>Dark</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Height (cm)</label>
                    <input type="number" className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500" placeholder="Enter height" />
                  </div>
                </div>
              </div>
            </div>

            {/* Makeup Match Section */}
            <div className="bg-white rounded-2xl p-8 shadow-lg mt-8">
              <h3 className="text-xl font-semibold mb-4 flex items-center">
                <Palette className="w-6 h-6 mr-2 text-pink-600" />
                Makeup Match
              </h3>
              <p className="text-gray-600 mb-4">
                Our AI will analyze your skin tone and lip shade to recommend personalized makeup products.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="text-center p-4 bg-pink-50 rounded-lg">
                  <div className="w-12 h-12 bg-pink-200 rounded-full mx-auto mb-2"></div>
                  <p className="text-sm font-medium">Skin Tone Analysis</p>
                </div>
                <div className="text-center p-4 bg-pink-50 rounded-lg">
                  <div className="w-12 h-12 bg-red-200 rounded-full mx-auto mb-2"></div>
                  <p className="text-sm font-medium">Lip Shade Detection</p>
                </div>
                <div className="text-center p-4 bg-pink-50 rounded-lg">
                  <div className="w-12 h-12 bg-orange-200 rounded-full mx-auto mb-2"></div>
                  <p className="text-sm font-medium">Product Recommendations</p>
                </div>
              </div>
            </div>

            <div className="text-center mt-8">
              <button
                onClick={() => setCurrentStep(2)}
                className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-8 py-3 rounded-full transition-all duration-300 transform hover:scale-105"
              >
                Continue to Styling →
              </button>
            </div>
          </div>
        )}

        {currentStep === 2 && (
          <div className="max-w-6xl mx-auto">
            <h2 className="text-2xl font-bold text-center mb-8">Your Personalized Outfits</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {outfits.slice(0, outfitCount).map((outfit, index) => (
                <div key={outfit.id} className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300">
                  <div className="aspect-square bg-gradient-to-br from-purple-100 to-pink-100 rounded-xl mb-4 flex items-center justify-center">
                    <span className="text-gray-500">Outfit {outfit.id}</span>
                  </div>
                  <h3 className="text-lg font-semibold mb-2">{outfit.title}</h3>
                  <p className="text-gray-600 text-sm mb-4">{outfit.description}</p>
                  
                  <div className="space-y-2 mb-4">
                    {outfit.items.map((item, i) => (
                      <div key={i} className="flex items-center text-sm text-gray-600">
                        <div className="w-2 h-2 bg-purple-400 rounded-full mr-2"></div>
                        {item}
                      </div>
                    ))}
                  </div>

                  {index < 5 && (
                    <div className="bg-gray-100 p-4 rounded-lg text-center">
                      <p className="text-sm text-gray-600 mb-2">Try-On Preview</p>
                      <div className="w-full h-20 bg-gray-200 rounded-lg flex items-center justify-center">
                        <span className="text-gray-400 text-xs">Preview Available</span>
                      </div>
                    </div>
                  )}

                  <div className="flex space-x-2 mt-4">
                    <button className="flex-1 bg-purple-600 text-white py-2 rounded-lg text-sm hover:bg-purple-700 transition-colors">
                      Try On
                    </button>
                    <button className="flex-1 bg-pink-600 text-white py-2 rounded-lg text-sm hover:bg-pink-700 transition-colors flex items-center justify-center">
                      <ShoppingBag className="w-4 h-4 mr-1" />
                      Shop
                    </button>
                  </div>
                </div>
              ))}

              {outfitCount < 7 && (
                <div className="bg-gray-50 border-2 border-dashed border-gray-300 rounded-2xl p-6 flex items-center justify-center">
                  <button
                    onClick={generateOutfit}
                    className="text-center"
                  >
                    <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
                      <span className="text-white text-2xl">+</span>
                    </div>
                    <p className="text-gray-600 font-medium">Generate Next Outfit</p>
                  </button>
                </div>
              )}
            </div>

            <div className="text-center mt-8">
              <p className="text-gray-600 mb-4">Generated {outfitCount} of 7 outfits</p>
              <div className="w-full bg-gray-200 rounded-full h-2 mb-6">
                <div 
                  className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                  style={{ width: `${(outfitCount / 7) * 100}%` }}
                ></div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Demo;