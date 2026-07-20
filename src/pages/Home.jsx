import { useState, useEffect } from "react";
import NoteForm from "../components/NoteForm";
import NoteList from "../components/NoteList";

function Home() {
  const [notes, setNotes] = useState(() => {
    const savedNotes = localStorage.getItem("notes");
    return savedNotes ? JSON.parse(savedNotes) : [];
  });

  const [editingNote, setEditingNote] = useState(null);

  useEffect(() => {
    localStorage.setItem("notes", JSON.stringify(notes));
  }, [notes]);

  const addNote = (title, content) => {
    const newNote = {
      id: Date.now(),
      title,
      content,
    };

    setNotes([...notes, newNote]);
  };

  const deleteNote = (id) => {
    setNotes(notes.filter((note) => note.id !== id));
  };

  const updateNote = (id, title, content) => {
    setNotes(
      notes.map((note) =>
        note.id === id ? { ...note, title, content } : note
      )
    );

    setEditingNote(null);
  };

  return (
    <div className="container mt-5">
      <h1 className="text-center mb-4">📝 Quick Notes</h1>

      <NoteForm
        addNote={addNote}
        editingNote={editingNote}
        updateNote={updateNote}
      />

      <NoteList
        notes={notes}
        deleteNote={deleteNote}
        setEditingNote={setEditingNote}
      />
    </div>
  );
}

export default Home;