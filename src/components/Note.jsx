function getReadableTextColor(hexColor) {
  const sanitizedColor = hexColor.replace("#", "");

  if (sanitizedColor.length !== 6) {
    return "#143047";
  }

  const red = Number.parseInt(sanitizedColor.slice(0, 2), 16);
  const green = Number.parseInt(sanitizedColor.slice(2, 4), 16);
  const blue = Number.parseInt(sanitizedColor.slice(4, 6), 16);
  const luminance = (0.299 * red + 0.587 * green + 0.114 * blue) / 255;

  return luminance > 0.62 ? "#143047" : "#f8fdff";
}

function Note({
  note,
  onDelete,
  onDragStart,
  onDragOver,
  onDrop,
  onDragEnd,
  isDragging,
}) {
  const textColor = getReadableTextColor(note.color);

  return (
    <article
      className={`note-card ${isDragging ? "dragging" : ""}`}
      style={{ backgroundColor: note.color, color: textColor }}
      draggable
      onDragStart={() => onDragStart(note.id)}
      onDragOver={onDragOver}
      onDrop={() => onDrop(note.id)}
      onDragEnd={onDragEnd}
    >
      <div className="note-topbar">
        <span className="drag-handle" aria-hidden="true">
          ⋮⋮
        </span>
        <span className="drag-label">Arrastrar</span>
      </div>

      <button
        type="button"
        className="delete-button"
        onClick={() => onDelete(note.id)}
        aria-label="Eliminar nota"
      >
        ×
      </button>

      <p>{note.text}</p>
    </article>
  );
}

export default Note;
