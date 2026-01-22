// src/pages/Exercises.jsx
import React, { useState } from "react";

const EXERCISES = [
  // --- BAS DU CORPS / FORCE ---
  {
    id: "back_squat",
    name: "Back Squat",
    muscles: "Quadriceps, fessiers, ischios-jambiers, gainage",
    level: "Intermédiaire",
    equipment: "Barre + rack ou haltères",
    videoUrl: "https://www.youtube.com/embed/YaXPRqUwItQ",
    description:
      "Pieds largeur d'épaules, barre sur le haut du dos. Descends en gardant le dos gainé, cuisses au moins parallèles au sol, puis remonte en poussant dans les talons.",
    tips: [
      "Garde le regard vers l'avant, poitrine sortie.",
      "Genoux dans l'axe des pieds.",
    ],
  },
  {
    id: "front_squat",
    name: "Front Squat",
    muscles: "Quadriceps, fessiers, gainage",
    level: "Intermédiaire",
    equipment: "Barre ou haltères",
    videoUrl: "https://www.youtube.com/embed/uYumuL_G_V0",
    description:
      "Barre posée sur l'avant des épaules, coudes hauts. Descends en squat en gardant le buste vertical, puis remonte en poussant dans les talons.",
    tips: [
      "Garde les coudes hauts pour que la barre ne roule pas.",
      "Pense à pousser les genoux vers l'extérieur.",
    ],
  },
  {
    id: "goblet_squat",
    name: "Goblet Squat",
    muscles: "Quadriceps, fessiers, gainage",
    level: "Débutant / Intermédiaire",
    equipment: "Kettlebell ou haltère",
    videoUrl: "https://www.youtube.com/embed/6xwS5W8cHk4",
    description:
      "Tiens une kettlebell contre la poitrine, descends en squat en gardant le buste droit puis remonte en poussant dans les talons.",
    tips: [
      "Idéal pour apprendre la bonne trajectoire de squat.",
      "Garde les coudes proches du corps.",
    ],
  },
  {
    id: "lunge",
    name: "Fentes avant",
    muscles: "Quadriceps, fessiers, ischios-jambiers",
    level: "Débutant / Intermédiaire",
    equipment: "Poids du corps ou haltères",
    videoUrl: "https://www.youtube.com/embed/QOVaHwm-Q6U",
    description:
      "Depuis la station debout, fais un grand pas en avant et descends jusqu'à ce que le genou arrière s'approche du sol. Pousse dans le pied avant pour revenir.",
    tips: [
      "Buste droit, regard devant.",
      "Le genou avant reste au-dessus du pied.",
    ],
  },
  {
    id: "rev_lunge",
    name: "Fentes arrière",
    muscles: "Quadriceps, fessiers, ischios-jambiers",
    level: "Débutant / Intermédiaire",
    equipment: "Poids du corps ou haltères",
    videoUrl: "",
    description:
      "Même principe que les fentes, mais tu recules le pied au lieu d’avancer. Plus doux pour les genoux.",
    tips: [
      "Garde le buste légèrement incliné vers l'avant.",
      "Reviens fort dans le talon de la jambe avant.",
    ],
  },
  {
    id: "bulgarian_split_squat",
    name: "Bulgarian Split Squat",
    muscles: "Quadriceps, fessiers, ischios-jambiers",
    level: "Intermédiaire",
    equipment: "Banc + haltères (optionnel)",
    videoUrl: "https://www.youtube.com/embed/2C-uNgKwPLE",
    description:
      "Pied arrière surélevé sur un banc, pied avant bien ancré. Descends verticalement en fléchissant la jambe avant, puis remonte en poussant dans le talon.",
    tips: [
      "Buste légèrement penché vers l'avant.",
      "Ne rapproche pas trop le pied avant du banc.",
    ],
  },
  {
    id: "stepup",
    name: "Montées sur box (Step-up)",
    muscles: "Quadriceps, fessiers, mollets",
    level: "Débutant / Intermédiaire",
    equipment: "Box ou banc, haltères (optionnel)",
    videoUrl: "https://www.youtube.com/embed/5qHOrlLzJtg",
    description:
      "Monte sur la box avec un pied, pousse fort dans le talon pour monter tout le corps, puis redescends contrôlé et change de jambe.",
    tips: [
      "Garde le genou dans l'axe du pied.",
      "Hauteur de box adaptée à ta mobilité.",
    ],
  },
  {
    id: "box_jump",
    name: "Box Jump",
    muscles: "Quadriceps, fessiers, mollets, cardio",
    level: "Intermédiaire",
    equipment: "Box ou caisse stable",
    videoUrl: "https://www.youtube.com/embed/52r_Ul5k03g",
    description:
      "Fléchis les genoux, balance les bras et saute sur la box en atterrissant souplement, puis redescends prudemment.",
    tips: [
      "Atterris sur la box avec les genoux fléchis.",
      "Commence par une box basse.",
    ],
  },
  {
    id: "hip_thrust",
    name: "Hip Thrust",
    muscles: "Fessiers, ischios-jambiers, bas du dos",
    level: "Débutant / Intermédiaire",
    equipment: "Banc + barre ou haltères",
    videoUrl: "https://www.youtube.com/embed/LM8XHLYJoYs",
    description:
      "Dos appuyé sur un banc, pieds à plat. Pousse dans les talons pour monter les hanches jusqu'à aligner épaules–bassin–genoux, en contractant les fessiers.",
    tips: [
      "Mentons légèrement rentré.",
      "Contrôle la descente, ne laisse pas tomber les hanches.",
    ],
  },
  {
    id: "glute_bridge",
    name: "Glute Bridge",
    muscles: "Fessiers, ischios-jambiers",
    level: "Débutant",
    equipment: "Poids du corps ou charge sur le bassin",
    videoUrl: "",
    description:
      "Allongé sur le dos, pieds à plat. Pousse dans les talons pour monter le bassin, contracte les fessiers puis redescends contrôlé.",
    tips: [
      "Ne creuse pas exagérément le bas du dos.",
      "Garde les genoux à largeur de hanches.",
    ],
  },
  {
    id: "deadlift",
    name: "Soulevé de terre",
    muscles: "Ischios-jambiers, fessiers, dos, avant-bras",
    level: "Intermédiaire / Avancé",
    equipment: "Barre ou haltères",
    videoUrl: "https://www.youtube.com/embed/op9kVnSso6Q",
    description:
      "Pieds sous la barre, dos gainé. Pousse dans les jambes pour décoller la barre, garde-la proche du corps. Reviens en position debout sans cambrer.",
    tips: [
      "Dos neutre, pas arrondi.",
      "Barre proche des tibias.",
    ],
  },
  {
    id: "romanian_deadlift",
    name: "Soulevé de terre jambes tendues (RDL)",
    muscles: "Ischios-jambiers, fessiers, bas du dos",
    level: "Intermédiaire",
    equipment: "Barre ou haltères",
    videoUrl: "https://www.youtube.com/embed/l9q2Dehg2u8",
    description:
      "Légère flexion de genoux, hanches qui reculent, descends la barre le long des cuisses en gardant le dos droit, puis remonte en contractant les fessiers.",
    tips: [
      "Pense charnière de hanches, pas squat.",
      "Ne descends pas au-delà de ta mobilité.",
    ],
  },
  {
    id: "calf_raise",
    name: "Mollets debout (Calf raise)",
    muscles: "Mollets",
    level: "Débutant / Intermédiaire",
    equipment: "Poids du corps ou charge",
    videoUrl: "",
    description:
      "Debout sur un support ou au sol, monte sur la pointe des pieds puis redescends lentement.",
    tips: [
      "Marque un temps en haut du mouvement.",
      "Amplitude complète.",
    ],
  },

  // --- HAUT DU CORPS / POUSSÉE & TIRAGE ---
  {
    id: "bench_press",
    name: "Développé couché",
    muscles: "Pectoraux, triceps, épaules",
    level: "Intermédiaire",
    equipment: "Barre ou haltères + banc",
    videoUrl: "https://www.youtube.com/embed/rT7DgCr-3pg",
    description:
      "Allongé sur un banc, pieds ancrés. Descends la barre vers la poitrine en contrôlant, puis pousse pour revenir bras presque tendus.",
    tips: [
      "Omoplates serrées sur le banc.",
      "Barre au milieu de la poitrine.",
    ],
  },
  {
    id: "incline_press",
    name: "Développé incliné haltères",
    muscles: "Haut des pectoraux, épaules, triceps",
    level: "Intermédiaire",
    equipment: "Haltères + banc incliné",
    videoUrl: "",
    description:
      "Banc incliné, haltères dans les mains. Descends les haltères vers le haut de la poitrine, puis remonte contrôlé.",
    tips: [
      "Garde les poignets solides, pas cassés.",
      "Ne descends pas trop bas si tes épaules sont sensibles.",
    ],
  },
  {
    id: "oh_press",
    name: "Développé militaire (Overhead Press)",
    muscles: "Épaules, triceps, haut du dos, gainage",
    level: "Intermédiaire",
    equipment: "Barre ou haltères",
    videoUrl: "https://www.youtube.com/embed/qEwKCR5JCog",
    description:
      "Debout, barre ou haltères au niveau des épaules. Pousse au-dessus de la tête jusqu'à blocage quasi complet, puis redescends contrôlé.",
    tips: [
      "Gaine les abdos pour ne pas cambrer.",
      "Passe la tête sous la barre en haut du mouvement.",
    ],
  },
  {
    id: "pushup",
    name: "Pompes",
    muscles: "Pectoraux, triceps, épaules, gainage",
    level: "Débutant / Intermédiaire",
    equipment: "Poids du corps",
    videoUrl: "https://www.youtube.com/embed/IODxDxX7oi4",
    description:
      "Mains légèrement plus larges que les épaules, corps gainé. Descends la poitrine vers le sol puis repousse.",
    tips: [
      "Corps en ligne droite.",
      "Option : sur les genoux ou surélevées.",
    ],
  },
  {
    id: "incline_pushup",
    name: "Pompes inclinées",
    muscles: "Pectoraux, triceps, épaules",
    level: "Débutant",
    equipment: "Banc ou support surélevé",
    videoUrl: "https://www.youtube.com/embed/THFXpUoZDVY",
    description:
      "Mains sur un support surélevé, corps en planche. Descends la poitrine vers le bord du support puis repousse.",
    tips: [
      "Plus le support est haut, plus c'est facile.",
      "Idéal pour débuter.",
    ],
  },
  {
    id: "dip",
    name: "Dips",
    muscles: "Triceps, pectoraux, épaules",
    level: "Intermédiaire",
    equipment: "Barres parallèles ou banc",
    videoUrl: "",
    description:
      "En appui sur les barres, fléchis les coudes pour descendre le buste, puis remonte en poussant.",
    tips: [
      "Garde les épaules loin des oreilles.",
      "Commence en assistance si besoin.",
    ],
  },
  {
    id: "row",
    name: "Rowing barre ou haltères",
    muscles: "Dos (grand dorsal, trapèzes), biceps, gainage",
    level: "Intermédiaire",
    equipment: "Barre ou haltères",
    videoUrl: "https://www.youtube.com/embed/vT2GjY_Umpw",
    description:
      "Buste penché, dos droit. Tire la barre ou les haltères vers le bas du ventre en resserrant les omoplates.",
    tips: [
      "Dos neutre.",
      "Tire avec le dos, pas seulement les bras.",
    ],
  },
  {
    id: "one_arm_row",
    name: "Rowing unilatéral haltère",
    muscles: "Dos, biceps, gainage",
    level: "Débutant / Intermédiaire",
    equipment: "Haltère + banc",
    videoUrl: "https://www.youtube.com/embed/GZbfZ033f74",
    description:
      "Un genou et une main sur le banc, dos droit. Tire l'haltère vers la hanche en gardant le coude proche du corps.",
    tips: [
      "Ne tourne pas le buste.",
      "Pense à tirer le coude vers le plafond.",
    ],
  },
  {
    id: "lat_pulldown",
    name: "Tirage vertical (Lat Pulldown)",
    muscles: "Grand dorsal, biceps",
    level: "Débutant / Intermédiaire",
    equipment: "Machine tirage vertical",
    videoUrl: "",
    description:
      "Assis, barre au-dessus de la tête. Tire la barre vers le haut de la poitrine, puis remonte contrôlé.",
    tips: [
      "Ne tire pas avec l'élan du buste.",
      "Pense à descendre les coudes vers le sol.",
    ],
  },
  {
    id: "pullup",
    name: "Tractions",
    muscles: "Dos, biceps, avant-bras, gainage",
    level: "Intermédiaire / Avancé",
    equipment: "Barre de traction",
    videoUrl: "https://www.youtube.com/embed/eGo4IYlbE5g",
    description:
      "Suspension à la barre, tire le corps jusqu'au menton au-dessus de la barre, puis redescends contrôlé.",
    tips: [
      "Gaine le corps, évite de te balancer.",
      "Utilise un élastique si besoin.",
    ],
  },
  {
    id: "face_pull",
    name: "Face Pull",
    muscles: "Arrière d'épaules, haut du dos",
    level: "Débutant / Intermédiaire",
    equipment: "Corde à la poulie",
    videoUrl: "",
    description:
      "Tire la corde vers le visage en gardant les coudes hauts et en serrant les omoplates.",
    tips: [
      "Contrôle le mouvement, pas de charge excessive.",
      "Idéal pour la santé des épaules.",
    ],
  },
  {
    id: "lateral_raise",
    name: "Élévations latérales",
    muscles: "Épaules (faisceau moyen)",
    level: "Débutant / Intermédiaire",
    equipment: "Haltères",
    videoUrl: "",
    description:
      "Debout, haltères sur les côtés. Monte les bras sur les côtés jusqu'à la hauteur des épaules, puis redescends.",
    tips: [
      "Légère flexion de coude.",
      "Ne balance pas le buste pour tricher.",
    ],
  },

  // --- CORE / GAINAGE ---
  {
    id: "plank",
    name: "Gainage (planche)",
    muscles: "Ceinture abdominale, gainage global",
    level: "Débutant / Intermédiaire",
    equipment: "Poids du corps",
    videoUrl: "https://www.youtube.com/embed/pSHjTRCQxIw",
    description:
      "En appui sur les avant-bras et les pointes de pieds, garde le corps aligné des épaules aux chevilles, sans cambrer ni arrondir le dos.",
    tips: [
      "Serre fessiers et abdos.",
      "Commence par 15–20 sec et augmente.",
    ],
  },
  {
    id: "side_plank",
    name: "Gainage latéral (Side Plank)",
    muscles: "Obliques, gainage",
    level: "Débutant / Intermédiaire",
    equipment: "Poids du corps",
    videoUrl: "",
    description:
      "En appui sur l'avant-bras et le côté du pied, garde le corps aligné latéralement.",
    tips: [
      "Ne laisse pas tomber le bassin.",
      "Garde la tête dans l'axe.",
    ],
  },
  {
    id: "mountain_climber",
    name: "Mountain Climbers",
    muscles: "Abdos, épaules, cardio",
    level: "Débutant / Intermédiaire",
    equipment: "Poids du corps",
    videoUrl: "https://www.youtube.com/embed/zT-9L3Nq7Z4",
    description:
      "Position de planche, amène alternativement les genoux vers la poitrine en gardant les mains sous les épaules.",
    tips: [
      "Garde les hanches dans l'axe.",
      "Va plus lentement si tu perds le gainage.",
    ],
  },
  {
    id: "situp",
    name: "Sit-ups",
    muscles: "Abdominaux",
    level: "Débutant / Intermédiaire",
    equipment: "Poids du corps",
    videoUrl: "https://www.youtube.com/embed/1fbU_MkV7NE",
    description:
      "Allongé sur le dos, genoux fléchis. Enroule la colonne pour amener le buste vers les genoux puis redescends contrôlé.",
    tips: [
      "Ne tire pas sur la nuque.",
      "Contrôle la descente.",
    ],
  },
  {
    id: "leg_raise",
    name: "Relevés de jambes",
    muscles: "Abdos inférieurs, fléchisseurs de hanche",
    level: "Intermédiaire",
    equipment: "Poids du corps",
    videoUrl: "",
    description:
      "Allongé sur le dos, lève les jambes tendues vers le plafond puis redescends sans poser au sol.",
    tips: [
      "Colle les lombaires au sol.",
      "Plie légèrement les genoux si nécessaire.",
    ],
  },
  {
    id: "russian_twist",
    name: "Russian Twists",
    muscles: "Abdos obliques, gainage",
    level: "Intermédiaire",
    equipment: "Poids du corps ou medecine ball",
    videoUrl: "https://www.youtube.com/embed/wkD8rjkodUI",
    description:
      "Assis, buste légèrement penché, pieds au sol ou décollés. Tourne le buste de chaque côté.",
    tips: [
      "Tourne le buste, pas seulement les bras.",
      "Reste gainé.",
    ],
  },

  // --- CARDIO / HYROX STYLE ---
  {
    id: "burpee",
    name: "Burpee",
    muscles: "Full body, cardio",
    level: "Intermédiaire",
    equipment: "Poids du corps",
    videoUrl: "https://www.youtube.com/embed/dZgVxmf6jkA",
    description:
      "Depuis la station debout, descends au sol en planche, fais une pompe (optionnelle), remonte et termine par un saut.",
    tips: [
      "Respire régulièrement, ne pars pas trop vite.",
      "Version facile : sans pompe ou sans saut.",
    ],
  },
  {
    id: "jumping_jack",
    name: "Jumping Jacks",
    muscles: "Cardio général, jambes, épaules",
    level: "Débutant",
    equipment: "Poids du corps",
    videoUrl: "",
    description:
      "À partir de la position debout, saute en écartant jambes et bras, puis reviens au centre.",
    tips: [
      "Garde un rythme régulier.",
      "Travail idéal pour échauffement.",
    ],
  },
  {
    id: "kb_swing",
    name: "Kettlebell Swing",
    muscles: "Fessiers, ischios, bas du dos, épaules, cardio",
    level: "Intermédiaire",
    equipment: "Kettlebell",
    videoUrl: "https://www.youtube.com/embed/YSx5z7P8xY0",
    description:
      "Pieds plus larges que les hanches, envoie la kettlebell entre les jambes puis projette-la à hauteur de poitrine grâce à l’extension des hanches.",
    tips: [
      "Charnière de hanches, pas squat.",
      "Dos neutre.",
    ],
  },
  {
    id: "farmers_walk",
    name: "Farmer's Walk",
    muscles: "Avant-bras, trapèzes, gainage, jambes",
    level: "Débutant / Intermédiaire",
    equipment: "Haltères, kettlebells ou charges",
    videoUrl: "https://www.youtube.com/embed/e5Q5HGnRtCk",
    description:
      "Tiens une charge dans chaque main, épaules basses, marche en gardant le tronc gainé.",
    tips: [
      "Regarde loin devant.",
      "Ne laisse pas les épaules monter vers les oreilles.",
    ],
  },
  {
    id: "rower",
    name: "Rameur",
    muscles: "Cardio, dos, jambes",
    level: "Débutant / Intermédiaire",
    equipment: "Rameur",
    videoUrl: "",
    description:
      "Pousse avec les jambes puis tires avec le dos et les bras, reviens en contrôlant la phase inverse.",
    tips: [
      "Tempo : jambes → buste → bras.",
      "Ne tire pas uniquement avec les bras.",
    ],
  },
  {
    id: "ski_erg",
    name: "SkiErg",
    muscles: "Dos, triceps, gainage, cardio",
    level: "Intermédiaire",
    equipment: "SkiErg",
    videoUrl: "",
    description:
      "Tire les poignées du haut vers le bas en fléchissant légèrement les genoux et en gardant le tronc gainé.",
    tips: [
      "Utilise tout le corps, pas uniquement les bras.",
      "Garde un rythme fluide.",
    ],
  },
  {
    id: "wall_ball",
    name: "Wall Ball",
    muscles: "Quadriceps, fessiers, épaules, cardio",
    level: "Intermédiaire",
    equipment: "Medecine ball + mur ou cible",
    videoUrl: "https://www.youtube.com/embed/IzqH6i9n5Yc",
    description:
      "Effectue un squat complet avec le medecine ball, puis profite de la remontée pour lancer la balle vers une cible haute sur le mur.",
    tips: [
      "Amortis la réception avec les jambes.",
      "Choisis une charge adaptée pour garder la technique.",
    ],
  },
];

