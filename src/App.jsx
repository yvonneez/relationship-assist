import React, { useState } from "react";
import questions from "./questions.js";
import QuestionCard from "./components/QuestionCard.jsx";

export default function App() {
  const [index, setIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  const handleSelect = (value) => {
    setScore(score + value);
    if (index + 1 < questions.length) {
      setIndex(index + 1);
    } else {
      setFinished(true);
    }
  };

  const getResultMessage = () => {
    if (score >= 40) return "You seem to have a thriving relationship.";
    if (score >= 30) return "You might need to work on your relationship, consider counselling. Contact counsellors 09023581885 ";
    return "Your relationship may need serious attention. Contact counsellors 09023581885";
  };

  return (
    <div className="p-6 max-w-xl mx-auto bg-white rounded-2xl shadow-xl mt-10">
      <h1 className="text-2xl font-bold text-center mb-4">Relationship Assessment</h1>

      {!finished ? (
        <div>
          <h3 className="text-lg font-semibold mb-4">{questions[index]}</h3>

          <button
            className="w-full p-3 bg-blue-500 text-white rounded-xl mb-2"
            onClick={() => handleSelect(1)}
          >
            Rarely (1)
          </button>

          <button
            className="w-full p-3 bg-blue-500 text-white rounded-xl mb-2"
            onClick={() => handleSelect(3)}
          >
            Sometimes (3)
          </button>

          <button
            className="w-full p-3 bg-blue-500 text-white rounded-xl"
            onClick={() => handleSelect(5)}
          >
            Often (5)
          </button>
        </div>
      ) : (
        <div className="text-center">
          <h2 className="text-xl font-bold mb-2">Your Score: {score}</h2>
          <p className="text-lg">{getResultMessage()}</p>
        </div>
      )}
    </div>
  );
}
