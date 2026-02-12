import React from 'react';

const Footer = () => {
    return (
        <footer style={{
            textAlign: 'center',
            padding: '2rem',
            backgroundColor: 'var(--primary-navy)',
            color: 'white',
            marginTop: 'auto'
        }}>
            <div style={{ marginBottom: '1rem' }}>
                <h4 style={{ color: 'var(--accent-gold)', textTransform: 'uppercase', letterSpacing: '2px' }}>Education for Development</h4>
            </div>
            <div style={{ fontSize: '0.9rem', opacity: 0.8 }}>
                <p>Contact: info@kuc.edu.gh | +233 123 456 789</p>
                <p style={{ marginTop: '0.5rem', fontSize: '0.8rem' }}>
                    🔒 Secure System. Unauthorized access is prohibited.
                </p>
            </div>
        </footer>
    );
};

export default Footer;
