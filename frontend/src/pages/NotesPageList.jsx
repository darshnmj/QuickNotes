import { useState,useEffect } from "react";
import ListItems from "../components/ListItems"; 
import AddButton from "../components/addButton";


export default function NotesPageList() {
  const [notes, setNotes] = useState([]);

  useEffect(() => {
    getNotes();
  }, []);

  const getNotes = async () => {
    let response = await fetch("/api/notes/");
    const data = await response.json();
    console.log(data);
    setNotes(data);
  };

  return (
    <div className="notes">
      <div className="notes-header">
        <h2 className="notes-title">&#9782; Notes</h2>
        <p className="notes-count">{notes.length}</p>
      </div>
      <div className="notes-list">
        {notes.map((note,i) => (
        //   <p key={note.id}>{note.body}</p>
          <ListItems key={i} note={note}/>
        ))}
      </div>
      <AddButton/>
    </div>
  );
}
