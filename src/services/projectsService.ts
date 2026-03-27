import { addDoc, collection, deleteDoc, doc, getDocs, updateDoc } from "firebase/firestore";
import { db } from "../firebase";

const projectsCol = collection(db, "projects");

export const getProjects = async () => {
  const snapshot = await getDocs(projectsCol);
  return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
};

export const addProject = async (data: { title: string; image?: string; createdAt: any }) => {
  await addDoc(projectsCol, data);
};

export const updateProject = async (id: string, data: { title?: string; image?: string }) => {
  const docRef = doc(db, "projects", id);
  await updateDoc(docRef, data);
};

export const deleteProject = async (id: string) => {
  const docRef = doc(db, "projects", id);
  await deleteDoc(docRef);
};