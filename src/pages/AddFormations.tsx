import React, { useState } from "react";

const API_URL = "https://api.africaingenierie.com"; 

const AddFormations: React.FC = () => {
  const [title, setTitle] = useState<string>("");
  const [description, setDescription] = useState<string>("");
  const [date, setDate] = useState<string>("");
  const [image, setImage] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [uploadProgress, setUploadProgress] = useState<number>(0);
  const [loading, setLoading] = useState<boolean>(false);

  const resetForm = () => {
    setTitle("");
    setDescription("");
    setDate("");
    setImage(null);
    setPreview(null);
    setUploadProgress(0);
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!title || !description ) {
      alert("Veuillez remplir tous les champs !");
      return;
    }

    const formData = new FormData();
    formData.append("title", title);
    formData.append("description", description);
    

    setLoading(true);

    try {
      const response = await fetch(`${API_URL}/formations`, {
        method: "POST",
        body: formData, // Envoi multipart/form-data
      });

      if (!response.ok) throw new Error("Erreur lors de l'ajout de la formation");

      alert("Formation ajoutée avec succès !");
      resetForm();
    } catch (error) {
      console.error(error);
      alert("Erreur lors de l'ajout de la formation !");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="add-project-container">
      <h2>Ajouter une nouvelle formation</h2>
      <form onSubmit={handleSubmit} className="add-project-form">
        <label>
          Titre :
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />
        </label>
        <label>
          Description :
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            required
          />
        </label>
        

        {preview && <img src={preview} alt="Preview" style={{ maxWidth: "100%", marginTop: "0.5rem" }} />}
        {uploadProgress > 0 && <p>Upload : {Math.round(uploadProgress)}%</p>}

        <button type="submit" disabled={loading}>
          {loading ? "Ajout en cours..." : "Ajouter"}
        </button>
      </form>

      <style>{`
        .add-project-container { max-width:600px; margin:3rem auto; padding:2rem; background-color:#f0f8ff; border-radius:0.8rem; box-shadow:0 4px 12px rgba(0,0,0,0.05); font-family:'Montserrat', sans-serif; }
        h2 { text-align:center; color:#1a1f36; margin-bottom:1.5rem; }
        .add-project-form { display:flex; flex-direction:column; gap:1rem; }
        label { display:flex; flex-direction:column; font-weight:500; color:#1a1f36; }
        input, textarea { padding:0.6rem; border-radius:0.5rem; border:1px solid #ccd6f6; background:#fff; color:#1a1f36; font-size:1rem; }
        textarea { min-height:80px; resize:vertical; }
        button { padding:0.7rem 1.2rem; background:#4a90e2; color:#fff; border:none; border-radius:0.5rem; cursor:pointer; font-size:1rem; font-weight:500; transition:all 0.2s ease; }
        button:disabled { background: #a0c4f5; cursor: not-allowed; }
        button:hover:enabled { background:#6aa6f3; }
      `}</style>
    </div>
  );
};

export default AddFormations;