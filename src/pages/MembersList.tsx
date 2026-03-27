import React, { useEffect, useState } from "react";

const API_URL = "https://api.africaingenierie.com";

interface Member {
  id: string;
  name: string;
  role: string;
  description: string;
  date: string;
  photoUrl?: string;
}

const MembersList: React.FC = () => {
  const [members, setMembers] = useState<Member[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  const fetchMembers = async () => {
    setLoading(true);
    try {
      const res = await fetch(`${API_URL}/members`);
      const data = await res.json();
      setMembers(data);
    } catch (err) {
      console.error("Erreur fetch members:", err);
      alert("Erreur récupération des membres !");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm("Voulez-vous vraiment supprimer ce membre ?")) return;
    try {
      const res = await fetch(`${API_URL}/members/${id}`, { method: "DELETE" });
      if (!res.ok) throw new Error("Erreur suppression membre");
      fetchMembers();
    } catch (err) {
      console.error(err);
      alert("Erreur lors de la suppression !");
    }
  };

  const handleEdit = (id: string) => {
    window.location.href = `/admin/edit-member/${id}`;
  };

  useEffect(() => {
    fetchMembers();
  }, []);

  return (
    <div className="list-container">
      <h2>Liste des membres</h2>

      {loading ? (
        <p className="loading">Chargement...</p>
      ) : members.length === 0 ? (
        <p className="loading">Aucun membre ajouté pour le moment.</p>
      ) : (
        <div className="grid-container">
          {members.map((m) => (
            <div key={m.id} className="item-card">
              {m.photoUrl && (
                <img src={m.photoUrl} alt={m.name} className="card-img"/>
              )}
              <div className="item-info">
                <h3>{m.name}</h3>
                <p><strong>Rôle :</strong> {m.role}</p>
                <p>{m.description}</p>
                <small>Date d’ajout : {new Date(m.date).toLocaleDateString()}</small>
                <div className="actions">
                  <button className="edit" onClick={() => handleEdit(m.id)}>Modifier</button>
                  <button className="delete" onClick={() => handleDelete(m.id)}>Supprimer</button>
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

export default MembersList;