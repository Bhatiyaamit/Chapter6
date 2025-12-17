import { useEffect, useState } from "react";

function NoteForm({ addNote, editingNote, updateNote }) {
  const [text, setText] = useState("");

  useEffect(() => {
    if (editingNote) {
      setText(editingNote.text);
    }
  }, [editingNote]);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (editingNote) {
      updateNote(editingNote.id, text);
    } else {
      addNote(text);
    }

    setText("");
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Enter note"
      />
      <button type="submit">
        {editingNote ? "Update" : "Add"}
      </button>
    </form>
  );
}

export default NoteForm;