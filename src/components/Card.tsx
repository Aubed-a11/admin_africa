// src/components/Card.tsx
import React from "react";

interface CardProps {
  item: {
    title: string;
    duration: string;
    description: string;
    image?: string;
  };
  onEdit: () => void;
  onDelete: () => void;
}

export default function Card({ item, onEdit, onDelete }: CardProps) {
  const styles: { [key: string]: React.CSSProperties } = {
    card: {
      backgroundColor: "#1f1f1f",
      borderRadius: "1rem",
      padding: "1rem",
      display: "flex",
      flexDirection: "column",
      gap: "0.5rem",
      color: "#fff",
      boxShadow: "0 4px 10px rgba(0,0,0,0.3)"
    },
    image: { width: "100%", borderRadius: "0.75rem", objectFit: "cover", maxHeight: "150px" },
    title: { fontSize: "1.25rem", fontWeight: "bold" },
    duration: { fontSize: "0.9rem", color: "#a0a0a0" },
    description: { fontSize: "1rem", marginTop: "0.25rem" },
    buttonContainer: { display: "flex", justifyContent: "space-between", marginTop: "0.5rem" },
    button: {
      padding: "0.5rem 1rem",
      borderRadius: "0.5rem",
      border: "none",
      fontWeight: "bold",
      cursor: "pointer",
      transition: "background 0.2s"
    },
    editButton: { backgroundColor: "#3b82f6", color: "#fff" },
    deleteButton: { backgroundColor: "#ef4444", color: "#fff" }
  };

  return (
    <div style={styles.card}>
      {item.image && <img src={item.image} alt={item.title} style={styles.image} />}
      <div style={styles.title}>{item.title}</div>
      <div style={styles.duration}>{item.duration}</div>
      <div style={styles.description}>{item.description}</div>
      <div style={styles.buttonContainer}>
        <button
          style={{ ...styles.button, ...styles.editButton }}
          onClick={onEdit}
          onMouseOver={e => (e.currentTarget.style.backgroundColor = "#2563eb")}
          onMouseOut={e => (e.currentTarget.style.backgroundColor = "#3b82f6")}
        >
          Modifier
        </button>
        <button
          style={{ ...styles.button, ...styles.deleteButton }}
          onClick={onDelete}
          onMouseOver={e => (e.currentTarget.style.backgroundColor = "#b91c1c")}
          onMouseOut={e => (e.currentTarget.style.backgroundColor = "#ef4444")}
        >
          Supprimer
        </button>
      </div>
    </div>
  );
}