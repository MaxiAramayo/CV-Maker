import { useState, useCallback } from 'react';

const STORAGE_KEY = 'procv_saved_cvs';

export interface SavedCV {
  id: string;
  name: string;
  markdown: string;
  template: string;
  primaryColor: string;
  profileImage: string | null;
  savedAt: string; // ISO string
}

function load(): SavedCV[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as SavedCV[]) : [];
  } catch {
    return [];
  }
}

function persist(saves: SavedCV[]) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(saves));
}

export function useSavedCVs() {
  const [saves, setSaves] = useState<SavedCV[]>(() => load());

  const saveCV = useCallback(
    (
      name: string,
      markdown: string,
      template: string,
      primaryColor: string,
      profileImage: string | null
    ): SavedCV => {
      const newSave: SavedCV = {
        id: `cv_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
        name: name.trim() || 'Untitled CV',
        markdown,
        template,
        primaryColor,
        profileImage,
        savedAt: new Date().toISOString(),
      };
      setSaves(prev => {
        const next = [newSave, ...prev];
        persist(next);
        return next;
      });
      return newSave;
    },
    []
  );

  const deleteCV = useCallback((id: string) => {
    setSaves(prev => {
      const next = prev.filter(s => s.id !== id);
      persist(next);
      return next;
    });
  }, []);

  const renameCV = useCallback((id: string, newName: string) => {
    setSaves(prev => {
      const next = prev.map(s =>
        s.id === id ? { ...s, name: newName.trim() || 'Untitled CV' } : s
      );
      persist(next);
      return next;
    });
  }, []);

  const overwriteCV = useCallback(
    (
      id: string,
      markdown: string,
      template: string,
      primaryColor: string,
      profileImage: string | null
    ) => {
      setSaves(prev => {
        const next = prev.map(s =>
          s.id === id
            ? { ...s, markdown, template, primaryColor, profileImage, savedAt: new Date().toISOString() }
            : s
        );
        persist(next);
        return next;
      });
    },
    []
  );

  return { saves, saveCV, deleteCV, renameCV, overwriteCV };
}
