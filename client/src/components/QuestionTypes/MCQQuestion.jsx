import React from 'react';
import './QuestionTypes.css';

export default function MCQQuestion({ question, value, onChange }) {
  return (
    <div className="qt-wrapper">
      <div className="mcq-list">
        {question.options.map((option, i) => (
          <button
            key={i}
            className={`mcq-btn ${value === i ? 'selected' : ''}`}
            onClick={() => onChange(question.id, i)}
            type="button"
          >
            <span className="mcq-dot" />
            {option}
          </button>
        ))}
      </div>
    </div>
  );
}
