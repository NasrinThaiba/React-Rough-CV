import { useState } from "react";
import "../styles/Editor.css";

export default function GeneralInfo({ onSubmit }) {
  const [edit, setEdit] = useState(true);

  const [info, setInfo] = useState({
    name: "",
    dob: "",
    gender: "",
    email: "",
    phone: "",
    address: "",
  });

  function handleChange(e) {
    setInfo({ ...info, [e.target.name]: e.target.value });
  }

  function handleSubmit() {
    setEdit(false);
    onSubmit(info);
  }

  function handleEdit() {
    setEdit(true);
  }

  return (
    <div className="section">   
      <h2>General Information</h2>

      {edit ? (
        <form className="form">
          <input type="text" name="name" placeholder="Name" value={info.name} onChange={handleChange} />
          <input type="date" name="dob" value={info.dob} onChange={handleChange} />
          <input type="email" name="email" placeholder="Email" value={info.email} onChange={handleChange} />
          <input type="number" name="phone" placeholder="Phone" value={info.phone} onChange={handleChange} />
          <textarea name="address" placeholder="Address" value={info.address} onChange={handleChange} />
          <div className="gender">
            <label> <input type="radio" name="gender" value="male" checked={info.gender === "male"} onChange={handleChange}/>
              Male
            </label>
            <label> <input type="radio" name="gender" value="female" checked={info.gender === "female"} onChange={handleChange}/>
              Female
            </label>
            <label> <input type="radio" name="gender" value="other" checked={info.gender === "other"} onChange={handleChange} />
              Other
            </label>
          </div>
  
          <button type="button" onClick={handleSubmit}> Submit </button>
        </form>

      ) : (
        <div className="display">
          <p><strong>Name:</strong> {info.name}</p>
          <p><strong>DOB:</strong> {info.dob}</p>
          <p><strong>Gender:</strong> {info.gender}</p>
          <p><strong>Email:</strong> {info.email}</p>
          <p><strong>Phone:</strong> {info.phone}</p>
          <p><strong>Address:</strong> {info.address}</p>


          <button onClick={handleEdit}>Edit</button>
        </div>
      )}
    </div>
  );
}
