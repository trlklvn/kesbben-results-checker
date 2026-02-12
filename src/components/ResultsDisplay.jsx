import React, { useEffect, useState } from 'react';
import { getStudentResults } from '../data/mockData';

const ResultsDisplay = ({ studentDetails, onBack }) => {
    const [showContent, setShowContent] = useState(false);
    const [gpa, setGpa] = useState(0);
    const [results, setResults] = useState([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            setIsLoading(true);
            try {
                // Fetch results for the student and semester
                const data = await getStudentResults(studentDetails.id, studentDetails.semester);
                setResults(data);

                // Calculate GPA based on results
                const totalCredits = data.reduce((acc, curr) => acc + curr.credits, 0);
                const totalPoints = data.reduce((acc, curr) => acc + (curr.gpa * curr.credits), 0);
                const calculatedGPA = totalCredits ? (totalPoints / totalCredits) : 0;

                // Animate GPA
                animateGPA(calculatedGPA);

                // Show content
                setTimeout(() => setShowContent(true), 100);
            } catch (err) {
                console.error("Failed to fetch results", err);
            } finally {
                setIsLoading(false);
            }
        };

        fetchData();
    }, [studentDetails]);

    const animateGPA = (targetGPA) => {
        let start = 0;
        const duration = 2000;
        const stepTime = 20;
        const steps = duration / stepTime;
        const increment = targetGPA > 0 ? targetGPA / steps : 0;

        if (targetGPA === 0) {
            setGpa(0);
        } else {
            const timer = setInterval(() => {
                start += increment;
                if (start >= targetGPA) {
                    setGpa(targetGPA);
                    clearInterval(timer);
                } else {
                    setGpa(start);
                }
            }, stepTime);
        }
    };

    if (isLoading) {
        return (
            <div style={{ textAlign: 'center', paddingTop: '100px', color: 'var(--primary-navy)' }}>
                <h2>Loading Results...</h2>
            </div>
        );
    }

    return (
        <div style={{
            padding: '2rem',
            maxWidth: '800px',
            margin: '80px auto 2rem', // Offset for navbar
            width: '100%',
            opacity: showContent ? 1 : 0,
            transform: showContent ? 'translateY(0)' : 'translateY(20px)',
            transition: 'opacity 0.5s ease-out, transform 0.5s ease-out'
        }}>

            {/* Student Details Card */}
            <div className="glass" style={{ padding: '2rem', borderRadius: '15px', marginBottom: '2rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                    <div>
                        <h2 style={{ color: 'var(--primary-navy)', fontSize: '1.5rem', marginBottom: '0.5rem' }}>
                            Results Slip
                        </h2>
                        <p style={{ color: 'var(--text-light)' }}>{studentDetails.semester.replace(/-/g, ' ').toUpperCase()}</p>
                    </div>
                    <div style={{ textAlign: 'right' }}>
                        <div style={{ fontSize: '0.9rem', color: 'var(--text-light)' }}>GPA</div>
                        <div style={{ fontSize: '2.5rem', fontWeight: 'bold', color: 'var(--accent-gold)' }}>
                            {gpa.toFixed(2)}
                        </div>
                    </div>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', borderTop: '1px solid #eee', paddingTop: '1rem' }}>
                    <div>
                        <span style={{ fontWeight: 'bold', color: 'var(--primary-navy)' }}>Name:</span> <br />
                        {studentDetails.name}
                    </div>
                    <div>
                        <span style={{ fontWeight: 'bold', color: 'var(--primary-navy)' }}>Student ID:</span> <br />
                        {studentDetails.id}
                    </div>
                    <div>
                        <span style={{ fontWeight: 'bold', color: 'var(--primary-navy)' }}>Program:</span> <br />
                        {studentDetails.program}
                    </div>
                    <div>
                        <span style={{ fontWeight: 'bold', color: 'var(--primary-navy)' }}>Level:</span> <br />
                        {studentDetails.level}
                    </div>
                </div>
            </div>

            {/* Results Table */}
            <div className="glass" style={{ padding: '2rem', borderRadius: '15px', overflowX: 'auto' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                    <thead>
                        <tr style={{ borderBottom: '2px solid #eee', color: 'var(--primary-navy)' }}>
                            <th style={{ padding: '1rem' }}>Course Code</th>
                            <th style={{ padding: '1rem' }}>Course Title</th>
                            <th style={{ padding: '1rem' }}>Credits</th>
                            <th style={{ padding: '1rem' }}>Score</th>
                            <th style={{ padding: '1rem' }}>Grade</th>
                            <th style={{ padding: '1rem' }}>GPA</th>
                        </tr>
                    </thead>
                    <tbody>
                        {results.length === 0 ? (
                            <tr><td colSpan="6" style={{ padding: '1rem', textAlign: 'center' }}>No results found.</td></tr>
                        ) : (
                            results.map((course, index) => (
                                <tr key={index} style={{
                                    borderBottom: '1px solid #f5f5f5',
                                    animation: `slideIn 0.3s ease-out forwards`,
                                    animationDelay: `${index * 0.1}s`,
                                    opacity: 0 // Initial state for animation
                                }}>
                                    <td style={{ padding: '1rem', fontWeight: '500' }}>{course.code}</td>
                                    <td style={{ padding: '1rem' }}>{course.title}</td>
                                    <td style={{ padding: '1rem' }}>{course.credits}</td>
                                    <td style={{ padding: '1rem', fontWeight: 'bold' }}>{course.score || '-'}</td>
                                    <td style={{ padding: '1rem', fontWeight: 'bold', color: course.grade === 'A' ? 'var(--success)' : 'inherit' }}>
                                        {course.grade}
                                    </td>
                                    <td style={{ padding: '1rem' }}>{course.gpa.toFixed(1)}</td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>

            <div style={{ marginTop: '2rem', display: 'flex', gap: '1rem', justifyContent: 'center' }}>
                <button
                    onClick={onBack}
                    style={{
                        padding: '0.8rem 2rem',
                        border: '2px solid var(--primary-navy)',
                        borderRadius: '50px',
                        color: 'var(--primary-navy)',
                        fontWeight: '600',
                        transition: 'all 0.3s'
                    }}
                    onMouseEnter={(e) => {
                        e.currentTarget.style.background = 'var(--primary-navy)';
                        e.currentTarget.style.color = 'white';
                    }}
                    onMouseLeave={(e) => {
                        e.currentTarget.style.background = 'transparent';
                        e.currentTarget.style.color = 'var(--primary-navy)';
                    }}
                >
                    Back to Dashboard
                </button>

                <button
                    onClick={() => alert('Printing...')}
                    style={{
                        padding: '0.8rem 2rem',
                        background: 'var(--primary-navy)',
                        borderRadius: '50px',
                        color: 'white',
                        fontWeight: '600',
                        boxShadow: '0 4px 10px rgba(0,31,63,0.3)',
                        transition: 'transform 0.2s',
                    }}
                    onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-2px)'}
                    onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}
                >
                    Print Results
                </button>
            </div>

        </div>
    );
};

export default ResultsDisplay;
