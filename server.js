
require("dotenv").config();

const express = require("express");
const cors = require("cors");
const Groq = require("groq-sdk");

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Initialize Groq
const groq = process.env.GROQ_API_KEY
  ? new Groq({ apiKey: process.env.GROQ_API_KEY })
  : null;

// Health check
app.get("/api/health", (req, res) => {
  res.json({
    ok: true,
    service: "AIverse backend",
    aiConfigured: Boolean(process.env.GROQ_API_KEY),
  });
});


// AI Tutor endpoint
app.post("/api/ask", async (req, res) => {
  try {
    const { question } = req.body || {};

    if (!question || typeof question !== "string" || !question.trim()) {
      return res.status(400).json({
        error: "Please enter a question.",
      });
    }

    if (!groq) {
      return res.status(500).json({
        error: "GROQ_API_KEY is missing. Add it to backend/.env and restart the server.",
      });
    }

    const completion = await groq.chat.completions.create({
      model: process.env.GROQ_MODEL || "openai/gpt-oss-20b",
      messages: [
        {
          role: "system",
          content:
            "You are AIverse AI Tutor. Explain AI, programming, and computer science concepts in simple, beginner-friendly language. Use examples and step-by-step explanations when helpful.",
        },
        {
          role: "user",
          content: question.trim(),
        },
      ],
      temperature: 0.7,
      max_completion_tokens: 1024,
    });

    const answer =
      completion.choices?.[0]?.message?.content?.trim();

    if (!answer) {
      return res.status(502).json({
        error: "The AI returned an empty response. Please try again.",
      });
    }

    return res.json({ answer });
  } catch (error) {
    console.error(
      "AI Tutor error:",
      error.status || "",
      error.message || "Unknown error"
    );

    return res.status(500).json({
      error: "The AI Tutor could not answer your question. Check the API key, model, and server logs.",
    });
  }
});
// AI Quiz Generator endpoint
app.post("/api/generate-quiz", async (req, res) => {
try {
const {
topic,
difficulty = "Easy",
numQuestions = 5
} = req.body || {};


// Validate topic
if (!topic || typeof topic !== "string" || !topic.trim()) {
  return res.status(400).json({
    error: "Please enter a valid topic."
  });
}

// Check Groq API
if (!groq) {
  return res.status(500).json({
    error: "GROQ_API_KEY is missing."
  });
}

// Validate difficulty
if (!["Easy", "Medium", "Hard"].includes(difficulty)) {
  return res.status(400).json({
    error: "Invalid difficulty level."
  });
}

// Validate question count
if (![5, 10, 15].includes(Number(numQuestions))) {
  return res.status(400).json({
    error: "Choose 5, 10, or 15 questions."
  });
}

const completion = await groq.chat.completions.create({
  model: process.env.GROQ_MODEL || "openai/gpt-oss-20b",

  messages: [
    {
      role: "system",
      content: `You are an expert quiz generator.


Generate multiple-choice questions for students.

Return ONLY valid JSON in this exact format:

{
"questions": [
{
"question": "Question text",
"options": [
"Option A",
"Option B",
"Option C",
"Option D"
],
"answer": "Correct option",
"explanation": "Explanation of the answer"
}
]
}

Rules:

1. Every question must have exactly four options.
2. Only one option must be correct.
3. The answer must exactly match one of the options.
4. Questions must be educational and accurate.
5. Do not include markdown or extra text.`     },    
  {        role: "user",        content:`Generate ${Number(numQuestions)} multiple-choice questions.

Topic: ${topic.trim()}
Difficulty: ${difficulty}

Return exactly ${Number(numQuestions)} questions.\``
}
    ],


  temperature: 0.7,
  max_completion_tokens: 4000,
  response_format: {
    type: "json_object"
  }
});

const content =
  completion.choices?.[0]?.message?.content;

if (!content) {
  throw new Error("Empty AI response.");
}

const quizData = JSON.parse(content);

if (
  !Array.isArray(quizData.questions) ||
  quizData.questions.length !== Number(numQuestions)
) {
  throw new Error("Invalid quiz format returned by AI.");
}

// Validate every question
for (const question of quizData.questions) {
  if (
    typeof question.question !== "string" ||
    !Array.isArray(question.options) ||
    question.options.length !== 4 ||
    typeof question.answer !== "string" ||
    !question.options.includes(question.answer) ||
    typeof question.explanation !== "string"
  ) {
    throw new Error("AI returned an invalid question.");
  }
}

return res.json(quizData);


} catch (error) {
console.error("Quiz Generator Error:", error.message);


return res.status(500).json({
  error: "Unable to generate quiz. Please try again."
});


}
});


// Start server
app.listen(PORT, () => {
  console.log(`AIverse backend running at http://localhost:${PORT}`);
});
