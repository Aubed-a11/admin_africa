import { getDownloadURL, ref, uploadBytes } from "firebase/storage";
import { storage } from "../firebase";

export const uploadImage = async (file: File) => {
  const storageRef = ref(storage, "images/" + file.name);
  await uploadBytes(storageRef, file);
  return await getDownloadURL(storageRef);
};