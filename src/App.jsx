import "./styles/Layout.css";
import GeneralInfo from "./components/GeneralInfo";
import Education from "./components/Education";
import Experience from "./components/Experience";
import CVPreview from "./components/CVPreview";
import { useState } from "react";

function App() {
  const [general, setGeneral] = useState({});
  const [education, setEducation] = useState({});
  const [experience, setExperience] = useState({});

  return (
    <div className="cv-container">

      <div className="cv-editor">
        <h1>CV Editor</h1>
        <GeneralInfo onSubmit={setGeneral} />
        <Education onSubmit={setEducation} />
        <Experience onSubmit={setExperience} />
      </div>

      <div className="cv-preview">
        <h1>CV Preview</h1>
        <CVPreview 
          generalInfo={general}
          educationDetail={education}
          experienceDetail={experience}
        />
      </div>

    </div>
  );
}

export default App;
