// Import the functions you need from the SDKs you need
import { initializeApp } from 'firebase/app';
import { getAnalytics } from 'firebase/analytics';
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
export const firebaseConfig = {
  apiKey: 'AIzaSyAmWCIkw2QOvOh-AmZkUF0Jgne5wLbzF-Y',
  authDomain: 'welcome-to-georgia-5fc69.firebaseapp.com',
  projectId: 'welcome-to-georgia-5fc69',
  storageBucket: 'welcome-to-georgia-5fc69.firebasestorage.app',
  messagingSenderId: '474071539746',
  appId: '1:474071539746:web:fc8b10a1a5fadefb316a7b',
  measurementId: 'G-DM0Q4WKHHZ',
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
let analytics: ReturnType<typeof getAnalytics> | null = null;
if (typeof window !== 'undefined') {
  analytics = getAnalytics(app);
}
