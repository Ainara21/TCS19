import { useState } from "react";
import { useColor } from "../context/ColorContext";
import useNotes from "../hooks/useNotes";
import Note from "./Note";

function NoteBoard() {
  const { selectedColor } = useColor();
  const { notes, addNote, deleteNote, moveNote, sortNotesByColor, maxNotes } =
    useNotes();
  const [noteText, setNoteText] = useState("");
  const [message, setMessage] = useState("");
  const [draggedNoteId, setDraggedNoteId] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();

    const result = addNote(noteText, selectedColor);

    if (!result.ok) {
      setMessage(result.message);
      return;
    }

    setMessage("");
    setNoteText("");
  };

  const handleDragStart = (noteId) => {
    setDraggedNoteId(noteId);
  };

  const handleDragOver = (event) => {
    event.preventDefault();
  };

  const handleDrop = (targetId) => {
    moveNote(draggedNoteId, targetId);
    setDraggedNoteId("");
  };

  const handleDragEnd = () => {
    setDraggedNoteId("");
  };

  return (
    <section className="board-card">
      <div className="board-header">
        <div>
          <p className="eyebrow">Tablero</p>
          <h2>Notas adhesivas</h2>
          <p>
            Crea recordatorios rápidos, ordénalos visualmente por color y
            elimina lo que ya no necesites.
          </p>
          <p className="board-tip">
            Para mover una nota, arrástrala desde cualquier parte de la tarjeta
            y suéltala sobre otra.
          </p>
        </div>

        <div className="board-actions">
          <button
            type="button"
            className="sort-button"
            onClick={sortNotesByColor}
          >
            Ordenar por color
          </button>
          <span className="counter-pill">
            {notes.length}/{maxNotes} notas
          </span>
        </div>
      </div>

      <form className="note-form" onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Escribe una nota..."
          value={noteText}
          onChange={(event) => setNoteText(event.target.value)}
        />
        <button type="submit">Añadir nota</button>
      </form>

      {message && <p className="feedback-message">{message}</p>}

      {notes.length === 0 ? (
        <p className="empty-state">
          Todavía no hay notas. Añade la primera para empezar el tablero.
        </p>
      ) : (
        <div className="notes-grid">
          {notes.map((note) => (
            <Note
              key={note.id}
              note={note}
              onDelete={deleteNote}
              onDragStart={handleDragStart}
              onDragOver={handleDragOver}
              onDrop={handleDrop}
              onDragEnd={handleDragEnd}
              isDragging={draggedNoteId === note.id}
            />
          ))}
        </div>
      )}
    </section>
  );
}

export default NoteBoard;
