
"use client";

import { useState } from "react";
import { database } from "../firebase";
import { ref, push, set, get } from "firebase/database";

export default function Home() {
  const [question, setQuestion] = useState("");
  const [optionA, setOptionA] = useState("");
  const [optionB, setOptionB] = useState("");
  const [optionC, setOptionC] = useState("");
  const [optionD, setOptionD] = useState("");
  const [correctAnswer, setCorrectAnswer] = useState("A");
  const [questions, setQuestions] = useState([]);

  async function saveQuestion() {
    if (
      !question.trim() ||
      !optionA.trim() ||
      !optionB.trim() ||
      !optionC.trim() ||
      !optionD.trim()
    ) {
      alert("Please fill in all fields!");
      return;
    }

    const newQuestion = {
      question,
      optionA,
      optionB,
      optionC,
      optionD,
      correctAnswer,
    };

    const newRef = push(ref(database, "questions"));
    await set(newRef, newQuestion);

    alert("Question saved successfully!");

    setQuestion("");
    setOptionA("");
    setOptionB("");
    setOptionC("");
    setOptionD("");
    setCorrectAnswer("A");

    loadQuestions();
  }

  async function loadQuestions() {
    const snapshot = await get(ref(database, "questions"));

    if (snapshot.exists()) {
      const data = snapshot.val();

      const questionList = Object.entries(data).map(([id, value]) => ({
        id,
        ...value,
      }));

      setQuestions(questionList);
    } else {
      setQuestions([]);
    }
  }

  return (
    <main className="min-h-screen bg-gray-100 p-8">
      <div className="mx-auto max-w-2xl rounded-xl bg-white p-8 shadow-lg">
        <h1 className="mb-6 text-center text-3xl font-bold text-blue-700">
          Quiz Creator
        </h1>

        <div className="space-y-4">
          <input
            className="w-full rounded border p-3"
            placeholder="Enter Quiz Question"
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
          />

          <input
            className="w-full rounded border p-3"
            placeholder="Option A"
            value={optionA}
            onChange={(e) => setOptionA(e.target.value)}
          />

          <input
            className="w-full rounded border p-3"
            placeholder="Option B"
            value={optionB}
            onChange={(e) => setOptionB(e.target.value)}
          />

          <input
            className="w-full rounded border p-3"
            placeholder="Option C"
            value={optionC}
            onChange={(e) => setOptionC(e.target.value)}
          />

          <input
            className="w-full rounded border p-3"
            placeholder="Option D"
            value={optionD}
            onChange={(e) => setOptionD(e.target.value)}
          />

          <select
            className="w-full rounded border p-3"
            value={correctAnswer}
            onChange={(e) => setCorrectAnswer(e.target.value)}
          >
            <option value="A">Correct Answer: A</option>
            <option value="B">Correct Answer: B</option>
            <option value="C">Correct Answer: C</option>
            <option value="D">Correct Answer: D</option>
          </select>

          <button
            onClick={saveQuestion}
            className="w-full rounded bg-blue-600 p-3 font-semibold text-white hover:bg-blue-700"
          >
            Save Question
          </button>

          <button
            onClick={loadQuestions}
            className="w-full rounded bg-gray-700 p-3 font-semibold text-white hover:bg-gray-800"
          >
            View Saved Questions
          </button>
        </div>

        <h2 className="mt-8 mb-4 text-xl font-bold">
          Saved Questions
        </h2>

        {questions.map((q, index) => (
          <div key={q.id} className="mb-4 rounded border p-4">
            <h3 className="font-bold">
              {index + 1}. {q.question}
            </h3>
            <p>A. {q.optionA}</p>
            <p>B. {q.optionB}</p>
            <p>C. {q.optionC}</p>
            <p>D. {q.optionD}</p>
            <p className="mt-2 font-semibold text-green-600">
              Correct Answer: {q.correctAnswer}
            </p>
          </div>
        ))}
      </div>
    </main>
  );
}
