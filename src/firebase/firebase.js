import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getDatabase } from "firebase/database";

const firebaseConfig = {
  apiKey: "AIzaSyAivGl5-QtbD0idHSj55vqRGnp7qnf9Flk",
  authDomain: "rishta-app-9e887.firebaseapp.com",
  projectId: "rishta-app-9e887",
  storageBucket: "rishta-app-9e887.firebasestorage.app",
  messagingSenderId: "428121973309",
  appId: "1:428121973309:web:fb59fa404f2a5ea4b70054",
  measurementId: "G-RC6KBDEH8T"
};


// const firebaseConfig = {
//   apiKey: "AIzaSyDG_DtphXlB4MSu4CEQ7bK66z9njz8861A",
//   authDomain: "islamic-rishta.firebaseapp.com",
//   projectId: "islamic-rishta",
//   storageBucket: "islamic-rishta.firebasestorage.app",
//   messagingSenderId: "353899960988",
//   appId: "1:353899960988:web:722b38e24d648d46822b59",
//   measurementId: "G-0ER2KZYCFS"
// };



const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
export const realtimeDb = getDatabase(app);
