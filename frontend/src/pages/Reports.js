import React, { useEffect, useState } from 'react';
import { adminAPI } from '../api/axiosConfig';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

function Reports() {
  const [data, setData] = useState({
    users: 0,
    accounts: 0,
    transactions: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadReports();
  }, []);

  const loadReports = async () => {
    try {
      const [usersRes, accountsRes, transactionsRes] = await Promise.all([
        adminAPI.users(),
        adminAPI.accounts(),
        adminAPI.transactions(),
      ]);
      setData({
        users: usersRes.data.length,
        accounts: accountsRes.data.length,
        transactions: transactionsRes.data.length,
      });
    } catch (error) {
      console.error('Failed to load reports', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div>Loading...</div>;

  const chartData = [
    { name: 'Jan', value: Math.floor(Math.random() * 100) },
    { name: 'Feb', value: Math.floor(Math.random() * 100) },
    { name: 'Mar', value: Math.floor(Math.random() * 100) },
  ];

  return (
    <div className="container-fluid py-4">
      <h2 className="mb-4">📈 System Reports</h2>

      <div className="row mb-4">
        <div className="col-lg-4">
          <div className="card card-custom">
            <div className="card-body">
              <h6 className="text-muted">Active Users</h6>
              <h2 className="text-primary">{data.users}</h2>
            </div>
          </div>
        </div>
        <div className="col-lg-4">
          <div className="card card-custom">
            <div className="card-body">
              <h6 className="text-muted">Active Accounts</h6>
              <h2 className="text-success">{data.accounts}</h2>
            </div>
          </div>
        </div>
        <div className="col-lg-4">
          <div className="card card-custom">
            <div className="card-body">
              <h6 className="text-muted">Total Transactions</h6>
              <h2 className="text-info">{data.transactions}</h2>
            </div>
          </div>
        </div>
      </div>

      <div className="card card-custom">
        <div className="card-header card-header-primary">
          <h5 className="mb-0">Monthly Statistics</h5>
        </div>
        <div className="card-body">
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="value" fill="#1e88e5" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}

export default Reports;
