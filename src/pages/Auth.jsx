// src/pages/Auth.jsx
import React, { useState } from "react";
import { auth, googleProvider, db } from "../firebase";
import {
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signInWithPopup,
} from "firebase/auth";
import { doc, setDoc, getDoc, serverTimestamp } from "firebase/firestore";

export default function AuthPage({ lang }) {
  const [mode, setMode] = useState("login"); // "login" ou "signup"
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const resetForm = () => {
    setEmail("");
    setPassword("");
    setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      if (mode === "login") {
        // Connexion
        await signInWithEmailAndPassword(auth, email, password);
      } else {
        // Inscription
        const cred = await createUserWithEmailAndPassword(
          auth,
          email,
          password
        );

        // Création du doc utilisateur dans Firestore
        await setDoc(doc(db, "users", cred.user.uid), {
          email,
          role: "client", // par défaut client, tu pourras changer à "coach" à la main dans Firestore
          createdAt: serverTimestamp(),
        });
      }
      resetForm();
    } catch (err) {
      console.error(err);
      let msg = "Erreur d'authentification.";
      if (err.code === "auth/invalid-email") msg = "Email invalide.";
      if (err.code === "auth/missing-password")
        msg = "Mot de passe manquant.";
      if (err.code === "auth/weak-password")
        msg = "Mot de passe trop faible (min. 6 caractères).";
      if (err.code === "auth/email-already-in-use")
        msg = "Cet email est déjà utilisé.";
      if (err.code === "auth/invalid-credential")
        msg = "Email ou mot de passe incorrect.";
      setError(msg);
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleLogin = async () => {
    setError("");
    setLoading(true);

    try {
      const result = await signInWithPopup(auth, googleProvider);
      const user = result.user;

      // Create only when missing: never overwrite an existing coach role.
      const ref = doc(db, "users", user.uid);
      const snap = await getDoc(ref);
      if (!snap.exists()) {
        await setDoc(ref, {
          email: user.email,
          role: "client",
          createdAt: serverTimestamp(),
        });
      }
    } catch (err) {
      console.error(err);
      setError("Connexion Google impossible pour le moment.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="page" style={{ maxWidth: 480, margin: "0 auto" }}>
      <h1 style={{ textAlign: "center", marginBottom: 8 }}>
        {mode === "login" ? "Connexion" : "Création de compte"}
      </h1>
      <p
        style={{
          textAlign: "center",
          marginTop: 0,
          color: "var(--text-muted)",
        }}
      >
        Accède à ton espace SyCoaching pour suivre ton programme et ton
        évolution.
      </p>

      <div
        style={{
          display: "flex",
          justifyContent: "center",
          gap: 8,
          margin: "16px 0 24px",
        }}
      >
        <button
          type="button"
          onClick={() => setMode("login")}
          className="btn"
          style={{
            flex: 1,
            background:
              mode === "login" ? "var(--accent)" : "rgba(15,23,42,0.7)",
          }}
        >
          Se connecter
        </button>
        <button
          type="button"
          onClick={() => setMode("signup")}
          className="btn"
          style={{
            flex: 1,
            background:
              mode === "signup" ? "var(--accent)" : "rgba(15,23,42,0.7)",
          }}
        >
          Créer un compte
        </button>
      </div>

      <form
        onSubmit={handleSubmit}
        className="card"
        style={{ padding: 20, display: "grid", gap: 12 }}
      >
        <label style={{ display: "grid", gap: 4 }}>
          <span>Email</span>
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="ton.email@example.com"
          />
        </label>

        <label style={{ display: "grid", gap: 4 }}>
          <span>Mot de passe</span>
          <input
            type="password"
            required
            minLength={6}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="••••••••"
          />
        </label>

        {error && (
          <div
            style={{
              color: "#f87171",
              fontSize: 14,
              marginTop: 4,
            }}
          >
            {error}
          </div>
        )}

        <button
          type="submit"
          className="btn btn-primary"
          disabled={loading}
          style={{ marginTop: 8 }}
        >
          {loading
            ? "Chargement..."
            : mode === "login"
            ? "Se connecter"
            : "Créer mon compte"}
        </button>

        <div
          style={{
            margin: "12px 0",
            height: 1,
            background: "rgba(148,163,184,0.3)",
          }}
        />

        <button
          type="button"
          className="btn btn-ghost"
          onClick={handleGoogleLogin}
          disabled={loading}
        >
          Continuer avec Google
        </button>
      </form>
    </main>
  );
}