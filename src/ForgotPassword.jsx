import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './index.css';

export default function ForgotPassword() {
  const [step, setStep] = useState(1);
  const [email, setEmail] = useState('');
  const [otp, setOtp] = useState('');
  const [expectedOtp, setExpectedOtp] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleEmailSubmit = (e) => {
    e.preventDefault();
    // Simulate sending email by generating a 6 digit OTP
    const generatedOtp = Math.floor(100000 + Math.random() * 900000).toString();
    console.log(`%c [MOCK EMAIL] OTP for ${email} is: ${generatedOtp} `, 'background: #222; color: #bada55; font-size: 16px;');
    setExpectedOtp(generatedOtp);
    setError('');
    setStep(2);
  };

  const handleOtpSubmit = (e) => {
    e.preventDefault();
    if (otp === expectedOtp) {
      setError('');
      setStep(3);
    } else {
      setError('Invalid OTP. Please try again or check the console.');
    }
  };

  const handlePasswordSubmit = (e) => {
    e.preventDefault();
    console.log('Password successfully reset for', email);
    alert('Password successfully reset!');
    navigate('/');
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <div className="brand">
          <span className="logo-icon">🍕</span>
          <h1>FOMATO</h1>
        </div>
        
        {step === 1 && (
          <>
            <p className="subtitle">Reset your password to get back to the food.</p>
            <form onSubmit={handleEmailSubmit} className="login-form">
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
              <button type="submit" className="login-button">Send Reset OTP</button>
            </form>
          </>
        )}

        {step === 2 && (
          <div className="slide-in">
            <p className="subtitle">
              Enter the 6-digit OTP sent to <strong style={{color: 'var(--text-main)'}}>{email}</strong>.<br/>
              <span style={{color: 'var(--primary-color)', fontSize: '0.85rem', marginTop: '5px', display: 'block'}}>
                (Check your developer console for the mock OTP!)
              </span>
            </p>
            <form onSubmit={handleOtpSubmit} className="login-form">
              <div className="input-group">
                <input 
                  type="text" 
                  id="otp" 
                  value={otp}
                  onChange={(e) => setOtp(e.target.value)}
                  placeholder="• • • • • •"
                  maxLength="6"
                  style={{ 
                    textAlign: 'center', 
                    letterSpacing: '12px', 
                    fontSize: '1.8rem',
                    fontWeight: '800',
                    padding: '20px'
                  }}
                  required 
                />
              </div>
              {error && <p style={{ color: 'var(--primary-color)', fontSize: '0.85rem', textAlign: 'center' }}>{error}</p>}
              <button type="submit" className="login-button">Verify OTP</button>
            </form>
          </div>
        )}

        {step === 3 && (
          <div className="slide-in">
            <p className="subtitle">OTP Verified! Enter your new secure password.</p>
            <form onSubmit={handlePasswordSubmit} className="login-form">
              <div className="input-group">
                <label htmlFor="newPassword">New Password</label>
                <input 
                  type="password" 
                  id="newPassword" 
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  placeholder="Enter new password"
                  required 
                />
              </div>
              <button type="submit" className="login-button">Save & Login</button>
            </form>
          </div>
        )}
        
        <div className="signup-link" style={{marginTop: '30px'}}>
          <Link to="/">Back to Login</Link>
        </div>
      </div>
    </div>
  );
}
