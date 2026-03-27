import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const API_URL = "https://api.africaingenierie.com";

interface Project {
  id: string;
  title: string;
  description: string;
  date: string;
  imageUrl: string;
}

const ProjectsList: React.FC = () => {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const navigate = useNavigate();

  // Récupération des projets
  const fetchProjects = async () => {
    setLoading(true);
    try {
      const res = await fetch(`${API_URL}/projects`);
      const data = await res.json();
      setProjects(data);
    } catch (err) {
      console.error("Erreur fetch projects:", err);
      alert("Erreur récupération des projets !");
    } finally {
      setLoading(false);
    }
  };
const handleDelete = async (id: string) => {
  if (!window.confirm("Voulez-vous vraiment supprimer ce projet ?")) return;

  try {
    const res = await fetch(`${API_URL}/projects/${id}`, {
      method: "DELETE",
    });

    if (!res.ok) {
      const text = await res.text();
      throw new Error(text || "Erreur suppression");
    }

    // 🔥 suppression instantanée côté UI
    setProjects((prev) => prev.filter((p) => p.id !== id));

    alert("Projet supprimé !");
  } catch (err) {
    console.error(err);
    alert("Erreur lors de la suppression !");
  }
};

  // Redirection vers page d'édition
  const handleEdit = (id: string) => {
    navigate(`/admin/edit-project/${id}`);
  };

  useEffect(() => {
    fetchProjects();
  }, []);

  return (
    <div className="list-container">
      <h2>Liste des projets</h2>

      {loading ? (
        <p className="loading">Chargement...</p>
      ) : projects.length === 0 ? (
        <p className="loading">Aucun projet ajouté pour le moment.</p>
      ) : (
        <div className="grid-container">
          {projects.map((p) => (
            <div key={p.id} className="item-card">
              {p.imageUrl && (
                <img src={p.imageUrl} alt={p.title} className="card-img"/>
              )}
              <div className="item-info">
                <h3>{p.title}</h3>
                <p>{p.description}</p>
                <small>Date : {new Date(p.date).toLocaleDateString()}</small>
                <div className="actions">
                  <button className="edit" onClick={() => handleEdit(p.id)}>Modifier</button>
                  <button className="delete" onClick={() => handleDelete(p.id)}>Supprimer</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      <style>{`
        .list-container {
          max-width: 1200px;
          margin: 2rem auto;
          padding: 2rem;
          font-family: 'Montserrat', sans-serif;
        }

        h2 {
          text-align: center;
          margin-bottom: 2rem;
          font-size: 2rem;
          color: white;
          background: #2563eb;
          padding: 1rem 0;
          border-radius: 0.8rem;
        }

        .loading {
          text-align: center;
          font-size: 1.2rem;
          color: #374151;
        }

        .grid-container {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
          gap: 1.5rem;
        }

        .item-card {
          background: #ffffff;
          color: #1a1f36;
          padding: 1.5rem;
          border-radius: 1rem;
          box-shadow: 0 8px 20px rgba(0,0,0,0.1);
          transition: transform 0.2s, box-shadow 0.2s;
        }

        .item-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 12px 25px rgba(0,0,0,0.15);
        }

        .card-img {
          width: 100%;
          max-height: 180px;
          object-fit: cover;
          border-radius: 0.8rem;
          margin-bottom: 1rem;
        }

        .item-info h3 {
          margin-bottom: 0.5rem;
          font-size: 1.4rem;
          font-weight: 700;
          color: #2563eb;
        }

        .item-info p {
          margin-bottom: 0.5rem;
          font-size: 1rem;
        }

        .item-info small {
          display: block;
          margin-bottom: 1rem;
          color: #6b7280;
        }

        .actions {
          display: flex;
          gap: 0.5rem;
        }

        .actions button {
          flex: 1;
          padding: 0.5rem 1rem;
          border: none;
          border-radius: 0.5rem;
          cursor: pointer;
          font-weight: 600;
          transition: background 0.2s, transform 0.2s;
        }

        .actions .edit {
          background-color: #34c759;
          color: white;
        }

        .actions .edit:hover {
          background-color: #28a745;
          transform: translateY(-2px);
        }

        .actions .delete {
          background-color: #ef4444;
          color: white;
        }

        .actions .delete:hover {
          background-color: #dc2626;
          transform: translateY(-2px);
        }
      `}</style>
    </div>
  );
};

export default ProjectsList;