function NoteList({ notes, deleteNote }) {
  return (
    <div className="mt-4">

      {notes.length === 0 ? (
        <p className="text-center text-muted">
          Henüz not eklenmedi.
        </p>
      ) : (
        notes.map((note) => (
          <div key={note.id} className="card mb-3">

            <div className="card-body">

              <h5>{note.title}</h5>

              <p>{note.content}</p>

              <button
                className="btn btn-danger"
                onClick={() => deleteNote(note.id)}
              >
                🗑️ Sil
              </button>

            </div>

          </div>
        ))
      )}

    </div>
  );
}

export default NoteList;