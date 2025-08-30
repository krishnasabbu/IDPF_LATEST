import React, { useState, useEffect } from 'react';
import { Bell, X, Package, Users, Settings, CheckCircle, Clock, AlertCircle } from 'lucide-react';

interface Notification {
  id: string;
  type: 'product' | 'client' | 'system';
  title: string;
  message: string;
  timestamp: string;
  read: boolean;
  priority: 'low' | 'medium' | 'high';
}

interface NotificationPanelProps {
  isOpen: boolean;
  onClose: () => void;
  userRole: 'client' | 'developer';
}

const NotificationPanel: React.FC<NotificationPanelProps> = ({ isOpen, onClose, userRole }) => {
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [filter, setFilter] = useState<'all' | 'unread'>('all');

  useEffect(() => {
    // Mock notifications based on user role
    const mockNotifications: Notification[] = userRole === 'client' ? [
      {
        id: '1',
        type: 'product',
        title: 'New Product Launch: Analytics Dashboard',
        message: 'A new analytics product has been launched and is now available for your account.',
        timestamp: '2024-01-15T10:30:00Z',
        read: false,
        priority: 'high'
      },
      {
        id: '2',
        type: 'product',
        title: 'API Update: E-commerce API v2.1',
        message: 'The E-commerce API has been updated with new endpoints and improved performance.',
        timestamp: '2024-01-14T15:45:00Z',
        read: false,
        priority: 'medium'
      },
      {
        id: '3',
        type: 'system',
        title: 'Scheduled Maintenance',
        message: 'System maintenance is scheduled for this weekend. APIs will remain available.',
        timestamp: '2024-01-13T09:00:00Z',
        read: true,
        priority: 'low'
      },
      {
        id: '4',
        type: 'product',
        title: 'New Feature: OAuth 2.0 Support',
        message: 'OAuth 2.0 authentication is now available for all API products.',
        timestamp: '2024-01-12T14:20:00Z',
        read: true,
        priority: 'medium'
      }
    ] : [
      {
        id: '1',
        type: 'client',
        title: 'New Client Registration',
        message: 'TechStart Inc has registered and is awaiting product assignment.',
        timestamp: '2024-01-15T11:15:00Z',
        read: false,
        priority: 'high'
      },
      {
        id: '2',
        type: 'system',
        title: 'API Usage Alert',
        message: 'High API usage detected on E-commerce API. Consider scaling resources.',
        timestamp: '2024-01-14T16:30:00Z',
        read: false,
        priority: 'medium'
      },
      {
        id: '3',
        type: 'product',
        title: 'Product Performance Report',
        message: 'Weekly performance report for your API products is now available.',
        timestamp: '2024-01-13T08:00:00Z',
        read: true,
        priority: 'low'
      }
    ];

    setNotifications(mockNotifications);
  }, [userRole]);

  const markAsRead = (id: string) => {
    setNotifications(prev => 
      prev.map(notif => 
        notif.id === id ? { ...notif, read: true } : notif
      )
    );
  };

  const markAllAsRead = () => {
    setNotifications(prev => 
      prev.map(notif => ({ ...notif, read: true }))
    );
  };

  const deleteNotification = (id: string) => {
    setNotifications(prev => prev.filter(notif => notif.id !== id));
  };

  const filteredNotifications = notifications.filter(notif => 
    filter === 'all' || !notif.read
  );

  const unreadCount = notifications.filter(notif => !notif.read).length;

  const getNotificationIcon = (type: string) => {
    switch (type) {
      case 'product': return Package;
      case 'client': return Users;
      case 'system': return Settings;
      default: return Bell;
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'bg-red-50 dark:bg-red-900/20';
      case 'medium': return 'bg-yellow-50 dark:bg-yellow-900/20';
      case 'low': return 'bg-gray-50 dark:bg-gray-800/50';
      default: return 'bg-gray-50 dark:bg-gray-800/50';
    }
  };

  if (!isOpen) return null;

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40"
        onClick={onClose}
      />

      {/* Notification Panel */}
      <div className="fixed top-0 right-0 h-full w-96 bg-white dark:bg-gray-800 border-l border-gray-200 dark:border-gray-700 shadow-2xl z-50 animate-slide-in-right">
        <div className="flex flex-col h-full">
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b border-gray-200 dark:border-gray-700 bg-gradient-to-r from-red-50 to-yellow-50 dark:from-gray-700 dark:to-gray-800">
            <div className="flex items-center">
              <div className="h-10 w-10 bg-gradient-to-br from-red-500 to-yellow-500 rounded-xl flex items-center justify-center shadow-lg mr-3">
                <Bell className="h-5 w-5 text-white" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-gray-900 dark:text-gray-100">Notifications</h3>
                {unreadCount > 0 && (
                  <p className="text-sm text-gray-600 dark:text-gray-400">{unreadCount} unread</p>
                )}
              </div>
            </div>
            <button
              onClick={onClose}
              className="p-2 text-gray-500 dark:text-gray-400 hover:text-red-600 dark:hover:text-red-400 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-xl transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-red-500"
            >
              <X className="h-6 w-6" />
            </button>
          </div>

          {/* Filter and Actions */}
          <div className="p-4 border-b border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-700/50">
            <div className="flex items-center justify-between mb-4">
              <div className="flex space-x-2">
                <button
                  onClick={() => setFilter('all')}
                  className={`px-3 py-2 text-sm font-semibold rounded-lg transition-all duration-200 ${
                    filter === 'all' 
                      ? 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-300' 
                      : 'text-gray-500 hover:text-gray-700 dark:hover:text-gray-300'
                  }`}
                >
                  All
                </button>
                <button
                  onClick={() => setFilter('unread')}
                  className={`px-3 py-2 text-sm font-semibold rounded-lg transition-all duration-200 ${
                    filter === 'unread' 
                      ? 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-300' 
                      : 'text-gray-500 hover:text-gray-700 dark:hover:text-gray-300'
                  }`}
                >
                  Unread ({unreadCount})
                </button>
              </div>
              {unreadCount > 0 && (
                <button
                  onClick={markAllAsRead}
                  className="text-sm text-red-600 dark:text-red-400 hover:text-red-700 dark:hover:text-red-300 font-semibold"
                >
                  Mark all read
                </button>
              )}
            </div>
          </div>

          {/* Notifications List */}
          <div className="flex-1 overflow-y-auto bg-white dark:bg-gray-800">
            {filteredNotifications.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-full p-8">
                <div className="h-16 w-16 bg-gray-100 dark:bg-gray-700 rounded-full flex items-center justify-center mb-4">
                  <CheckCircle className="h-8 w-8 text-gray-400" />
                </div>
                <h4 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-2">All caught up!</h4>
                <p className="text-gray-600 dark:text-gray-400 text-center">No notifications to show</p>
              </div>
            ) : (
              <div className="p-4 space-y-3">
                {filteredNotifications.map((notification) => {
                  const IconComponent = getNotificationIcon(notification.type);
                  return (
                    <div
                      key={notification.id}
                      className={`p-4 rounded-xl border-2 cursor-pointer transition-all duration-200 hover:shadow-lg ${getPriorityColor(notification.priority)} ${!notification.read ? 'border-red-300 dark:border-red-600' : 'border-gray-200 dark:border-gray-600'}`}
                      onClick={() => markAsRead(notification.id)}
                    >
                      <div className="flex items-start justify-between mb-3">
                        <div className="flex items-center">
                          <div className="h-8 w-8 bg-white dark:bg-gray-700 rounded-lg flex items-center justify-center mr-3 shadow-sm">
                            <IconComponent className="h-4 w-4 text-gray-600 dark:text-gray-300" />
                          </div>
                          <div className="flex-1">
                            <h5 className="font-semibold text-gray-900 dark:text-gray-100 text-sm">
                              {notification.title}
                            </h5>
                            {!notification.read && (
                              <div className="h-2 w-2 bg-red-500 rounded-full inline-block ml-2"></div>
                            )}
                          </div>
                        </div>
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            deleteNotification(notification.id);
                          }}
                          className="p-1 text-gray-400 hover:text-red-500 rounded transition-colors"
                        >
                          <X className="h-4 w-4" />
                        </button>
                      </div>
                      
                      <p className="text-sm text-gray-600 dark:text-gray-400 mb-3 leading-relaxed">
                        {notification.message}
                      </p>
                      
                      <div className="flex items-center justify-between">
                        <div className="flex items-center text-xs text-gray-500">
                          <Clock className="h-3 w-3 mr-1" />
                          {new Date(notification.timestamp).toLocaleDateString('en-US', {
                            month: 'short',
                            day: 'numeric',
                            hour: '2-digit',
                            minute: '2-digit'
                          })}
                        </div>
                        <div className="flex items-center">
                          {notification.priority === 'high' && (
                            <AlertCircle className="h-4 w-4 text-red-500 mr-1" />
                          )}
                          <span className={`text-xs font-semibold px-2 py-1 rounded-full ${
                            notification.priority === 'high' ? 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-300' :
                            notification.priority === 'medium' ? 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-300' :
                            'bg-gray-100 text-gray-700 dark:bg-gray-700/50 dark:text-gray-300'
                          }`}>
                            {notification.priority}
                          </span>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
};

export default NotificationPanel;