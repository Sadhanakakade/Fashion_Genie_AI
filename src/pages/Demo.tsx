import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { Upload, User, Palette, Camera, ShoppingBag, X } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { storage, db } from '../firebase/config';
import { ref as storageRef, uploadBytesResumable, getDownloadURL, deleteObject } from 'firebase/storage';
import { doc, setDoc, getDoc, updateDoc, arrayUnion, arrayRemove } from 'firebase/firestore';
import Modal from 'react-modal';

interface PhotoData {
  id: string;
  url: string;
  storagePath: string;
  uploadedAt: Date;
  fileName: string;
}

const Demo: React.FC = () => {
  const { isAuthenticated, currentUser } = useAuth();
  const navigate = useNavigate();
  const [outfitCount, setOutfitCount] = useState(0);
  const [currentStep, setCurrentStep] = useState(1);
  const [photos, setPhotos] = useState<PhotoData[]>([]);
  const [uploading, setUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const cameraInputRef = useRef<HTMLInputElement>(null);
  const [showCameraModal, setShowCameraModal] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    setIsMobile(/Mobi|Android/i.test(navigator.userAgent));
    loadUserPhotos();
  }, [currentUser]);

  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/login');
    }
  }, [isAuthenticated, navigate]);

  const loadUserPhotos = async () => {
    if (!currentUser) return;
    
    try {
      const userDoc = await getDoc(doc(db, 'users', currentUser.uid));
      if (userDoc.exists() && userDoc.data().photos) {
        setPhotos(userDoc.data().photos);
      }
    } catch (error) {
      console.error('Error loading photos:', error);
    }
  };

  const handleChoosePhoto = () => {
    fileInputRef.current?.click();
  };

  const handleClickPhoto = async () => {
    if (isMobile) {
      cameraInputRef.current?.click();
    } else {
      // Check camera permissions first
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ video: true });
        stream.getTracks().forEach(track => track.stop()); // Stop the test stream
        setShowCameraModal(true);
        setTimeout(startCamera, 100);
      } catch (err: any) {
        if (err.name === 'NotAllowedError') {
          alert('Camera access is required. Please allow camera permissions in your browser settings and try again.');
        } else {
          alert('Camera is not available. Please use "Choose Photo" instead.');
        }
      }
    }
  };

  const startCamera = async () => {
    if (videoRef.current) {
      try {
        // Check if camera is available
        if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
          alert('Camera is not available on this device/browser. Please use "Choose Photo" instead.');
          setShowCameraModal(false);
          return;
        }

        const stream = await navigator.mediaDevices.getUserMedia({ 
          video: { 
            facingMode: 'user',
            width: { ideal: 1280 },
            height: { ideal: 720 }
          } 
        });
        videoRef.current.srcObject = stream;
        await videoRef.current.play();
      } catch (err: any) {
        console.error('Camera error:', err);
        let errorMessage = 'Could not access camera. ';
        
        if (err.name === 'NotAllowedError') {
          errorMessage += 'Please allow camera access in your browser settings and try again.';
        } else if (err.name === 'NotFoundError') {
          errorMessage += 'No camera found on this device.';
        } else if (err.name === 'NotSupportedError') {
          errorMessage += 'Camera is not supported on this device/browser.';
        } else {
          errorMessage += err.message || 'Unknown error occurred.';
        }
        
        alert(errorMessage);
        setShowCameraModal(false);
      }
    }
  };

  const stopCamera = () => {
    if (videoRef.current && videoRef.current.srcObject) {
      const stream = videoRef.current.srcObject as MediaStream;
      stream.getTracks().forEach(track => track.stop());
      videoRef.current.srcObject = null;
    }
  };

  const handleCapture = () => {
    if (videoRef.current && canvasRef.current) {
      const context = canvasRef.current.getContext('2d');
      if (context) {
        context.drawImage(videoRef.current, 0, 0, 400, 300);
        canvasRef.current.toBlob(async (blob) => {
          if (blob) {
            console.log('Photo captured from camera');
            const file = new File([blob], 'captured_photo.jpg', { type: 'image/jpeg' });
            
            // Create immediate preview
            const previewUrl = URL.createObjectURL(blob);
            const tempPhoto: PhotoData = {
              id: 'temp_' + Date.now(),
              url: previewUrl,
              storagePath: '',
              uploadedAt: new Date(),
              fileName: 'captured_photo.jpg'
            };
            
            // Add to photos array immediately for preview
            setPhotos(prev => [...prev, tempPhoto]);
            
            setShowCameraModal(false);
            stopCamera();
            
            // Upload the captured photo
            await uploadPhoto(file, tempPhoto.id);
          }
        }, 'image/jpeg');
      }
    }
  };

  const handleCloseCameraModal = () => {
    setShowCameraModal(false);
    stopCamera();
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      console.log('File selected:', file.name);
      // Create immediate preview
      const previewUrl = URL.createObjectURL(file);
      const tempPhoto: PhotoData = {
        id: 'temp_' + Date.now(),
        url: previewUrl,
        storagePath: '',
        uploadedAt: new Date(),
        fileName: file.name
      };
      
      // Add to photos array immediately for preview
      setPhotos(prev => [...prev, tempPhoto]);
      
      // Upload the file
      await uploadPhoto(file, tempPhoto.id);
    }
  };

  const uploadPhoto = async (file: File, tempId?: string) => {
    if (!currentUser) return;
    console.log('Starting upload for file:', file.name);
    setUploading(true);
    setUploadProgress(0);
    
    const photoId = Date.now().toString() + '_' + Math.random().toString(36).substr(2, 9);
    const path = `users/${currentUser.uid}/photos/${photoId}.jpg`;
    const storageReference = storageRef(storage, path);
    
    const uploadTask = uploadBytesResumable(storageReference, file);
    uploadTask.on('state_changed',
      (snapshot) => {
        const progress = (snapshot.bytesTransferred / snapshot.totalBytes) * 100;
        setUploadProgress(progress);
        console.log('Upload progress:', progress);
      },
      (error) => {
        setUploading(false);
        console.error('Upload failed:', error);
        alert('Upload failed: ' + error.message);
        
        // Remove temp photo if upload failed
        if (tempId) {
          setPhotos(prev => prev.filter(photo => photo.id !== tempId));
        }
      },
      async () => {
        setUploading(false);
        console.log('Upload completed');
        const downloadURL = await getDownloadURL(uploadTask.snapshot.ref);
        console.log('Download URL:', downloadURL);
        
        const newPhoto: PhotoData = {
          id: photoId,
          url: downloadURL,
          storagePath: path,
          uploadedAt: new Date(),
          fileName: file.name
        };
        
        // Replace temp photo with real photo or add new photo
        if (tempId) {
          setPhotos(prev => prev.map(photo => 
            photo.id === tempId ? newPhoto : photo
          ));
        } else {
          setPhotos(prev => [...prev, newPhoto]);
        }
        
        console.log('Photo added to state, total photos:', photos.length + 1);
        
        // Save to Firestore
        try {
          await updateDoc(doc(db, 'users', currentUser.uid), {
            photos: arrayUnion(newPhoto)
          });
          console.log('Photo saved to database');
        } catch (error) {
          console.error('Error saving photo to database:', error);
        }
      }
    );
  };

  const handleRemovePhoto = async (photoId: string) => {
    if (!currentUser) {
      alert('Please log in to remove photos.');
      return;
    }

    const photoToRemove = photos.find(photo => photo.id === photoId);
    if (!photoToRemove) {
      alert('Photo not found.');
      return;
    }

    // Add confirmation dialog
    const confirmed = window.confirm('Are you sure you want to remove this photo? This action cannot be undone.');
    if (!confirmed) {
      return;
    }

    try {
      // Remove from Firebase Storage
      await deleteObject(storageRef(storage, photoToRemove.storagePath));
      console.log('Photo removed from storage');
      
      // Remove from local state
      setPhotos(prev => prev.filter(photo => photo.id !== photoId));
      
      // Remove from Firestore
      await updateDoc(doc(db, 'users', currentUser.uid), {
        photos: arrayRemove(photoToRemove)
      });
      console.log('Photo removed from database');
      
      alert('Photo removed successfully!');
      
    } catch (error: any) {
      console.error('Error removing photo:', error);
      alert('Failed to remove photo: ' + error.message);
    }
  };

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
                  Upload Photos
                </h3>
                <div className="border-2 border-dashed border-gray-300 rounded-xl p-8 text-center hover:border-purple-400 transition-colors">
                  <Camera className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                  <p className="text-gray-600 mb-4">Choose or click photos to get started</p>
                  <div className="flex flex-col space-y-3 items-center">
                    <button
                      type="button"
                      className="bg-purple-600 text-white px-6 py-2 rounded-lg hover:bg-purple-700 transition-colors w-40"
                      onClick={handleChoosePhoto}
                      disabled={uploading}
                    >
                      Choose Photo
                    </button>
                    <input
                      type="file"
                      accept="image/*"
                      style={{ display: 'none' }}
                      ref={fileInputRef}
                      onChange={handleFileChange}
                    />
                    <button
                      type="button"
                      className="bg-pink-600 text-white px-6 py-2 rounded-lg hover:bg-pink-700 transition-colors w-40"
                      onClick={handleClickPhoto}
                      disabled={uploading}
                    >
                      Click Photo
                    </button>
                    <input
                      type="file"
                      accept="image/*"
                      capture="environment"
                      style={{ display: 'none' }}
                      ref={cameraInputRef}
                      onChange={handleFileChange}
                    />
                    <p className="text-xs text-gray-500 mt-2">
                      {isMobile ? 'Opens your device camera' : 'Opens webcam - allow camera access when prompted'}
                    </p>
                  </div>
                  
                  {/* Photo Gallery */}
                  {photos.length > 0 && (
                    <div className="mt-6">
                      <h4 className="text-lg font-semibold mb-3">Your Photos ({photos.length})</h4>
                      <div className="grid grid-cols-2 gap-3 max-h-60 overflow-y-auto">
                        {photos.map((photo) => (
                          <div key={photo.id} className="relative group">
                            <img 
                              src={photo.url} 
                              alt="Uploaded photo" 
                              className="w-full h-24 object-cover rounded-lg border"
                            />
                            <button
                              onClick={() => handleRemovePhoto(photo.id)}
                              className="absolute top-1 right-1 bg-red-500 text-white rounded-full p-1 opacity-0 group-hover:opacity-100 transition-opacity"
                            >
                              <X className="w-3 h-3" />
                            </button>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                  
                  {uploading && (
                    <div className="mt-4">
                      <div className="w-full bg-gray-200 rounded-full h-2 mb-2">
                        <div
                          className="bg-purple-600 h-2 rounded-full transition-all duration-300"
                          style={{ width: `${uploadProgress}%` }}
                        ></div>
                      </div>
                      <p className="text-sm text-gray-600">Uploading... {Math.round(uploadProgress)}%</p>
                    </div>
                  )}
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
                    <label className="block text-sm font-medium text-gray-700 mb-2">Age</label>
                    <input 
                      type="number" 
                      className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500" 
                      placeholder="Enter your age" 
                      min="1" 
                      max="120"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Gender</label>
                    <select className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500">
                      <option value="">Select gender</option>
                      <option value="female">Female</option>
                      <option value="male">Male</option>
                      <option value="other">Other</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Body Type</label>
                    <select className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500">
                      <option value="">Select body type</option>
                      <option value="apple">Apple</option>
                      <option value="pear">Pear</option>
                      <option value="hourglass">Hourglass</option>
                      <option value="rectangle">Rectangle</option>
                      <option value="inverted-triangle">Inverted Triangle</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Occasion</label>
                    <select className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500">
                      <option value="">Select occasion</option>
                      <option value="casual">Casual</option>
                      <option value="office-formal">Office/Formal</option>
                      <option value="wedding">Wedding</option>
                      <option value="party">Party</option>
                      <option value="travel">Travel</option>
                      <option value="interview">Interview</option>
                      <option value="festival">Festival</option>
                      <option value="date">Date</option>
                    </select>
                  </div>
                </div>
              </div>
            </div>

            <div className="text-center mt-8 space-y-4">
              <button
                onClick={() => setCurrentStep(2)}
                className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-8 py-3 rounded-full transition-all duration-300 transform hover:scale-105"
              >
                Continue to Styling →
              </button>
              <div>
                <button
                  onClick={() => navigate('/premium')}
                  className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white font-semibold px-8 py-3 rounded-full transition-all duration-300 transform hover:scale-105 shadow-lg"
                >
                  Go To Premium →
                </button>
              </div>
            </div>
          </div>
        )}

        {currentStep === 2 && (
          <div className="max-w-4xl mx-auto">
            <h2 className="text-2xl font-bold text-center mb-8">Get Your Personalized Recommendations</h2>
            <p className="text-gray-600 text-center mb-12 max-w-2xl mx-auto">
              Based on your photos and preferences, we'll provide you with personalized recommendations for your perfect look.
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {/* Outfit Recommendation */}
              <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 text-center group">
                <div className="w-20 h-20 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
                  <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                  </svg>
                </div>
                <h3 className="text-xl font-semibold mb-4 text-gray-900">Get Outfit Recommendation</h3>
                <p className="text-gray-600 mb-6">
                  Get personalized outfit suggestions based on your body type, occasion, and style preferences.
                </p>
                <button className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white font-semibold py-3 px-6 rounded-full transition-all duration-300 transform hover:scale-105 shadow-lg">
                  Get Outfits →
                </button>
              </div>

              {/* Accessories Recommendation */}
              <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 text-center group">
                <div className="w-20 h-20 bg-gradient-to-r from-blue-400 to-purple-400 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
                  <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v13m0-13V6a2 2 0 112 2h-2zm0 0V5.5A2.5 2.5 0 109.5 8H12zm-7 4h14M5 12a2 2 0 110-4h14a2 2 0 110 4M5 12v7a2 2 0 002 2h10a2 2 0 002-2v-7" />
                  </svg>
                </div>
                <h3 className="text-xl font-semibold mb-4 text-gray-900">Get Accessories Recommendation</h3>
                <p className="text-gray-600 mb-6">
                  Discover the perfect accessories to complement your outfit and enhance your overall look.
                </p>
                <button className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-semibold py-3 px-6 rounded-full transition-all duration-300 transform hover:scale-105 shadow-lg">
                  Get Accessories →
                </button>
              </div>

              {/* Makeup Recommendation */}
              <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 text-center group">
                <div className="w-20 h-20 bg-gradient-to-r from-pink-400 to-red-400 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
                  <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zM21 5a2 2 0 00-2-2h-4a2 2 0 00-2 2v12a4 4 0 004 4h4a2 2 0 002-2V5z" />
                  </svg>
                </div>
                <h3 className="text-xl font-semibold mb-4 text-gray-900">Get Makeup Recommendation</h3>
                <p className="text-gray-600 mb-6">
                  Get personalized makeup suggestions that complement your skin tone and outfit choice.
                </p>
                <button className="w-full bg-gradient-to-r from-pink-600 to-red-600 hover:from-pink-700 hover:to-red-700 text-white font-semibold py-3 px-6 rounded-full transition-all duration-300 transform hover:scale-105 shadow-lg">
                  Get Makeup →
                </button>
              </div>
            </div>

            {/* Back to Step 1 Button */}
            <div className="text-center mt-12">
              <button
                onClick={() => setCurrentStep(1)}
                className="bg-gray-200 hover:bg-gray-300 text-gray-800 font-semibold px-8 py-3 rounded-full transition-all duration-300 transform hover:scale-105"
              >
                ← Back to Details
              </button>
            </div>
          </div>
        )}
      </div>
      
      <Modal
        isOpen={showCameraModal}
        onRequestClose={handleCloseCameraModal}
        contentLabel="Camera Modal"
        ariaHideApp={false}
        className="fixed inset-0 flex items-center justify-center z-50 bg-black bg-opacity-50"
        overlayClassName="fixed inset-0 bg-black bg-opacity-50"
      >
        <div className="bg-white rounded-2xl p-6 shadow-lg flex flex-col items-center">
          <video ref={videoRef} width={400} height={300} className="rounded-xl mb-4" autoPlay muted />
          <canvas ref={canvasRef} width={400} height={300} style={{ display: 'none' }} />
          <div className="flex space-x-4">
            <button
              onClick={handleCapture}
              className="bg-purple-600 text-white px-6 py-2 rounded-lg hover:bg-purple-700 transition-colors"
            >
              Capture
            </button>
            <button
              onClick={handleCloseCameraModal}
              className="bg-gray-300 text-gray-800 px-6 py-2 rounded-lg hover:bg-gray-400 transition-colors"
            >
              Cancel
            </button>
          </div>
        </div>
      </Modal>
    </div>
  );
};

export default Demo;