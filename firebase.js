// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getDatabase } from "firebase/database";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBghgf205WEcH27Jo8J7J1WeGKVexMky9Y",
  authDomain: "quiz-creator-490db.firebaseapp.com",
  databaseURL: "https://quiz-creator-490db-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "quiz-creator-490db",
  storageBucket: "quiz-creator-490db.firebasestorage.app",
  messagingSenderId: "292817210973",
  appId: "1:292817210973:web:7286d6d3d40b078e9b87b4"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const database = getDatabase(app);

export { database };