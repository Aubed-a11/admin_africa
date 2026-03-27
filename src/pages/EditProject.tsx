import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

const API_URL = "https://api.africaingenierie.com";

const EditProject: React.FC = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [date, setDate] = useState("");
  const [image, setImage] = useState<File | null>(null);
  const [preview, setPreview] = useState<string>("");

  // 🔥 charger projet
  useEffect(() => {
    const fetchProject = async () => {
      const res = await fetch(`${API_URL}/projects/${id}`);
      const data = await res.json();

      setTitle(data.title);
      setDescription(data.description);
      setDate(data.date?.split("T")[0]);
      setPreview(`${API_URL}${data.imageUrl}`);
    };

    fetchProject();
  }, [id]);

  // 🔥 preview image
  const handleImageChange = (file: File) => {
    setImage(file);
    setPreview(URL.createObjectURL(file));
  };

  // 🔥 update projet
 const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();

  try {
    const formData = new FormData();

    formData.append("title", title.trim());
    formData.append("description", description.trim());
    formData.append("date", date);

    if (image) {
      formData.append("image", image);
    }

    console.log("DATA ENVOYÉE:");
    for (let pair of formData.entries()) {
      console.log(pair[0], pair[1]);
    }

    const res = await fetch(`${API_URL}/projects/${id}`, {
      method: "PUT",
      body: formData,
    });

    const data = await res.json();

    if (!res.ok) {
      console.error(data);
      throw new Error("Erreur update");
    }

    alert("✅ Projet modifié !");
    navigate("/admin/projects");

  } catch (err) {
    console.error(err);
    alert("❌ Erreur modification");
  }
};

  return (
    <div className="container">
      <h2>Modifier projet</h2>

      <form onSubmit={handleSubmit} className="form">
        <input
          type="text"
          placeholder="Titre"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />

        <textarea
          placeholder="Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          required
        />

        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          required
        />

        {/* 🔥 IMAGE PREVIEW */}
        {preview && (
          <img src={preview} alt="preview" className="preview" />
        )}

        <input
          type="file"
          accept="image/*"
          onChange={(e) =>
            e.target.files && handleImageChange(e.target.files[0])
          }
        />

        <button type="submit">Enregistrer</button>
      </form>

      <style>{`
        .container {
          max-width: 600px;
          margin: auto;
          padding: 2rem;
        }

        h2 {
          text-align: center;
          margin-bottom: 2rem;
        }

        .form {
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }

        input, textarea {
          padding: 0.8rem;
          border-radius: 0.5rem;
          border: 1px solid #ccc;
        }

        textarea {
          min-height: 100px;
        }

        button {
          background: #2563eb;
          color: white;
          padding: 0.8rem;
          border: none;
          border-radius: 0.5rem;
          cursor: pointer;
          font-weight: bold;
        }

        button:hover {
          background: #1d4ed8;
        }

        .preview {
          width: 100%;
          max-height: 200px;
          object-fit: cover;
          border-radius: 0.5rem;
        }
      `}</style>
    </div>
  );
};

export default EditProject;