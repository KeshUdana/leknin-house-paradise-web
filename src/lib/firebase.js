// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getFirestore } from "firebase/firestore";

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyAs5b042GvMHrEUr2kJa9RfPskdlpN5eXo",
  authDomain: "lekninhouse.firebaseapp.com",
  projectId: "lekninhouse",
  storageBucket: "lekninhouse.firebasestorage.app",
  messagingSenderId: "651525686916",
  appId: "1:651525686916:web:d83622e57d6c5244ab24d1",
  measurementId: "G-L747Z6JMCN"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);



// Initialize Firestore
const db = getFirestore(app);

// ✅ Export db so you can use it in other files
export { db };