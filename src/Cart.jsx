import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from './CartContext';
import './index.css';

export default function Cart() {
  const { cart, removeFromCart } = useCart();
  const navigate = useNavigate();

  // Invoice calculations
  const subtotal = cart.reduce((total, item) => total + item.price, 0);
  const gst = subtotal * 0.05; // 5% GST
  const handlingFee = cart.length > 0 ? 2.00 : 0; // Flat $2 handling
  const convenienceFee = subtotal * 0.02; // 2% convenience fee
  const grandTotal = subtotal + gst + handlingFee + convenienceFee;

  return (
    <div className="home-container">
      {/* Navigation Bar */}
      <nav className="navbar">
        <div className="brand nav-brand">
          <span className="logo-icon">🍕</span>
          <h1>FOMATO</h1>
        </div>
        <div className="nav-actions">
          <button className="cart-btn" onClick={() => navigate('/home')}>
            🏠 Back to Home
          </button>
        </div>
      </nav>

      <div className="cart-layout">
        {/* Left Side: Cart Items */}
        <div className="cart-items-section">
          <h2 style={{ marginBottom: '20px' }}>Your Cart ({cart.length} items)</h2>
          
          {cart.length === 0 ? (
            <div className="empty-cart">
              <p>Your cart is empty! Let's add some delicious food.</p>
              <button className="login-button" onClick={() => navigate('/home')} style={{ maxWidth: '200px', marginTop: '20px' }}>
                Browse Food
              </button>
            </div>
          ) : (
            <div className="cart-list">
              {cart.map((item) => (
                <div key={item.cartId} className="cart-list-item slide-in">
                  <img src={item.image} alt={item.title} className="cart-item-img" />
                  <div className="cart-item-details">
                    <h4>{item.title}</h4>
                    <p className="cart-item-price">${item.price.toFixed(2)}</p>
                  </div>
                  <button className="remove-btn" onClick={() => removeFromCart(item.cartId)}>
                    Remove
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Right Side: Invoice */}
        <div className="invoice-section slide-in" style={{animationDelay: '0.1s'}}>
          <div className="invoice-card">
            <h3>Invoice Summary</h3>
            <div className="invoice-row">
              <span>Subtotal</span>
              <span>${subtotal.toFixed(2)}</span>
            </div>
            <div className="invoice-row">
              <span>GST (5%)</span>
              <span>${gst.toFixed(2)}</span>
            </div>
            <div className="invoice-row">
              <span>Handling Fee</span>
              <span>${handlingFee.toFixed(2)}</span>
            </div>
            <div className="invoice-row">
              <span>Convenience Fee (2%)</span>
              <span>${convenienceFee.toFixed(2)}</span>
            </div>
            <hr className="invoice-divider" />
            <div className="invoice-row total">
              <span>Grand Total</span>
              <span>${grandTotal.toFixed(2)}</span>
            </div>
            <button 
              className="checkout-btn" 
              disabled={cart.length === 0}
              onClick={() => alert(`Thank you for your order! Total paid: $${grandTotal.toFixed(2)}`)}
            >
              Proceed to Checkout
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
