import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import ArrowLeft from "../assets/leftarrow.svg";

export default function NotePage() {
  const { id } = useParams();
  const [note, setNote] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (id === "new") {
      setNote({ body: "" });
    } else {
      getNote();
    }
  }, [id]);

  let getNote = async () => {
    const response = await fetch(`/api/notes/${id}/`);
    const data = await response.json();
    setNote(data);
  };

  const updateNote = async () => {
    await fetch(`/api/notes/${note.id}/`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(note),
    });
  };

  const createNote = async () => {
    await fetch(`/api/notes/`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(note),
    });
  };

  const deleteNote = async () => {
    await fetch(`/api/notes/${note.id}/`, {
      method: "DELETE",
    });
    navigate("/");
  };

  const handleSubmit = async () => {
    if (!note) return;
    if (id !== "new" && note.body === "") 
        await deleteNote();
    else if (id === "new" && note.body !== "")
        await createNote();
    else if (id !== "new") 
        await updateNote();
    navigate("/");
  };

  const handleChange = (value) => {
    setNote((note) => ({ ...note, body: value }));
  };
  return (
    <div className="note">
      <div className="note-header">
        <h3>
          <button onClick={handleSubmit}>
            <img src={ArrowLeft} alt="Back" />
          </button>
        </h3>

        {id === "new" ? (
          <button onClick={handleSubmit}>DONE</button>
        ) : (
          <button onClick={deleteNote}>DELETE</button>
        )}
      </div>
      <textarea
        value={note?.body}
        onChange={(e) => handleChange(e.target.value)}
      ></textarea>
    </div>
  );
}
