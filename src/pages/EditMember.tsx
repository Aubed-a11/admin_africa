import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

const API_URL = "https://api.africaingenierie.com";

interface Member {
  id: string;
  name: string;
  role: string;
  email: string;
  date: string;
}

const EditMember: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const [member, setMember] = useState<Member | null>(null);
  const [loading, setLoading] = useState(true);
  const [name, setName] = useState("");
  const [role, setRole] = useState("");
  const [email, setEmail] = useState("");
  const [date, setDate] = useState("");

  useEffect(() => {
    if (!id) return;
    const fetchMember = async () => {
      try {
        const res = await fetch(`${API_URL}/members/${id}`);
        if (!res.ok) throw new Error("Membre non trouvé");
        const data = await res.json();
        setMember(data);
        setName(data.name);
        setRole(data.role);
        setEmail(data.email);
        setDate(data.date);
      } catch (err) {
        console.error(err);
        alert("Erreur récupération membre !");
      } finally {
        setLoading(false);
      }
    };
    fetchMember();
  }, [id]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !role || !email || !date) {
      alert("Veuillez remplir tous les champs !");
      return;
    }

    const body = { name, role, email, date };

    try {
      const res = await fetch(`${API_URL}/members/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      if (!res.ok) throw new Error();
      alert("Membre mis à jour !");
      navigate("/admin/members");
    } catch (err) {
      console.error(err);
      alert("Erreur lors de la mise à jour !");
    }
  };

  if (loading) return <p style={{ textAlign: "center" }}>Chargement…</p>;
  if (!member) return <p style={{ textAlign: "center" }}>Aucun membre trouvé !</p>;

  return (
    <div className="edit-container">
      <h2>Modifier Membre</h2>
      <form onSubmit={handleSubmit}>
        <label>Nom :
          <input value={name} onChange={(e) => setName(e.target.value)} />
        </label>
        <label>Rôle :
          <input value={role} onChange={(e) => setRole(e.target.value)} />
        </label>
        <label>Email :
          <input value={email} onChange={(e) => setEmail(e.target.value)} />
        </label>
        <label>Date :
          <input type="date" value={date} onChange={(e) => setDate(e.target.value)} />
        </label>
        <button type="submit">Enregistrer</button>
      </form>
    </div>
  );
};

export default EditMember;