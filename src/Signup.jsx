import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import './index.css';

export default function Signup() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Signup attempt', { name, email, password });
    // After signup, navigate directly to home
    navigate('/home');
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <div className="brand">
          <span className="logo-icon">🍕</span>
          <h1>FOMATO</h1>
        </div>
        <p className="subtitle">Join us and start exploring delicious food.</p>
        
        <form onSubmit={handleSubmit} className="login-form">
          <div className="input-group">
            <label htmlFor="name">Full Name</label>
            <input 
              type="text" 
              id="name" 
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Enter your name"
              required 
            />
          </div>
          <div className="input-group">
            <label htmlFor="email">Email</label>
            <input 
              type="email" 
              id="email" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              required 
            />
          </div>
          <div className="input-group">
            <label htmlFor="password">Password</label>
            <input 
              type="password" 
              id="password" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Create a password"
              required 
            />
          </div>
          <button type="submit" className="login-button">Sign Up</button>
        </form>
        <div className="signup-link">
          Already have an account? <Link to="/">Log in</Link>
        </div>
      </div>
    </div>
  );
}
