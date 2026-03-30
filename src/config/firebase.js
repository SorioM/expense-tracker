// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyAFWyphS0Ob4BZ4T7lfAWYB9VosJIMwo7o",
  authDomain: "expensetracker-1f32a.firebaseapp.com",
  projectId: "expensetracker-1f32a",
  storageBucket: "expensetracker-1f32a.firebasestorage.app",
  messagingSenderId: "655362035825",
  appId: "1:655362035825:web:3b8c7376024fc72b3fcbd0",
  measurementId: "G-MCCKRDR5QN"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();
export const db = getFirestore(app);

// Configure Google Auth Provider
googleProvider.setCustomParameters({
  prompt: 'select_account'
});

// Add additional scopes if needed
// googleProvider.addScope('https://www.googleapis.com/auth/contacts.readonly');

// const analytics = getAnalytics(app);