import { addDoc, collection, deleteDoc, doc, getDocs, updateDoc } from "firebase/firestore";
import { db } from "../firebase";

const formationsCol = collection(db, "formations");

export const getFormations = async () => {
  const snapshot = await getDocs(formationsCol);
  return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
};

export const addFormation = async (data: { title: string; image?: string; createdAt: any }) => {
  await addDoc(formationsCol, data);
};

export const updateFormation = async (id: string, data: { title?: string; image?: string }) => {
  const docRef = doc(db, "formations", id);
  await updateDoc(docRef, data);
};

export const deleteFormation = async (id: string) => {
  const docRef = doc(db, "formations", id);
  await deleteDoc(docRef);
};