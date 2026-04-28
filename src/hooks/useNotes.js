import { useEffect, useState } from "react";

const STORAGE_KEY = "tcs19-notes";
const MAX_NOTES = 10;

function getStoredNotes() {
  const savedNotes = localStorage.getItem(STORAGE_KEY);

  if (!savedNotes) {
    return [];
  }

  try {
    const parsedNotes = JSON.parse(savedNotes);
    return Array.isArray(parsedNotes) ? parsedNotes : [];
  } catch {
    return [];
  }
}

function generateId() {
  if (typeof crypto !== "undefined" && crypto.randomUUID) {
    return crypto.randomUUID();
  }

  return `${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
}

function useNotes() {
  const [notes, setNotes] = useState(() => getStoredNotes());

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(notes));
  }, [notes]);

  const addNote = (text, color) => {
    const trimmedText = text.trim();

    if (!trimmedText) {
      return {
        ok: false,
        message: "No puedes añadir una nota vacía.",
      };
    }

    if (notes.length >= MAX_NOTES) {
      return {
        ok: false,
        message: "Has alcanzado el límite de 10 notas.",
      };
    }

    const newNote = {
      id: generateId(),
      text: trimmedText,
      color,
    };

    setNotes((currentNotes) => [newNote, ...currentNotes]);

    return {
      ok: true,
      message: "",
    };
  };

  const deleteNote = (id) => {
    setNotes((currentNotes) => currentNotes.filter((note) => note.id !== id));
  };

  const moveNote = (draggedId, targetId) => {
    if (!draggedId || !targetId || draggedId === targetId) {
      return;
    }

    setNotes((currentNotes) => {
      const draggedIndex = currentNotes.findIndex((note) => note.id === draggedId);
      const targetIndex = currentNotes.findIndex((note) => note.id === targetId);

      if (draggedIndex === -1 || targetIndex === -1) {
        return currentNotes;
      }

      const nextNotes = [...currentNotes];
      const [draggedNote] = nextNotes.splice(draggedIndex, 1);
      nextNotes.splice(targetIndex, 0, draggedNote);

      return nextNotes;
    });
  };

  const sortNotesByColor = () => {
    setNotes((currentNotes) =>
      [...currentNotes].sort((firstNote, secondNote) =>
        firstNote.color.localeCompare(secondNote.color)
      )
    );
  };

  return {
    notes,
    addNote,
    deleteNote,
    moveNote,
    sortNotesByColor,
    maxNotes: MAX_NOTES,
  };
}

export default useNotes;
