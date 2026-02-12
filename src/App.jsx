import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import LoginForm from './components/LoginForm';
import SignupForm from './components/SignupForm';
import Dashboard from './components/Dashboard';
import AdminDashboard from './components/AdminDashboard';
import ResultsDisplay from './components/ResultsDisplay';
import Footer from './components/Footer';
import './index.css';
import './App.css';

function App() {
  const [currentView, setCurrentView] = useState('landing'); // landing, login, signup, dashboard, admin-dashboard, results
  const [currentUser, setCurrentUser] = useState(null);
  const [selectedSemester, setSelectedSemester] = useState(null);

  const handleCheckResultsClick = () => {
    setCurrentView('login');
  };

  const handleLogin = (user) => {
    setCurrentUser(user);
    if (user.role === 'admin') {
      setCurrentView('admin-dashboard');
    } else {
      setCurrentView('dashboard');
    }
  };

  const handleSignupClick = () => {
    setCurrentView('signup');
  };

  const handleBackToLogin = () => {
    setCurrentView('login');
  };

  const handleSemesterSelect = (semester) => {
    setSelectedSemester(semester);
    setCurrentView('results');
  };

  const handleBackToDashboard = () => {
    setSelectedSemester(null);
    setCurrentView('dashboard');
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setSelectedSemester(null);
    setCurrentView('landing');
  };

  return (
    <div className="app-container">
      <Navbar />

      {currentView === 'landing' && (
        <Hero onCheckResults={handleCheckResultsClick} />
      )}

      {currentView === 'login' && (
        <LoginForm onLogin={handleLogin} onSignupClick={handleSignupClick} />
      )}

      {currentView === 'signup' && (
        <SignupForm onBack={handleBackToLogin} />
      )}

      {currentView === 'dashboard' && currentUser && (
        <Dashboard
          user={currentUser}
          onSelectSemester={handleSemesterSelect}
          onLogout={handleLogout}
        />
      )}

      {currentView === 'admin-dashboard' && currentUser && (
        <AdminDashboard
          user={currentUser}
          onLogout={handleLogout}
        />
      )}

      {currentView === 'results' && currentUser && selectedSemester && (
        <ResultsDisplay
          studentDetails={{ ...currentUser, semester: selectedSemester }}
          onBack={handleBackToDashboard}
        />
      )}

      <Footer />
    </div>
  );
}

export default App;
