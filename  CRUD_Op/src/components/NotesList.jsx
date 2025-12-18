function NotesList({ notes, onEdit, onDelete }) {
  return (
    <ul>
      {notes.map((note) => (
        <li key={note.id}>
          {note.text}
          {onEdit && <button onClick={() => onEdit(note)}>Edit</button>}
          {onDelete && (
            <button onClick={() => onDelete(note.id)}>Delete</button>
          )}
          
        </li>
      ))}
    </ul>
  );
}

export default NotesList;