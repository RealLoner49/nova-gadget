import { createContext, useContext, useEffect, useMemo, useState } from "react";
import {
  createUserWithEmailAndPassword,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
  updateProfile,
} from "firebase/auth";
import { auth, firebaseEnabled } from "../lib/firebase";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);

  async function signup({ fullName, email, password, phone = "" }) {
    if (!firebaseEnabled || !auth) {
      throw new Error("Firebase is not configured correctly.");
    }

    const cleanEmail = String(email || "").trim().toLowerCase();
    const cred = await createUserWithEmailAndPassword(auth, cleanEmail, password);

    if (fullName?.trim()) {
      await updateProfile(cred.user, { displayName: fullName.trim() });
    }

    return cred.user;
  }

  async function register(payload) {
    return signup(payload);
  }

  async function login(emailOrPayload, passwordArg) {
    if (!firebaseEnabled || !auth) {
      throw new Error("Firebase is not configured correctly.");
    }

    const email =
      typeof emailOrPayload === "object"
        ? emailOrPayload?.email
        : emailOrPayload;

    const password =
      typeof emailOrPayload === "object"
        ? emailOrPayload?.password
        : passwordArg;

    const cleanEmail = String(email || "").trim().toLowerCase();
    const cred = await signInWithEmailAndPassword(auth, cleanEmail, password);
    return cred.user;
  }

  async function logout() {
    if (!firebaseEnabled || !auth) return;
    await signOut(auth);
  }

  async function forgotPassword(email) {
    if (!firebaseEnabled || !auth) {
      throw new Error("Firebase is not configured correctly.");
    }

    const cleanEmail = String(email || "").trim().toLowerCase();
    await sendPasswordResetEmail(auth, cleanEmail);
  }

  async function requestPasswordReset(email) {
    return forgotPassword(email);
  }

  useEffect(() => {
    if (!firebaseEnabled || !auth) {
      setLoading(false);
      return;
    }

    const unsub = onAuthStateChanged(auth, (firebaseUser) => {
      setUser(firebaseUser);

      if (firebaseUser) {
        setProfile({
          uid: firebaseUser.uid,
          fullName: firebaseUser.displayName || "",
          email: firebaseUser.email || "",
          phone: "",
        });
      } else {
        setProfile(null);
      }

      setLoading(false);
    });

    return unsub;
  }, []);

  const value = useMemo(() => {
    return {
      user,
      profile,
      loading,
      isAuthed: !!user,
      signup,
      register,
      login,
      logout,
      forgotPassword,
      requestPasswordReset,
    };
  }, [user, profile, loading]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  return useContext(AuthContext);
}