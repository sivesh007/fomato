import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import './index.css';

export default function ForgotPassword() {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Password reset requested for', email);
    setSubmitted(true);
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <div className="brand">
          <span className="logo-icon">🍕</span>
          <h1>FOMATO</h1>
        </div>
        <p className="subtitle">Reset your password to get back to the food.</p>
        
        {submitted ? (
          <div style={{textAlign: 'center', marginBottom: '20px'}}>
            <h3 style={{color: 'var(--primary-color)'}}>Check your email!</h3>
            <p style={{color: 'var(--text-muted)', marginTop: '10px'}}>We've sent a password reset link to {email}.</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="login-form">
            <div className="input-group">
              <label htmlFor="email">Email Address</label>
              <input 
                type="email" 
                id="email" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                required 
              />
            </div>
            <button type="submit" className="login-button">Send Reset Link</button>
          </form>
        )}
        
        <div className="signup-link" style={{marginTop: '30px'}}>
          <Link to="/">Back to Login</Link>
        </div>
      </div>
    </div>
  );
}
