import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";


const firebaseConfig = {
  apiKey: "AIzaSyA3Zb39szHyAXdS1gXQHSnvlGWWNy3is7E",
  authDomain: "roadsathi-11e64.firebaseapp.com",
  projectId: "roadsathi-11e64",
  storageBucket: "roadsathi-11e64.firebasestorage.app",
  messagingSenderId: "136638304860",
  appId: "1:136638304860:web:c305723d3f6a2f2f2c4c99"
};

const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);
export const storage = getStorage(app);
