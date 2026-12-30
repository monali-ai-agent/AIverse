import { useState } from "react";

function AIConceptExplorer() {

  const [topic, setTopic] = useState("");

  const concepts = {

    "Machine Learning":
      "Machine Learning enables computers to learn patterns from data and make predictions.",

    "Deep Learning":
      "Deep Learning uses neural networks with multiple layers to solve complex problems.",

    "Neural Networks":
      "Neural Networks are inspired by the human brain and consist of interconnected nodes.",

    "NLP":
      "Natural Language Processing helps computers understand and generate human language.",

    "Computer Vision":
      "Computer Vision allows machines to interpret and analyze images and videos."

  };

  return (
    <div className="card">

      <h2>🧠 AI Concept Explorer</h2>

      <select
        value={topic}
        onChange={(e) =>
          setTopic(e.target.value)
        }
      >

        <option value="">
          Select a Topic
        </option>

        {Object.keys(concepts).map(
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

      <br />
      <br />

      {topic && (
        <div>

          <h3>{topic}</h3>

          <p>
            {concepts[topic]}
          </p>

        </div>
      )}

    </div>
  );
}

export default AIConceptExplorer;