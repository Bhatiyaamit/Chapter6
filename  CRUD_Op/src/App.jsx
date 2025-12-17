import { useEffect, useState } from "react";
import NoteForm from "./components/NoteForm";
import NotesList from "./components/NotesList";

const API_URL = "http://localhost:5500/notes";

function App() {
  const [notes, setNotes] = useState([]);
  const [editingNote, setEditingNote] = useState(null);

  // READ
  useEffect(() => {
    fetch(API_URL)
      .then(res => res.json())
      .then(data => setNotes(data));
  }, []);

  // CREATE
  const addNote = async (text) => {
    const res = await fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ text })
    });
    const newNote = await res.json();
    setNotes([...notes, newNote]);
  };

  // UPDATE
  const updateNote = async (id, text) => {
    await fetch(`${API_URL}/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ text })
    });

    setNotes(notes.map(n => n.id === id ? { ...n, text } : n));
    setEditingNote(null);
  };

  // DELETE
  const deleteNote = async (id) => {
    await fetch(`${API_URL}/${id}`, { method: "DELETE" });
    setNotes(notes.filter(n => n.id !== id));
  };

  return (
    <div>
      <h2>Notes App</h2>

      <NoteForm
        addNote={addNote}
        editingNote={editingNote}
        updateNote={updateNote}
      />

      <NotesList
        notes={notes}
        onEdit={setEditingNote}
        onDelete={deleteNote}
      />
    </div>
  );
}

export default App;