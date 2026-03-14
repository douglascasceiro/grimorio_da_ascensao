import {
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signInWithPopup,
  GoogleAuthProvider,
  signOut,
  updateProfile
} from "firebase/auth";
import { auth } from "../config/firebase";

const googleProvider = new GoogleAuthProvider();

googleProvider.setCustomParameters({
  prompt: "select_account"
});

export function observeAuth(callback) {
  return onAuthStateChanged(auth, callback);
}

export async function registerWithEmail(name, email, password) {
  const trimmedEmail = email.trim();
  const trimmedName = name.trim();
  if (!trimmedEmail || !password) {
    throw new Error("Email e senha sao obrigatorios.");
  }

  const credential = await createUserWithEmailAndPassword(
    auth,
    trimmedEmail,
    password
  );

  if (trimmedName) {
    await updateProfile(credential.user, { displayName: trimmedName });
  }

  return credential.user;
}

export async function loginWithEmail(email, password) {
  const trimmed = email.trim();
  if (!trimmed || !password) {
    throw new Error("Email e senha sao obrigatorios.");
  }
  const credential = await signInWithEmailAndPassword(auth, trimmed, password);
  return credential.user;
}

export async function loginWithGoogle() {
  const credential = await signInWithPopup(auth, googleProvider);
  return credential.user;
}

export async function registerWithGoogle() {
  const credential = await signInWithPopup(auth, googleProvider);
  return credential.user;
}

export async function logout() {
  await signOut(auth);
}
