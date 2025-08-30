import React, { useState } from 'react';
import { User, Lock, Zap, Sun, Moon, ArrowRight, Shield, Eye, Play } from 'lucide-react';
import { User as UserType } from '../types';
import { mockLogin } from '../data/mockData';
import { useTheme } from '../contexts/ThemeContext';

interface LoginPageProps {
  onLogin: (user: UserType) => void;
}

const LoginPage: React.FC<LoginPageProps> = ({ onLogin }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState<'client' | 'developer'>('client');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const { theme, toggleTheme } = useTheme();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const data = await mockLogin(email, password, role) as any;
      onLogin(data.user);
    } catch (error) {
      setError((error as any).error || 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="layout-container min-h-screen flex items-center justify-center p-4">
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-gradient-to-br from-red-400/10 to-yellow-400/10 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-gradient-to-tr from-yellow-400/10 to-red-400/10 rounded-full blur-3xl"></div>
      </div>

      {/* Theme toggle */}
      <button
        onClick={toggleTheme}
        className="absolute top-6 right-6 p-3 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 z-10 group"
        aria-label="Toggle theme"
      >
        {theme === 'light' ? (
          <Moon className="h-5 w-5 text-gray-600 dark:text-gray-400 group-hover:text-red-600 transition-colors" />
        ) : (
          <Sun className="h-5 w-5 text-gray-600 dark:text-gray-400 group-hover:text-red-600 transition-colors" />
        )}
      </button>

      <div className="w-full max-w-md relative z-10">
        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl border border-gray-200 dark:border-gray-700 p-8">
          {/* Header */}
          <div className="text-center mb-8">
            <div className="mx-auto h-16 w-16 bg-gradient-to-br from-red-500 to-yellow-500 rounded-2xl flex items-center justify-center mb-6 shadow-lg">
              <Zap className="h-10 w-10 text-white" />
            </div>
            <h1 className="text-3xl font-bold mb-3 bg-gradient-to-r from-red-600 to-yellow-600 bg-clip-text text-transparent">
              IDPF Platform
            </h1>
            <p className="text-gray-600 dark:text-gray-400 text-center flex items-center justify-center">
              <Shield className="h-4 w-4 mr-2 text-red-500" />
              Integrated Development & Product Framework
            </p>
          </div>

          <form onSubmit={handleLogin} className="space-y-6">
            {/* Role Selection */}
            <div>
              <label className="block text-sm font-bold text-accent-900 dark:text-accent-100 mb-4">
                Select Your Role
              </label>
              <div className="grid grid-cols-2 gap-4">
                <button
                  type="button"
                  onClick={() => setRole('client')}
                  className={`flex flex-col items-center justify-center px-4 py-5 rounded-xl border-2 transition-all duration-200 font-medium group ${
                    role === 'client'
                      ? 'border-red-500 bg-red-50 dark:bg-red-900/20 text-red-700 dark:text-red-300 shadow-lg'
                      : 'border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-400 hover:border-red-300 dark:hover:border-red-600 hover:bg-gray-50 dark:hover:bg-gray-700/50'
                  }`}
                >
                  <Eye className="h-6 w-6 mb-2" />
                  <span>Client</span>
                  <span className="text-xs opacity-75 mt-1">Access & Test APIs</span>
                </button>
                <button
                  type="button"
                  onClick={() => setRole('developer')}
                  className={`flex flex-col items-center justify-center px-4 py-5 rounded-xl border-2 transition-all duration-200 font-medium group ${
                    role === 'developer'
                      ? 'border-red-500 bg-red-50 dark:bg-red-900/20 text-red-700 dark:text-red-300 shadow-lg'
                      : 'border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-400 hover:border-red-300 dark:hover:border-red-600 hover:bg-gray-50 dark:hover:bg-gray-700/50'
                  }`}
                >
                  <Play className="h-6 w-6 mb-2" />
                  <span>Developer</span>
                  <span className="text-xs opacity-75 mt-1">Create & Manage APIs</span>
                </button>
              </div>
            </div>

            {/* Email Input */}
            <div>
              <label className="block text-sm font-semibold text-gray-900 dark:text-gray-100 mb-2">
                Email Address
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-3 bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-xl focus:ring-2 focus:ring-red-500 focus:border-red-500 transition-all duration-200 text-gray-900 dark:text-gray-100"
                placeholder="Enter your email address"
                required
              />
            </div>

            {/* Password Input */}
            <div>
              <label className="block text-sm font-semibold text-gray-900 dark:text-gray-100 mb-2">
                Password
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-3 bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-xl focus:ring-2 focus:ring-red-500 focus:border-red-500 transition-all duration-200 text-gray-900 dark:text-gray-100"
                placeholder="Enter your password"
                required
              />
            </div>

            {/* Error Message */}
            {error && (
              <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-xl p-4">
                <p className="text-red-700 dark:text-red-300 text-sm font-medium">{error}</p>
              </div>
            )}

            {/* Submit Button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full px-6 py-3 text-white bg-gradient-to-r from-red-600 to-red-700 rounded-xl hover:from-red-700 hover:to-red-800 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-red-500 shadow-lg font-semibold flex items-center justify-center group"
            >
              {loading ? (
                <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-white"></div>
              ) : (
                <>
                  <Lock className="h-5 w-5 mr-3" />
                  Sign In Securely
                  <ArrowRight className="h-5 w-5 ml-3 group-hover:translate-x-1 transition-transform duration-200" />
                </>
              )}
            </button>
          </form>

          {/* Demo Credentials */}
          <div className="mt-8 bg-gray-50 dark:bg-gray-700/50 rounded-xl p-6 border border-gray-200 dark:border-gray-600">
            <p className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-4 text-center">Demo Credentials</p>
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div className="bg-white dark:bg-gray-800 p-4 rounded-lg border border-gray-200 dark:border-gray-600 text-center">
                <p className="font-semibold text-red-600 dark:text-red-400 mb-2">Client Access</p>
                <p className="text-xs font-mono text-gray-600 dark:text-gray-400">client@demo.com</p>
                <p className="text-xs font-mono text-gray-600 dark:text-gray-400">demo123</p>
              </div>
              <div className="bg-white dark:bg-gray-800 p-4 rounded-lg border border-gray-200 dark:border-gray-600 text-center">
                <p className="font-semibold text-yellow-600 dark:text-yellow-400 mb-2">Developer Access</p>
                <p className="text-xs font-mono text-gray-600 dark:text-gray-400">dev@demo.com</p>
                <p className="text-xs font-mono text-gray-600 dark:text-gray-400">demo123</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;