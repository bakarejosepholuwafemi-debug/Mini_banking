import React, { useEffect, useState } from 'react';
import { bankingAPI } from '../api/axiosConfig';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

function Dashboard() {
  const [account, setAccount] = useState(null);
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadDashboard();
  }, []);

  const loadDashboard = async () => {
    try {
      const [accountRes, transactionsRes] = await Promise.all([
        bankingAPI.account(),
        bankingAPI.transactions(),
      ]);
      setAccount(accountRes.data);
      setTransactions(transactionsRes.data);
    } catch (error) {
      console.error('Failed to load dashboard', error);
    } finally {
      setLoading(false);
    }
  };

  const deposits = transactions.filter((t) => t.transaction_type === 'deposit').reduce((sum, t) => sum + parseFloat(t.amount), 0);
  const withdrawals = transactions.filter((t) => t.transaction_type === 'withdraw').reduce((sum, t) => sum + parseFloat(t.amount), 0);
  const recent = transactions.slice(0, 5);

  if (loading) return <div>Loading...</div>;

  return (
    <div className="container-fluid">
      <h2 className="mb-4">Dashboard</h2>

      <div className="row mb-4">
        <div className="col-lg-4">
          <div className="balance-card">
            <div className="label">Available Balance</div>
            <h2>${parseFloat(account?.balance || 0).toFixed(2)}</h2>
            <div className="label">Account: {account?.account_number}</div>
          </div>
        </div>
        <div className="col-lg-4">
          <div className="card card-custom">
            <div className="card-body">
              <h6 className="text-muted">Total Deposits</h6>
              <h3 className="text-success">${deposits.toFixed(2)}</h3>
            </div>
          </div>
        </div>
        <div className="col-lg-4">
          <div className="card card-custom">
            <div className="card-body">
              <h6 className="text-muted">Total Withdrawals</h6>
              <h3 className="text-danger">${withdrawals.toFixed(2)}</h3>
            </div>
          </div>
        </div>
      </div>

      <div className="row mb-4">
        <div className="col-lg-6">
          <div className="card card-custom">
            <div className="card-header card-header-primary">
              Recent Transactions
            </div>
            <div className="card-body">
              <ul className="transaction-list">
                {recent.map((t, idx) => (
                  <li key={idx} className="transaction-item">
                    <div>
                      <span className={`transaction-type transaction-${t.transaction_type}`}>
                        {t.transaction_type.toUpperCase()}
                      </span>
                      <div className="small text-muted">{new Date(t.date).toLocaleDateString()}</div>
                    </div>
                    <div className="fw-bold">${parseFloat(t.amount).toFixed(2)}</div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="col-lg-6">
          <div className="card card-custom">
            <div className="card-header card-header-primary">
              Quick Actions
            </div>
            <div className="card-body">
              <div className="d-grid gap-2">
                <Link to="/deposit/" className="btn btn-outline-success">
                  💰 Deposit Funds
                </Link>
                <Link to="/withdraw/" className="btn btn-outline-danger">
                  💸 Withdraw Funds
                </Link  >
                <Link to="/transfer/" className="btn btn-outline-info">
                  🔄 Transfer Money
                </Link>
                <Link to="/transactions/" className="btn btn-outline-primary">
                  📋 View All Transactions
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
