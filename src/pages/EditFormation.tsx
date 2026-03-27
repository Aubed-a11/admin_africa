import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

const API_URL = "https://api.africaingenierie.com";

interface Formation {
  id: string;
  title: string;
  description: string;
  date: string;
}

const EditFormation: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const [formation, setFormation] = useState<Formation | null>(null);
  const [loading, setLoading] = useState(true);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [date, setDate] = useState("");

  useEffect(() => {
    if (!id) return;
    const fetchFormation = async () => {
      try {
        const res = await fetch(`${API_URL}/formations/${id}`);
        if (!res.ok) throw new Error("Formation non trouvée");
        const data = await res.json();
        setFormation(data);
        setTitle(data.title);
        setDescription(data.description);
        setDate(data.date);
      } catch (err) {
        console.error(err);
        alert("Erreur récupération formation !");
      } finally {
        setLoading(false);
      }
    };
    fetchFormation();
  }, [id]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !description || !date) {
      alert("Veuillez remplir tous les champs !");
      return;
    }

    const body = { title, description, date };

    try {
      const res = await fetch(`${API_URL}/formations/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      if (!res.ok) throw new Error();
      alert("Formation mise à jour !");
      navigate("/admin/formations");
    } catch (err) {
      console.error(err);
      alert("Erreur lors de la mise à jour !");
    }
  };

  if (loading) return <p style={{ textAlign: "center" }}>Chargement…</p>;
  if (!formation) return <p style={{ textAlign: "center" }}>Aucune formation trouvée !</p>;

  return (
    <div className="edit-container">
      <h2>Modifier Formation</h2>
      <form onSubmit={handleSubmit}>
        <label>Titre :
          <input value={title} onChange={(e) => setTitle(e.target.value)} />
        </label>
        <label>Description :
          <textarea value={description} onChange={(e) => setDescription(e.target.value)} />
        </label>
        <label>Date :
          <input type="date" value={date} onChange={(e) => setDate(e.target.value)} />
        </label>
        <button type="submit">Enregistrer</button>
      </form>
    </div>
  );
};

export default EditFormation;