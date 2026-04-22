import React from 'react';
import './QuestionTypes.css';

export default function EmojiScaleQuestion({ question, value, onChange }) {
  return (
    <div className="qt-wrapper">
      <div className="emoji-scale">
        {question.options.map((emoji, i) => (
          <button
            key={i}
            className={`emoji-btn ${value === i ? 'selected' : ''}`}
            onClick={() => onChange(question.id, i)}
            type="button"
          >
            <span className="emoji">{emoji}</span>
            <span className="emoji-label">{question.labels[i]}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
