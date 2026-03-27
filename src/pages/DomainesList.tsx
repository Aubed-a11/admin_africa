import React, { useEffect, useState } from "react";

const API_URL = "https://api.africaingenierie.com";

interface Domaine {
  id: string;
  name: string;
  description: string;
  date: string;
}

const DomainesList: React.FC = () => {
  const [domaines, setDomaines] = useState<Domaine[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  const fetchDomaines = async () => {
    setLoading(true);
    try {
      const res = await fetch(`${API_URL}/domaines`);
      const data = await res.json();
      setDomaines(data);
    } catch (err) {
      console.error("Erreur fetch domaines:", err);
      alert("Erreur récupération des domaines !");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm("Voulez-vous vraiment supprimer ce domaine ?")) return;
    try {
      const res = await fetch(`${API_URL}/domaines/${id}`, { method: "DELETE" });
      if (!res.ok) throw new Error("Erreur suppression domaine");
      fetchDomaines();
    } catch (err) {
      console.error(err);
      alert("Erreur lors de la suppression !");
    }
  };

  const handleEdit = (id: string) => {
    window.location.href = `/admin/edit-domaine/${id}`;
  };

  useEffect(() => {
    fetchDomaines();
  }, []);

  return (
    <div className="list-container">
      <h2>Liste des domaines</h2>

      {loading ? (
        <p className="loading">Chargement...</p>
      ) : domaines.length === 0 ? (
        <p className="loading">Aucun domaine ajouté pour le moment.</p>
      ) : (
        <div className="grid-container">
          {domaines.map((d) => (
            <div key={d.id} className="item-card">
              <div className="item-info">
                <h3>{d.name}</h3>
                <p>{d.description}</p>
                <small>Date d’ajout : {new Date(d.date).toLocaleDateString()}</small>
                <div className="actions">
                  <button className="edit" onClick={() => handleEdit(d.id)}>Modifier</button>
                  <button className="delete" onClick={() => handleDelete(d.id)}>Supprimer</button>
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
          grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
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

export default DomainesList;