import "../styles/Preview.css"

export default function CVPreview({ generalInfo, educationDetail, experienceDetail }) {
  return (
    <div className="section-card">

      <div>
      <h3>General Information</h3>
      <p className = "row"><strong>Name</strong> <em>{generalInfo?.name || "—"}</em></p> 
      <p className = "row"><strong>DOB</strong> <em>{generalInfo?.dob || "—"}</em></p>
      <p className = "row"><strong>Gender</strong> <em> {generalInfo?.gender || "—"}</em></p>
      <p className = "row"><strong>Email</strong> <em>{generalInfo?.email || "—"}</em></p>
      <p className = "row"><strong>Phone</strong> <em>{generalInfo?.phone || "—"}</em></p>
      <p className = "row"><strong>Address</strong> <em>{generalInfo?.address || "—"}</em></p>
      </div>

      <hr></hr>

      <div>
      <h3>Educational Experience</h3>
      <p className = "row"><strong>School</strong> <em>{educationDetail?.school || "—"}</em></p>
      <p className = "row"><strong>Study</strong> <em>{educationDetail?.study || "—"}</em></p>
      <p className = "row"><strong>Location</strong> <em>{educationDetail?.location || "—"}</em></p>
      <p className = "row"><strong>Grade</strong> <em>{educationDetail?.grade || "—"}</em></p>
      <p className = "row"><strong>Date</strong> <em>{educationDetail?.date|| "—"}</em></p>
      </div>

      <hr></hr>

      <div>

      <h3>Practical Experience</h3>
      <p className = "row"><strong>Company</strong> <em>{experienceDetail?.company || "—"}</em></p>
      <p className = "row"><strong>Position</strong> <em>{experienceDetail?.position || "—"}</em></p>
      <p className = "row"><strong>Role</strong> <em>{experienceDetail?.role || "—"}</em></p>
      <p className = "row"><strong>From</strong> <em>{experienceDetail?.from || "—"}</em></p>
      <p className = "row"><strong>Until</strong> <em>{experienceDetail?.until || "—"}</em></p>
      </div>

    </div>
  );
}
