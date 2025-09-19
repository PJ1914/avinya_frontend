// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
// import { getStorage } from "firebase/storage";

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyBtjI_gzDUiuJhuTU2nPdLzMLE5QPq7tjc",
  authDomain: "neuro-net-ae468.firebaseapp.com",
  projectId: "neuro-net-ae468",
  storageBucket: "neuro-net-ae468.firebasestorage.app",
  messagingSenderId: "728096567033",
  appId: "1:728096567033:web:4f556344eac60847d1fc28",
  measurementId: "G-JPBT6DYM5N"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase services
export const auth = getAuth(app);
export const db = getFirestore(app);
// export const storage = getStorage(app);

let analytics;
try {
  analytics = getAnalytics(app);
} catch (error) {
  console.log('Analytics not available in this environment');
}

export { analytics };
export default app;
