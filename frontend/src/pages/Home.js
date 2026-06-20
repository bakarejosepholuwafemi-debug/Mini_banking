import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

function Home() {
  const { isAuthenticated } = useAuth();

  return (
    <div className="container-fluid py-5">
      <div className="row align-items-center">
        <div className="col-lg-6">
          <h1 className="display-4 fw-bold mb-4">Welcome to SmartBank Pro</h1>
          <p className="lead mb-4">
            Experience modern banking with cutting-edge security, seamless transfers, and intelligent financial management. 
            Join thousands of satisfied customers today.
          </p>
          <div className="d-flex gap-3">
            {isAuthenticated ? (
              <Link to="/dashboard" className="btn btn-primary btn-lg">
                Go to Dashboard
              </Link>
            ) : (
              <>
                <Link to="/register" className="btn btn-primary btn-lg">
                  Get Started
                </Link>
                <Link to="/login" className="btn btn-outline-primary btn-lg">
                  Sign In
                </Link>
              </>
            )}
          </div>
        </div>
        <div className="col-lg-6">
          <div className="bg-primary text-white p-5 rounded-3 text-center">
            <h2 className="mb-4">🏦 Smart Banking</h2>
            <ul className="list-unstyled">
              <li className="mb-3">✓ Secure Login & Registration</li>
              <li className="mb-3">✓ Instant Transfers</li>
              <li className="mb-3">✓ Transaction History</li>
              <li className="mb-3">✓ Loan Management</li>
              <li className="mb-3">✓ Real-time Notifications</li>
              <li className="mb-3">✓ Mobile Responsive</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Home;
