import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from './CartContext';
import './index.css';

const FOOD_ITEMS = [
  {
    id: 1,
    title: 'Artisan Margherita Pizza',
    description: 'Wood-fired crust with San Marzano tomatoes, fresh mozzarella, and basil.',
    price: 18.99,
    image: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&w=500&q=60'
  },
  {
    id: 2,
    title: 'Wagyu Truffle Burger',
    description: 'Premium wagyu beef topped with truffle aioli, aged cheddar, and caramelized onions.',
    price: 24.50,
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=500&q=60'
  },
  {
    id: 3,
    title: 'Spicy Tuna Sushi Roll',
    description: 'Fresh yellowfin tuna, spicy mayo, cucumber, topped with avocado and sesame.',
    price: 16.00,
    image: 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&w=500&q=60'
  },
  {
    id: 4,
    title: 'Creamy Mushroom Pasta',
    description: 'Fresh fettuccine in a rich wild mushroom and parmesan cream sauce.',
    price: 21.00,
    image: 'https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?auto=format&fit=crop&w=500&q=60'
  },
  {
    id: 5,
    title: 'Crispy Fried Chicken',
    description: 'Golden, buttermilk fried chicken served with house-made hot honey.',
    price: 19.50,
    image: 'https://images.unsplash.com/photo-1626074353765-517a681e40be?auto=format&fit=crop&w=500&q=60'
  },
  {
    id: 6,
    title: 'Acai Power Bowl',
    description: 'Organic acai topped with fresh berries, granola, coconut, and chia seeds.',
    price: 14.00,
    image: 'https://images.unsplash.com/photo-1590165482129-1b8b27698780?auto=format&fit=crop&w=500&q=60'
  }
];

export default function Home() {
  const [searchQuery, setSearchQuery] = useState('');
  const navigate = useNavigate();
  const { cart, addToCart } = useCart();

  const handleLogout = () => {
    navigate('/');
  };

  const filteredFoods = FOOD_ITEMS.filter(food => 
    food.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
    food.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="home-container">
      {/* Navigation Bar */}
      <nav className="navbar">
        <div className="brand nav-brand">
          <span className="logo-icon">🍕</span>
          <h1>FOMATO</h1>
        </div>
        <div className="nav-actions">
          <button className="cart-btn" onClick={() => navigate('/cart')}>
            🛒 Cart
            {cart.length > 0 && <span className="cart-badge">{cart.length}</span>}
          </button>
          <button className="logout-btn" onClick={handleLogout}>Log Out</button>
        </div>
      </nav>

      {/* Hero Section */}
      <header className="hero-section">
        <h2>What are you craving?</h2>
        <div className="search-wrapper">
          <span className="search-icon">🔍</span>
          <input 
            type="text" 
            placeholder="Search for pizza, burgers, sushi..." 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="search-input"
          />
        </div>
      </header>

      {/* Food Grid */}
      <main className="food-grid">
        {filteredFoods.length > 0 ? (
          filteredFoods.map(food => (
            <div key={food.id} className="food-card">
              <div className="food-img-wrapper">
                <img src={food.image} alt={food.title} className="food-img" />
              </div>
              <div className="food-info">
                <h3 className="food-title">{food.title}</h3>
                <p className="food-desc">{food.description}</p>
                <div className="food-footer">
                  <span className="food-price">${food.price.toFixed(2)}</span>
                  <button className="add-cart-btn" onClick={() => addToCart(food)}>
                    Add to Cart
                  </button>
                </div>
              </div>
            </div>
          ))
        ) : (
          <div className="no-results">
            <p>No delicious items found matching "{searchQuery}"</p>
          </div>
        )}
      </main>
    </div>
  );
}
