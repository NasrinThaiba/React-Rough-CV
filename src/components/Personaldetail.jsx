import "../styles/personal.css";

export default function PersonalInfo({ general, setGeneral }) {
  
  function handleChange(e) {
    setGeneral({ ...general, [e.target.name]: e.target.value });
  }

  return (
    <div className="section">
      <h2>General Information</h2>

      <form className="form">
        <label>Full Name</label>
        <input
          type="text"
          name="name"
          placeholder="Full Name"
          value={general.name || ""}
          onChange={handleChange}
          required
        />

        <label>Email</label>
        <input
          type="email"
          name="email"
          placeholder="Email"
          value={general.email || ""}
          onChange={handleChange}
          required
        />

        <label>Phone</label>
        <input
          type="text"
          name="phone"
          placeholder="Phone Number"
          value={general.phone || ""}
          onChange={handleChange}
          required
        />

        <label>Address</label>
        <input
          type="text"
          name="address"
          placeholder="Address"
          value={general.address || ""}
          onChange={handleChange}
          required
        />

      </form>
    </div>
  );
}
