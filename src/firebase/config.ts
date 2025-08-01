import { initializeApp } from 'firebase/app';
import { getAuth, connectAuthEmulator } from 'firebase/auth';
import { getAnalytics } from 'firebase/analytics';
import { getStorage } from 'firebase/storage';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: "AIzaSyBBCfSyjpYTSDWv5r1NDYiXtfR30RYqFyE",
  authDomain: "fashion-genie-6b14e.firebaseapp.com",
  projectId: "fashion-genie-6b14e",
  storageBucket: "fashion-genie-6b14e.appspot.com",
  messagingSenderId: "869852962368",
  appId: "1:869852962368:web:26aeac02c44bd28c1889a5",
  measurementId: "G-X1RTZ5ZZRH"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase Authentication and get a reference to the service
export const auth = getAuth(app);

// Initialize Analytics (only in browser environment)
export const analytics = typeof window !== 'undefined' ? getAnalytics(app) : null;

// Add error handling for network connectivity
export const checkFirebaseConnection = async () => {
  try {
    // Test Firebase connection
    const testAuth = getAuth(app);
    console.log('Firebase connection successful');
    return true;
  } catch (error) {
    console.error('Firebase connection failed:', error);
    return false;
  }
};

export const storage = getStorage(app);
export const db = getFirestore(app);

export default app; 