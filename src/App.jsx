// src/App.jsx
import React, { useEffect, useState } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import Navbar from "./components/Navbar.jsx";

import AuthPage from "./pages/Auth.jsx";
import Home from "./pages/Home.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import Programs from "./pages/Programs.jsx";
import Exercises from "./pages/Exercises.jsx";
import Pricing from "./pages/Pricing.jsx";
import Profile from "./pages/Profile.jsx";
import Contact from "./pages/Contact.jsx";
import Legal from "./pages/Legal.jsx";
import Admin from "./pages/Admin.jsx";
import { ClientProgram } from "./pages/ClientProgram.jsx";

import "./styles.css";

import { ensureExercisesSeeded } from "./services/firestore";
import { onAuthStateChanged } from "firebase/auth";
import { auth, db } from "./firebase.js";
import { doc, onSnapshot } from "firebase/firestore";

export default function App() {
  // langue
  const [lang, setLang] = useState(
    import.meta.env.VITE_DEFAULT_LANG || "en"
  );

  // thème (clair / sombre)
  const [theme, setTheme] = useState(() => {
    if (typeof window === "undefined") return "dark";
    return localStorage.getItem("theme") || "dark";
  });

  // utilisateur Firebase
  const [user, setUser] = useState(null);
  // données Firestore liées à l'utilisateur (role, objectif, etc.)
  const [userData, setUserData] = useState(null);
  const [authLoading, setAuthLoading] = useState(true);

  // appliquer le thème au <html>
  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle("light", theme === "light");
    root.classList.toggle("dark", theme === "dark");
    if (typeof window !== "undefined") {
      localStorage.setItem("theme", theme);
    }
  }, [theme]);

  // seed des exercices dans Firestore (si nécessaire)
  useEffect(() => {
    ensureExercisesSeeded();
  }, []);

  // suivre la connexion Firebase + charger le doc `users/{uid}`
  useEffect(() => {
    let stopProfile = () => {};
    const unsub = onAuthStateChanged(auth, (firebaseUser) => {
      stopProfile();
      setUser(firebaseUser);
      setUserData(null);
      setAuthLoading(!!firebaseUser);
      if (!firebaseUser) return;
      stopProfile = onSnapshot(doc(db, "users", firebaseUser.uid), snap => {
        setUserData(snap.exists() ? { id: snap.id, ...snap.data() } : null);
        setAuthLoading(false);
      }, err => {
        console.error("Erreur chargement userData:", err);
        setUserData(null);
        setAuthLoading(false);
      });
    });
    return () => { unsub(); stopProfile(); };
  }, []);

  const toggleTheme = () => {
    setTheme((prev) => (prev === "light" ? "dark" : "light"));
  };

  // protège une route : seulement si connecté
  const requireAuth = (element) =>
    authLoading ? <p>Chargement…</p> : user ? element : <Navigate to="/auth" replace />;

  // protège une route : seulement si role === "coach"
  const requireCoach = (element) =>
    authLoading ? <p>Chargement…</p> : user && userData?.role === "coach"
      ? element
      : <Navigate to="/" replace />;

  return (
    <BrowserRouter>
      <Navbar
        lang={lang}
        setLang={setLang}
        theme={theme}
        toggleTheme={toggleTheme}
        user={user}
        userData={userData}
      />

      <Routes>
        {/* PUBLIC */}
        <Route path="/" element={<Home lang={lang} />} />
        <Route path="/auth" element={<AuthPage lang={lang} />} />
        <Route path="/pricing" element={<Pricing lang={lang} />} />
        <Route path="/contact" element={<Contact lang={lang} />} />
        <Route path="/legal" element={<Legal lang={lang} />} />

        {/* CONNECTÉ (client ou coach) */}
        <Route
          path="/dashboard"
          element={requireAuth(
            <Dashboard lang={lang} user={user} userData={userData} />
          )}
        />
        <Route
          path="/programs"
          element={requireAuth(
            <Programs lang={lang} user={user} userData={userData} />
          )}
        />
        <Route
          path="/exercises"
          element={requireAuth(<Exercises lang={lang} />)}
        />
        <Route
          path="/profile"
          element={requireAuth(
            <Profile lang={lang} user={user} userData={userData} />
          )}
        />

        {/* COACH SEULEMENT */}
        <Route
          path="/admin"
          element={requireCoach(
            <Admin lang={lang} user={user} userData={userData} />
          )}
        />
        <Route
          path="/coach/client/:clientId"
          element={requireCoach(
            <ClientProgram lang={lang} coach={user} userData={userData} />
          )}
        />

        {/* si l'URL ne correspond à rien → home */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}