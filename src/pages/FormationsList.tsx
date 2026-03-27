import React, { useEffect, useState } from "react";

const API_URL = "https://api.africaingenierie.com";

interface Formation {
  id: string;
  title: string;
  description: string;
  date: string;
}

const FormationsList: React.FC = () => {
  const [formations, setFormations] = useState<Formation[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  const fetchFormations = async () => {
    setLoading(true);
    try {
      const res = await fetch(`${API_URL}/formations`);
      const data = await res.json();
      setFormations(data);
    } catch (err) {
      console.error("Erreur fetch formations:", err);
      alert("Erreur récupération des formations !");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm("Voulez-vous vraiment supprimer cette formation ?")) return;
    try {
      const res = await fetch(`${API_URL}/formations/${id}`, { method: "DELETE" });
      if (!res.ok) throw new Error("Erreur suppression formation");
      fetchFormations();
    } catch (err) {
      console.error(err);
      alert("Erreur lors de la suppression !");
    }
  };

  const handleEdit = (id: string) => {
    window.location.href = `/admin/edit-formation/${id}`;
  };

  useEffect(() => {
    fetchFormations();
  }, []);

  return (
    <div className="list-container">
      <h2>Liste des formations</h2>

      {loading ? (
        <p className="loading">Chargement...</p>
      ) : formations.length === 0 ? (
        <p className="loading">Aucune formation ajoutée pour le moment.</p>
      ) : (
        <div className="grid-container">
          {formations.map((f) => (
            <div key={f.id} className="item-card">
              <div className="item-info">
                <h3>{f.title}</h3>
                <p>{f.description}</p>
                <small>Date d’ajout : {new Date(f.date).toLocaleDateString()}</small>
                <div className="actions">
                  <button className="edit" onClick={() => handleEdit(f.id)}>Modifier</button>
                  <button className="delete" onClick={() => handleDelete(f.id)}>Supprimer</button>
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

export default FormationsList;