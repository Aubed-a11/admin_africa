// src/pages/AddDomaines.tsx
import React, { useState } from "react";

const API_URL = "https://api.africaingenierie.com"; 

const AddDomaines: React.FC = () => {
  const [name, setName] = useState<string>("");
  const [description, setDescription] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(false);

  const resetForm = () => {
    setName("");
    setDescription("");
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!name || !description) {
      alert("Veuillez remplir tous les champs !");
      return;
    }

    setLoading(true);
    try {
      const response = await fetch(`${API_URL}/domaines`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, description }),
      });

      if (!response.ok) throw new Error("Erreur ajout domaine");

      alert("Domaine ajouté avec succès !");
      resetForm();
    } catch (error) {
      console.error(error);
      alert("Erreur lors de l'ajout du domaine !");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="add-project-container">
      <h2>Ajouter un nouveau domaine</h2>
      <form onSubmit={handleSubmit} className="add-project-form">
        <label>
          Nom du domaine :
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Ex : Développement Web"
            required
          />
        </label>
        <label>
          Description :
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Description du domaine"
            required
          />
        </label>

        <button type="submit" disabled={loading}>
          {loading ? "Ajout en cours..." : "Ajouter"}
        </button>
      </form>

      <style>{`
        .add-project-container {
          max-width: 600px;
          margin: 3rem auto;
          padding: 2rem;
          background-color: #f0f8ff;
          border-radius: 0.8rem;
          box-shadow: 0 4px 12px rgba(0,0,0,0.05);
          font-family: 'Montserrat', sans-serif;
        }
        h2 {
          text-align: center;
          color: #1a1f36;
          margin-bottom: 1.5rem;
        }
        .add-project-form {
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }
        label {
          display: flex;
          flex-direction: column;
          font-weight: 500;
          color: #1a1f36;
        }
        input, textarea {
          padding: 0.6rem;
          border-radius: 0.5rem;
          border: 1px solid #ccd6f6;
          background: #fff;
          color: #1a1f36;
          font-size: 1rem;
        }
        textarea { min-height: 80px; resize: vertical; }
        button {
          padding: 0.7rem 1.2rem;
          background: #4a90e2;
          color: #fff;
          border: none;
          border-radius: 0.5rem;
          cursor: pointer;
          font-size: 1rem;
          font-weight: 500;
          transition: all 0.2s ease;
        }
        button:disabled { background: #a0c4f5; cursor: not-allowed; }
        button:hover:enabled { background: #6aa6f3; }
      `}</style>
    </div>
  );
};

export default AddDomaines;