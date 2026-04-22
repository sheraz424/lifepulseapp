import React from 'react';
import './QuestionTypes.css';

export default function RangeQuestion({ question, value, onChange }) {
  const current = value !== undefined ? value : Math.floor((question.min + question.max) / 2);

  return (
    <div className="qt-wrapper">
      <div className="slider-value">
        <span>{current}</span>
        <small>{question.unit}</small>
      </div>
      <input
        type="range"
        min={question.min}
        max={question.max}
        step={question.step}
        value={current}
        onChange={(e) => onChange(question.id, Number(e.target.value))}
        className="slider-input range-input"
      />
      <div className="slider-labels">
        <span>{question.min}</span>
        <span>{question.max}</span>
      </div>
    </div>
  );
}
