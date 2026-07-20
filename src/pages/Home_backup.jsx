import { useState, useEffect } from "react";
import NoteForm from "../components/NoteForm";
import NoteList from "../components/NoteList";

function Home() {

const [notes, setNotes] = useState(() => {
  const [editingNote, setEditingNote] = useState(null);
  const savedNotes = localStorage.getItem("notes");

  return savedNotes ? JSON.parse(savedNotes) : [];
});
  // Not Ekle
  const addNote = (title, content) => {
    const newNote = {
      id: Date.now(),
      title,
      content,
    };

    setNotes([...notes, newNote]);
  };

  // Not Sil
  const deleteNote = (id) => {
    const updatedNotes = notes.filter((note) => note.id !== id);

    setNotes(updatedNotes);
  };
const updateNote = (id, title, content) => {
  const updatedNotes = notes.map((note) =>
    note.id === id
      ? { ...note, title, content }
      : note
  );

  setNotes(updatedNotes);
  setEditingNote(null);
};

useEffect(() => {
  localStorage.setItem("notes", JSON.stringify(notes));
}, [notes]);


  return (
    <div className="container mt-5">

      <h1 className="text-center mb-4">
        📝 Quick Notes
      </h1>

      <NoteForm addNote={addNote} />

      <NoteList
        notes={notes}
        deleteNote={deleteNote}
      />

    </div>
  );
}

export default Home;