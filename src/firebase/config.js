import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getDatabase } from 'firebase/database';

const firebaseConfig = {
  apiKey: "AIzaSyA2qB1oXuGX6IpwOAMsqS8zALaDLZDugY4",
  authDomain: "cp2-espv.firebaseapp.com",
  projectId: "cp2-espv",
  storageBucket: "cp2-espv.firebasestorage.app",
  messagingSenderId: "462163728596",
  appId: "1:462163728596:web:c4841b75e2aa7db21a8341", 
  databaseURL: 'https://cp2-espv-default-rtdb.firebaseio.com/'
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getDatabase(app);

export { auth, db };
