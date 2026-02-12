import React, { useState, useEffect } from 'react';
import { saveStudentSemesterResults, getAllStudents, registerStudent } from '../data/mockData';

const AdminDashboard = ({ user, onLogout }) => {
    // Tabs State
    const [activeTab, setActiveTab] = useState('upload'); // 'upload' | 'register'

    // Context State (Upload Results)
    const [studentId, setStudentId] = useState('');
    const [academicYear, setAcademicYear] = useState('2024-2025');
    const [semesterTerm, setSemesterTerm] = useState('1');
    const [isContextLocked, setIsContextLocked] = useState(false);

    // Student List
    const [students, setStudents] = useState([]);

    // Registration State
    const [newStudentName, setNewStudentName] = useState('');
    const [newStudentId, setNewStudentId] = useState('');
    const [newStudentProgram, setNewStudentProgram] = useState('');
    const [newStudentLevel, setNewStudentLevel] = useState('100');
    const [newStudentPin, setNewStudentPin] = useState('1234');

    const refreshStudents = async () => {
        const data = await getAllStudents();
        setStudents(data);
    };

    useEffect(() => {
        refreshStudents();
    }, []);

    // Course Entry State
    const [courseCode, setCourseCode] = useState('');
    const [courseTitle, setCourseTitle] = useState('');
    const [credits, setCredits] = useState(3);
    const [score, setScore] = useState('');
    const [grade, setGrade] = useState('A');

    // Draft State
    const [draftResults, setDraftResults] = useState([]);

    // UI State
    const [message, setMessage] = useState({ type: '', text: '' });
    const [isLoading, setIsLoading] = useState(false);

    // Auto-calculate Grade/GPA from Score (Optional helper)
    const handleScoreChange = (val) => {
        setScore(val);
        const numScore = parseInt(val);
        if (!isNaN(numScore)) {
            if (numScore >= 80) setGrade('A');
            else if (numScore >= 75) setGrade('B+');
            else if (numScore >= 70) setGrade('B');
            else if (numScore >= 65) setGrade('C+');
            else if (numScore >= 60) setGrade('C');
            else if (numScore >= 55) setGrade('D+');
            else if (numScore >= 50) setGrade('D');
            else setGrade('F');
        }
    };

    const getGpaFromGrade = (g) => {
        const map = { 'A': 4.0, 'B+': 3.5, 'B': 3.0, 'C+': 2.5, 'C': 2.0, 'D+': 1.5, 'D': 1.0, 'F': 0.0 };
        return map[g] || 0.0;
    };

    const handleAddCourse = (e) => {
        e.preventDefault();
        setMessage({ type: '', text: '' });

        if (!courseCode || !courseTitle || !score) {
            setMessage({ type: 'error', text: 'Please fill in all course fields.' });
            return;
        }

        const newResult = {
            code: courseCode,
            title: courseTitle,
            credits: parseInt(credits),
            score: parseInt(score),
            grade: grade,
            gpa: getGpaFromGrade(grade)
        };

        setDraftResults([...draftResults, newResult]);

        // Reset Course Fields
        setCourseCode('');
        setCourseTitle('');
        setScore('');
        setGrade('A');

        // Lock Context so user doesn't change Student/Semester mid-entry
        if (!isContextLocked) setIsContextLocked(true);
    };

    const handlePublish = async () => {
        if (draftResults.length === 0) return;

        // Construct the full semester key: e.g. "2024-2025-1"
        const fullSemesterKey = `${academicYear.trim()}-${semesterTerm}`;

        setIsLoading(true);
        try {
            const res = await saveStudentSemesterResults(studentId, fullSemesterKey, draftResults);
            setMessage({ type: 'success', text: res.message });
            setDraftResults([]);
            setIsContextLocked(false);
        } catch (err) {
            setMessage({ type: 'error', text: err.message });
        } finally {
            setIsLoading(false);
        }
    };

    const handleRegisterStudent = async (e) => {
        e.preventDefault();
        setMessage({ type: '', text: '' });
        setIsLoading(true);

        try {
            const newStudent = {
                id: newStudentId,
                name: newStudentName,
                program: newStudentProgram,
                level: newStudentLevel,
                pin: newStudentPin
            };

            const res = await registerStudent(newStudent);
            setMessage({ type: 'success', text: res.message });

            // Refresh list and clear form
            await refreshStudents();
            setNewStudentName('');
            setNewStudentId('');
            setNewStudentProgram('');
            setNewStudentLevel('100');
            setNewStudentPin('1234');
        } catch (err) {
            setMessage({ type: 'error', text: err.message });
        } finally {
            setIsLoading(false);
        }
    };

    const handleRemoveDraftItem = (index) => {
        const newDraft = [...draftResults];
        newDraft.splice(index, 1);
        setDraftResults(newDraft);
        if (newDraft.length === 0) setIsContextLocked(false);
    };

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
                marginBottom: '2rem'
            }}>
                <div>
                    <h1 style={{ color: 'var(--primary-navy)', fontSize: '2rem', marginBottom: '0.5rem' }}>Staff Portal</h1>
                    <p style={{ color: 'var(--text-light)', fontSize: '1.2rem' }}>
                        Logged in as <span style={{ color: 'var(--accent-gold)', fontWeight: 'bold' }}>{user.name}</span>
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
                        transition: 'all 0.3s',
                        cursor: 'pointer',
                        background: 'transparent'
                    }}
                >
                    Logout
                </button>
            </div>

            {/* TABS Navigation */}
            <div style={{ display: 'flex', gap: '1rem', marginBottom: '2rem', borderBottom: '2px solid #eee' }}>
                <button
                    onClick={() => { setActiveTab('upload'); setMessage({ type: '', text: '' }); }}
                    style={{
                        padding: '1rem 2rem',
                        background: 'none',
                        border: 'none',
                        borderBottom: activeTab === 'upload' ? '3px solid var(--accent-gold)' : '3px solid transparent',
                        color: activeTab === 'upload' ? 'var(--primary-navy)' : 'var(--text-light)',
                        fontWeight: 'bold',
                        fontSize: '1.1rem',
                        cursor: 'pointer',
                        transition: 'all 0.3s'
                    }}
                >
                    Upload Results
                </button>
                <button
                    onClick={() => { setActiveTab('register'); setMessage({ type: '', text: '' }); }}
                    style={{
                        padding: '1rem 2rem',
                        background: 'none',
                        border: 'none',
                        borderBottom: activeTab === 'register' ? '3px solid var(--accent-gold)' : '3px solid transparent',
                        color: activeTab === 'register' ? 'var(--primary-navy)' : 'var(--text-light)',
                        fontWeight: 'bold',
                        fontSize: '1.1rem',
                        cursor: 'pointer',
                        transition: 'all 0.3s'
                    }}
                >
                    Register Student
                </button>
            </div>

            {/* TAB CONTENT: Upload Results */}
            {activeTab === 'upload' && (
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }}>

                    {/* LEFT COLUMN: Entry Form */}
                    <div className="glass" style={{ padding: '2rem', borderRadius: '15px' }}>
                        <h3 style={{ color: 'var(--primary-navy)', marginBottom: '1.5rem', borderBottom: '1px solid #eee', paddingBottom: '0.5rem' }}>
                            1. Results Configuration
                        </h3>

                        <div style={{ marginBottom: '1.5rem', opacity: isContextLocked ? 0.6 : 1, pointerEvents: isContextLocked ? 'none' : 'auto' }}>
                            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500', color: 'var(--text-main)' }}>Student</label>
                            <select
                                value={studentId}
                                onChange={(e) => setStudentId(e.target.value)}
                                style={{ width: '100%', padding: '0.8rem', borderRadius: '8px', border: '1px solid #ddd', backgroundColor: 'white' }}
                            >
                                <option value="">-- Select Student --</option>
                                {students.map(s => (
                                    <option key={s.id} value={s.id}>
                                        {s.name} ({s.id})
                                    </option>
                                ))}
                            </select>
                        </div>

                        <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '1rem', marginBottom: '1.5rem', opacity: isContextLocked ? 0.6 : 1, pointerEvents: isContextLocked ? 'none' : 'auto' }}>
                            <div>
                                <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500', color: 'var(--text-main)' }}>Academic Year</label>
                                <input
                                    type="text"
                                    value={academicYear}
                                    onChange={(e) => setAcademicYear(e.target.value)}
                                    placeholder="YYYY-YYYY (e.g. 2024-2025)"
                                    style={{
                                        width: '100%',
                                        padding: '0.8rem',
                                        borderRadius: '8px',
                                        border: '1px solid #ddd',
                                        fontSize: '1rem'
                                    }}
                                />
                            </div>
                            <div>
                                <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500', color: 'var(--text-main)' }}>Semester</label>
                                <select
                                    value={semesterTerm}
                                    onChange={(e) => setSemesterTerm(e.target.value)}
                                    style={{
                                        width: '100%',
                                        padding: '0.8rem',
                                        borderRadius: '8px',
                                        border: '1px solid #ddd',
                                        fontSize: '1rem',
                                        backgroundColor: 'white'
                                    }}
                                >
                                    <option value="1">1</option>
                                    <option value="2">2</option>
                                    <option value="3">3</option>
                                </select>
                            </div>
                        </div>

                        <h3 style={{ color: 'var(--primary-navy)', marginBottom: '1.5rem', borderBottom: '1px solid #eee', paddingBottom: '0.5rem', marginTop: '2rem' }}>
                            2. Add Course Details
                        </h3>

                        <form onSubmit={handleAddCourse} style={{ display: 'grid', gap: '1rem', gridTemplateColumns: '1fr 1fr' }}>
                            <div style={{ gridColumn: '1 / -1' }}>
                                <label style={{ display: 'block', marginBottom: '0.3rem', fontSize: '0.9rem', color: 'var(--text-main)' }}>Course Code</label>
                                <input type="text" value={courseCode} onChange={(e) => setCourseCode(e.target.value)} placeholder="CS101" style={{ width: '100%', padding: '0.6rem', borderRadius: '8px', border: '1px solid #ddd' }} />
                            </div>
                            <div style={{ gridColumn: '1 / -1' }}>
                                <label style={{ display: 'block', marginBottom: '0.3rem', fontSize: '0.9rem', color: 'var(--text-main)' }}>Course Title</label>
                                <input type="text" value={courseTitle} onChange={(e) => setCourseTitle(e.target.value)} placeholder="Course Name" style={{ width: '100%', padding: '0.6rem', borderRadius: '8px', border: '1px solid #ddd' }} />
                            </div>
                            <div>
                                <label style={{ display: 'block', marginBottom: '0.3rem', fontSize: '0.9rem', color: 'var(--text-main)' }}>Credits</label>
                                <input type="number" value={credits} onChange={(e) => setCredits(e.target.value)} min="1" max="6" style={{ width: '100%', padding: '0.6rem', borderRadius: '8px', border: '1px solid #ddd' }} />
                            </div>
                            <div>
                                <label style={{ display: 'block', marginBottom: '0.3rem', fontSize: '0.9rem', color: 'var(--text-main)' }}>Score (0-100)</label>
                                <input type="number" value={score} onChange={(e) => handleScoreChange(e.target.value)} min="0" max="100" style={{ width: '100%', padding: '0.6rem', borderRadius: '8px', border: '1px solid #ddd' }} />
                            </div>
                            <div style={{ gridColumn: '1 / -1' }}>
                                <label style={{ display: 'block', marginBottom: '0.3rem', fontSize: '0.9rem', color: 'var(--text-main)' }}>Grade (Auto)</label>
                                <input type="text" value={grade} readOnly style={{ width: '100%', padding: '0.6rem', borderRadius: '8px', border: '1px solid #ddd', background: '#f5f5f5' }} />
                            </div>

                            <button type="submit" disabled={!studentId} style={{ gridColumn: '1 / -1', marginTop: '0.5rem', padding: '0.8rem', background: 'var(--accent-gold)', color: 'var(--primary-navy)', borderRadius: '8px', fontWeight: 'bold', cursor: studentId ? 'pointer' : 'not-allowed', border: 'none' }}>
                                + Add to Transcript
                            </button>
                        </form>

                        {message.text && (
                            <div style={{ marginTop: '1rem', padding: '0.8rem', borderRadius: '8px', background: message.type === 'error' ? '#ffeeee' : '#ddffdd', color: message.type === 'error' ? 'var(--error)' : 'var(--success)', fontSize: '0.9rem' }}>
                                {message.text}
                            </div>
                        )}
                    </div>

                    {/* RIGHT COLUMN: Draft Table */}
                    <div>
                        <h3 style={{ color: 'var(--primary-navy)', marginBottom: '1.5rem', borderBottom: '1px solid #eee', paddingBottom: '0.5rem' }}>
                            3. Transcript Draft
                        </h3>

                        {draftResults.length === 0 ? (
                            <div style={{ padding: '2rem', border: '2px dashed #ddd', borderRadius: '15px', color: '#999', textAlign: 'center' }}>
                                No courses added yet.
                            </div>
                        ) : (
                            <div style={{ background: 'white', borderRadius: '15px', boxShadow: '0 5px 20px rgba(0,0,0,0.05)', overflow: 'hidden' }}>
                                <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.9rem' }}>
                                    <thead style={{ background: '#f5f5f5', color: 'var(--primary-navy)' }}>
                                        <tr>
                                            <th style={{ padding: '1rem', textAlign: 'left' }}>Code</th>
                                            <th style={{ padding: '1rem', textAlign: 'left' }}>Score</th>
                                            <th style={{ padding: '1rem', textAlign: 'left' }}>Grd</th>
                                            <th style={{ padding: '1rem', textAlign: 'right' }}>Action</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {draftResults.map((res, index) => (
                                            <tr key={index} style={{ borderBottom: '1px solid #eee' }}>
                                                <td style={{ padding: '1rem' }}>{res.code}</td>
                                                <td style={{ padding: '1rem' }}>{res.score}</td>
                                                <td style={{ padding: '1rem' }}>{res.grade}</td>
                                                <td style={{ padding: '1rem', textAlign: 'right' }}>
                                                    <button onClick={() => handleRemoveDraftItem(index)} style={{ color: 'var(--error)', background: 'none', border: 'none', cursor: 'pointer', fontWeight: 'bold' }}>✕</button>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                                <div style={{ padding: '1.5rem', background: '#fafafa', borderTop: '1px solid #eee' }}>
                                    <button
                                        onClick={handlePublish}
                                        disabled={isLoading}
                                        style={{
                                            width: '100%',
                                            padding: '1rem',
                                            background: 'var(--primary-navy)',
                                            color: 'white',
                                            borderRadius: '10px',
                                            fontSize: '1.1rem',
                                            fontWeight: '600',
                                            border: 'none',
                                            cursor: isLoading ? 'not-allowed' : 'pointer',
                                        }}
                                    >
                                        {isLoading ? 'Publishing...' : `Publish ${draftResults.length} Results`}
                                    </button>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            )}

            {/* TAB CONTENT: Register Student */}
            {activeTab === 'register' && (
                <div className="glass" style={{ padding: '2rem', borderRadius: '15px', maxWidth: '600px', margin: '0 auto' }}>
                    <h3 style={{ color: 'var(--primary-navy)', marginBottom: '1.5rem', textAlign: 'center' }}>
                        Register New Student
                    </h3>

                    <form onSubmit={handleRegisterStudent} style={{ display: 'grid', gap: '1.2rem' }}>
                        <div>
                            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500', color: 'var(--text-main)' }}>Full Name</label>
                            <input
                                type="text"
                                value={newStudentName}
                                onChange={(e) => setNewStudentName(e.target.value)}
                                placeholder="e.g. John Doe"
                                required
                                style={{ width: '100%', padding: '0.8rem', borderRadius: '8px', border: '1px solid #ddd' }}
                            />
                        </div>
                        <div>
                            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500', color: 'var(--text-main)' }}>Student ID</label>
                            <input
                                type="text"
                                value={newStudentId}
                                onChange={(e) => setNewStudentId(e.target.value)}
                                placeholder="e.g. 2040123"
                                required
                                style={{ width: '100%', padding: '0.8rem', borderRadius: '8px', border: '1px solid #ddd' }}
                            />
                        </div>
                        <div>
                            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500', color: 'var(--text-main)' }}>Program</label>
                            <input
                                type="text"
                                value={newStudentProgram}
                                onChange={(e) => setNewStudentProgram(e.target.value)}
                                placeholder="e.g. BSc. Information Technology"
                                required
                                style={{ width: '100%', padding: '0.8rem', borderRadius: '8px', border: '1px solid #ddd' }}
                            />
                        </div>
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                            <div>
                                <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500', color: 'var(--text-main)' }}>Level</label>
                                <select
                                    value={newStudentLevel}
                                    onChange={(e) => setNewStudentLevel(e.target.value)}
                                    style={{ width: '100%', padding: '0.8rem', borderRadius: '8px', border: '1px solid #ddd', backgroundColor: 'white' }}
                                >
                                    <option value="100">100</option>
                                    <option value="200">200</option>
                                    <option value="300">300</option>
                                    <option value="400">400</option>
                                </select>
                            </div>
                            <div>
                                <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500', color: 'var(--text-main)' }}>Default PIN</label>
                                <input
                                    type="text"
                                    value={newStudentPin}
                                    onChange={(e) => setNewStudentPin(e.target.value)}
                                    placeholder="e.g. 123456"
                                    maxLength="6"
                                    style={{ width: '100%', padding: '0.8rem', borderRadius: '8px', border: '1px solid #ddd' }}
                                />
                            </div>
                        </div>

                        <button
                            type="submit"
                            disabled={isLoading}
                            style={{
                                marginTop: '1rem',
                                padding: '1rem',
                                background: 'var(--primary-navy)',
                                color: 'white',
                                borderRadius: '10px',
                                fontSize: '1.1rem',
                                fontWeight: '600',
                                border: 'none',
                                cursor: isLoading ? 'not-allowed' : 'pointer',
                                width: '100%'
                            }}
                        >
                            {isLoading ? 'Registering...' : 'Complete Registration'}
                        </button>
                    </form>

                    {message.text && (
                        <div style={{ marginTop: '1.5rem', padding: '1rem', borderRadius: '8px', background: message.type === 'error' ? '#ffeeee' : '#ddffdd', color: message.type === 'error' ? 'var(--error)' : 'var(--success)', textAlign: 'center' }}>
                            {message.text}
                        </div>
                    )}
                </div>
            )}

            {/* TAB CONTENT: Manage Students */}
            {activeTab === 'manage' && (
                <div className="glass" style={{ padding: '2rem', borderRadius: '15px' }}>
                    <h3 style={{ color: 'var(--primary-navy)', marginBottom: '1.5rem' }}>Registered Students</h3>

                    {students.length === 0 ? (
                        <p style={{ color: 'var(--text-light)' }}>No students registered yet.</p>
                    ) : (
                        <div style={{ overflowX: 'auto' }}>
                            <table style={{ width: '100%', borderCollapse: 'collapse', minWidth: '600px' }}>
                                <thead>
                                    <tr style={{ background: '#f5f5f5', textAlign: 'left' }}>
                                        <th style={{ padding: '1rem', borderBottom: '2px solid #ddd' }}>ID</th>
                                        <th style={{ padding: '1rem', borderBottom: '2px solid #ddd' }}>Name</th>
                                        <th style={{ padding: '1rem', borderBottom: '2px solid #ddd' }}>Program</th>
                                        <th style={{ padding: '1rem', borderBottom: '2px solid #ddd' }}>Level</th>
                                        <th style={{ padding: '1rem', borderBottom: '2px solid #ddd', textAlign: 'center' }}>Actions</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {students.map((s) => (
                                        <tr key={s.id} style={{ borderBottom: '1px solid #eee' }}>
                                            <td style={{ padding: '1rem' }}>{s.id}</td>
                                            <td style={{ padding: '1rem', fontWeight: '500' }}>{s.name}</td>
                                            <td style={{ padding: '1rem', color: 'var(--text-light)' }}>{s.program}</td>
                                            <td style={{ padding: '1rem' }}>{s.level}</td>
                                            <td style={{ padding: '1rem', textAlign: 'center' }}>
                                                <button
                                                    onClick={() => handleDeleteStudent(s.id)}
                                                    style={{
                                                        padding: '0.5rem 1rem',
                                                        background: '#ffebee',
                                                        color: 'var(--error)',
                                                        border: '1px solid var(--error)',
                                                        borderRadius: '6px',
                                                        cursor: 'pointer',
                                                        fontSize: '0.9rem',
                                                        fontWeight: 'bold',
                                                        transition: 'background 0.2s'
                                                    }}
                                                    onMouseEnter={(e) => e.target.style.background = '#ffcdd2'}
                                                    onMouseLeave={(e) => e.target.style.background = '#ffebee'}
                                                >
                                                    Delete
                                                </button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    )}
                </div>

            )}


        </div>
    );
};

export default AdminDashboard;
