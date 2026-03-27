import { BookOpen, Briefcase, Home, Users } from "lucide-react";
import React from "react";
import { Link } from "react-router-dom";

const Sidebar: React.FC = () => {
  return (
    <div className="w-64 h-screen bg-black text-white p-4 flex flex-col">
      <h1 className="text-xl font-bold mb-8">AFRICA INGÉNIERIE</h1>
      <nav className="flex flex-col gap-4">
        <Link to="/admin" className="flex items-center gap-2 text-green-400 hover:text-green-500">
          <Home size={18} /> Dashboard
        </Link>
        <Link to="/realisations" className="flex items-center gap-2 hover:text-green-400">
          <Briefcase size={18} /> Réalisations
        </Link>
        <Link to="/equipe" className="flex items-center gap-2 hover:text-green-400">
          <Users size={18} /> Équipe
        </Link>
        <Link to="/formations" className="flex items-center gap-2 hover:text-green-400">
          <BookOpen size={18} /> Formations
        </Link>
      </nav>
    </div>
  );
};

export default Sidebar;