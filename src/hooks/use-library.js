import { useState } from 'react';
import { addDoc, collection, deleteDoc, doc } from 'firebase/firestore';
import { db } from '../services/firebase';

export const useLibrary = (user) => {
  const [libraryItems, setLibraryItems] = useState([]);

  const addLibraryItem = async (item) => {
    if(!user) return;
    const docRef = await addDoc(collection(db, "users", user.uid, "library"), item);
    setLibraryItems([...libraryItems, {id: docRef.id, ...item}]);
  };

  const removeLibraryItem = async (id) => {
    if(!user) return;
    await deleteDoc(doc(db, "users", user.uid, "library", id));
    setLibraryItems(libraryItems.filter(item => item.id !== id));
  };

  return { libraryItems, addLibraryItem, removeLibraryItem, setLibraryItems };
};