import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import PrivateRoute from './components/PrivateRoute';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import SurveyPage from './pages/SurveyPage';
import ResultsPage from './pages/ResultsPage';

function App() {
    return (
        <Router>
            <AuthProvider>
                <Routes>
                    <Route path="/login" element={<LoginPage />} />
                    <Route path="/register" element={<RegisterPage />} />
                    <Route path="/survey" element={
                        <PrivateRoute>
                            <SurveyPage />
                        </PrivateRoute>
                    } />
                    <Route path="/results" element={
                        <PrivateRoute>
                            <ResultsPage />
                        </PrivateRoute>
                    } />
                    <Route path="/" element={<LoginPage />} />
                </Routes>
            </AuthProvider>
        </Router>
    );
}

export default App;
