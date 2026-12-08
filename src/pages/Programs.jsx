// src/pages/Programs.jsx
import React, { useEffect, useState } from "react";

function formatProgram(programNote) {
  if (!programNote) return null;

  const lines = programNote.split("\n");

  const sections = [];
  let currentSection = { title: "Programme", lines: [] };

  const weekRegex = /^Semaine\s+\d+\s*:?/i;

  lines.forEach((rawLine) => {
    const line = rawLine.trimEnd();

    if (weekRegex.test(line)) {
      if (currentSection.lines.length > 0 || currentSection.title !== "Programme") {
        sections.push(currentSection);
      }
      currentSection = {
        title: line.replace(/:$/, ""),
        lines: [],
      };
    } else {
      currentSection.lines.push(line);
    }
  });

  if (currentSection.lines.length > 0 || sections.length === 0) {
    sections.push(currentSection);
  }

  return sections;
}

function ClientProgramsView({ userData }) {
  const [selected, setSelected] = useState("all");
  useEffect(() => setSelected("all"), [userData?.programNote]);
  if (!userData || !userData.programNote) {
    return (
      <div style={{ padding: "40px" }}>
        <h1>Pas encore de programme</h1>
        <p>Ton coach n’a pas encore publié de programme sur ton compte.</p>
      </div>
    );
  }

  const lastUpdate =
    userData.programUpdatedAt?.toDate &&
    userData.programUpdatedAt.toDate().toLocaleString();

  const sections = formatProgram(userData.programNote);

  return (
    <div
      style={{
        padding: "24px 12px",
        maxWidth: "900px",
        margin: "0 auto",
      }}
    >
      <h1>Ton programme</h1>
      <p style={{ fontSize: 14, marginTop: 4 }}>
        {userData.goal && (
          <>
            Objectif : <strong>{userData.goal}</strong>{" "}
          </>
        )}
        {userData.programLevel && (
          <>
            • Niveau : <strong>{userData.programLevel}</strong>
          </>
        )}
      </p>
      {lastUpdate && (
        <p style={{ fontSize: 13, opacity: 0.7 }}>
          Programme mis à jour le : {lastUpdate}
        </p>
      )}

      {sections.length > 1 && <label style={{display:"grid",gap:6,marginTop:16}}>
        Afficher une semaine
        <select value={selected} onChange={e=>setSelected(e.target.value)} style={{padding:10,borderRadius:8}}>
          <option value="all">Programme complet</option>
          {sections.map((s,i)=><option key={i} value={String(i)}>{s.title}</option>)}
        </select>
      </label>}
      <div
        style={{
          marginTop: 16,
          borderRadius: 12,
          border: "1px solid #1f2937",
          background: "#020617",
          padding: 24,
        }}
      >
        {sections.map((section, idx) => (selected === "all" || selected === String(idx)) && (
          <div key={idx} style={{ marginBottom: 24 }}>
            {!(sections.length === 1 && section.title === "Programme") && (
              <h2
                style={{
                  marginTop: 0,
                  marginBottom: 8,
                  fontSize: 18,
                }}
              >
                {section.title}
              </h2>
            )}

            <div
              style={{
                whiteSpace: "pre-wrap",
                overflowWrap: "anywhere",
                lineHeight: 1.65,
                fontSize: 14,
                opacity: 0.9,
              }}
            >
              {section.lines.join("\n") || "—"}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function CoachProgramsView() {
  return (
    <div style={{ padding: "40px", maxWidth: "800px", margin: "0 auto" }}>
      <h1>Vue coach</h1>
      <p>
        Tu es connecté en tant que <strong>coach</strong>. Pour gérer les
        programmes de tes clients, passe par l’onglet <strong>Admin</strong>{" "}
        puis clique sur un client pour éditer son programme.
      </p>
      <p style={{ marginTop: 8, fontSize: 14, opacity: 0.8 }}>
        Astuce : écris les programmes avec des titres du type{" "}
        <code>Semaine 1 :</code>, <code>Semaine 2 :</code>, etc. Ils seront
        automatiquement mis en forme côté client.
      </p>
    </div>
  );
}

export default function Programs({ lang, user, userData }) {
  if (!userData) {
    return <div style={{ padding: "40px" }}>Chargement…</div>;
  }

  if (userData.role === "coach") {
    return <CoachProgramsView />;
  }

  return <ClientProgramsView userData={userData} />;
}