// src/pages/ClientProgram.jsx
import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { db } from "../firebase";
import ProgramLibrary from "../components/ProgramLibrary";
import { doc, getDoc, updateDoc, serverTimestamp } from "firebase/firestore";

const PROGRAM_TEMPLATES = [
  {
    id: "none",
    label: "— Aucun modèle (personnalisé)",
    text: "",
  },
  {
    id: "beginner_3x",
    label: "Débutant – 3 séances / semaine",
    text: `Semaine 1 :
- Séance 1 (Full body léger)
  - Squat poids du corps 3×12
  - Pompes inclinées 3×10
  - Rowing élastique 3×12
  - Gainage 3×20–30 sec

- Séance 2 (Cardio)
  - Marche rapide ou vélo 30–40 min
  - Étirements 5–10 min

- Séance 3 (Full body)
  - Fentes avant 3×10 / jambe
  - Développé haltères 3×10
  - Hip thrust 3×12
  - Planche latérale 3×20 sec / côté

Semaine 2 :
- Même structure, augmenter légèrement les répétitions ou le temps de cardio.`,
  },
  {
    id: "hyrox_inter",
    label: "Hyrox – Intermédiaire (3–4 séances)",
    text: `Semaine 1 :
- Séance 1 – Force bas du corps
  - Back squat 4×6–8
  - Fentes marchées 3×10 / jambe
  - Soulevé de terre jambes tendues 3×10
  - Gainage dynamique 3×30 sec

- Séance 2 – Cardio Hyrox
  - 5× (500 m run + 250 m row) – récupération 2 min

- Séance 3 – Haut du corps
  - Développé couché 4×6–8
  - Tractions ou tirage horizontal 4×8–10
  - Développé militaire 3×8–10
  - Core (planche, rotation) 3×30 sec

Semaine 2 :
- Reprendre la même base en augmentant légèrement le volume ou l'intensité.`,
  },
  {
    id: "strength_4x",
    label: "Prise de muscle – Full body / split",
    text: `Semaine type :
- Jour 1 – Full body lourd
- Jour 2 – Repos ou cardio léger
- Jour 3 – Haut du corps
- Jour 4 – Bas du corps
- Jour 5 – Full body léger / pump
- Week-end – Repos actif

Détails à adapter selon le niveau, le matériel et l'objectif précis du client.`,
  },
];

