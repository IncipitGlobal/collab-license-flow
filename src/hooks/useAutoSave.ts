
import { useEffect, useCallback } from 'react';
import { PANDORAData } from '@/types/pandora';
import { usePANDORA } from '@/contexts/PANDORAContext';

const AUTO_SAVE_DELAY = 3000; // 3 seconds

export const useAutoSave = () => {
  const { state, markSaved } = usePANDORA();

  const saveToLocalStorage = useCallback((data: PANDORAData) => {
    try {
      const saveData = {
        ...data,
        lastSaved: new Date().toISOString()
      };
      localStorage.setItem('pandora-agreement-draft', JSON.stringify(saveData));
      markSaved();
    } catch (error) {
      console.error('Failed to save to localStorage:', error);
    }
  }, [markSaved]);

  const loadFromLocalStorage = useCallback((): PANDORAData | null => {
    try {
      const saved = localStorage.getItem('pandora-agreement-draft');
      if (saved) {
        return JSON.parse(saved);
      }
    } catch (error) {
      console.error('Failed to load from localStorage:', error);
    }
    return null;
  }, []);

  const clearLocalStorage = useCallback(() => {
    localStorage.removeItem('pandora-agreement-draft');
  }, []);

  // Auto-save effect
  useEffect(() => {
    if (!state.unsavedChanges) return;

    const timeoutId = setTimeout(() => {
      saveToLocalStorage(state);
    }, AUTO_SAVE_DELAY);

    return () => clearTimeout(timeoutId);
  }, [state, state.unsavedChanges, saveToLocalStorage]);

  return {
    saveToLocalStorage,
    loadFromLocalStorage,
    clearLocalStorage,
    lastSaved: state.lastSaved,
    hasUnsavedChanges: state.unsavedChanges
  };
};
