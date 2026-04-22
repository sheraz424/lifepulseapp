import React from 'react';
import './QuestionTypes.css';

export default function SliderQuestion({ question, value, onChange }) {
  const current = value !== undefined ? value : question.min;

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
        className="slider-input"
      />
      <div className="slider-labels">
        <span>{question.min}</span>
        <span>{question.max}</span>
      </div>
    </div>
  );
}
