import React, { useState } from "react";

const API_URL = "https://api.africaingenierie.com";

const AddProject: React.FC = () => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [date, setDate] = useState("");
  const [image, setImage] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  // 🔥 reset propre
  const resetForm = () => {
    setTitle("");
    setDescription("");
    setDate("");
    setImage(null);
    setPreview(null);
  };

  // 🔥 image preview clean
  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setImage(file);

    const url = URL.createObjectURL(file);
    setPreview(url);
  };

  // 🔥 submit PRO
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setMessage(null);

    if (!title || !description || !date) {
      setMessage("❌ Tous les champs sont obligatoires");
      return;
    }

    if (!image) {
      setMessage("❌ Ajoute une image");
      return;
    }

    const formData = new FormData();
    formData.append("title", title);
    formData.append("description", description);
    formData.append("date", date);
    formData.append("image", image);

    setLoading(true);

    try {
      const res = await fetch(`${API_URL}/projects`, {
        method: "POST",
        body: formData,
      });

      if (!res.ok) {
        const errText = await res.text();
        throw new Error(errText);
      }

      setMessage("✅ Projet ajouté avec succès !");
      resetForm();
    } catch (err) {
      console.error(err);
      setMessage("❌ Erreur lors de l'ajout");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container">
      <h2>Ajouter un projet</h2>

      <form onSubmit={handleSubmit} className="form">
        <input
          type="text"
          placeholder="Titre du projet"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <textarea
          placeholder="Description du projet"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />

        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
        />

        <input type="file" accept="image/*" onChange={handleImageChange} />

        {/* 🔥 preview amélioré */}
        {preview && (
          <div className="preview-container">
            <img src={preview} alt="preview" />
          </div>
        )}

        <button type="submit" disabled={loading}>
          {loading ? "Ajout..." : "Ajouter le projet"}
        </button>

        {/* 🔥 message UX */}
        {message && <p className="message">{message}</p>}
      </form>

      <style>{`
        .container {
          max-width: 500px;
          margin: 3rem auto;
          padding: 2rem;
          background: white;
          border-radius: 1rem;
          box-shadow: 0 10px 30px rgba(0,0,0,0.1);
        }

        h2 {
          text-align: center;
          margin-bottom: 1.5rem;
        }

        .form {
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }

        input, textarea {
          padding: 0.8rem;
          border-radius: 0.5rem;
          border: 1px solid #ddd;
          font-size: 1rem;
        }

        textarea {
          min-height: 100px;
        }

        button {
          padding: 0.9rem;
          background: #2563eb;
          color: white;
          border: none;
          border-radius: 0.6rem;
          cursor: pointer;
          font-weight: 600;
        }

        button:hover {
          background: #1d4ed8;
        }

        button:disabled {
          background: #9ca3af;
          cursor: not-allowed;
        }

        .preview-container {
          border: 2px dashed #ccc;
          padding: 10px;
          border-radius: 0.5rem;
          text-align: center;
        }

        .preview-container img {
          max-width: 100%;
          max-height: 200px;
          border-radius: 0.5rem;
        }

        .message {
          text-align: center;
          font-weight: 500;
        }
      `}</style>
    </div>
  );
};

export default AddProject;