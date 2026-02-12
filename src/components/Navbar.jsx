import React from 'react';

const Navbar = () => {
    return (
        <nav style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            padding: '1rem 2rem',
            backgroundColor: 'var(--bg-white)',
            boxShadow: '0 2px 4px rgba(0,0,0,0.05)',
            position: 'fixed',
            width: '100%',
            top: 0,
            zIndex: 1000,
        }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                {/* Placeholder Logo */}
                <div style={{
                    width: '40px',
                    height: '40px',
                    background: 'var(--primary-navy)',
                    color: 'var(--accent-gold)',
                    borderRadius: '50%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontWeight: 'bold',
                    fontSize: '1.2rem'
                }}>
                    K
                </div>
                <div>
                    <h1 style={{ fontSize: '1.2rem', color: 'var(--primary-navy)', fontWeight: '700' }}>KESBBEN</h1>
                    <p style={{ fontSize: '0.8rem', color: 'var(--text-light)', letterSpacing: '1px' }}>UNIVERSITY COLLEGE</p>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
