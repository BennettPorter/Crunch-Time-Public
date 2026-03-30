// Import the functions you need from the SDKs you need
import ReactNativeAsyncStorage from "@react-native-async-storage/async-storage";
import { initializeApp } from "firebase/app";
import { getReactNativePersistence, initializeAuth } from "firebase/auth";
import { getDatabase } from "firebase/database";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyBmj2AyoWWrFrDYllHGWQNTTTey1WiL8XU",
  authDomain: "crunchtime-fa6bf.firebaseapp.com",
  projectId: "crunchtime-fa6bf",
  storageBucket: "crunchtime-fa6bf.firebasestorage.app",
  messagingSenderId: "858757636055",
  appId: "1:858757636055:web:8a3698519d02fc5b287592",
  measurementId: "G-4HRDT386C6"
};

// Initialize Firebase
export const app = initializeApp(firebaseConfig);
export const db = getDatabase(app);
export const Auth = initializeAuth(app, {
    persistence: getReactNativePersistence(ReactNativeAsyncStorage)
});
export const firestore = getFirestore(app);