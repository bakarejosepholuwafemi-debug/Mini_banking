import React, { useState } from 'react';
import { bankingAPI } from '../api/axiosConfig';

function Transfer() {
  const [formData, setFormData] = useState({
    receiver_account: '',
    amount: '',
    description: '',
  });
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const response = await bankingAPI.transfer(formData);
      setMessage(`Transfer successful! New balance: $${parseFloat(response.data.balance).toFixed(2)}`);
      setFormData({ receiver_account: '', amount: '', description: '' });
      setTimeout(() => setMessage(''), 3000);
    } catch (error) {
      setMessage(error.response?.data?.detail || 'Transfer failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container py-4">
      <div className="row justify-content-center">
        <div className="col-lg-6">
          <div className="card card-custom">
            <div className="card-header card-header-primary">
              <h4 className="mb-0">🔄 Transfer Money</h4>
            </div>
            <div className="card-body">
              {message && <div className="alert alert-info">{message}</div>}
              <form onSubmit={handleSubmit}>
                <div className="mb-3">
                  <label>Receiver Account Number</label>
                  <input type="text" className="form-control" name="receiver_account" value={formData.receiver_account} onChange={handleChange} required />
                </div>
                <div className="mb-3">
                  <label>Amount</label>
                  <input type="number" className="form-control" name="amount" step="0.01" min="0" value={formData.amount} onChange={handleChange} required />
                </div>
                <div className="mb-3">
                  <label>Description (Optional)</label>
                  <input type="text" className="form-control" name="description" value={formData.description} onChange={handleChange} />
                </div>
                <button type="submit" className="btn btn-info w-100" disabled={loading}>
                  {loading ? 'Processing...' : 'Transfer'}
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Transfer;
