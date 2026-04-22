import React from 'react';
import './QuestionTypes.css';

export default function ImageChoiceQuestion({ question, value, onChange }) {
  return (
    <div className="qt-wrapper">
      <div className="image-grid">
        {question.options.map((option, i) => (
          <button
            key={i}
            className={`image-card ${value === i ? 'selected' : ''}`}
            onClick={() => onChange(question.id, i)}
            type="button"
          >
            <img src={option.img} alt={option.label} loading="lazy" />
            <span>{option.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
