import React from "react";

export default function QuestionCard({ question, onSelect }) {
  return (
    <div className="card">
      <h3>{question}</h3>
      <button onClick={() => onSelect(1)}>Rarely (1)</button>
      <button onClick={() => onSelect(3)}>Sometimes (3)</button>
      <button onClick={() => onSelect(5)}>Often (5)</button>
    </div>
  );
}