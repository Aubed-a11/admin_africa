import { addDoc, collection, deleteDoc, doc, getDocs, updateDoc } from "firebase/firestore";
import { db } from "../firebase";

const membersCol = collection(db, "members");

export const getMembers = async () => {
  const snapshot = await getDocs(membersCol);
  return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
};

export const addMember = async (data: { name: string; image?: string; role?: string; createdAt: any }) => {
  await addDoc(membersCol, data);
};

export const updateMember = async (id: string, data: { name?: string; image?: string; role?: string }) => {
  const docRef = doc(db, "members", id);
  await updateDoc(docRef, data);
};

export const deleteMember = async (id: string) => {
  const docRef = doc(db, "members", id);
  await deleteDoc(docRef);
};