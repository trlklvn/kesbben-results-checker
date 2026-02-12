import React, { useState } from 'react';
import { activateStudent } from '../data/mockData';

const SignupForm = ({ onBack }) => {
    const [studentId, setStudentId] = useState('');
    const [email, setEmail] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [message, setMessage] = useState({ type: '', text: '' });

    const handleSubmit = async (e) => {
        e.preventDefault();
        setMessage({ type: '', text: '' });

        if (!studentId || !email) {
            setMessage({ type: 'error', text: 'Please enter both ID and Email' });
            return;
        }

        setIsLoading(true);

        try {
            const result = await activateStudent(studentId, email);
            setIsLoading(false);
            if (result.debugPin) {
                setMessage({ type: 'success', text: `${result.message} (DEBUG PIN: ${result.debugPin})` });
            } else {
                setMessage({ type: 'success', text: result.message });
            }
        } catch (err) {
            setIsLoading(false);
            setMessage({ type: 'error', text: err.message });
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
                <h2 style={{ color: 'var(--primary-navy)', marginBottom: '0.5rem', fontSize: '1.8rem' }}>Activate Account</h2>
                <p style={{ color: 'var(--text-light)', marginBottom: '2rem' }}>
                    Enter your details to receive your PIN via email.
                </p>

                {message.text && (
                    <div style={{
                        padding: '1rem',
                        marginBottom: '1.5rem',
                        borderRadius: '10px',
                        background: message.type === 'error' ? '#ffeeee' : '#ddffdd',
                        color: message.type === 'error' ? 'var(--error)' : 'var(--success)',
                        border: `1px solid ${message.type === 'error' ? 'var(--error)' : 'var(--success)'}`,
                        fontSize: '0.9rem'
                    }}>
                        {message.text}
                    </div>
                )}

                <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>

                    <div style={{ textAlign: 'left' }}>
                        <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500', color: 'var(--text-main)' }}>
                            Student ID
                        </label>
                        <input
                            type="text"
                            value={studentId}
                            onChange={(e) => setStudentId(e.target.value)}
                            placeholder="e.g., 2040123"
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
                            Email Address
                        </label>
                        <input
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="student@kuc.edu.gh"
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

                    <button
                        type="submit"
                        disabled={isLoading}
                        style={{
                            marginTop: '1rem',
                            padding: '1rem',
                            background: isLoading ? '#ccc' : 'var(--accent-gold)',
                            color: 'var(--primary-navy)',
                            borderRadius: '10px',
                            fontSize: '1.1rem',
                            fontWeight: '600',
                            cursor: isLoading ? 'not-allowed' : 'pointer',
                            transition: 'background 0.3s, transform 0.2s',
                            display: 'flex',
                            justifyContent: 'center',
                            alignItems: 'center',
                            boxShadow: '0 4px 10px rgba(0,0,0,0.1)'
                        }}
                        onMouseEnter={(e) => !isLoading && (e.currentTarget.style.transform = 'scale(1.02)')}
                        onMouseLeave={(e) => !isLoading && (e.currentTarget.style.transform = 'scale(1)')}
                    >
                        {isLoading ? 'Processing...' : 'Send PIN'}
                    </button>

                    <button
                        type="button"
                        onClick={onBack}
                        style={{
                            color: 'var(--text-light)',
                            fontSize: '0.9rem',
                            textDecoration: 'underline',
                            cursor: 'pointer'
                        }}
                    >
                        Back to Login
                    </button>
                </form>
            </div>
        </div>
    );
};

export default SignupForm;
