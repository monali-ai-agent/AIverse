import { useState } from "react";

function Flashcards() {

  const cards = [
    {
      front: "What is Machine Learning?",
      back: "A method where machines learn patterns from data without being explicitly programmed."
    },
    {
      front: "What is Deep Learning?",
      back: "A subset of ML using multi-layer neural networks."
    },
    {
      front: "What is a Neural Network?",
      back: "A system of nodes inspired by the human brain."
    },
    {
      front: "What is NLP?",
      back: "Techniques that help computers understand human language."
    }
  ];

  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);

  const nextCard = () => {
    setFlipped(false);
    setIndex((prev) => (prev + 1) % cards.length);
  };

  return (
    <div className="card">

      <h2>📚 AI Flashcards</h2>

      <div
        onClick={() => setFlipped(!flipped)}
        style={{
          border: "1px solid black",
          padding: "30px",
          cursor: "pointer",
          minHeight: "120px",
          display: "flex",
          alignItems: "center",
          justifyContent: "center"
        }}
      >
        {flipped
          ? cards[index].back
          : cards[index].front}
      </div>

      <br />

      <button onClick={nextCard}>
        Next Card
      </button>

    </div>
  );
}

export default Flashcards;