export function ClientProgram({ coach }) {
  const { clientId } = useParams();

  const [loading, setLoading] = useState(true);
  const [client, setClient] = useState(null);
  const [programText, setProgramText] = useState("");
  const [programLevel, setProgramLevel] = useState("");
  const [templateId, setTemplateId] = useState("none");
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);
  const [saveError, setSaveError] = useState("");
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    const loadClient = async () => {
      try {
        const ref = doc(db, "users", clientId);
        const snap = await getDoc(ref);

        if (!snap.exists()) {
          setError("Client introuvable.");
          setLoading(false);
          return;
        }

        const data = snap.data();
        setClient({ id: snap.id, ...data });
        setProgramText(data.programNote || "");
        setProgramLevel(data.programLevel || "");
      } catch (err) {
        console.error(err);
        setError("Erreur lors du chargement du client.");
      } finally {
        setLoading(false);
      }
    };

    loadClient();
  }, [clientId]);

  const handleApplyTemplate = (id) => {
    setTemplateId(id);
    const tpl = PROGRAM_TEMPLATES.find((t) => t.id === id);
    if (!tpl) return;
    if (!tpl.text) return;

    // Remplace le texte actuel par le modèle choisi
    if (programText.trim() && programText !== tpl.text && !window.confirm("Remplacer le texte de l’éditeur ?")) return;
    setProgramText(tpl.text);
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setSaveError("");
    setSaved(false);
    if (!programText.trim() || new TextEncoder().encode(programText).length > 500000) {
      setSaveError("Le programme doit être non vide et inférieur à 500 Ko."); return;
    }
    setSaving(true);

    try {
      const ref = doc(db, "users", clientId);
      await updateDoc(ref, {
        programNote: programText,
        programLevel: programLevel || null,
        programUpdatedAt: serverTimestamp(),
      });

      setSaved(true);
    } catch (err) {
      console.error(err);
      setSaveError("Impossible d’enregistrer le programme. Le texte reste dans l’éditeur.");
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return <div style={{ padding: "40px" }}>Chargement…</div>;
  }

  if (error) {
    return (
      <div style={{ padding: "40px" }}>
        <p style={{ color: "red" }}>{error}</p>
        <Link to="/admin">⬅ Retour au tableau de bord coach</Link>
      </div>
    );
  }

  const lastUpdate =
    client?.programUpdatedAt?.toDate &&
    client.programUpdatedAt.toDate().toLocaleString();

  return (
    <div
      style={{
        padding: "24px 12px",
        maxWidth: "900px",
        margin: "0 auto",
      }}
    >
      <div
        style={{
          marginBottom: "24px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "baseline",
          gap: 16,
          flexWrap: "wrap",
        }}
      >
        <div>
          <h1 style={{ marginBottom: 8 }}>Programme du client</h1>

          <p style={{ opacity: 0.8, margin: 0 }}>
            <strong>Email :</strong> {client.email}
            {" · "}
            <strong>Rôle :</strong> {client.role || "client"}
          </p>

          {(client.goal || client.level) && (
            <p
              style={{
                marginTop: 4,
                marginBottom: 0,
                fontSize: 13,
                opacity: 0.8,
              }}
            >
              {client.goal && (
                <>
                  Objectif : <strong>{client.goal}</strong>{" "}
                </>
              )}
              {client.level && (
                <>
                  • Niveau : <strong>{client.level}</strong>
                </>
              )}
            </p>
          )}

          {lastUpdate && (
            <p
              style={{
                fontSize: 13,
                opacity: 0.7,
                marginTop: 4,
              }}
            >
              Dernière mise à jour du programme : {lastUpdate}
            </p>
          )}
        </div>

        <Link to="/admin" style={{ fontSize: 14 }}>
          ⬅ Retour au tableau de bord
        </Link>
      </div>

      <ProgramLibrary key={coach.uid} coachId={coach.uid} text={programText} level={programLevel} onApply={(text,level)=>{setProgramText(text);setProgramLevel(level||"");setSaved(false);}} />
      <form
        onSubmit={handleSave}
        style={{
          background: "#111827",
          borderRadius: 12,
          padding: 24,
          border: "1px solid #1f2937",
          boxShadow: "0 10px 30px rgba(0,0,0,0.3)",
        }}
      >
        {/* Niveau du programme */}
        <div style={{ marginBottom: 16 }}>
          <label
            style={{
              display: "block",
              marginBottom: 4,
              fontWeight: 600,
              fontSize: 14,
            }}
          >
            Niveau du programme
          </label>
          <select
            value={programLevel}
            onChange={(e) => setProgramLevel(e.target.value)}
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
            <option value="">Non précisé</option>
            <option value="Débutant">Débutant</option>
            <option value="Intermédiaire">Intermédiaire</option>
            <option value="Avancé">Avancé</option>
          </select>
        </div>

        {/* Modèles de programme */}
        <div style={{ marginBottom: 16 }}>
          <label
            style={{
              display: "block",
              marginBottom: 4,
              fontWeight: 600,
              fontSize: 14,
            }}
          >
            Modèle de programme (optionnel)
          </label>
          <select
            value={templateId}
            onChange={(e) => handleApplyTemplate(e.target.value)}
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
            {PROGRAM_TEMPLATES.map((tpl) => (
              <option key={tpl.id} value={tpl.id}>
                {tpl.label}
              </option>
            ))}
          </select>
          <p
            style={{
              marginTop: 4,
              fontSize: 12,
              color: "var(--text-muted)",
            }}
          >
            Choisir un modèle remplit la zone de texte ci-dessous, que tu peux
            ensuite adapter pour ce client.
          </p>
        </div>

        {/* Zone de texte du programme */}
        <label
          style={{
            display: "block",
            marginBottom: 8,
            fontWeight: 600,
          }}
        >
          Programme (texte libre)
        </label>
        <textarea
          value={programText}
          onChange={(e) => {setProgramText(e.target.value);setSaved(false);}}
          rows={12}
          style={{
            width: "100%",
            padding: 12,
            borderRadius: 8,
            border: "1px solid #374151",
            background: "#020617",
            color: "white",
            fontFamily: "system-ui, -apple-system, BlinkMacSystemFont",
            fontSize: 14,
            whiteSpace: "pre-wrap",
          }}
          placeholder={"Semaine 1 : …\nSemaine 2 : …\nSemaine 3 : …"}
        />

        {saveError && <p role="alert" style={{ color: "salmon" }}>{saveError}</p>}
        {saved && <p role="status" style={{color:"#4ade80"}}>Programme enregistré pour ce client.</p>}

        <div
          style={{
            marginTop: 16,
            display: "flex",
            justifyContent: "flex-end",
            gap: 12,
          }}
        >
          <Link
            to="/admin"
            style={{
              padding: "8px 16px",
              borderRadius: 999,
              border: "1px solid #4b5563",
              textDecoration: "none",
              fontSize: 14,
            }}
          >
            Annuler
          </Link>

          <button
            type="submit"
            disabled={saving}
            style={{
              padding: "8px 18px",
              borderRadius: 999,
              border: "none",
              background:
                "linear-gradient(90deg, #22c55e, #16a34a)",
              color: "white",
              fontWeight: 600,
              fontSize: 14,
              cursor: saving ? "default" : "pointer",
              opacity: saving ? 0.7 : 1,
            }}
          >
            {saving ? "Enregistrement…" : "Enregistrer le programme"}
          </button>
        </div>
      </form>
    </div>
  );
}