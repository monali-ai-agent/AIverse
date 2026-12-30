import React, { useState } from "react";
import "./AIQuizGenerator.css";

function AIQuizGenerator() {
  const [topic, setTopic] = useState("");
  const [difficulty, setDifficulty] = useState("Easy");
  const [questionCount, setQuestionCount] = useState(5);
  const [questions, setQuestions] = useState([]);
  const [answers, setAnswers] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const generateQuiz = async () => {
    if (!topic.trim()) {
      alert("Please enter a topic!");
      return;
    }

    setLoading(true);
    setSubmitted(false);
    setAnswers({});
    setQuestions([]);

    try {
      const response = await fetch(
        "http://localhost:5000/api/generate-quiz",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            topic,
            difficulty,
            numQuestions: questionCount,
          }),
        }
      );

      if (!response.ok) {
        throw new Error("Unable to generate quiz");
      }

      const data = await response.json();

      setQuestions(data.questions || []);

    } catch (error) {
      console.error(error);
      alert("Unable to generate quiz. Check your backend connection.");
    } finally {
      setLoading(false);
    }
  };

  const handleAnswer = (questionIndex, option) => {
    if (submitted) return;

    setAnswers({
      ...answers,
      [questionIndex]: option,
    });
  };

  const calculateScore = () => {
    return questions.filter(
      (question, index) =>
        answers[index] === question.answer
    ).length;
  };

  const submitQuiz = () => {
    if (Object.keys(answers).length !== questions.length) {
      alert("Please answer all questions!");
      return;
    }

    setSubmitted(true);
  };

  const restartQuiz = () => {
    setQuestions([]);
    setAnswers({});
    setSubmitted(false);
    setTopic("");
  };

  const score = calculateScore();

  const percentage = questions.length
    ? Math.round((score / questions.length) * 100)
    : 0;

  return (
    <div className="quiz-container">

      <div className="quiz-header">
        <h1>🧠 AI Quiz Generator</h1>
        <p>Test your knowledge with AI-powered quizzes!</p>
      </div>

      {!questions.length && (
        <div className="quiz-settings">

          <label>Enter Topic</label>

          <input
            type="text"
            placeholder="Example: Machine Learning"
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
          />

          <label>Difficulty Level</label>

          <select
            value={difficulty}
            onChange={(e) => setDifficulty(e.target.value)}
          >
            <option>Easy</option>
            <option>Medium</option>
            <option>Hard</option>
          </select>

          <label>Number of Questions</label>

          <select
            value={questionCount}
            onChange={(e) => setQuestionCount(Number(e.target.value))}
          >
            <option value={5}>5 Questions</option>
            <option value={10}>10 Questions</option>
            <option value={15}>15 Questions</option>
          </select>

          <button
            className="generate-btn"
            onClick={generateQuiz}
            disabled={loading}
          >
            {loading ? "Generating..." : "✨ Generate Quiz"}
          </button>

        </div>
      )}

      {questions.length > 0 && (
        <div className="questions-section">

          <h2>{topic} Quiz</h2>

          <p>
            Difficulty: {difficulty} | Questions: {questions.length}
          </p>

          {questions.map((question, index) => (

            <div className="question-card" key={index}>

              <h3>
                Q{index + 1}. {question.question}
              </h3>

              <div className="options">

                {question.options.map((option, optionIndex) => {

                  const isCorrect = option === question.answer;
                  const isSelected = answers[index] === option;

                  let optionClass = "";

                  if (submitted && isCorrect) {
                    optionClass = "correct";
                  } else if (submitted && isSelected && !isCorrect) {
                    optionClass = "incorrect";
                  } else if (isSelected) {
                    optionClass = "selected";
                  }

                  return (
                    <button
                      key={optionIndex}
                      className={`option-btn ${optionClass}`}
                      onClick={() => handleAnswer(index, option)}
                      disabled={submitted}
                    >
                      {option}
                    </button>
                  );
                })}

              </div>

              {submitted && (
                <p className="explanation">
                  💡 {question.explanation}
                </p>
              )}

            </div>

          ))}

          {!submitted ? (

            <button
              className="submit-btn"
              onClick={submitQuiz}
            >
              Submit Quiz
            </button>

          ) : (

            <div className="result-card">

              <h2>🎉 Quiz Completed!</h2>

              <h1>{score} / {questions.length}</h1>

              <h3>{percentage}% Score</h3>

              <p>
                {percentage >= 80
                  ? "Excellent! You have a great understanding! 🏆"
                  : percentage >= 50
                  ? "Good job! Keep practicing! ⭐"
                  : "Keep learning. You can improve! 💪"}
              </p>

              <button
                className="generate-btn"
                onClick={restartQuiz}
              >
                Generate New Quiz
              </button>

            </div>

          )}

        </div>
      )}

    </div>
  );
}

export default AIQuizGenerator;