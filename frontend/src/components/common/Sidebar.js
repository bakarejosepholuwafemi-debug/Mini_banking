import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

function Sidebar() {
  const { user, isAuthenticated } = useAuth();
  const location = useLocation();

  const isActive = (path) => location.pathname === path;

  if (!isAuthenticated) {
    return null;
  }

  return (
    <div className="sidebar">
      <h5 className="mb-4">Navigation</h5>
      <Link to="/dashboard" className={`sidebar-item ${isActive('/dashboard') ? 'active' : ''}`}>
        📊 Dashboard
      </Link>
      <Link to="/profile" className={`sidebar-item ${isActive('/profile') ? 'active' : ''}`}>
        👤 Profile
      </Link>

      <hr className="my-3" />

      <h6 className="mb-3 small">Banking</h6>
      <Link to="/deposit" className={`sidebar-item ${isActive('/deposit') ? 'active' : ''}`}>
        💰 Deposit
      </Link>
      <Link to="/withdraw" className={`sidebar-item ${isActive('/withdraw') ? 'active' : ''}`}>
        💸 Withdraw
      </Link>
      <Link to="/transfer" className={`sidebar-item ${isActive('/transfer') ? 'active' : ''}`}>
        🔄 Transfer
      </Link>
      <Link to="/transactions" className={`sidebar-item ${isActive('/transactions') ? 'active' : ''}`}>
        📋 Transactions
      </Link>

      <hr className="my-3" />

      <h6 className="mb-3 small">Services</h6>
      <Link to="/loan" className={`sidebar-item ${isActive('/loan') ? 'active' : ''}`}>
        📝 Loan
      </Link>
      <Link to="/notifications" className={`sidebar-item ${isActive('/notifications') ? 'active' : ''}`}>
        🔔 Notifications
      </Link>

      {user?.is_staff && (
        <>
          <hr className="my-3" />
          <h6 className="mb-3 small">Admin</h6>
          <Link to="/admin" className={`sidebar-item ${isActive('/admin') ? 'active' : ''}`}>
            📊 Dashboard
          </Link>
          <Link to="/admin/users" className={`sidebar-item ${isActive('/admin/users') ? 'active' : ''}`}>
            👥 Users
          </Link>
          <Link to="/admin/reports" className={`sidebar-item ${isActive('/admin/reports') ? 'active' : ''}`}>
            📈 Reports
          </Link>
        </>
      )}
    </div>
  );
}

export default Sidebar;
