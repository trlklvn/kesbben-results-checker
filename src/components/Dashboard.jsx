import React, { useState, useEffect } from 'react';
import { getStudentSemesters } from '../data/mockData';

const Dashboard = ({ user, onSelectSemester, onLogout }) => {
    const [semesters, setSemesters] = useState([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const fetchSemesters = async () => {
            setIsLoading(true);
            const data = await getStudentSemesters(user.id);
            setSemesters(data);
            setIsLoading(false);
        };
        fetchSemesters();
    }, [user.id]);

    return (
        <div className="animate-fade-up" style={{
            padding: '2rem',
            maxWidth: '1000px',
            margin: '80px auto 2rem',
            width: '100%'
        }}>
            <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                marginBottom: '3rem',
                flexWrap: 'wrap',
                gap: '1rem'
            }}>
                <div>
                    <h1 style={{ color: 'var(--primary-navy)', fontSize: '2rem', marginBottom: '0.5rem' }}>Dashboard</h1>
                    <p style={{ color: 'var(--text-light)', fontSize: '1.2rem' }}>
                        Welcome back, <span style={{ color: 'var(--accent-gold)', fontWeight: 'bold' }}>{user.name}</span>
                    </p>
                </div>
                <button
                    onClick={onLogout}
                    style={{
                        padding: '0.8rem 1.5rem',
                        border: '2px solid var(--error)',
                        borderRadius: '50px',
                        color: 'var(--error)',
                        fontWeight: '600',
                        fontSize: '0.9rem',
                        transition: 'all 0.3s'
                    }}
                    onMouseEnter={(e) => {
                        e.currentTarget.style.background = 'var(--error)';
                        e.currentTarget.style.color = 'white';
                    }}
                    onMouseLeave={(e) => {
                        e.currentTarget.style.background = 'transparent';
                        e.currentTarget.style.color = 'var(--error)';
                    }}
                >
                    Logout
                </button>
            </div>

            <h3 style={{ color: 'var(--primary-navy)', marginBottom: '1.5rem', borderBottom: '2px solid #eee', paddingBottom: '0.5rem' }}>
                Available Results
            </h3>

            {isLoading ? (
                <div style={{ textAlign: 'center', padding: '3rem', color: 'var(--text-light)' }}>
                    Loading semesters...
                </div>
            ) : semesters.length === 0 ? (
                <div style={{ textAlign: 'center', padding: '3rem', color: 'var(--text-light)', background: '#f9f9f9', borderRadius: '10px' }}>
                    No results available yet.
                </div>
            ) : (
                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
                    gap: '1.5rem'
                }}>
                    {semesters.map((semester, index) => (
                        <div
                            key={index}
                            className="glass"
                            style={{
                                padding: '1.5rem',
                                borderRadius: '15px',
                                cursor: 'pointer',
                                transition: 'transform 0.3s, box-shadow 0.3s',
                                borderLeft: '5px solid var(--accent-gold)'
                            }}
                            onClick={() => onSelectSemester(semester)}
                            onMouseEnter={(e) => {
                                e.currentTarget.style.transform = 'translateY(-5px)';
                                e.currentTarget.style.boxShadow = '0 10px 20px rgba(0,31,63,0.15)';
                            }}
                            onMouseLeave={(e) => {
                                e.currentTarget.style.transform = 'translateY(0)';
                                e.currentTarget.style.boxShadow = '0 8px 32px 0 rgba(31, 38, 135, 0.15)';
                            }}
                        >
                            <h4 style={{ color: 'var(--text-light)', fontSize: '0.9rem', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '0.5rem' }}>
                                Academic Year
                            </h4>
                            <h2 style={{ color: 'var(--primary-navy)', fontSize: '1.4rem' }}>
                                {semester.replace(/-/g, ' ').toUpperCase()}
                            </h2>
                            <div style={{ marginTop: '1rem', display: 'flex', justifyContent: 'flex-end' }}>
                                <span style={{
                                    color: 'var(--primary-navy)',
                                    fontWeight: '600',
                                    fontSize: '0.9rem',
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '5px'
                                }}>
                                    View Details &rarr;
                                </span>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default Dashboard;
