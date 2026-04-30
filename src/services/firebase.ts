import { initializeApp } from 'firebase/app';
import type { FirebaseApp } from 'firebase/app';
import {
  getAuth, GoogleAuthProvider, signInWithPopup,
  signOut as firebaseSignOut, onAuthStateChanged,
  signInAnonymously,
} from 'firebase/auth';
import type { Auth, User } from 'firebase/auth';
import { getAnalytics, logEvent as fbLogEvent } from 'firebase/analytics';
import type { Analytics } from 'firebase/analytics';
import {
  getFirestore, doc, getDoc, setDoc,
  initializeFirestore, persistentLocalCache,
  persistentMultipleTabManager
} from 'firebase/firestore';
import type { Firestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY || 'demo-api-key',
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN || 'demo.firebaseapp.com',
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID || 'demo-project',
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET || 'demo.appspot.com',
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID || '0',
  appId: import.meta.env.VITE_FIREBASE_APP_ID || '1:0:web:0',
  measurementId: import.meta.env.VITE_FIREBASE_MEASUREMENT_ID || 'G-X',
};

let app: FirebaseApp;
let auth: Auth;
let analytics: Analytics | null = null;
let db: Firestore;
let isMockMode = false;

try {
  app = initializeApp(firebaseConfig);
  auth = getAuth(app);
  
  // Initialize Firestore with persistent cache for better efficiency and offline support
  db = initializeFirestore(app, {
    localCache: persistentLocalCache({ tabManager: persistentMultipleTabManager() })
  });

  if (typeof window !== 'undefined' && firebaseConfig.apiKey !== 'demo-api-key') {
    analytics = getAnalytics(app);
  }
} catch (error) {
  console.warn('Firebase init failed, mock mode:', error);
  isMockMode = true;
  app = {} as FirebaseApp;
  auth = {
    currentUser: null,
    onAuthStateChanged: (cb: (u: User | null) => void) => { cb(null); return () => {}; },
  } as unknown as Auth;
  db = {} as Firestore;
}

const googleProvider = new GoogleAuthProvider();

export const signInWithGoogle = async (): Promise<User | null> => {
  if (isMockMode) {
    const u = { uid: 'mock-123', displayName: 'Demo User', email: 'demo@election-ai.com', photoURL: null } as unknown as User;
    (auth as any).currentUser = u;
    return u;
  }
  try { return (await signInWithPopup(auth, googleProvider)).user; }
  catch (e) { console.error('Google sign-in error:', e); return null; }
};

export const signInAnon = async (): Promise<User | null> => {
  if (isMockMode) {
    const u = { uid: 'anon-456', displayName: 'Guest', email: null, isAnonymous: true } as unknown as User;
    (auth as any).currentUser = u;
    return u;
  }
  try { return (await signInAnonymously(auth)).user; }
  catch (e) { console.error('Anon sign-in error:', e); return null; }
};

export const signOutUser = async (): Promise<void> => {
  if (isMockMode) { (auth as any).currentUser = null; return; }
  try { await firebaseSignOut(auth); } catch (e) { console.error('Sign-out error:', e); }
};

export const onAuthChange = (callback: (user: User | null) => void) => {
  if (isMockMode) { callback(auth.currentUser); return () => {}; }
  return onAuthStateChanged(auth, callback);
};

export const logEvent = (name: string, params?: Record<string, unknown>) => {
  if (analytics) fbLogEvent(analytics, name, params);
  if (import.meta.env.DEV) console.log(`[Analytics] ${name}`, params);
};

export const saveUserProgress = async (userId: string, progress: Record<string, boolean>) => {
  if (isMockMode || !db) { localStorage.setItem(`progress-${userId}`, JSON.stringify(progress)); return; }
  try { await setDoc(doc(db, 'userProgress', userId), { progress, updatedAt: new Date() }); }
  catch { localStorage.setItem(`progress-${userId}`, JSON.stringify(progress)); }
};

export const loadUserProgress = async (userId: string): Promise<Record<string, boolean>> => {
  if (isMockMode || !db) { const s = localStorage.getItem(`progress-${userId}`); return s ? JSON.parse(s) : {}; }
  try {
    const snap = await getDoc(doc(db, 'userProgress', userId));
    if (snap.exists()) return snap.data().progress;
  } catch { /* fallback */ }
  const s = localStorage.getItem(`progress-${userId}`);
  return s ? JSON.parse(s) : {};
};

export { auth, db, analytics, isMockMode };
