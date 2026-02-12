import React from 'react';

const Hero = ({ onCheckResults }) => {
    return (
        <div style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            flex: 1,
            padding: '2rem',
            textAlign: 'center',
            marginTop: '60px' // Offset for fixed navbar
        }} className="animate-fade-up">

            {/* Animated Logo Container */}
            <div className="animate-float" style={{ marginBottom: '2rem' }}>
                <div style={{
                    width: '120px',
                    height: '120px',
                    background: 'linear-gradient(135deg, var(--primary-navy), #003366)',
                    borderRadius: '50%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'var(--accent-gold)',
                    fontSize: '3rem',
                    fontWeight: 'bold',
                    boxShadow: '0 10px 30px rgba(0,31,63,0.3)',
                    border: '4px solid white'
                }}>
                    K
                </div>
            </div>

            <h1 style={{
                fontSize: '3rem',
                fontWeight: '800',
                color: 'var(--primary-navy)',
                marginBottom: '1rem',
                lineHeight: 1.2
            }}>
                Check Your Academic Results <br />
                <span style={{ color: 'var(--accent-gold)' }}>Seamlessly</span>
            </h1>

            <p style={{
                fontSize: '1.2rem',
                color: 'var(--text-light)',
                maxWidth: '600px',
                marginBottom: '3rem'
            }}>
                Fast, secure, and accurate access to your academic records.
                Experience the new standard in student portal interaction.
            </p>

            <button
                onClick={onCheckResults}
                style={{
                    padding: '1rem 3rem',
                    fontSize: '1.1rem',
                    fontWeight: '600',
                    color: 'var(--primary-navy)',
                    background: 'var(--accent-gold)',
                    borderRadius: '50px',
                    boxShadow: '0 4px 15px rgba(255, 215, 0, 0.4)',
                    transition: 'transform 0.2s, box-shadow 0.2s',
                    position: 'relative',
                    overflow: 'hidden'
                }}
                onMouseEnter={(e) => {
                    e.currentTarget.style.transform = 'translateY(-2px)';
                    e.currentTarget.style.boxShadow = '0 6px 20px rgba(255, 215, 0, 0.6)';
                }}
                onMouseLeave={(e) => {
                    e.currentTarget.style.transform = 'translateY(0)';
                    e.currentTarget.style.boxShadow = '0 4px 15px rgba(255, 215, 0, 0.4)';
                }}
            >
                Check Results
            </button>
        </div>
    );
};

export default Hero;
