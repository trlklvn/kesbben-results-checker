import React, { useState } from 'react';
import { authenticateUser } from '../data/mockData';

const LoginForm = ({ onLogin, onSignupClick }) => {
    const [studentId, setStudentId] = useState('');
    const [pin, setPin] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!studentId || !pin) {
            setError('Please enter both ID and PIN');
            return;
        }

        setError('');
        setIsLoading(true);

        try {
            const user = await authenticateUser(studentId, pin);
            setIsLoading(false);
            onLogin(user);
        } catch (err) {
            setIsLoading(false);
            setError(err.message);
        }
    };

    return (
        <div className="animate-fade-up" style={{
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            flex: 1,
            padding: '2rem',
            marginTop: '60px'
        }}>
            <div className="glass" style={{
                padding: '3rem',
                borderRadius: '20px',
                width: '100%',
                maxWidth: '450px',
                textAlign: 'center'
            }}>
                <h2 style={{ color: 'var(--primary-navy)', marginBottom: '0.5rem', fontSize: '1.8rem' }}>Student Portal</h2>
                <p style={{ color: 'var(--text-light)', marginBottom: '2rem' }}>Sign in to view your results</p>

                <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>

                    <div style={{ textAlign: 'left' }}>
                        <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500', color: 'var(--text-main)' }}>
                            Student ID
                        </label>
                        <input
                            type="text"
                            value={studentId}
                            onChange={(e) => setStudentId(e.target.value)}
                            placeholder="e.g., KUC/2023/001"
                            autoCapitalize="none"
                            autoComplete="username"
                            style={{
                                width: '100%',
                                padding: '1rem',
                                borderRadius: '10px',
                                border: '1px solid #ddd',
                                fontSize: '1rem',
                                outline: 'none',
                                transition: 'border-color 0.3s'
                            }}
                            onFocus={(e) => e.target.style.borderColor = 'var(--primary-navy)'}
                            onBlur={(e) => e.target.style.borderColor = '#ddd'}
                        />
                    </div>

                    <div style={{ textAlign: 'left' }}>
                        <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500', color: 'var(--text-main)' }}>
                            PIN
                        </label>
                        <input
                            type="password"
                            value={pin}
                            onChange={(e) => setPin(e.target.value)}
                            placeholder="Enter 6-character PIN"
                            maxLength="6"
                            style={{
                                width: '100%',
                                padding: '1rem',
                                borderRadius: '10px',
                                border: '1px solid #ddd',
                                fontSize: '1rem',
                                outline: 'none',
                                transition: 'border-color 0.3s'
                            }}
                            onFocus={(e) => e.target.style.borderColor = 'var(--primary-navy)'}
                            onBlur={(e) => e.target.style.borderColor = '#ddd'}
                        />
                    </div>

                    {error && (
                        <div style={{ color: 'var(--error)', fontSize: '0.9rem', marginTop: '-0.5rem' }}>
                            {error}
                        </div>
                    )}

                    <button
                        type="submit"
                        disabled={isLoading}
                        style={{
                            marginTop: '1rem',
                            padding: '1rem',
                            background: isLoading ? '#ccc' : 'var(--primary-navy)',
                            color: 'white',
                            borderRadius: '10px',
                            fontSize: '1.1rem',
                            fontWeight: '600',
                            cursor: isLoading ? 'not-allowed' : 'pointer',
                            transition: 'background 0.3s, transform 0.2s',
                            display: 'flex',
                            justifyContent: 'center',
                            alignItems: 'center'
                        }}
                        onMouseEnter={(e) => !isLoading && (e.currentTarget.style.transform = 'scale(1.02)')}
                        onMouseLeave={(e) => !isLoading && (e.currentTarget.style.transform = 'scale(1)')}
                    >
                        {isLoading ? (
                            <span className="loader" style={{
                                width: '20px',
                                height: '20px',
                                border: '3px solid white',
                                borderBottomColor: 'transparent',
                                borderRadius: '50%',
                                display: 'inline-block',
                                animation: 'spin 1s linear infinite'
                            }}></span>
                        ) : 'Login'}
                    </button>

                    <div style={{ textAlign: 'center', marginTop: '1rem' }}>
                        <span style={{ color: 'var(--text-light)', fontSize: '0.9rem' }}>New Student? </span>
                        <button
                            type="button"
                            onClick={onSignupClick}
                            style={{
                                background: 'none',
                                border: 'none',
                                color: 'var(--accent-gold)',
                                fontWeight: 'bold',
                                cursor: 'pointer',
                                textDecoration: 'underline',
                                fontSize: '0.9rem'
                            }}
                        >
                            Activate Account
                        </button>
                    </div>
                </form>
            </div>
            <style>{`
        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
      `}</style>
        </div>
    );
};

export default LoginForm;
