import React, { useState } from 'react';
import { Bell, TrendingDown, Star, Info, CheckCheck, Trash2 } from 'lucide-react';

const NotificationsPage = () => {
  const [notifications, setNotifications] = useState([
    {
      id: 1,
      type: 'price',
      title: 'Price Drop Alert!',
      message: 'MacBook Pro 16" M3 is now $200 off - Save 8%',
      time: '1 hour ago',
      unread: true,
      icon: TrendingDown,
      color: 'success'
    },
    {
      id: 2,
      type: 'match',
      title: 'New Device Match',
      message: 'HP Spectre x360 matches your preferences perfectly',
      time: '3 hours ago',
      unread: true,
      icon: Star,
      color: 'primary'
    },
    {
      id: 3,
      type: 'info',
      title: 'Comparison Ready',
      message: 'Your Dell XPS vs MacBook comparison is ready to view',
      time: '5 hours ago',
      unread: true,
      icon: Info,
      color: 'purple'
    }
  ]);

  const markAsRead = (id) => {
    setNotifications(notifications.map(n => n.id === id ? { ...n, unread: false } : n));
  };

  const markAllAsRead = () => {
    setNotifications(notifications.map(n => ({ ...n, unread: false })));
  };

  const deleteNotification = (id) => {
    setNotifications(notifications.filter(n => n.id !== id));
  };

  const unreadCount = notifications.filter(n => n.unread).length;

  return (
    <div className="bg-light min-vh-100">
      {/* Header */}
      <div className="bg-primary text-white py-5">
        <div className="container d-flex align-items-center">
          <Bell size={48} className="me-3" />
          <div>
            <h1 className="h3 fw-bold">Notifications</h1>
            <p className="mb-0">{unreadCount} unread notification{unreadCount !== 1 ? 's' : ''}</p>
          </div>
        </div>
      </div>

      <div className="container py-4">
        {/* Actions */}
        <div className="d-flex justify-content-between align-items-center mb-4 p-3 bg-white rounded shadow-sm">
          <div>Total: <strong>{notifications.length}</strong> notifications</div>
          <button
            className="btn btn-primary btn-sm d-flex align-items-center"
            onClick={markAllAsRead}
            disabled={unreadCount === 0}
          >
            <CheckCheck size={16} className="me-1" /> Mark All Read
          </button>
        </div>

        {/* Notifications List */}
        {notifications.length === 0 ? (
          <div className="text-center py-5 bg-white rounded shadow-sm">
            <Bell size={64} className="text-muted mb-3" />
            <h3 className="h5">No notifications</h3>
            <p className="text-muted">You're all caught up!</p>
          </div>
        ) : (
          <div className="list-group">
            {notifications.map(n => {
              const Icon = n.icon;
              return (
                <div key={n.id} className={`list-group-item list-group-item-action mb-2 shadow-sm rounded d-flex ${n.unread ? 'border-start border-4 border-primary' : ''}`}>
                  <div className="me-3 d-flex align-items-center justify-content-center rounded-circle bg-light" style={{ width: '50px', height: '50px' }}>
                    <Icon className={`text-${n.color}`} size={24} />
                  </div>
                  <div className="flex-grow-1">
                    <div className="d-flex justify-content-between align-items-start mb-1">
                      <h5 className={`mb-1 fw-bold ${n.unread ? 'text-dark' : 'text-secondary'}`}>{n.title}</h5>
                      {n.unread && <span className="badge bg-primary rounded-circle" style={{ width: '10px', height: '10px' }}></span>}
                    </div>
                    <p className="mb-2 text-muted">{n.message}</p>
                    <div className="d-flex justify-content-between align-items-center">
                      <small className="text-muted">{n.time}</small>
                      <div className="d-flex gap-2">
                        {n.unread && (
                          <button className="btn btn-link btn-sm p-0" onClick={() => markAsRead(n.id)}>Mark as read</button>
                        )}
                        <button className="btn btn-link btn-sm text-danger d-flex align-items-center gap-1" onClick={() => deleteNotification(n.id)}>
                          <Trash2 size={14} /> Delete
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default NotificationsPage;
