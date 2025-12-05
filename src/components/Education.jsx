import { useState } from "react";
import "../styles/Editor.css";

export default function Education({ onSubmit }) {
  const [edit, setEdit] = useState(true);

  const [educate, setEducate] = useState({
    school: "",
    study: "",
    date: "",
    location: "",
    grade: "",
  });

  function handleChange(e) {
    setEducate({ ...educate, [e.target.name]: e.target.value });
  }

  function handleSubmit() {
    setEdit(false);
    onSubmit(educate); //setGeneral(educate)
  }

  function handleEdit() {
    setEdit(true);
  }

  return (
    <div className="section">
      <h2>Educational Experience</h2>

      {edit? (
        <form className="form">
          <input type="text" name="school" placeholder="School Name" value={educate.school} onChange={handleChange}/>
          <input type="text" name="study" placeholder="Title of Study" value={educate.study} onChange={handleChange}/>
          <input type="text" name="location" placeholder="Location of School" value={educate.location} onChange={handleChange}/>
          <input type="number" name="grade" placeholder="Grade (in Percentage)" value={educate.grade} onChange={handleChange}/>
          <input type="date" name="date" value={educate.date} onChange={handleChange} />

          <button type="button" onClick={handleSubmit}> Submit </button>
        </form>
      ) : (
        <div className="display">
          <p><strong>School:</strong> {educate.school}</p>
          <p><strong>Study:</strong> {educate.study}</p>
          <p><strong>Location:</strong> {educate.location}</p>
          <p><strong>Grade:</strong> {educate.grade}</p>
          <p><strong>Date:</strong> {educate.date}</p>
          <button onClick={handleEdit}>Edit</button>
        </div>
      )}
    </div>
  );
}
