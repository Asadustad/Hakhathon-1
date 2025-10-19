// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional

const firebaseConfig = {
  apiKey: "AIzaSyBlLnEn5IDaaVqbI9vh6Vk-hZPhtpUzOO8",
  authDomain: "react-vite-1be05.firebaseapp.com",
  projectId: "react-vite-1be05",
  storageBucket: "react-vite-1be05.appspot.com",
  messagingSenderId: "37344906795",
  appId: "1:37344906795:web:d2e9bc102c8f7e09f0e46e",
  measurementId: "G-QTV55DFEP6"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

let analytics;
if (typeof window !== 'undefined') {
  try {
    analytics = getAnalytics(app);
  } catch (e) {
    // Analytics is not supported in this environment or failed to initialize
    analytics = null;
  }
}

export { app, analytics };