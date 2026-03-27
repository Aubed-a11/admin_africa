import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

const API_URL = "https://api.africaingenierie.com";

interface Domaine {
  id: string;
  name: string;
  description: string;
  date: string;
}

const EditDomaine: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const [domaine, setDomaine] = useState<Domaine | null>(null);
  const [loading, setLoading] = useState(true);
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [date, setDate] = useState("");

  useEffect(() => {
    if (!id) return;
    const fetchDomaine = async () => {
      try {
        const res = await fetch(`${API_URL}/domaines/${id}`);
        if (!res.ok) throw new Error("Domaine non trouvé");
        const data = await res.json();
        setDomaine(data);
        setName(data.name);
        setDescription(data.description);
        setDate(data.date);
      } catch (err) {
        console.error(err);
        alert("Erreur récupération domaine !");
      } finally {
        setLoading(false);
      }
    };
    fetchDomaine();
  }, [id]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !description || !date) {
      alert("Veuillez remplir tous les champs !");
      return;
    }

    const body = { name, description, date };

    try {
      const res = await fetch(`${API_URL}/domaines/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      if (!res.ok) throw new Error();
      alert("Domaine mis à jour !");
      navigate("/admin/domaines");
    } catch (err) {
      console.error(err);
      alert("Erreur lors de la mise à jour !");
    }
  };

  if (loading) return <p style={{ textAlign: "center" }}>Chargement…</p>;
  if (!domaine) return <p style={{ textAlign: "center" }}>Aucun domaine trouvé !</p>;

  return (
    <div className="edit-container">
      <h2>Modifier Domaine</h2>
      <form onSubmit={handleSubmit}>
        <label>Nom :
          <input value={name} onChange={(e) => setName(e.target.value)} />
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

export default EditDomaine;