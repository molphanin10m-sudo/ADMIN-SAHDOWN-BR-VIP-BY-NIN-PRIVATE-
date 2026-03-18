import { initializeApp } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-app.js";
import { getAnalytics } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-analytics.js";
import { getDatabase } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-database.js";

// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
apiKey: "AIzaSyCtfDmg7jRkHsq4K4UQb6GMS68C1ZeV0uE",
  authDomain: "Shadow.br.nin",
  databaseURL: "https://shadow-br-18eb3-default-rtdb.firebaseio.com",
  projectId: "shadow-br-18eb3",
  storageBucket: "shadow-br-18eb3.firebasestorage.app",
  messagingSenderId: "557102043771",
  appId: "1:557102043771:android:96e7251b0ccd2dde5f08de",
  measurementId: "Shadow.br.nin"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const db = getDatabase(app);

// Export the initialized services
export { app, analytics, db };