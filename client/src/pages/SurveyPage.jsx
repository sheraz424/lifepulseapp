import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { questions } from '../data/questions';
import api from '../utils/axiosInstance';

const SurveyPage = () => {
    const [currentPage, setCurrentPage] = useState(0);
    const [answers, setAnswers] = useState({});
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();
    
    const questionsPerPage = 3;
    const totalPages = Math.ceil(questions.length / questionsPerPage);
    const startIndex = currentPage * questionsPerPage;
    const currentQuestions = questions.slice(startIndex, startIndex + questionsPerPage);
    const progress = (Object.keys(answers).length / questions.length) * 100;

    useEffect(() => {
        loadSavedAnswers();
    }, []);

    const loadSavedAnswers = async () => {
        try {
            const res = await api.get('/survey/me');
            if (res.data.answers) setAnswers(res.data.answers);
        } catch (err) { console.error(err); }
    };

    const handleAnswer = (questionId, value) => {
        setAnswers(prev => ({ ...prev, [questionId]: value }));
    };

    const handleSubmit = async () => {
        setLoading(true);
        try {
            await api.post('/survey/submit', { answers });
            navigate('/results');
        } catch (err) { alert('Failed to save'); }
        finally { setLoading(false); }
    };

    const renderInput = (q, val, onChange) => {
        if (q.type === 'slider') {
            return <input type="range" min={q.min} max={q.max} value={val !== undefined ? val : q.min} onChange={(e) => onChange(q.id, Number(e.target.value))} style={{ width: '100%' }} />;
        }
        if (q.type === 'emojiscale') {
            return (
                <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
                    {q.options.map((emoji, i) => (
                        <button key={i} onClick={() => onChange(q.id, i)} style={{ fontSize: '30px', padding: '10px', background: val === i ? '#4CAF50' : '#f0f0f0', border: 'none', borderRadius: '10px', cursor: 'pointer' }}>
                            {emoji}
                        </button>
                    ))}
                </div>
            );
        }
        if (q.type === 'imagechoice') {
            return (
                <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
                    {q.options.map((opt, i) => (
                        <button key={i} onClick={() => onChange(q.id, i)} style={{ padding: '10px', margin: '5px', background: val === i ? '#4CAF50' : '#f0f0f0', border: 'none', borderRadius: '8px', cursor: 'pointer' }}>
                            {opt}
                        </button>
                    ))}
                </div>
            );
        }
        if (q.type === 'mcq') {
            return (
                <div>
                    {q.options.map((opt, i) => (
                        <label key={i} style={{ display: 'block', margin: '10px 0' }}>
                            <input type="radio" name={q.id} value={i} checked={val === i} onChange={(e) => onChange(q.id, parseInt(e.target.value))} />
                            {' '}{opt}
                        </label>
                    ))}
                </div>
            );
        }
        return <input type="text" value={val || ''} onChange={(e) => onChange(q.id, e.target.value)} style={{ width: '100%', padding: '10px' }} />;
    };

    return (
        <div style={{ padding: '20px', maxWidth: '800px', margin: 'auto', minHeight: '100vh' }}>
            <h2 style={{ textAlign: 'center' }}>Life Assessment Survey</h2>
            
            <div style={{ background: '#ddd', borderRadius: '10px', height: '20px', margin: '20px 0' }}>
                <div style={{ background: '#4CAF50', width: progress + '%', height: '20px', borderRadius: '10px', transition: 'width 0.3s' }}></div>
            </div>
            <p style={{ textAlign: 'center' }}>{Math.round(progress)}% Complete</p>
            
            <div style={{ textAlign: 'center', marginBottom: '20px' }}>
                <strong>Page {currentPage + 1} of {totalPages}</strong>
            </div>
            
            {currentQuestions.map(q => (
                <div key={q.id} style={{ border: '1px solid #ddd', padding: '20px', margin: '20px 0', borderRadius: '10px', background: 'white' }}>
                    <h3>{q.text}</h3>
                    {renderInput(q, answers[q.id], handleAnswer)}
                </div>
            ))}
            
            <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '30px' }}>
                <button 
                    onClick={() => setCurrentPage(p => p-1)} 
                    disabled={currentPage === 0} 
                    style={{ padding: '10px 20px', background: '#2196F3', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer', opacity: currentPage === 0 ? 0.5 : 1 }}
                >
                    Previous
                </button>
                {currentPage === totalPages-1 ? 
                    <button 
                        onClick={handleSubmit} 
                        disabled={loading} 
                        style={{ padding: '10px 20px', background: '#4CAF50', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer' }}
                    >
                        {loading ? 'Saving...' : 'Submit Survey'}
                    </button> :
                    <button 
                        onClick={() => setCurrentPage(p => p+1)} 
                        style={{ padding: '10px 20px', background: '#2196F3', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer' }}
                    >
                        Next
                    </button>
                }
            </div>
        </div>
    );
};

export default SurveyPage;
