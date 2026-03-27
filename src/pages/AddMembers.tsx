// src/pages/AddMembers.tsx
import React, { useState } from "react";

const API_URL = "https://api.africaingenierie.com"; // Remplace par l'IP ou domaine de ton VPS

const AddMembers: React.FC = () => {
  const [name, setName] = useState<string>("");
  const [role, setRole] = useState<string>("");
  const [photo, setPhoto] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [loading, setLoading] = useState<boolean>(false);

  const resetForm = () => {
    setName("");
    setRole("");
    setPhoto(null);
    setPreview(null);
  };

  const handlePhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setPhoto(e.target.files[0]);
      setPreview(URL.createObjectURL(e.target.files[0]));
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!name || !role || !photo) {
      alert("Veuillez remplir tous les champs !");
      return;
    }

    const formData = new FormData();
    formData.append("name", name);
    formData.append("role", role);
    formData.append("photo", photo);

    setLoading(true);

    try {
      const response = await fetch(`${API_URL}/members`, {
        method: "POST",
        body: formData, // multipart/form-data pour l'image
      });

      if (!response.ok) throw new Error("Erreur lors de l'ajout du membre");

      alert("Membre ajouté avec succès !");
      resetForm();
    } catch (error) {
      console.error(error);
      alert("Erreur lors de l'ajout du membre !");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="add-project-container">
      <h2>Ajouter un nouveau membre</h2>
      <form onSubmit={handleSubmit} className="add-project-form">
        <label>
          Nom :
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
        </label>
        <label>
          Rôle :
          <input
            type="text"
            value={role}
            onChange={(e) => setRole(e.target.value)}
            required
          />
        </label>
        <label>
          Photo :
          <input
            type="file"
            accept="image/*"
            onChange={handlePhotoChange}
            required
          />
        </label>

        {preview && <img src={preview} alt="Preview" style={{ maxWidth: "100%", marginTop: "0.5rem" }} />}

        <button type="submit" disabled={loading}>
          {loading ? "Ajout en cours..." : "Ajouter"}
        </button>
      </form>

      <style>{`
        .add-project-container { max-width:600px; margin:3rem auto; padding:2rem; background-color:#f0f8ff; border-radius:0.8rem; box-shadow:0 4px 12px rgba(0,0,0,0.05); font-family:'Montserrat', sans-serif; }
        h2 { text-align:center; color:#1a1f36; margin-bottom:1.5rem; }
        .add-project-form { display:flex; flex-direction:column; gap:1rem; }
        label { display:flex; flex-direction:column; font-weight:500; color:#1a1f36; }
        input { padding:0.6rem; border-radius:0.5rem; border:1px solid #ccd6f6; background:#fff; color:#1a1f36; font-size:1rem; }
        button { padding:0.7rem 1.2rem; background:#4a90e2; color:#fff; border:none; border-radius:0.5rem; cursor:pointer; font-size:1rem; font-weight:500; transition:all 0.2s ease; }
        button:disabled { background: #a0c4f5; cursor: not-allowed; }
        button:hover:enabled { background:#6aa6f3; }
      `}</style>
    </div>
  );
};

export default AddMembers;