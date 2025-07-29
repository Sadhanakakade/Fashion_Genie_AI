import React, { useState, useEffect } from 'react';
import { Wifi, WifiOff, AlertCircle } from 'lucide-react';
import { checkFirebaseConnection } from '../firebase/config';

const NetworkStatus: React.FC = () => {
  const [isOnline, setIsOnline] = useState(navigator.onLine);
  const [firebaseConnected, setFirebaseConnected] = useState<boolean | null>(null);
  const [showWarning, setShowWarning] = useState(false);

  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    // Check Firebase connection
    const checkConnection = async () => {
      try {
        const connected = await checkFirebaseConnection();
        setFirebaseConnected(connected);
        setShowWarning(!connected);
      } catch (error) {
        setFirebaseConnected(false);
        setShowWarning(true);
      }
    };

    checkConnection();

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  if (!showWarning) return null;

  return (
    <div className="fixed top-4 right-4 z-50">
      <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 shadow-lg max-w-sm">
        <div className="flex items-start">
          <div className="flex-shrink-0">
            <AlertCircle className="h-5 w-5 text-yellow-400" />
          </div>
          <div className="ml-3">
            <h3 className="text-sm font-medium text-yellow-800">
              Connection Issue
            </h3>
            <div className="mt-2 text-sm text-yellow-700">
              {!isOnline ? (
                <p>You are currently offline. Please check your internet connection.</p>
              ) : !firebaseConnected ? (
                <p>Unable to connect to our servers. Please try again in a moment.</p>
              ) : (
                <p>Network connectivity issues detected.</p>
              )}
            </div>
            <div className="mt-3">
              <button
                onClick={() => setShowWarning(false)}
                className="text-sm text-yellow-800 hover:text-yellow-900 underline"
              >
                Dismiss
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NetworkStatus; 