import { useState } from 'react';
import { doc, setDoc, getDoc } from 'firebase/firestore';
import { db } from '../services/firebase';
import { defaultPrompts } from '../utils/constants';

export const usePrompts = (user) => {
  const [prompts, setPrompts] = useState({ quiz: '', tutor: '' });

  const loadPrompts = async () => {
    if (!user) return;
    const promptsDocRef = doc(db, "users", user.uid, "settings", "prompts");
    const promptsDoc = await getDoc(promptsDocRef);
    setPrompts(promptsDoc.exists() ? promptsDoc.data() : defaultPrompts);
  };

  const savePrompts = async (newPrompts) => {
    if (!user) return;
    const promptsDocRef = doc(db, "users", user.uid, "settings", "prompts");
    await setDoc(promptsDocRef, newPrompts);
    setPrompts(newPrompts);
  };

  return { prompts, loadPrompts, savePrompts, setPrompts, defaultPrompts };
};