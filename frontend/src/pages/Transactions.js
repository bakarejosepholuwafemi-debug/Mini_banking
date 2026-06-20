import React, { useEffect, useState } from 'react';
import { bankingAPI } from '../api/axiosConfig';

function Transactions() {
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadTransactions();
  }, []);

  const loadTransactions = async () => {
    try {
      const response = await bankingAPI.transactions();
      setTransactions(response.data);
    } catch (error) {
      console.error('Failed to load transactions', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div>Loading...</div>;

  return (
    <div className="container-fluid py-4">
      <h2 className="mb-4">📋 Transaction History</h2>
      <div className="card card-custom">
        <div className="table-responsive">
          <table className="table table-hover mb-0">
            <thead className="table-light">
              <tr>
                <th>Reference</th>
                <th>Type</th>
                <th>Amount</th>
                <th>From</th>
                <th>To</th>
                <th>Date</th>
                <th>Description</th>
              </tr>
            </thead>
            <tbody>
              {transactions.map((t, idx) => (
                <tr key={idx}>
                  <td>{t.reference_number.substring(0, 8)}</td>
                  <td>
                    <span className={`badge bg-${t.transaction_type === 'deposit' ? 'success' : t.transaction_type === 'withdraw' ? 'danger' : 'info'}`}>
                      {t.transaction_type.toUpperCase()}
                    </span>
                  </td>
                  <td className="fw-bold">${parseFloat(t.amount).toFixed(2)}</td>
                  <td>{t.sender_account || 'N/A'}</td>
                  <td>{t.receiver_account || 'N/A'}</td>
                  <td>{new Date(t.date).toLocaleDateString()}</td>
                  <td>{t.description}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default Transactions;
