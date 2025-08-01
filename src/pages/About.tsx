import React from 'react';
import { Users, Target, Heart, Award } from 'lucide-react';

const About: React.FC = () => {
  const founders = [
    {
      name: "Mayank Jangir",
      role: "Co-Founder & Product Lead",
      description: "Visionary leader with expertise in product strategy and user experience design.",
      gradient: "from-purple-400 to-pink-400"
    },
    {
      name: "Sadhana Kakade",
      role: "Co-Founder & Technology Lead",
      description: "Technical expert driving innovation and ensuring robust technology infrastructure.",
      gradient: "from-yellow-400 to-green-400"
    },
    {
      name: "Purwanshi Mishra",
      role: "Co-Founder & Marketing Lead",
      description: "Marketing strategist focused on brand development and user acquisition.",
      gradient: "from-pink-400 to-orange-400"
    },
    {
      name: "Rahul Prajapat",
      role: "Co-Founder & Frontend-Backend Developer",
      description: "Full-stack developer crafting seamless user experiences and robust backend systems.",
      gradient: "from-orange-400 to-yellow-400"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-orange-50 py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            About Fashion GenAI
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Revolutionizing personal styling through AI-powered recommendations 
            that understand your unique style and preferences.
          </p>
        </div>

        {/* Mission Statement */}
        <div className="bg-white rounded-2xl p-8 shadow-lg mb-16">
          <div className="text-center max-w-4xl mx-auto">
            <blockquote className="text-2xl lg:text-3xl font-light text-gray-700 leading-relaxed mb-6">
              "Fashion should fit you — not the other way around. Our AI stylist learns your body, 
              mood, and wardrobe. Upload, preview, combine, and discover outfits tailored for real life."
            </blockquote>
          </div>
        </div>

        {/* Values */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          <div className="text-center">
            <div className="w-16 h-16 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full flex items-center justify-center mx-auto mb-4">
              <Heart className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-xl font-semibold mb-3">Personalization</h3>
            <p className="text-gray-600">
              Every recommendation is tailored to your unique body shape, style preferences, and lifestyle.
            </p>
          </div>
          
          <div className="text-center">
            <div className="w-16 h-16 bg-gradient-to-r from-pink-400 to-orange-400 rounded-full flex items-center justify-center mx-auto mb-4">
              <Target className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-xl font-semibold mb-3">Accessibility</h3>
            <p className="text-gray-600">
              Making professional styling advice accessible to everyone, regardless of budget or location.
            </p>
          </div>
          
          <div className="text-center">
            <div className="w-16 h-16 bg-gradient-to-r from-orange-400 to-yellow-400 rounded-full flex items-center justify-center mx-auto mb-4">
              <Award className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-xl font-semibold mb-3">Innovation</h3>
            <p className="text-gray-600">
              Constantly pushing the boundaries of AI technology to deliver better styling experiences.
            </p>
          </div>
        </div>

        {/* Founders Section */}
        <div className="mb-16">
          <div className="text-center mb-12">
            <div className="flex items-center justify-center mb-4">
              <Users className="w-8 h-8 text-purple-600 mr-3" />
              <h2 className="text-3xl font-bold text-gray-900">Meet Our Founders</h2>
            </div>
            <p className="text-lg text-gray-600">
              The passionate team behind Fashion GenAI's innovative platform.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {founders.map((founder, index) => (
              <div key={index} className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
                <div className={`w-20 h-20 bg-gradient-to-r ${founder.gradient} rounded-full flex items-center justify-center mx-auto mb-4`}>
                  <span className="text-white font-bold text-xl">
                    {founder.name.split(' ').map(n => n[0]).join('')}
                  </span>
                </div>
                
                <h3 className="text-lg font-bold text-gray-900 text-center mb-2">
                  {founder.name}
                </h3>
                
                <p className="text-purple-600 text-center font-semibold mb-3">
                  {founder.role}
                </p>
                
                <p className="text-gray-600 text-sm text-center leading-relaxed">
                  {founder.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Vision Section */}
        <div className="bg-gradient-to-r from-purple-400 to-pink-400 rounded-2xl p-8 text-white text-center">
          <h2 className="text-3xl font-bold mb-6">Our Vision</h2>
          <p className="text-xl leading-relaxed max-w-4xl mx-auto">
            "To revolutionize personal styling by delivering hyper-personalized recommendations 
            using AI, empowering every user to look and feel their best."
          </p>
        </div>
      </div>
    </div>
  );
};

export default About;