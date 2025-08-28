// js/firebase-config.js
// Replace with your Firebase project config from Firebase Console
const firebaseConfig = {
  apiKey: "AIzaSyBz5zIQMoyk8lmJwN9Fl89_WkMhOluDFJY",
  authDomain: "hospital-316b4.firebaseapp.com",
  projectId: "hospital-316b4",
  storageBucket: "hospital-316b4.firebasestorage.app",
  messagingSenderId: "69655062976",
  appId: "1:69655062976:web:c165b6b22f47abe2494025",
  measurementId: "G-P275SSKC0S"
};


// Initialize Firebase
firebase.initializeApp(firebaseConfig);
const db = firebase.firestore();
const auth = firebase.auth();
const storage = firebase.storage();
