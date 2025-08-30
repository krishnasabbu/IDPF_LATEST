import React, { useState, useEffect } from 'react';
import LoginPage from './components/LoginPage';
import ClientDashboard from './components/ClientDashboard';
import DeveloperDashboard from './components/DeveloperDashboard';
import { ThemeProvider } from './contexts/ThemeContext';
import { User as UserType } from './types';

function App() {
  const [user, setUser] = useState<UserType | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check for existing session
    const token = localStorage.getItem('token');
    const userData = localStorage.getItem('user');
    
    if (token && userData) {
      try {
        setUser(JSON.parse(userData));
      } catch (error) {
        console.error('Error parsing user data:', error);
        localStorage.removeItem('token');
        localStorage.removeItem('user');
      }
    }
    setLoading(false);
  }, []);

  const handleLogin = (userData: UserType) => {
    setUser(userData);
    localStorage.setItem('user', JSON.stringify(userData));
    localStorage.setItem('token', userData.token);
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('token');
    localStorage.removeItem('user');
  };

  if (loading) {
    return (
      <ThemeProvider>
        <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800 flex items-center justify-center overflow-hidden">
          <div className="relative">
            <div className="animate-spin rounded-full h-32 w-32 border-4 border-gray-200 dark:border-gray-600"></div>
            <div className="animate-spin rounded-full h-32 w-32 border-t-4 border-primary-600 dark:border-secondary-500 absolute top-0 left-0"></div>
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="h-8 w-8 gradient-primary rounded-full animate-pulse glow-primary"></div>
            </div>
          </div>
        </div>
      </ThemeProvider>
    );
  }

  return (
    <ThemeProvider>
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800 transition-all duration-500 overflow-x-hidden layout-container">
        {!user ? (
          <LoginPage onLogin={handleLogin} />
        ) : user.role === 'client' ? (
          <ClientDashboard user={user} onLogout={handleLogout} />
        ) : (
          <DeveloperDashboard user={user} onLogout={handleLogout} />
        )}
      </div>
    </ThemeProvider>
  );
}

export default App;