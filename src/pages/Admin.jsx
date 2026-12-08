// src/pages/Admin.jsx
import React, { useEffect, useState } from "react";
import { collection, getDocs } from "firebase/firestore";
import { Link } from "react-router-dom";
import { db } from "../firebase";

const thStyle = {
  border: "1px solid #444",
  padding: "16px",
  background: "#333",
  color: "white",
};

const tdStyle = {
  border: "1px solid #444",
  padding: "10px",
  background: "#111827",
  color: "white",
  fontSize: 14,
};

function getProgramStatus(u) {
  if (!u.programNote) return "no_program";

  const ts = u.programUpdatedAt;
  if (!ts?.toDate) return "no_program";

  const updatedAt = ts.toDate();
  const now = new Date();
  const diffDays = (now - updatedAt) / (1000 * 60 * 60 * 24);

  if (diffDays > 14) return "stale";
  return "updated";
}

function ProgramStatusBadge({ status }) {
  let label = "";
  let bg = "";
  let color = "";

  switch (status) {
    case "no_program":
      label = "Aucun programme";
      bg = "rgba(248,113,113,0.15)";
      color = "#fca5a5";
      break;
    case "stale":
      label = "À mettre à jour";
      bg = "rgba(250,204,21,0.15)";
      color = "#facc15";
      break;
    case "updated":
      label = "Programme à jour";
      bg = "rgba(34,197,94,0.15)";
      color = "#4ade80";
      break;
    default:
      label = "—";
      bg = "rgba(148,163,184,0.12)";
      color = "#e5e7eb";
  }

  return (
    <span
      style={{
        display: "inline-flex",
        alignItems: "center",
        padding: "3px 10px",
        borderRadius: 999,
        fontSize: 12,
        background: bg,
        color,
      }}
    >
      {label}
    </span>
  );
}

const Admin = ({ lang, user, userData }) => {
  const [users, setUsers] = useState([]);
  const [filter, setFilter] = useState("all");
  const [search, setSearch] = useState("");
  const [error,setError] = useState("");
  const [loading,setLoading] = useState(true);

  useEffect(() => {
    const fetchUsers = async () => {
      try {
      const querySnapshot = await getDocs(collection(db, "users"));
      setUsers(
        querySnapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }))
      );
      } catch(err) { console.error(err); setError("Impossible de charger les clients. Vérifie les autorisations Firebase."); }
      finally { setLoading(false); }
    };

    fetchUsers();
  }, []);

  const filteredUsers = users.filter((u) => {
    if (!(u.email || "").toLowerCase().includes(search.trim().toLowerCase())) return false;
    const status = getProgramStatus(u);
    if (filter === "no_program") return status === "no_program";
    if (filter === "stale") return status === "stale";
    if (filter === "updated") return status === "updated";
    return true;
  });

  return (
    <div style={{ padding: "24px 12px" }}>
      <h1 style={{ textAlign: "center", marginBottom: 8 }}>
        Tableau de bord Coach
      </h1>
      <h2
        style={{
          textAlign: "center",
          marginTop: 0,
          marginBottom: 24,
          fontSize: 16,
          color: "#9ca3af",
        }}
      >
        Liste des utilisateurs & statuts de programme
      </h2>

      {/* Filtres */}
      <div
        style={{
          marginBottom: 20,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          gap: 16,
          flexWrap: "wrap",
        }}
      >
        <div style={{ fontSize: 14, color: "#9ca3af" }}>
          Utilisateurs : {filteredUsers.length} affichés / {users.length} au
          total
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <span style={{ fontSize: 14 }}>Filtrer :</span>
          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            style={{
              borderRadius: 999,
              background: "#020617",
              color: "white",
              border: "1px solid #374151",
              padding: "6px 10px",
              fontSize: 14,
            }}
          >
            <option value="all">Tous</option>
            <option value="no_program">Sans programme</option>
            <option value="stale">À mettre à jour (&gt; 14 jours)</option>
            <option value="updated">Programme à jour</option>
          </select>
        </div>
      </div>

      <label style={{display:"grid",gap:6,marginBottom:12}}>Rechercher un client par email<input type="search" value={search} onChange={e=>setSearch(e.target.value)} placeholder="Email du client" style={{padding:10,borderRadius:8,maxWidth:400}} /></label>
      {loading && <p>Chargement…</p>}
      {error && <p role="alert">{error}</p>}
      <div style={{overflowX:"auto"}}>
      <table
        style={{
          width: "100%",
          borderCollapse: "collapse",
          marginTop: "10px",
        }}
      >
        <thead>
          <tr>
            <th style={thStyle}>Email</th>
            <th style={thStyle}>Rôle</th>
            <th style={thStyle}>Objectif</th>
            <th style={thStyle}>Niveau programme</th>
            <th style={thStyle}>Programme (aperçu)</th>
            <th style={thStyle}>Dernière mise à jour</th>
            <th style={thStyle}>Statut</th>
            <th style={thStyle}>Actions</th>
          </tr>
        </thead>

        <tbody>
          {filteredUsers.map((u) => {
            const preview = u.programNote
              ? u.programNote.length > 60
                ? u.programNote.slice(0, 60) + "…"
                : u.programNote
              : "—";

            const lastUpdate =
              u.programUpdatedAt?.toDate &&
              u.programUpdatedAt.toDate().toLocaleString();

            const status = getProgramStatus(u);

            return (
              <tr key={u.id}>
                <td style={tdStyle}>
                  <a
                    href={`mailto:${u.email}`}
                    style={{ color: "#e5e7eb", textDecoration: "none" }}
                  >
                    {u.email}
                  </a>
                </td>
                <td style={tdStyle}>{u.role || "client"}</td>
                <td style={tdStyle}>{u.goal || "—"}</td>
                <td style={tdStyle}>{u.programLevel || "—"}</td>
                <td style={tdStyle}>{preview}</td>
                <td style={tdStyle}>{lastUpdate || "Aucun programme"}</td>
                <td style={tdStyle}>
                  <ProgramStatusBadge status={status} />
                </td>
                <td style={tdStyle}>
                  <Link to={`/coach/client/${u.id}`}>
                    Voir / éditer le programme
                  </Link>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
      </div>
    </div>
  );
};

export default Admin;