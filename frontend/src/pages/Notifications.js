import React, { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { bankingAPI } from '../api/axiosConfig';

function Notifications() {
  const { user } = useAuth();
  const [notifications, setNotifications] = useState([]);

  useEffect(() => {
    if (user) {
      loadNotifications();
    }
  }, [user]);

  const loadNotifications = async () => {
    try {
      const response = await bankingAPI.transactions();
      setNotifications(response.data || []);
    } catch (error) {
      console.error('Failed to load notifications', error);
    }
  };

  return (
    <div className="container-fluid py-4">
      <h2 className="mb-4">🔔 Notifications</h2>
      <div className="card card-custom">
        <div className="card-body">
          {notifications.length > 0 ? (
            <ul className="transaction-list">
              {notifications.map((notif, idx) => (
                <li key={idx} className="transaction-item">
                  <div>
                    <h6 className="mb-1">Transaction Alert</h6>
                    <small className="text-muted">{new Date(notif.date).toLocaleString()}</small>
                  </div>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-muted text-center py-4">No notifications yet</p>
          )}
        </div>
      </div>
    </div>
  );
}

export default Notifications;
