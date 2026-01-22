// src/pages/Dashboard.jsx
import React from "react";
import { Link } from "react-router-dom";

function ClientDashboard({ user, userData }) {
  const hasProgram = !!userData.programNote;

  const lastUpdate =
    userData.programUpdatedAt?.toDate &&
    userData.programUpdatedAt.toDate().toLocaleString();

  return (
    <div
      style={{
        padding: "40px 24px",
        maxWidth: "1000px",
        margin: "0 auto",
      }}
    >
      <h1 style={{ marginBottom: 8 }}>Bienvenue sur ton espace</h1>
      <p style={{ marginTop: 0, color: "var(--text-muted)" }}>
        Email : <strong>{user?.email}</strong>
        {userData.goal && (
          <>
            {" · "}Objectif : <strong>{userData.goal}</strong>
          </>
        )}
      </p>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
          gap: 18,
          marginTop: 24,
        }}
      >
        {/* Carte Programme */}
        <div className="card">
          <h2 style={{ marginTop: 0, marginBottom: 8, fontSize: 18 }}>
            Ton programme
          </h2>
          {hasProgram ? (
            <>
              <p
                style={{
                  marginTop: 0,
                  marginBottom: 4,
                  color: "var(--text-muted)",
                }}
              >
                Tu as un programme en cours dans ton espace.
              </p>
              {lastUpdate && (
                <p
                  style={{
                    marginTop: 0,
                    marginBottom: 10,
                    fontSize: 13,
                    color: "var(--text-muted)",
                  }}
                >
                  Mis à jour le : {lastUpdate}
                </p>
              )}
              <Link to="/programs" className="btn btn-primary">
                Voir mon programme
              </Link>
            </>
          ) : (
            <>
              <p
                style={{
                  marginTop: 0,
                  marginBottom: 10,
                  color: "var(--text-muted)",
                }}
              >
                Ton coach n’a pas encore publié de programme sur ton compte.
              </p>
              <p
                style={{
                  marginTop: 0,
                  fontSize: 13,
                  color: "var(--text-muted)",
                }}
              >
                Tu peux vérifier dans quelques heures ou contacter ton coach.
              </p>
              <Link to="/contact" className="btn btn-ghost">
                Contacter mon coach
              </Link>
            </>
          )}
        </div>

        {/* Carte Objectif */}
        <div className="card">
          <h2 style={{ marginTop: 0, marginBottom: 8, fontSize: 18 }}>
            Ton objectif
          </h2>
          <p
            style={{
              marginTop: 0,
              marginBottom: 10,
              color: "var(--text-muted)",
            }}
          >
            {userData.goal
              ? `Objectif actuel : ${userData.goal}.`
              : "Tu n’as pas encore défini d’objectif précis avec ton coach."}
          </p>
          <p
            style={{
              marginTop: 0,
              fontSize: 13,
              color: "var(--text-muted)",
            }}
          >
            Discute avec ton coach pour ajuster ton objectif (Hyrox, perte de
            poids, prise de muscle…).
          </p>
          <Link to="/contact" className="btn btn-ghost">
            Envoyer un message
          </Link>
        </div>

        {/* Carte Suivi */}
        <div className="card">
          <h2 style={{ marginTop: 0, marginBottom: 8, fontSize: 18 }}>
            Suivi & prochaines étapes
          </h2>
          <ul
            style={{
              margin: 0,
              paddingLeft: 18,
              color: "var(--text-muted)",
              fontSize: 14,
            }}
          >
            <li>Consulte ton programme et planifie tes séances.</li>
            <li>Essaie de réaliser 3 à 4 séances par semaine.</li>
            <li>Note tes sensations et tes questions pour ton coach.</li>
          </ul>
          <div style={{ marginTop: 12, display: "flex", gap: 8 }}>
            <Link to="/programs" className="btn btn-primary">
              Voir mon programme
            </Link>
            <Link to="/exercises" className="btn btn-ghost">
              Voir les exercices
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

function CoachDashboard({ user, userData }) {
  return (
    <div
      style={{
        padding: "40px 24px",
        maxWidth: "1000px",
        margin: "0 auto",
      }}
    >
      <h1 style={{ marginBottom: 8 }}>Espace coach</h1>
      <p style={{ marginTop: 0, color: "var(--text-muted)" }}>
        Connecté en tant que <strong>{user?.email}</strong> (rôle : coach)
      </p>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
          gap: 18,
          marginTop: 24,
        }}
      >
        <div className="card">
          <h2 style={{ marginTop: 0, marginBottom: 8, fontSize: 18 }}>
            Gérer les programmes
          </h2>
          <p
            style={{
              marginTop: 0,
              marginBottom: 10,
              color: "var(--text-muted)",
            }}
          >
            Accède à la liste de tous tes clients, vois qui a un programme à
            jour et mets à jour facilement.
          </p>
          <Link to="/admin" className="btn btn-primary">
            Ouvrir le tableau de bord coach
          </Link>
        </div>

        <div className="card">
          <h2 style={{ marginTop: 0, marginBottom: 8, fontSize: 18 }}>
            Suivi des objectifs
          </h2>
          <p
            style={{
              marginTop: 0,
              marginBottom: 10,
              color: "var(--text-muted)",
            }}
          >
            Utilise les champs “Objectif” et “Programme” pour suivre chaque
            profil (Hyrox, remise en forme, prise de masse…).
          </p>
          <p
            style={{
              marginTop: 0,
              fontSize: 13,
              color: "var(--text-muted)",
            }}
          >
            Tu peux mettre à jour les objectifs directement dans Firestore au
            début, puis on pourra créer un formulaire dédié.
          </p>
        </div>

        <div className="card">
          <h2 style={{ marginTop: 0, marginBottom: 8, fontSize: 18 }}>
            Communication
          </h2>
          <p
            style={{
              marginTop: 0,
              marginBottom: 10,
              color: "var(--text-muted)",
            }}
          >
            Encourage tes clients à t’écrire dès qu’ils ont une question ou un
            doute sur leur programme.
          </p>
          <div style={{ marginTop: 8 }}>
            <Link to="/contact" className="btn btn-ghost">
              Page de contact
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Dashboard({ lang, user, userData }) {
  if (!userData) {
    return <div style={{ padding: "40px" }}>Chargement…</div>;
  }

  if (userData.role === "coach") {
    return <CoachDashboard user={user} userData={userData} />;
  }

  return <ClientDashboard user={user} userData={userData} />;
}