// src/pages/Pricing.jsx
import React from "react";
import { Link } from "react-router-dom";

const plans = [
  {
    name: "Essentiel",
    price: "39€ / mois",
    highlight: false,
    description: "Pour démarrer avec un suivi simple et efficace.",
    features: [
      "Programme d'entraînement personnalisé",
      "Mise à jour mensuelle du programme",
      "Accès à la bibliothèque d'exercices",
      "Support par message 1x / semaine",
    ],
  },
  {
    name: "Performance",
    price: "69€ / mois",
    highlight: true,
    description: "Pour progresser plus vite avec un suivi rapproché.",
    features: [
      "Programme mis à jour toutes les 2 semaines",
      "Suivi Hyrox / objectif spécifique",
      "Support par message illimité (réponse sous 24–48h)",
      "Ajustement du volume d'entraînement selon ta fatigue",
    ],
  },
  {
    name: "Elite",
    price: "99€ / mois",
    highlight: false,
    description: "Pour un coaching premium très personnalisé.",
    features: [
      "Mise à jour hebdomadaire du programme",
      "Suivi très précis des performances",
      "Priorité sur les réponses & ajustements",
      "Idéal pour préparation d’évènement ou compétition",
    ],
  },
];

export default function Pricing({ lang }) {
  return (
    <main
      style={{
        padding: "40px 24px 60px",
        maxWidth: "1100px",
        margin: "0 auto",
      }}
    >
      <section style={{ textAlign: "center", marginBottom: 32 }}>
        <h1 style={{ marginBottom: 8 }}>Offres SyCoaching</h1>
        <p
          style={{
            margin: 0,
            color: "var(--text-muted)",
            maxWidth: 600,
            marginInline: "auto",
          }}
        >
          Choisis l’offre qui correspond le mieux à ton objectif et à ton
          niveau d’accompagnement souhaité. Tu peux changer de formule avec ton
          coach à tout moment.
        </p>
      </section>

      <section
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
          gap: 20,
        }}
      >
        {plans.map((plan) => (
          <div
            key={plan.name}
            className="card"
            style={{
              position: "relative",
              border:
                plan.highlight && "1px solid rgba(34,197,94,0.6)",
              boxShadow:
                plan.highlight &&
                "0 18px 45px rgba(34,197,94,0.35)",
              transform: plan.highlight ? "translateY(-4px)" : "none",
            }}
          >
            {plan.highlight && (
              <div
                style={{
                  position: "absolute",
                  top: -12,
                  right: 18,
                  padding: "3px 10px",
                  borderRadius: 999,
                  background: "var(--accent-soft)",
                  fontSize: 11,
                  letterSpacing: 0.04,
                }}
              >
                Recommandé
              </div>
            )}

            <h2 style={{ marginTop: 0, marginBottom: 6, fontSize: 20 }}>
              {plan.name}
            </h2>
            <p
              style={{
                marginTop: 0,
                marginBottom: 6,
                fontSize: 20,
                fontWeight: 600,
              }}
            >
              {plan.price}
            </p>
            <p
              style={{
                marginTop: 0,
                marginBottom: 14,
                color: "var(--text-muted)",
                fontSize: 14,
              }}
            >
              {plan.description}
            </p>

            <ul
              style={{
                listStyle: "none",
                padding: 0,
                margin: 0,
                display: "grid",
                gap: 6,
                fontSize: 14,
                color: "var(--text-muted)",
              }}
            >
              {plan.features.map((feat) => (
                <li key={feat} style={{ display: "flex", gap: 6 }}>
                  <span>✔️</span>
                  <span>{feat}</span>
                </li>
              ))}
            </ul>

            <div style={{ marginTop: 18 }}>
              <Link to="/auth" className="btn btn-primary">
                Choisir cette offre
              </Link>
            </div>
          </div>
        ))}
      </section>

      <section
        style={{
          marginTop: 32,
          fontSize: 13,
          color: "var(--text-muted)",
          textAlign: "center",
        }}
      >
        <p>
          Le paiement et les modalités concrètes (mensuel, engagement, etc.)
          peuvent être validés directement avec ton coach.
        </p>
      </section>
    </main>
  );
}