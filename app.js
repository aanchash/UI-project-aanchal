// Firebase Configuration
const firebaseConfig = {
  apiKey: "AIzaSyD8I-7HGZQBs_SNCIwWkriRPFubCeSQwrY",
  authDomain: "cruiseshipmanagement-5cee0.firebaseapp.com",
  projectId: "cruiseshipmanagement-5cee0",
  storageBucket: "cruiseshipmanagement-5cee0.appspot.com",
  messagingSenderId: "282955536989",
  appId: "1:282955536989:web:4681db04b0c7e4ec0b0bb4",
  measurementId: "G-Y7JL8982E5"
};

// Initialize Firebase
firebase.initializeApp(firebaseConfig);

// Initialize Firestore
const db = firebase.firestore();

// Common functions
function showError(message, elementId) {
    document.getElementById(elementId).textContent = message;
}

function clearError(elementId) {
    document.getElementById(elementId).textContent = '';
}

function redirectToDashboard() {
    window.location.href = 'dashboard.html';
}

function logout() {
    firebase.auth().signOut().then(() => {
        window.location.href = 'index.html';
    }).catch((error) => {
        console.error('Logout error:', error);
    });
}
