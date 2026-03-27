// src/components/FormModal.tsx
import React, { useEffect, useState } from "react";
import { uploadImage } from "../services/storageService";

interface FormModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (data: { title: string; duration: string; description: string; image?: string; file?: File | null }) => Promise<void>;
  initialData: any;
}

export default function FormModal({ isOpen, onClose, onSave, initialData }: FormModalProps) {
  const [title, setTitle] = useState("");
  const [duration, setDuration] = useState("");
  const [description, setDescription] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setTitle(initialData?.title || "");
    setDuration(initialData?.duration || "");
    setDescription(initialData?.description || "");
    setFile(null);
  }, [initialData]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    let imageUrl = initialData?.image || "";
    if (file) imageUrl = await uploadImage(file);

    await onSave({ title, duration, description, image: imageUrl, file });
    setLoading(false);
    onClose();
  };

  if (!isOpen) return null;

  const styles: { [key: string]: React.CSSProperties } = {
    overlay: {
      position: "fixed", inset: 0, backgroundColor: "rgba(0,0,0,0.5)",
      display: "flex", alignItems: "center", justifyContent: "center", zIndex: 50
    },
    modal: {
      backgroundColor: "#1f1f1f", padding: "2rem", borderRadius: "1rem",
      width: "100%", maxWidth: "500px", color: "#fff",
      display: "flex", flexDirection: "column", gap: "1rem", position: "relative"
    },
    input: { padding: "0.75rem", borderRadius: "0.5rem", border: "1px solid #ccc", fontSize: "1rem", backgroundColor: "#fff", color: "#000" },
    textarea: { padding: "0.75rem", borderRadius: "0.5rem", border: "1px solid #ccc", fontSize: "1rem", minHeight: "80px", resize: "vertical", backgroundColor: "#fff", color: "#000" },
    fileInput: { marginBottom: "1rem", color: "#fff" },
    button: { padding: "0.75rem", borderRadius: "0.5rem", border: "none", fontWeight: "bold", cursor: "pointer", backgroundColor: "#3b82f6", color: "#fff", transition: "background 0.2s" },
    closeButton: { position: "absolute", top: "1rem", right: "1rem", fontSize: "1.5rem", background: "none", border: "none", color: "#fff", cursor: "pointer" }
  };

  return (
    <div style={styles.overlay}>
      <div style={styles.modal}>
        <button style={styles.closeButton} onClick={onClose}>&times;</button>
        <h2 style={{ textAlign: "center", fontSize: "1.75rem", fontWeight: "bold" }}>Modifier la formation</h2>
        <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
          <input style={styles.input} value={title} onChange={e => setTitle(e.target.value)} placeholder="Titre" required />
          <input style={styles.input} value={duration} onChange={e => setDuration(e.target.value)} placeholder="Durée (ex: 3h)" required />
          <textarea style={styles.textarea} value={description} onChange={e => setDescription(e.target.value)} placeholder="Description de la formation" required />
          <input type="file" style={styles.fileInput} onChange={e => setFile(e.target.files?.[0] || null)} />
          <button type="submit" style={styles.button} disabled={loading} onMouseOver={e => (e.currentTarget.style.backgroundColor = "#2563eb")} onMouseOut={e => (e.currentTarget.style.backgroundColor = "#3b82f6")}>
            {loading ? "Sauvegarde en cours..." : "Sauvegarder"}
          </button>
        </form>
      </div>
    </div>
  );
}