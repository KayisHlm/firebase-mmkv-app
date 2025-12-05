import { initializeApp, getApps } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: "AIzaSyC0r_mJQy2Tpb3p_MGbdxb-LWZmjVnUppQ",
  authDomain: "trying-pbp.firebaseapp.com",
  databaseURL: "https://trying-pbp-default-rtdb.firebaseio.com",
  projectId: "trying-pbp",
  storageBucket: "trying-pbp.firebasestorage.app",
  messagingSenderId: "95266108042",
  appId: "1:95266108042:web:eaa706b14806dc7f1e7373",
  measurementId: "G-0Y2PW5DEGF"
};

const app = getApps().length ? getApps()[0] : initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);