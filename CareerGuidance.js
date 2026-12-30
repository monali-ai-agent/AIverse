import { useState } from "react";

function CareerGuidance() {

  const [career, setCareer] = useState("");

  const careers = {
    "AI Engineer": {
      skills: [
        "Python",
        "Machine Learning",
        "Deep Learning",
        "TensorFlow"
      ],
      projects: [
        "Chatbot",
        "Image Classifier",
        "Recommendation System"
      ]
    },

    "Data Scientist": {
      skills: [
        "Python",
        "Statistics",
        "Data Analysis",
        "SQL"
      ],
      projects: [
        "Sales Dashboard",
        "Customer Analytics",
        "Prediction Model"
      ]
    },

    "ML Engineer": {
      skills: [
        "Python",
        "ML Algorithms",
        "MLOps",
        "Cloud Computing"
      ],
      projects: [
        "Fraud Detection",
        "Forecasting System",
        "AutoML Tool"
      ]
    }
  };

  return (
    <div>

      <h2>AI Career Guidance 👨‍💻</h2>

      <select
        value={career}
        onChange={(e) =>
          setCareer(e.target.value)
        }
      >

        <option value="">
          Select Career
        </option>

        {Object.keys(careers).map(
          (item) => (
            <option
              key={item}
              value={item}
            >
              {item}
            </option>
          )
        )}

      </select>

      {career && (

        <div>

          <h3>{career}</h3>

          <h4>Required Skills</h4>

          <ul>
            {careers[career].skills.map(
              (skill, index) => (
                <li key={index}>
                  {skill}
                </li>
              )
            )}
          </ul>

          <h4>Suggested Projects</h4>

          <ul>
            {careers[career].projects.map(
              (project, index) => (
                <li key={index}>
                  {project}
                </li>
              )
            )}
          </ul>

        </div>

      )}

    </div>
  );
}

export default CareerGuidance;