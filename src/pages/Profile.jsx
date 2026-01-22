// src/pages/Profile.jsx
import React, { useState } from "react";
import { doc, updateDoc, serverTimestamp } from "firebase/firestore";
import { db } from "../firebase";

export default function Profile({ lang, user, userData }) {
  const [goal, setGoal] = useState(userData?.goal || "");
  const [level, setLevel] = useState(userData?.level || "");
  const [equipment, setEquipment] = useState(userData?.equipment || "");
  const [availability, setAvailability] = useState(
    userData?.availability || ""
  );
  const [experience, setExperience] = useState(
    userData?.experience || ""
  );

  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");

  const lastQuestionnaireUpdate =
    userData?.questionnaireUpdatedAt?.toDate &&
    userData.questionnaireUpdatedAt
      .toDate()
      .toLocaleString();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!user) return;

    setSaving(true);
    setMessage("");

    try {
      const ref = doc(db, "users", user.uid);
      await updateDoc(ref, {
        goal,
        level,
        equipment,
        availability,
        experience,
        questionnaireUpdatedAt: serverTimestamp(),
      });

      setMessage("Questionnaire enregistré ✅");
    } catch (err) {
      console.error(err);
      setMessage("Erreur lors de l'enregistrement du questionnaire.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <main
      style={{
        padding: "40px 24px 60px",
        maxWidth: "900px",
        margin: "0 auto",
      }}
    >
      <h1 style={{ marginBottom: 8 }}>Profil & questionnaire</h1>
      <p style={{ marginTop: 0, color: "var(--text-muted)" }}>
        Email : <strong>{user?.email}</strong>
        {userData?.role && (
          <>
            {" · "}Rôle : <strong>{userData.role}</strong>
          </>
        )}
      </p>
      {lastQuestionnaireUpdate && (
        <p
          style={{
            marginTop: 0,
            marginBottom: 16,
            fontSize: 13,
            color: "var(--text-muted)",
          }}
        >
          Questionnaire mis à jour le : {lastQuestionnaireUpdate}
        </p>
      )}

      {/* Carte Infos de base */}
      <section className="card" style={{ marginBottom: 24 }}>
        <h2 style={{ marginTop: 0, marginBottom: 8, fontSize: 18 }}>
          Tes informations
        </h2>
        <p
          style={{
            marginTop: 0,
            marginBottom: 6,
            fontSize: 14,
            color: "var(--text-muted)",
          }}
        >
          Ces informations aident ton coach à adapter ton programme à ton
          objectif, ton niveau et ton contexte (matériel, emploi du temps…).
        </p>
      </section>

      {/* Questionnaire */}
      <section className="card">
        <h2 style={{ marginTop: 0, marginBottom: 12, fontSize: 18 }}>
          Questionnaire de coaching
        </h2>

        <form onSubmit={handleSubmit}>
          {/* Objectif */}
          <div style={{ marginBottom: 16 }}>
            <label
              style={{
                display: "block",
                fontSize: 14,
                fontWeight: 600,
                marginBottom: 4,
              }}
            >
              Ton objectif principal
            </label>
            <select
              value={goal}
              onChange={(e) => setGoal(e.target.value)}
              style={{
                width: "100%",
                padding: "8px 12px",
                borderRadius: 999,
                border: "1px solid #374151",
                background: "#020617",
                color: "white",
                fontSize: 14,
              }}
            >
              <option value="">Sélectionne ton objectif</option>
              <option value="Remise en forme / perte de poids">
                Remise en forme / perte de poids
              </option>
              <option value="Prise de muscle / force">
                Prise de muscle / force
              </option>
              <option value="Préparation Hyrox / compétition">
                Préparation Hyrox / compétition
              </option>
              <option value="Santé / bien-être / entretien">
                Santé / bien-être / entretien
              </option>
            </select>
          </div>

          {/* Niveau */}
          <div style={{ marginBottom: 16 }}>
            <label
              style={{
                display: "block",
                fontSize: 14,
                fontWeight: 600,
                marginBottom: 4,
              }}
            >
              Ton niveau actuel
            </label>
            <select
              value={level}
              onChange={(e) => setLevel(e.target.value)}
              style={{
                width: "100%",
                padding: "8px 12px",
                borderRadius: 999,
                border: "1px solid #374151",
                background: "#020617",
                color: "white",
                fontSize: 14,
              }}
            >
              <option value="">Sélectionne ton niveau</option>
              <option value="Débutant">Débutant</option>
              <option value="Intermédiaire">Intermédiaire</option>
              <option value="Avancé">Avancé</option>
            </select>
          </div>

          {/* Matériel */}
          <div style={{ marginBottom: 16 }}>
            <label
              style={{
                display: "block",
                fontSize: 14,
                fontWeight: 600,
                marginBottom: 4,
              }}
            >
              Matériel à disposition
            </label>
            <textarea
              value={equipment}
              onChange={(e) => setEquipment(e.target.value)}
              rows={3}
              style={{
                width: "100%",
                padding: 10,
                borderRadius: 10,
                border: "1px solid #374151",
                background: "#020617",
                color: "white",
                fontSize: 14,
                resize: "vertical",
              }}
              placeholder={
                "Ex : salle de sport complète, haltères à la maison, bandes élastiques…"
              }
            />
          </div>

          {/* Disponibilités */}
          <div style={{ marginBottom: 16 }}>
            <label
              style={{
                display: "block",
                fontSize: 14,
                fontWeight: 600,
                marginBottom: 4,
              }}
            >
              Jours / créneaux disponibles pour t'entraîner
            </label>
            <textarea
              value={availability}
              onChange={(e) => setAvailability(e.target.value)}
              rows={3}
              style={{
                width: "100%",
                padding: 10,
                borderRadius: 10,
                border: "1px solid #374151",
                background: "#020617",
                color: "white",
                fontSize: 14,
                resize: "vertical",
              }}
              placeholder={
                "Ex : 3 séances par semaine · Lundi / Mercredi / Samedi en fin de journée…"
              }
            />
          </div>

          {/* Expérience */}
          <div style={{ marginBottom: 16 }}>
            <label
              style={{
                display: "block",
                fontSize: 14,
                fontWeight: 600,
                marginBottom: 4,
              }}
            >
              Ton expérience sportive / blessures à signaler
            </label>
            <textarea
              value={experience}
              onChange={(e) => setExperience(e.target.value)}
              rows={4}
              style={{
                width: "100%",
                padding: 10,
                borderRadius: 10,
                border: "1px solid #374151",
                background: "#020617",
                color: "white",
                fontSize: 14,
                resize: "vertical",
              }}
              placeholder={
                "Ex : ancien footballeur, quelques années de muscu, douleur genou droit, opération épaule…"
              }
            />
          </div>

          {message && (
            <p
              style={{
                marginTop: 4,
                marginBottom: 8,
                fontSize: 13,
                color: message.includes("Erreur")
                  ? "salmon"
                  : "#4ade80",
              }}
            >
              {message}
            </p>
          )}

          <button
            type="submit"
            disabled={saving}
            className="btn btn-primary"
          >
            {saving ? "Enregistrement…" : "Enregistrer le questionnaire"}
          </button>
        </form>
      </section>
    </main>
  );
}