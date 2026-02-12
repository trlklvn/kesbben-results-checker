const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5003/api';

// Helper to get headers with Auth
const getHeaders = () => {
    const headers = { 'Content-Type': 'application/json' };
    const token = localStorage.getItem('authToken');
    if (token) {
        headers['Authorization'] = `Bearer ${token}`;
    }
    return headers;
};

export const authenticateUser = async (id, pin) => {
    try {
        const response = await fetch(`${API_URL}/auth/login`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ id, pin })
        });
        const data = await response.json();
        if (!response.ok) throw new Error(data.message || 'Login failed');

        // Store Token
        if (data.token) {
            localStorage.setItem('authToken', data.token);
        }

        return data.user;
    } catch (error) {
        throw error;
    }
};

export const getStudentSemesters = async (studentId) => {
    try {
        const response = await fetch(`${API_URL}/students/${studentId}/semesters`, {
            headers: getHeaders()
        });
        if (!response.ok) return [];
        const data = await response.json();
        return data.semesters;
    } catch (error) {
        console.error('Error fetching semesters:', error);
        return [];
    }
};

export const getStudentResults = async (studentId, semester) => {
    try {
        const response = await fetch(`${API_URL}/results/${studentId}/${semester}`, {
            headers: getHeaders()
        });
        if (!response.ok) return [];
        const data = await response.json();
        return data.courses || [];
    } catch (error) {
        console.error('Error fetching results:', error);
        return [];
    }
};

export const getAllStudents = async () => {
    try {
        const response = await fetch(`${API_URL}/students`);
        if (!response.ok) return [];
        return await response.json();
    } catch (error) {
        console.error('Error fetching students:', error);
        return [];
    }
};

export const saveStudentSemesterResults = async (studentId, semester, courses) => {
    try {
        const response = await fetch(`${API_URL}/results`, {
            method: 'POST',
            headers: getHeaders(), // Use Auth Headers
            body: JSON.stringify({ studentId, semester, courses })
        });
        const data = await response.json();
        if (!response.ok) throw new Error(data.message || 'Failed to save results');
        return data;
    } catch (error) {
        throw error;
    }
};

export const registerStudent = async (studentData) => {
    try {
        const response = await fetch(`${API_URL}/students`, {
            method: 'POST',
            headers: getHeaders(), // Use Auth Headers
            body: JSON.stringify(studentData)
        });
        const data = await response.json();
        if (!response.ok) throw new Error(data.message || 'Failed to register');
        return data;
    } catch (error) {
        throw error;
    }
};

export const deleteStudent = async (studentId) => {
    try {
        const response = await fetch(`${API_URL}/students/${studentId}`, {
            method: 'DELETE',
            headers: getHeaders()
        });
        const data = await response.json();
        if (!response.ok) throw new Error(data.message || 'Failed to delete student');
        return data;
    } catch (error) {
        throw error;
    }
};

// Email Activation (Real Backend Call)
export const activateStudent = async (studentId, email) => {
    try {
        const response = await fetch(`${API_URL}/auth/activate`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ id: studentId, email })
        });
        const data = await response.json();
        if (!response.ok) throw new Error(data.message || 'Activation failed');
        return data;
    } catch (error) {
        throw error;
    }
};
