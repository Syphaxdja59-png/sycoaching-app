// src/pages/Home.jsx
import React from "react";
import { Link } from "react-router-dom";

export default function Home({ lang }) {
  return (
    <main className="page">
      {/* HERO */}
      <section className="hero-grid">
        <div>
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 8,
              padding: "4px 10px",
              borderRadius: 999,
              background: "var(--accent-soft)",
              fontSize: 12,
              marginBottom: 12,
            }}
          >
            <span>⚡</span>
            <span>Coaching en ligne SyCoaching</span>
          </div>
          <h1
            style={{
              fontSize: 32,
              lineHeight: 1.2,
              margin: "0 0 12px",
            }}
          >
            Programme sportif personnalisé,
            <br />
            pour progresser chaque semaine.
          </h1>
          <p
            style={{
              margin: 0,
              color: "var(--text-muted)",
              maxWidth: 520,
            }}
          >
            Accède à ton espace en ligne avec un programme adapté à ton niveau,
            mis à jour par ton coach. Hyrox, remise en forme, prise de muscle :
            tu n’es plus seul pour t’entraîner.
          </p>

          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: 12,
              marginTop: 24,
            }}
          >
            <Link to="/auth" className="btn btn-primary">
              Commencer maintenant
            </Link>
            <Link to="/pricing" className="btn btn-ghost">
              Voir les offres
            </Link>
          </div>

          <p
            style={{
              marginTop: 12,
              fontSize: 12,
              color: "var(--text-muted)",
            }}
          >
            ✦ Accès à ton programme 24/7 · Suivi personnalisé ·
            Adapté à ton objectif
          </p>
        </div>

        <div
          className="card"
          style={{
            background:
              "radial-gradient(circle at top, rgba(34,197,94,0.12), transparent 55%)",
            borderRadius: 24,
          }}
        >
          <h2 style={{ marginTop: 0, marginBottom: 12, fontSize: 18 }}>
            Ce que tu retrouves dans ton espace
          </h2>
          <ul
            style={{
              listStyle: "none",
              padding: 0,
              margin: 0,
              display: "grid",
              gap: 10,
              fontSize: 14,
            }}
          >
            <li>✅ Programme d’entraînement personnalisé</li>
            <li>✅ Mise à jour du programme par ton coach</li>
            <li>✅ Accès aux exercices & consignes</li>
            <li>✅ Suivi direct avec ton coach</li>
          </ul>
        </div>
      </section>

      {/* POUR QUI ? */}
      <section className="section">
        <h2 style={{ marginBottom: 16, fontSize: 22 }}>Pour qui ?</h2>
        <p
          style={{
            marginTop: 0,
            marginBottom: 20,
            color: "var(--text-muted)",
          }}
        >
          SyCoaching s’adresse aux sportifs débutants comme confirmés, avec des
          programmes adaptés à ton objectif.
        </p>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(230px, 1fr))",
            gap: 18,
          }}
        >
          <div className="card">
            <p style={{ fontSize: 28, margin: 0 }}>🏃‍♂️</p>
            <h3 style={{ marginTop: 8, marginBottom: 4, fontSize: 18 }}>
              Préparation Hyrox
            </h3>
            <p style={{ margin: 0, fontSize: 14, color: "var(--text-muted)" }}>
              Travaille ton cardio, ta force et ton endurance pour performer sur
              les courses type Hyrox ou KOH LANTA style.
            </p>
          </div>

          <div className="card">
            <p style={{ fontSize: 28, margin: 0 }}>⚖️</p>
            <h3 style={{ marginTop: 8, marginBottom: 4, fontSize: 18 }}>
              Remise en forme & perte de poids
            </h3>
            <p style={{ margin: 0, fontSize: 14, color: "var(--text-muted)" }}>
              Des séances progressives pour bouger plus, reprendre confiance et
              retrouver la forme sans te blesser.
            </p>
          </div>

          <div className="card">
            <p style={{ fontSize: 28, margin: 0 }}>💪</p>
            <h3 style={{ marginTop: 8, marginBottom: 4, fontSize: 18 }}>
              Prise de muscle & renforcement
            </h3>
            <p style={{ margin: 0, fontSize: 14, color: "var(--text-muted)" }}>
              Plan structuré pour développer ta masse musculaire, ta force et ta
              posture, en salle ou à la maison.
            </p>
          </div>
        </div>
      </section>

      {/* COMMENT ÇA MARCHE ? */}
      <section className="section">
        <h2 style={{ marginBottom: 16, fontSize: 22 }}>Comment ça marche ?</h2>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
            gap: 18,
          }}
        >
          {[
            {
              step: 1,
              title: "Crée ton compte",
              text: "Inscris-toi en quelques clics et complète ton profil.",
            },
            {
              step: 2,
              title: "Ton coach prépare ton programme",
              text: "Tu reçois un programme adapté à ton niveau et à ton objectif.",
            },
            {
              step: 3,
              title: "Tu suis ton plan dans l'app",
              text: "Consulte ton programme, suis tes séances et reste en contact avec ton coach.",
            },
          ].map((item) => (
            <div
              key={item.step}
              className="card"
              style={{ position: "relative", paddingTop: 20 }}
            >
              <div
                style={{
                  position: "absolute",
                  top: -12,
                  left: 18,
                  padding: "3px 10px",
                  borderRadius: 999,
                  background: "var(--accent-soft)",
                  fontSize: 12,
                }}
              >
                Étape {item.step}
              </div>
              <h3 style={{ marginTop: 8, marginBottom: 6, fontSize: 18 }}>
                {item.title}
              </h3>
              <p
                style={{
                  margin: 0,
                  fontSize: 14,
                  color: "var(--text-muted)",
                }}
              >
                {item.text}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* À PROPOS DU COACH */}
      <section className="section">
        <h2 style={{ marginBottom: 16, fontSize: 22 }}>À propos du coach</h2>

        <div
          className="card"
          style={{
            display: "grid",
            gridTemplateColumns: "minmax(0, 1.3fr) minmax(0, 1fr)",
            gap: 20,
            alignItems: "center",
          }}
        >
          <div>
            <h3 style={{ marginTop: 0, marginBottom: 6 }}>
              Syphax DJAROUN – Coach sportif diplômé
            </h3>
            <p
              style={{
                marginTop: 0,
                marginBottom: 8,
                fontSize: 14,
                color: "var(--text-muted)",
              }}
            >
              Diplômé BPJEPS Activités de la Forme et coach au sein de L’Orange
              Bleue, je t’accompagne dans tes objectifs Hyrox, remise en forme
              et performance. Expérience en animation, encadrement de groupes et
              organisation d’évènements comme “KOH HYROX LANTA”.
            </p>
            <p
              style={{
                marginTop: 0,
                fontSize: 14,
                color: "var(--text-muted)",
              }}
            >
              Mon objectif : te proposer un suivi sérieux, humain et motivant,
              accessible depuis ton espace en ligne SyCoaching.
            </p>
          </div>

          <div
            style={{
              justifySelf: "center",
              textAlign: "center",
              padding: 16,
              borderRadius: 16,
              border: "1px dashed var(--border-subtle)",
              background: "rgba(15,23,42,0.5)",
            }}
          >
            <p style={{ fontSize: 32, margin: 0 }}>🏋️‍♂️</p>
            <p
              style={{
                marginTop: 8,
                marginBottom: 4,
                fontWeight: 600,
              }}
            >
              Prêt à commencer ?
            </p>
            <p
              style={{
                margin: 0,
                fontSize: 13,
                color: "var(--text-muted)",
              }}
            >
              Crée ton compte et reçois ton premier programme.
            </p>
            <div style={{ marginTop: 12 }}>
              <Link to="/auth" className="btn btn-primary">
                Créer mon compte
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}