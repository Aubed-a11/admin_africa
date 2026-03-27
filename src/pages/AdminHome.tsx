import { signOut } from "firebase/auth";
import React from "react";
import { useNavigate } from "react-router-dom";
import { auth } from "../firebase";

const AdminHome: React.FC = () => {
  const navigate = useNavigate();

  const handleSignOut = async () => {
    try {
      await signOut(auth);
      window.location.href = "/login";
    } catch (error) {
      console.error("Erreur :", error);
    }
  };

  return (
    <div className="admin-container">

      {/* SIDEBAR */}
      <div className="sidebar">
        <div className="brand">
          <img src="/logo.jpeg" alt="logo" />
          <h2>AFRICA INGÉNIERIE</h2>
        </div>

        <div className="menu">
          <button onClick={() => navigate("/admin/members")}>👥 Membres</button>
          <button onClick={() => navigate("/admin/projects")}>🏗️ Projets</button>
          <button onClick={() => navigate("/admin/formations")}>🎓 Formations</button>
          <button onClick={() => navigate("/admin/domaines")}>🛠️ Domaines</button>
        </div>

        <button className="logout" onClick={handleSignOut}>Déconnexion</button>
      </div>

      {/* MAIN */}
      <div className="main">

        {/* HEADER */}
        <div className="header">
          <h1>Bienvenue sur le Dashboard d'administration</h1>
          <h2>AFRICA INGÉNIERIE</h2>
          <p>
            Gérez efficacement les membres, les réalisations, les formations
            et les domaines d’activités depuis cette interface moderne.
          </p>
        </div>

        {/* ACTIONS */}
        <div className="actions">
          <button onClick={() => navigate("/admin/add-project")}>🏗️ Ajouter Projet</button>
          <button onClick={() => navigate("/admin/add-members")}>👤 Ajouter Membre</button>
          <button onClick={() => navigate("/admin/add-formations")}>🎓 Ajouter Formation</button>
          <button onClick={() => navigate("/admin/add-domaines")}>🛠️ Ajouter Domaine</button>
        </div>

        {/* GRID */}
        <div className="grid">

          {/* ACTIVITÉ */}
          <div className="card activity-card">
            <h2>📊 Activité récente</h2>
            <ul>
              <li><span>👤</span> Nouveau membre ajouté</li>
              <li><span>🏗️</span> Projet publié</li>
              <li><span>🎓</span> Formation ajoutée</li>
              <li><span>🛠️</span> Domaine créé</li>
            </ul>
          </div>

          {/* RACCOURCIS */}
          <div className="card shortcut-card">
            <h2>⚡ Accès rapide</h2>
            <button onClick={() => navigate("/admin/members")}>👥 Membres</button>
            <button onClick={() => navigate("/admin/projects")}>🏗️ Projets</button>
            <button onClick={() => navigate("/admin/formations")}>🎓 Formations</button>
            <button onClick={() => navigate("/admin/domaines")}>🛠️ Domaines</button>
          </div>

        </div>

      </div>

      {/* STYLES */}
      <style>{`
        * { margin:0; padding:0; box-sizing:border-box; font-family: Arial; }
        .admin-container { display:flex; height:100vh; }

        /* SIDEBAR */
        .sidebar { width:260px; background:#111827; color:white; padding:25px; display:flex; flex-direction:column; }
        .brand { display:flex; align-items:center; gap:10px; margin-bottom:30px; }
        .brand img { width:50px; height:50px; border-radius:50%; }
        .brand h2 { font-size:18px; }

        .menu button { width:100%; padding:14px; margin-bottom:10px; border:none; border-radius:8px; background:#1f2937; color:white; font-size:16px; cursor:pointer; }
        .menu button:hover { background:#374151; }

        .logout { margin-top:auto; padding:12px; border:none; border-radius:8px; background:#ef4444; color:white; font-size:16px; cursor:pointer; }

        /* MAIN */
        .main { flex:1; padding:40px; background:#f9fafb; overflow:auto; }

        /* HEADER */
        .header { background: linear-gradient(135deg, #2563eb, #1e3a8a); color:white; padding:40px; border-radius:16px; margin-bottom:40px; text-align:center; box-shadow:0 10px 25px rgba(0,0,0,0.1); }
        .header h1 { font-size:36px; margin-bottom:10px; }
        .header h2 { font-size:24px; margin-bottom:15px; }
        .header p { font-size:18px; max-width:600px; margin:auto; line-height:1.6; }

        /* ACTIONS */
        .actions { display:grid; grid-template-columns: repeat(2, 1fr); gap:20px; margin-bottom:40px; }
        @media (max-width:768px) { .actions { grid-template-columns:1fr; } }
        .actions button { width:100%; padding:20px; border-radius:12px; font-size:18px; font-weight:bold; background:#2563eb; color:white; cursor:pointer; transition:0.3s; }
        .actions button:hover { background:#1d4ed8; transform:translateY(-2px); }

        /* GRID */
        .grid { display:grid; grid-template-columns:1fr 1fr; gap:30px; }

        /* CARDS */
        .card { background: linear-gradient(135deg, #ffffff, #f1f5ff); padding:30px; border-radius:16px; box-shadow:0 10px 25px rgba(0,0,0,0.08); }
        .card h2 { font-size:24px; margin-bottom:20px; color:#1e3a8a; }

        /* ACTIVITÉ */
        .activity-card ul { list-style:none; }
        .activity-card li { font-size:18px; margin-bottom:15px; color:#374151; display:flex; align-items:center; gap:10px; }
        .activity-card span { font-size:20px; }

        /* RACCOURCIS */
        .shortcut-card button { display:block; width:100%; margin-bottom:12px; padding:14px; border:none; border-radius:10px; background:#2563eb; color:white; font-size:16px; font-weight:600; cursor:pointer; transition:0.3s; }
        .shortcut-card button:hover { background:#1d4ed8; transform:translateY(-2px); }
      `}</style>

    </div>
  );
}

export default AdminHome;