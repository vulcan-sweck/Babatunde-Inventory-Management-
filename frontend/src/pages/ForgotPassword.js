import React, { useState } from 'react';
import api from '../config/api';
import { Link, useSearchParams } from 'react-router-dom';
import './Login.css';

export default function ForgotPassword() {
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setError(null);
    setMessage(null);
    setLoading(true);

    try {
      const res = await api.post('/api/auth/forgot-password', { email });
      setMessage(res.data.message);
      
      // Show reset token in development for testing
      if (res.data.resetToken) {
        setMessage(prev => (
          <>
            {prev}
            <br /><br />
            <strong>Development Mode:</strong> Reset token: <code>{res.data.resetToken}</code>
            <br />
            <Link to={`/reset-password?token=${res.data.resetToken}`}>Click here to reset password</Link>
          </>
        ));
      }
    } catch (err) {
      console.error('Forgot password error:', err);
      setError(err.response?.data?.message || err.message || 'Request failed');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="login-container">
      <div className="login-card">
        <div className="login-header">
          <h1>Reset Password</h1>
          <p>Enter your email to receive a password reset link</p>
        </div>
        {message && <div className="success-message">{message}</div>}
        {error && <div className="error-message">{error}</div>}
        <form onSubmit={handleSubmit} className="login-form">
          <div className="input-group">
            <label htmlFor="email">Email Address</label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={e => setEmail(e.target.value)}
              placeholder="Enter your email"
              required
              disabled={loading || message}
            />
          </div>
          <button type="submit" className="btn btn-primary btn-block" disabled={loading || message}>
            {loading ? (
              <>
                <span className="spinner"></span>
                Sending...
              </>
            ) : (
              'Send Reset Link'
            )}
          </button>
        </form>
        <div className="login-footer">
          <p>Remember your password? <Link to="/login">Sign in</Link></p>
        </div>
      </div>
    </div>
  );
}
