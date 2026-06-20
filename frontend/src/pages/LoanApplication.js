import React, { useEffect, useState } from 'react';
import { loanAPI } from '../api/axiosConfig';

function LoanApplication() {
  const [loans, setLoans] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    amount: '',
    duration: '',
  });
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState('');

  useEffect(() => {
    loadLoans();
  }, []);

  const loadLoans = async () => {
    try {
      const response = await loanAPI.status();
      setLoans(response.data);
    } catch (error) {
      console.error('Failed to load loans', error);
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await loanAPI.apply(formData);
      setMessage('Loan application submitted successfully');
      setFormData({ amount: '', duration: '' });
      setShowForm(false);
      loadLoans();
      setTimeout(() => setMessage(''), 3000);
    } catch (error) {
      setMessage('Failed to submit loan application');
    }
  };

  if (loading) return <div>Loading...</div>;

  return (
    <div className="container-fluid py-4">
      <h2 className="mb-4">📝 Loan Management</h2>
      {message && <div className="alert alert-info">{message}</div>}

      {!showForm && (
        <button className="btn btn-primary mb-4" onClick={() => setShowForm(true)}>
          Apply for Loan
        </button>
      )}

      {showForm && (
        <div className="card card-custom mb-4">
          <div className="card-header card-header-primary">
            <h5 className="mb-0">New Loan Application</h5>
          </div>
          <div className="card-body">
            <form onSubmit={handleSubmit}>
              <div className="mb-3">
                <label>Loan Amount</label>
                <input type="number" className="form-control" name="amount" step="0.01" min="0" value={formData.amount} onChange={handleChange} required />
              </div>
              <div className="mb-3">
                <label>Duration (months)</label>
                <input type="number" className="form-control" name="duration" min="1" value={formData.duration} onChange={handleChange} required />
              </div>
              <div className="d-flex gap-2">
                <button type="submit" className="btn btn-success">
                  Submit Application
                </button>
                <button type="button" className="btn btn-secondary" onClick={() => setShowForm(false)}>
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <div className="card card-custom">
        <div className="card-header card-header-primary">
          <h5 className="mb-0">Loan Applications</h5>
        </div>
        <div className="table-responsive">
          <table className="table table-hover mb-0">
            <thead className="table-light">
              <tr>
                <th>Amount</th>
                <th>Duration</th>
                <th>Status</th>
                <th>Applied</th>
              </tr>
            </thead>
            <tbody>
              {loans.map((loan, idx) => (
                <tr key={idx}>
                  <td className="fw-bold">${parseFloat(loan.amount).toFixed(2)}</td>
                  <td>{loan.duration} months</td>
                  <td>
                    <span className={`badge bg-${loan.status === 'approved' ? 'success' : loan.status === 'rejected' ? 'danger' : 'warning'}`}>
                      {loan.status.toUpperCase()}
                    </span>
                  </td>
                  <td>{new Date(loan.created_at).toLocaleDateString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default LoanApplication;
