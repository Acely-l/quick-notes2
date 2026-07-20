function NoteList({ notes, deleteNote, setEditingNote }) {
  if (notes.length === 0) {
    return (
      <p className="text-center text-muted">
        No notes yet.
      </p>
    );
  }

  return (
    <div>
      {notes.map((note) => (
        <div key={note.id} className="card mb-3 shadow-sm">
          <div className="card-body">
            <h5>{note.title}</h5>

            <p>{note.content}</p>

            <button
              className="btn btn-warning me-2"
              onClick={() => setEditingNote(note)}
            >
              Edit
            </button>

            <button
              className="btn btn-danger"
              onClick={() => deleteNote(note.id)}
            >
              Delete
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}

export default NoteList;