export default function Exercises({ lang }) {
  const [selected, setSelected] = useState(EXERCISES[0]);

  return (
    <main className="page">
      <h1 style={{ marginBottom: 8 }}>Exercices</h1>
      <p style={{ marginTop: 0, color: "var(--text-muted)" }}>
        Choisis un exercice pour voir les{" "}
        <strong>muscles travaillés</strong> et une{" "}
        <strong>démonstration du mouvement</strong> quand elle est disponible.
      </p>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "minmax(0, 1.2fr) minmax(0, 2fr)",
          gap: 24,
          marginTop: 24,
        }}
      >
        {/* Liste des exercices */}
        <div
          className="card"
          style={{ maxHeight: 460, overflowY: "auto" }}
        >
          <h2 style={{ marginTop: 0, marginBottom: 12, fontSize: 18 }}>
            Liste des exercices ({EXERCISES.length})
          </h2>
          <ul
            style={{
              listStyle: "none",
              margin: 0,
              padding: 0,
              display: "grid",
              gap: 8,
            }}
          >
            {EXERCISES.map((ex) => {
              const isActive = selected?.id === ex.id;
              return (
                <li key={ex.id}>
                  <button
                    type="button"
                    onClick={() => setSelected(ex)}
                    style={{
                      width: "100%",
                      textAlign: "left",
                      borderRadius: 10,
                      padding: "8px 10px",
                      border: "1px solid #374151",
                      background: isActive
                        ? "rgba(34,197,94,0.18)"
                        : "rgba(15,23,42,0.6)",
                      color: "white",
                      cursor: "pointer",
                      fontSize: 14,
                    }}
                  >
                    <div style={{ fontWeight: 600 }}>{ex.name}</div>
                    <div
                      style={{
                        fontSize: 12,
                        color: "var(--text-muted)",
                      }}
                    >
                      {ex.muscles}
                    </div>
                    <div
                      style={{
                        fontSize: 11,
                        color: "var(--text-muted)",
                      }}
                    >
                      Niveau : {ex.level}
                    </div>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>

        {/* Détails de l'exercice sélectionné */}
        <div className="card">
          {selected && (
            <>
              <h2
                style={{ marginTop: 0, marginBottom: 4, fontSize: 20 }}
              >
                {selected.name}
              </h2>
              <p
                style={{
                  marginTop: 0,
                  marginBottom: 6,
                  fontSize: 14,
                  color: "var(--text-muted)",
                }}
              >
                <strong>Muscles travaillés :</strong> {selected.muscles}
              </p>
              <p
                style={{
                  marginTop: 0,
                  marginBottom: 6,
                  fontSize: 14,
                  color: "var(--text-muted)",
                }}
              >
                <strong>Niveau conseillé :</strong> {selected.level}
              </p>
              {selected.equipment && (
                <p
                  style={{
                    marginTop: 0,
                    marginBottom: 12,
                    fontSize: 14,
                    color: "var(--text-muted)",
                  }}
                >
                  <strong>Matériel :</strong> {selected.equipment}
                </p>
              )}

              <p
                style={{
                  marginTop: 0,
                  marginBottom: 12,
                  fontSize: 14,
                }}
              >
                {selected.description}
              </p>

              {selected.tips?.length > 0 && (
                <ul
                  style={{
                    marginTop: 0,
                    marginBottom: 16,
                    paddingLeft: 18,
                    fontSize: 13,
                    color: "var(--text-muted)",
                  }}
                >
                  {selected.tips.map((tip, i) => (
                    <li key={i}>{tip}</li>
                  ))}
                </ul>
              )}

              {selected.videoUrl && (
                <div style={{ marginTop: 8 }}>
                  <p
                    style={{
                      marginTop: 0,
                      marginBottom: 6,
                      fontSize: 14,
                    }}
                  >
                    Démonstration du mouvement :
                  </p>
                  <div
                    style={{
                      position: "relative",
                      paddingBottom: "56.25%",
                      height: 0,
                      overflow: "hidden",
                      borderRadius: 12,
                      border: "1px solid #1f2937",
                    }}
                  >
                    <iframe
                      src={selected.videoUrl}
                      title={selected.name}
                      style={{
                        position: "absolute",
                        top: 0,
                        left: 0,
                        width: "100%",
                        height: "100%",
                        border: 0,
                      }}
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                    />
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </main>
  );
}