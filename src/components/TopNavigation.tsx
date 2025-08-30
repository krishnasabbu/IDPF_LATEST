import React, { useState } from 'react';
import { Bell, User, Sun, Moon, Settings, LogOut, ChevronDown, Zap, Search } from 'lucide-react';
import { User as UserType } from '../types';
import { useTheme } from '../contexts/ThemeContext';
import NotificationPanel from './NotificationPanel';
import ProfileModal from './ProfileModal';

interface TopNavigationProps {
  user: UserType;
  onLogout: () => void;
  searchQuery: string;
  onSearchChange: (query: string) => void;
  onUpdateProfile?: (updatedUser: Partial<UserType>) => void;
}

const TopNavigation: React.FC<TopNavigationProps> = ({
  user,
  onLogout,
  searchQuery,
  onSearchChange,
  onUpdateProfile
}) => {
  const { theme, toggleTheme } = useTheme();
  const [showNotifications, setShowNotifications] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [showProfile, setShowProfile] = useState(false);

  return (
    <>
      <nav className="bg-gradient-to-r from-red-600 to-red-700 dark:from-gray-900 dark:to-gray-800 backdrop-blur-xl border-b border-red-700/50 dark:border-gray-800/50 shadow-xl sticky top-0 z-30">
        <div className="mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Logo and Brand */}
            <div className="flex items-center">
              <div className="h-12 w-12 bg-gradient-to-br from-yellow-400 to-yellow-500 rounded-2xl flex items-center justify-center shadow-xl mr-4">
                <Zap className="h-7 w-7 text-red-700" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-white">
                  IDPF Platform
                </h1>
                <p className="text-xs text-red-100 font-medium">Professional API Management</p>
              </div>
            </div>

            {/* Search Bar */}
            <div className="hidden md:flex flex-1 max-w-md mx-8">
              <div className="relative w-full">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-red-200" />
                <input
                  type="text"
                  placeholder="Search products, clients, APIs..."
                  value={searchQuery}
                  onChange={(e) => onSearchChange(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 bg-red-500/20 border border-red-400/30 rounded-xl text-white placeholder-red-200 focus:outline-none focus:ring-2 focus:ring-yellow-400 focus:border-yellow-400 transition-all duration-200"
                />
              </div>
            </div>
            {/* Right Actions */}
            <div className="flex items-center space-x-3">
              {/* Theme Toggle */}
              <button
                onClick={toggleTheme}
                className="p-3 rounded-xl text-red-100 hover:text-white hover:bg-red-500/20 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-yellow-400"
                title="Toggle theme"
              >
                {theme === 'light' ? 
                  <Moon className="h-5 w-5" /> : 
                  <Sun className="h-5 w-5" />
                }
              </button>

              {/* Notifications */}
              <button
                onClick={() => setShowNotifications(true)}
                className="relative p-3 rounded-xl text-red-100 hover:text-white hover:bg-red-500/20 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-yellow-400"
                title="Notifications"
              >
                <Bell className="h-5 w-5" />
                <div className="absolute -top-1 -right-1 h-3 w-3 bg-yellow-400 rounded-full animate-pulse"></div>
              </button>

              {/* User Menu */}
              <div className="relative">
                <button
                  onClick={() => setShowUserMenu(!showUserMenu)}
                  className="flex items-center space-x-3 p-2 rounded-xl hover:bg-red-500/20 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-yellow-400"
                >
                  <div className="h-10 w-10 bg-gradient-to-br from-yellow-400 to-yellow-500 rounded-xl flex items-center justify-center shadow-lg">
                    <User className="h-5 w-5 text-red-700" />
                  </div>
                  <div className="text-left hidden md:block">
                    <p className="text-sm font-semibold text-white">{user.name}</p>
                    <p className="text-xs text-red-100 capitalize">{user.role}</p>
                  </div>
                  <ChevronDown className="h-4 w-4 text-red-100" />
                </button>

                {/* User Dropdown */}
                {showUserMenu && (
                  <>
                    <div 
                      className="fixed inset-0 z-40" 
                      onClick={() => setShowUserMenu(false)}
                    />
                    <div className="absolute right-0 mt-2 w-64 bg-white dark:bg-gray-800 rounded-2xl shadow-2xl border border-gray-200 dark:border-gray-700 z-50 animate-scale-in">
                    <div className="p-6 border-b border-gray-200 dark:border-gray-700">
                      <p className="font-bold text-gray-900 dark:text-gray-100">{user.name}</p>
                      <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">{user.email}</p>
                      <div className="mt-2">
                        <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-bold bg-gradient-to-r from-red-500 to-red-600 text-white capitalize shadow-lg">
                          {user.role} Account
                        </span>
                      </div>
                    </div>
                    <div className="p-2">
                      <div
                        onClick={() => {
                          setShowProfile(true);
                          setShowUserMenu(false);
                        }}
                        className="w-full flex items-center px-4 py-3 text-left text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-xl transition-all duration-200 font-semibold cursor-pointer select-none"
                      >
                        <Settings className="h-4 w-4 mr-3" />
                        Profile Settings
                      </div>
                      <div
                        onClick={() => {
                          setShowUserMenu(false);
                          onLogout();
                        }}
                        className="w-full flex items-center px-4 py-3 text-left text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-xl transition-all duration-200 font-semibold mt-1 cursor-pointer select-none"
                      >
                        <LogOut className="h-4 w-4 mr-3" />
                        Sign Out
                      </div>
                    </div>
                    </div>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      </nav>
      
      <NotificationPanel
        isOpen={showNotifications}
        onClose={() => setShowNotifications(false)}
        userRole={user.role}
      />
      
      {showProfile && onUpdateProfile && (
        <ProfileModal
          isOpen={true}
          onClose={() => setShowProfile(false)}
          user={user}
          onUpdateProfile={onUpdateProfile}
        />
      )}
    </>
  );
};

export default TopNavigation;