// src/pages/Dashboard.tsx
import { useEffect, useState } from "react";
import Card from "../components/Card";
import FormModal from "../components/FormModal";
import Loader from "../components/Loader";

import {
  deleteFormation,
  getFormations,
  updateFormation
} from "../services/formationsService";
import {
  deleteMember,
  getMembers,
  updateMember
} from "../services/membersService";
import {
  deleteProject,
  getProjects,
  updateProject
} from "../services/projectsService";

type ItemType = "formations" | "projects" | "members";

export default function Dashboard() {
  const [formations, setFormations] = useState<any[]>([]);
  const [projects, setProjects] = useState<any[]>([]);
  const [members, setMembers] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const [selected, setSelected] = useState<any>(null);
  const [open, setOpen] = useState(false);
  const [activeType, setActiveType] = useState<ItemType>("formations");

  const fetchData = async () => {
    setLoading(true);
    const [fData, pData, mData] = await Promise.all([
      getFormations(),
      getProjects(),
      getMembers()
    ]);
    setFormations(fData);
    setProjects(pData);
    setMembers(mData);
    setLoading(false);
  };

  useEffect(() => { fetchData(); }, []);

  // Ouvrir modal
  const handleEdit = (item: any, type: ItemType) => {
    setSelected(item);
    setActiveType(type);
    setOpen(true);
  };

  // Sauvegarder depuis modal
  const handleSave = async (data: any) => {
    setLoading(true);
    if (activeType === "formations") await updateFormation(selected.id, data);
    if (activeType === "projects") await updateProject(selected.id, data);
    if (activeType === "members") await updateMember(selected.id, data);
    setOpen(false);
    await fetchData();
  };

  // Supprimer item
  const handleDelete = async (id: string, type: ItemType) => {
    setLoading(true);
    if (type === "formations") await deleteFormation(id);
    if (type === "projects") await deleteProject(id);
    if (type === "members") await deleteMember(id);
    await fetchData();
  };

  if (loading) return <Loader />;

  const renderGrid = (items: any[], type: ItemType) => (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
      {items.map((item) => (
        <Card
          key={item.id}
          item={item}
          onEdit={() => handleEdit(item, type)}
          onDelete={() => handleDelete(item.id, type)}
        />
      ))}
    </div>
  );

  return (
    <div className="p-10 min-h-screen bg-gradient-to-br from-indigo-900 via-purple-800 to-pink-700 text-white">
      <h1 className="text-5xl font-bold mb-10 text-center">Dashboard Admin</h1>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
        <div className="bg-white/10 backdrop-blur-md p-6 rounded-xl text-center shadow-lg hover:scale-105 transition transform">
          <h2 className="text-4xl font-bold">{formations.length}</h2>
          <p className="mt-2 text-lg">Formations</p>
        </div>
        <div className="bg-white/10 backdrop-blur-md p-6 rounded-xl text-center shadow-lg hover:scale-105 transition transform">
          <h2 className="text-4xl font-bold">{projects.length}</h2>
          <p className="mt-2 text-lg">Projets</p>
        </div>
        <div className="bg-white/10 backdrop-blur-md p-6 rounded-xl text-center shadow-lg hover:scale-105 transition transform">
          <h2 className="text-4xl font-bold">{members.length}</h2>
          <p className="mt-2 text-lg">Membres</p>
        </div>
      </div>

      {/* Formations */}
      <h2 className="text-3xl font-bold mb-4">Formations</h2>
      {renderGrid(formations, "formations")}

      {/* Projets */}
      <h2 className="text-3xl font-bold mb-4">Projets</h2>
      {renderGrid(projects, "projects")}

      {/* Membres */}
      <h2 className="text-3xl font-bold mb-4">Membres</h2>
      {renderGrid(members, "members")}

      {/* Modal pour tous */}
      <FormModal
        isOpen={open}
        onClose={() => setOpen(false)}
        onSave={handleSave}
        initialData={selected}
      />
    </div>
  );
}