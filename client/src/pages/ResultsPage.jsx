import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../utils/axiosInstance';

const ResultsPage = () => {
    const [answers, setAnswers] = useState({});
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();

    useEffect(() => {
        const fetchResults = async () => {
            try {
                const res = await api.get('/survey/me');
                setAnswers(res.data.answers || {});
            } catch (err) { 
                console.error(err); 
            }
            finally { 
                setLoading(false); 
            }
        };
        fetchResults();
    }, []);

    const totalQuestions = Object.keys(answers).length;

    if (loading) return <div style={{ textAlign: 'center', padding: '50px' }}>Loading results...</div>;

    return (
        <div style={{ 
            minHeight: '100vh', 
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            padding: '40px'
        }}>
            <div style={{ maxWidth: '800px', margin: 'auto', textAlign: 'center' }}>
                <div style={{ background: 'white', borderRadius: '20px', padding: '40px', margin: '20px 0' }}>
                    <h1>Your Results</h1>
                    <div style={{ background: '#e8f5e9', borderRadius: '20px', padding: '40px', margin: '20px 0' }}>
                        <h2>You completed {totalQuestions} questions!</h2>
                        <div style={{ fontSize: '64px', margin: '20px 0' }}>🎉</div>
                        <p>Thank you for completing the Life Pulse assessment.</p>
                    </div>
                    
                    <button 
                        onClick={() => navigate('/survey')} 
                        style={{ padding: '12px 24px', background: '#4CAF50', color: 'white', border: 'none', borderRadius: '8px', margin: '10px', cursor: 'pointer' }}
                    >
                        Take Survey Again
                    </button>
                    <button 
                        onClick={() => {
                            localStorage.removeItem('token');
                            localStorage.removeItem('user');
                            navigate('/login');
                        }} 
                        style={{ padding: '12px 24px', background: '#2196F3', color: 'white', border: 'none', borderRadius: '8px', margin: '10px', cursor: 'pointer' }}
                    >
                        Logout
                    </button>
                </div>
            </div>
        </div>
    );
};

export default ResultsPage;
