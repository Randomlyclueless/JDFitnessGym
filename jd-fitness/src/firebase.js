// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
// import { getAnalytics } from "firebase/analytics";
import { getFirestore } from 'firebase/firestore';
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyBzzdbDf0mkg5HDSKP-UijthBy5wjpm79g",
  authDomain: "jd-fitness-959a7.firebaseapp.com",
  projectId: "jd-fitness-959a7",
  storageBucket: "jd-fitness-959a7.firebasestorage.app",
  messagingSenderId: "398908783132",
  appId: "1:398908783132:web:99bb61481a3cf11465fdd9",
  measurementId: "G-65TZDV5BXQ"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);
// const analytics = getAnalytics(app);
export { db };