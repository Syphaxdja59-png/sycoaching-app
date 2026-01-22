import React, { useEffect } from "react";
import { Link, NavLink } from "react-router-dom";
import { createI18n } from "../i18n";
import { auth } from "../firebase";
import { signOut } from "firebase/auth";

const i18n = createI18n();

export default function Navbar({
  lang,
  setLang,
  theme,
  toggleTheme,
  user,
  userData,
}) {
  useEffect(() => {
    i18n.setLang(lang);
  }, [lang]);

  const handleLogout = async () => {
    try {
      await signOut(auth);
    } catch (e) {
      console.error("Erreur logout", e);
    }
  };

  const isCoach = userData?.role === "coach";

  // petite fonction pour appliquer la classe active
  const linkClass = ({ isActive }) =>
    isActive ? "nav-link-active" : undefined;

  return (
    <div>
      <div className="banner">{i18n.t("betaBanner")}</div>
      <header className="header">
        <div className="brand">
          <img src="/logo/logo.svg" width="120" alt="SyCoaching" />
        </div>

        <nav className="nav">
          <NavLink to="/" className={linkClass}>
            {i18n.t("nav.home")}
          </NavLink>
          <NavLink to="/programs" className={linkClass}>
            {i18n.t("nav.programs")}
          </NavLink>
          <NavLink to="/exercises" className={linkClass}>
            {i18n.t("nav.exercises")}
          </NavLink>
          <NavLink to="/pricing" className={linkClass}>
            {i18n.t("nav.pricing")}
          </NavLink>
          {user && (
            <NavLink to="/profile" className={linkClass}>
              {i18n.t("nav.profile")}
            </NavLink>
          )}
          {isCoach && (
            <NavLink to="/admin" className={linkClass}>
              {i18n.t("nav.coach")}
            </NavLink>
          )}
          <NavLink to="/contact" className={linkClass}>
            {i18n.t("nav.contact")}
          </NavLink>
          <NavLink to="/legal" className={linkClass}>
            {i18n.t("nav.legal")}
          </NavLink>
        </nav>

        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <button
            className="btn btn-ghost"
            onClick={toggleTheme}
            title="Basculer thème clair/sombre"
          >
            {theme === "light" ? "🌞" : "🌙"}
          </button>

          <select
            value={lang}
            onChange={(e) => setLang(e.target.value)}
            style={{ marginRight: 8 }}
          >
            <option value="en">{i18n.t("lang.en")}</option>
            <option value="fr">{i18n.t("lang.fr")}</option>
          </select>

          {user ? (
            <button className="btn btn-primary" onClick={handleLogout}>
              Logout
            </button>
          ) : (
            <Link className="btn btn-primary" to="/auth">
              {i18n.t("nav.login")}
            </Link>
          )}
        </div>
      </header>
    </div>
  );
}