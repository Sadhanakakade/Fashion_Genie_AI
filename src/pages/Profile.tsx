import React, { useState, useEffect } from 'react';
import { User, Edit3, Save, X, Camera } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

interface ProfileData {
  username: string;
  email: string;
  gender: string;
  age: string;
  bio: string;
  profilePhoto: string | null;
  preferences: {
    style: string;
    colors: string[];
    occasions: string[];
  };
}

const Profile: React.FC = () => {
  const { user } = useAuth();
  const [isEditing, setIsEditing] = useState(false);
  const [loading, setLoading] = useState(false);
  const [profileData, setProfileData] = useState<ProfileData>({
    username: '',
    email: user?.email || '',
    gender: '',
    age: '',
    bio: '',
    profilePhoto: null,
    preferences: {
      style: '',
      colors: [],
      occasions: []
    }
  });

  useEffect(() => {
    // Load user data (in a real app, this would come from a database)
    setProfileData(prev => ({
      ...prev,
      email: user?.email || '',
      username: user?.email?.split('@')[0] || 'User'
    }));
  }, [user]);

  const handleSave = async () => {
    setLoading(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    setIsEditing(false);
    setLoading(false);
  };

  const handleCancel = () => {
    setIsEditing(false);
    // Reset form data
    setProfileData(prev => ({
      ...prev,
      email: user?.email || ''
    }));
  };

  const handleInputChange = (field: string, value: string) => {
    setProfileData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handlePreferenceChange = (type: string, value: string) => {
    setProfileData(prev => ({
      ...prev,
      preferences: {
        ...prev.preferences,
        [type]: value
      }
    }));
  };

  const handlePhotoUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        const result = e.target?.result as string;
        setProfileData(prev => ({
          ...prev,
          profilePhoto: result
        }));
      };
      reader.readAsDataURL(file);
    }
  };

  // Profile is protected by ProtectedRoute, so we don't need this check

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-orange-50 py-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">My Profile</h1>
          <p className="text-xl text-gray-600">Manage your Fashion Genie account and preferences</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Profile Card */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl shadow-lg p-8">
                             {/* Profile Picture */}
               <div className="text-center mb-6">
                 <div className="relative inline-block">
                   {profileData.profilePhoto ? (
                     <div className="w-32 h-32 rounded-full overflow-hidden mx-auto mb-4 border-4 border-white shadow-lg">
                       <img 
                         src={profileData.profilePhoto} 
                         alt="Profile" 
                         className="w-full h-full object-cover"
                       />
                     </div>
                   ) : (
                     <div className="w-32 h-32 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full flex items-center justify-center mx-auto mb-4">
                       <span className="text-white text-4xl font-bold">
                         {user?.email?.charAt(0).toUpperCase() || 'U'}
                       </span>
                     </div>
                   )}
                   {isEditing && (
                     <div className="absolute bottom-0 right-0">
                       <label className="bg-white rounded-full p-2 shadow-lg border border-gray-200 cursor-pointer hover:bg-gray-50 transition-colors">
                         <Camera className="w-5 h-5 text-gray-600" />
                         <input
                           type="file"
                           accept="image/*"
                           onChange={handlePhotoUpload}
                           className="hidden"
                         />
                       </label>
                     </div>
                   )}
                 </div>
                 <h2 className="text-2xl font-bold text-gray-900 mb-2 break-all">{profileData.username}</h2>
                 <div className="px-4">
                   <p className="text-gray-600 text-sm break-all leading-relaxed">{profileData.email}</p>
                 </div>
               </div>

              {/* Quick Stats */}
              <div className="space-y-4">
                <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <span className="text-gray-600">Member Since</span>
                  <span className="font-semibold">2024</span>
                </div>
                <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <span className="text-gray-600">Style Preferences</span>
                  <span className="font-semibold">{profileData.preferences.style || 'Not set'}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Profile Form */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-2xl shadow-lg p-8">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-2xl font-bold text-gray-900">Profile Information</h3>
                {!isEditing ? (
                  <button
                    onClick={() => setIsEditing(true)}
                    className="flex items-center space-x-2 bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700 transition-colors"
                  >
                    <Edit3 className="w-4 h-4" />
                    <span>Edit Profile</span>
                  </button>
                ) : (
                  <div className="flex space-x-2">
                    <button
                      onClick={handleSave}
                      disabled={loading}
                      className="flex items-center space-x-2 bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors disabled:opacity-50"
                    >
                      <Save className="w-4 h-4" />
                      <span>{loading ? 'Saving...' : 'Save'}</span>
                    </button>
                    <button
                      onClick={handleCancel}
                      className="flex items-center space-x-2 bg-gray-600 text-white px-4 py-2 rounded-lg hover:bg-gray-700 transition-colors"
                    >
                      <X className="w-4 h-4" />
                      <span>Cancel</span>
                    </button>
                  </div>
                )}
              </div>

              <div className="space-y-6">
                {/* Photo Upload Section */}
                {isEditing && (
                  <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
                    <div className="flex items-center justify-center mb-4">
                      <Camera className="w-8 h-8 text-gray-400 mr-2" />
                      <span className="text-lg font-medium text-gray-700">Profile Photo</span>
                    </div>
                    <p className="text-gray-500 mb-4">Upload a profile photo to personalize your account</p>
                    <label className="bg-purple-600 text-white px-6 py-3 rounded-lg hover:bg-purple-700 transition-colors cursor-pointer inline-block">
                      Choose Photo
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handlePhotoUpload}
                        className="hidden"
                      />
                    </label>
                    {profileData.profilePhoto && (
                      <div className="mt-4">
                        <p className="text-sm text-green-600 mb-2">✓ Photo uploaded successfully!</p>
                        <button
                          onClick={() => setProfileData(prev => ({ ...prev, profilePhoto: null }))}
                          className="text-sm text-red-600 hover:text-red-700 underline"
                        >
                          Remove Photo
                        </button>
                      </div>
                    )}
                  </div>
                )}

                {/* Basic Information */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Username
                    </label>
                    <input
                      type="text"
                      value={profileData.username}
                      onChange={(e) => handleInputChange('username', e.target.value)}
                      disabled={!isEditing}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent disabled:bg-gray-100"
                      style={{ fontSize: '14px', wordBreak: 'break-all' }}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Email
                    </label>
                    <input
                      type="email"
                      value={profileData.email}
                      disabled
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg bg-gray-100 text-gray-900"
                      style={{ fontSize: '14px', wordBreak: 'break-all' }}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Gender
                    </label>
                    <select
                      value={profileData.gender}
                      onChange={(e) => handleInputChange('gender', e.target.value)}
                      disabled={!isEditing}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent disabled:bg-gray-100"
                    >
                      <option value="">Select Gender</option>
                      <option value="male">Male</option>
                      <option value="female">Female</option>
                      <option value="other">Other</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Age
                    </label>
                    <input
                      type="number"
                      value={profileData.age}
                      onChange={(e) => handleInputChange('age', e.target.value)}
                      disabled={!isEditing}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent disabled:bg-gray-100"
                    />
                  </div>
                </div>

                {/* Bio */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Bio
                  </label>
                  <textarea
                    value={profileData.bio}
                    onChange={(e) => handleInputChange('bio', e.target.value)}
                    disabled={!isEditing}
                    rows={3}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent disabled:bg-gray-100"
                    placeholder="Tell us about your style preferences..."
                  />
                </div>

                {/* Style Preferences */}
                <div>
                  <h4 className="text-lg font-semibold text-gray-900 mb-4">Style Preferences</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Preferred Style
                      </label>
                      <select
                        value={profileData.preferences.style}
                        onChange={(e) => handlePreferenceChange('style', e.target.value)}
                        disabled={!isEditing}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent disabled:bg-gray-100"
                      >
                        <option value="">Select Style</option>
                        <option value="casual">Casual</option>
                        <option value="formal">Formal</option>
                        <option value="streetwear">Streetwear</option>
                        <option value="vintage">Vintage</option>
                        <option value="minimalist">Minimalist</option>
                        <option value="bohemian">Bohemian</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Favorite Colors
                      </label>
                      <input
                        type="text"
                        value={profileData.preferences.colors.join(', ')}
                        onChange={(e) => handlePreferenceChange('colors', e.target.value)}
                        disabled={!isEditing}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent disabled:bg-gray-100"
                        placeholder="e.g., Blue, Black, White"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile; 