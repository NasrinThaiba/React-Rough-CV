import { useState } from "react";
import "../styles/Editor.css";

export default function Experience({ onSubmit }) {
  const [edit, setEdit] = useState(true);

  const [experience, setExperience] = useState({
    company: "",
    position: "",
    role: "",
    from: "",
    until: "",
  });

  function handleChange(e) {
    setExperience({ ...experience, [e.target.name]: e.target.value });
  }

  function handleSubmit() {
    setEdit(false);
    onSubmit(experience);
  }

  function handleEdit(){
    setEdit(true);
  }

  return (
    <div className="section">
      <h2>Practical Experience</h2>

      {edit ? (
        <form className="form">
          <input type="text" name="company" placeholder="Company Name" value={experience.company} onChange={handleChange} />
          <input type="text" name="position" placeholder="Position Title" value={experience.position} onChange={handleChange} />
          <textarea name="role" placeholder="Main Role" value={experience.role} onChange={handleChange} />
          <input type="date" name="from" value={experience.from} onChange={handleChange}/>
          <input type="date" name="until" value={experience.until} onChange={handleChange} />

          <button type="button" onClick={handleSubmit}> Submit </button>
        </form>

      ) : (
        <div className="display">
          <p><strong>Company:</strong> {experience.company}</p>
          <p><strong>Position:</strong> {experience.position}</p>
          <p><strong>Role:</strong> {experience.role}</p>
          <p><strong>From:</strong> {experience.from}</p>
          <p><strong>Until:</strong> {experience.until}</p>
          <button onClick={handleEdit}>Edit</button>
        </div>
      )}
    </div>
  );
}
