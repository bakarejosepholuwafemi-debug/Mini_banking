import React, { useEffect, useState } from 'react';
import { adminAPI } from '../api/axiosConfig';

function AdminDashboard() {
  const [stats, setStats] = useState({
    totalUsers: 0,
    totalAccounts: 0,
    totalTransactions: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadStats();
  }, []);

  const loadStats = async () => {
    try {
      const [usersRes, accountsRes, transactionsRes] = await Promise.all([
        adminAPI.users(),
        adminAPI.accounts(),
        adminAPI.transactions(),
      ]);
      setStats({
        totalUsers: usersRes.data.length,
        totalAccounts: accountsRes.data.length,
        totalTransactions: transactionsRes.data.length,
      });
    } catch (error) {
      console.error('Failed to load admin stats', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div>Loading...</div>;

  return (
    <div className="container-fluid py-4">
      <h2 className="mb-4">📊 Admin Dashboard</h2>
      <div className="row">
        <div className="col-lg-4">
          <div className="card card-custom">
            <div className="card-body">
              <h6 className="text-muted">Total Users</h6>
              <h2 className="text-primary">{stats.totalUsers}</h2>
            </div>
          </div>
        </div>
        <div className="col-lg-4">
          <div className="card card-custom">
            <div className="card-body">
              <h6 className="text-muted">Total Accounts</h6>
              <h2 className="text-success">{stats.totalAccounts}</h2>
            </div>
          </div>
        </div>
        <div className="col-lg-4">
          <div className="card card-custom">
            <div className="card-body">
              <h6 className="text-muted">Total Transactions</h6>
              <h2 className="text-info">{stats.totalTransactions}</h2>
            </div>
          </div>
        </div>
      </div>
      <div className="alert alert-info mt-4">
        <h6>Admin Features Available:</h6>
        <ul className="mb-0">
          <li>View all users</li>
          <li>Manage user accounts</li>
          <li>View transaction history</li>
          <li>Approve/Reject loans</li>
          <li>Freeze/Unfreeze accounts</li>
        </ul>
      </div>
    </div>
  );
}

export default AdminDashboard;
