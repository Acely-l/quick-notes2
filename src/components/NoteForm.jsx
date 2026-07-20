import { useState } from "react";

function NoteForm({ addNote }) {

  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  const handleSubmit = () => {

    if (title.trim() === "" || content.trim() === "") {
      alert("Lütfen tüm alanları doldurun.");
      return;
    }

    addNote(title, content);

    setTitle("");
    setContent("");
  };

  return (
    <div className="card p-4">

      <input
        className="form-control mb-3"
        placeholder="Başlık"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <textarea
        className="form-control mb-3"
        rows="4"
        placeholder="Notunuzu yazın..."
        value={content}
        onChange={(e) => setContent(e.target.value)}
      ></textarea>

      <button
        className="btn btn-primary"
        onClick={handleSubmit}
      >
        Kaydet
      </button>

    </div>
  );
  
}

export default NoteForm;
 