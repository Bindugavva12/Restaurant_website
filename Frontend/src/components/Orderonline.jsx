import React, { useState } from "react";
import axios from "axios";
import "./Orderonline.css";

// Importing images
import Breakfast1 from "../assets/Breakfast1.jpg";
import Breakfast2 from "../assets/Breakfast2.jpg";
import Breakfast3 from "../assets/Breakfast3.jpg";
import Breakfast4 from "../assets/Breakfast4.jpg";
import Breakfast5 from "../assets/Breakfast5.jpg";
import Breakfast6 from "../assets/Breakfast6.jpg";
import Breakfast7 from "../assets/Breakfast7.jpg";

import Starter1 from "../assets/Starter1.jpg";
import Starter2 from "../assets/Starter2.jpg";
import Starter3 from "../assets/Starter3.jpg";
import Starter4 from "../assets/Starter4.jpg";
import Starter5 from "../assets/Starter5.jpg";
import Starter6 from "../assets/Starter6.jpg";
import Starter7 from "../assets/Starter7.jpg";
import Starter8 from "../assets/Starter8.jpg";
import Starter9 from "../assets/Starter9.jpg";
import Starter10 from "../assets/Starter10.jpg";

import Lunch1 from "../assets/Lunch1.jpg";
import Lunch2 from "../assets/Lunch2.jpg";
import Lunch3 from "../assets/Lunch3.jpg";
import Lunch4 from "../assets/Lunch4.jpg";
import Lunch5 from "../assets/Lunch5.jpg";
import Lunch6 from "../assets/Lunch6.jpg";
import Lunch7 from "../assets/Lunch7.jpg";
import Lunch8 from "../assets/Lunch8.jpg";
import Lunch9 from "../assets/Lunch9.jpg";
import Lunch10 from "../assets/Lunch10.jpg";

import Dessert1 from "../assets/Dessert1.jpg";
import Dessert2 from "../assets/Dessert2.jpg";
import Dessert3 from "../assets/Dessert3.jpg";
import Dessert4 from "../assets/Dessert4.jpg";
import Dessert5 from "../assets/Dessert5.jpg";
import Dessert6 from "../assets/Dessert6.jpg";
import Dessert7 from "../assets/Dessert7.jpg";

import FastFood1 from "../assets/FastFood1.jpg";
import FastFood2 from "../assets/FastFood2.jpg";
import FastFood3 from "../assets/FastFood3.jpg";
import FastFood4 from "../assets/FastFood4.jpg";
import FastFood5 from "../assets/FastFood5.jpg";
import FastFood6 from "../assets/FastFood6.jpg";
import FastFood7 from "../assets/FastFood7.jpg";

const categories = [
  { title: "Breakfast", items: [
    { id: 1, name: "Idly", price: "$5", image: Breakfast1 },
    { id: 2, name: "Dosa", price: "$6", image: Breakfast2 },
    { id: 3, name: "French Toast", price: "$5", image: Breakfast3 },
    { id: 4, name: "Upma", price: "$6", image: Breakfast4 },
    { id: 5, name: "Puri", price: "$7", image: Breakfast5 },
    { id: 6, name: "Vada", price: "$4", image: Breakfast6 },
    { id: 7, name: "Smoothie Bowl", price: "$8", image: Breakfast7 }
  ]},
  { title: "Starters", items: [
    { id: 1, name: "Paneer Tikka", price: "$5", image: Starter1 },
    { id: 2, name: "Veg Cuttlete", price: "$5", image: Starter2 },
    { id: 3, name: "Chilli Potato", price: "$5", image: Starter3 },
    { id: 4, name: "Chilli Chicken", price: "$5", image: Starter4 },
    { id: 5, name: "Chicken Popcorn", price: "$5", image: Starter5 },
    { id: 6, name: "Chicken Wings", price: "$5", image: Starter6 },
    { id: 7, name: "Gobi", price: "$5", image: Starter7 },
    { id: 8, name: "Chicken Magestic", price: "$5", image: Starter8 },
    { id: 9, name: "Chicken Drumsticks", price: "$5", image: Starter9 },
    { id: 10, name: "Loose Prawns", price: "$5", image: Starter10 },
  ]},
  { title: "Lunch", items: [
    { id: 1, name: "Veg Thalli", price: "$5", image: Lunch1 },
    { id: 2, name: "Gosh Biryani", price: "$5", image: Lunch2 },
    { id: 3, name: "Prawn Biryani", price: "$5", image: Lunch3 },
    { id: 4, name: "Mutton Biryani", price: "$5", image: Lunch4 },
    { id: 5, name: "Mandi", price: "$5", image: Lunch5 },
    { id: 6, name: "Chicken Biryani", price: "$5", image: Lunch6 },
    { id: 7, name: "Panner Biryani", price: "$5", image: Lunch7 },
    { id: 8, name: "Curd rice", price: "$5", image: Lunch8 },
    { id: 9, name: "Sambar Rice", price: "$5", image: Lunch9 },
    { id: 10, name: "Jeera Rice", price: "$5", image: Lunch10 },
  ]},
  { title: "Desserts", items: [
    { id: 1, name: "Donut", price: "$5", image: Dessert1 },
    { id: 2, name: "Salad", price: "$5", image: Dessert2 },
    { id: 3, name: "Macron", price: "$5", image: Dessert3 },
    { id: 4, name: "Brownie", price: "$5", image: Dessert4 },
    { id: 5, name: "Mousse", price: "$5", image: Dessert5 },
    { id: 6, name: "Cake", price: "$5", image: Dessert6 },
    { id: 7, name: "Cup Cake", price: "$5", image: Dessert7 },
  ]},
  { title: "Fast Food", items: [
    { id: 1, name: "Noodels", price: "$5", image: FastFood1 },
    { id: 2, name: "Pizza", price: "$5", image: FastFood2 },
    { id: 3, name: "Panipuri", price: "$5", image: FastFood3 },
    { id: 4, name: "Manchurian", price: "$5", image: FastFood4 },
    { id: 5, name: "French Fries", price: "$5", image: FastFood5 },
    { id: 6, name: "Fried Rice", price: "$5", image: FastFood6 },
    { id: 7, name: "Burger", price: "$5", image: FastFood7 },
  ]},
];

const OrderOnline = () => {
  const [cart, setCart] = useState([]);
  const [showCart, setShowCart] = useState(false);
  const [orderForm, setOrderForm] = useState({ deliveryAddress: '', phone: '' });
  const [loading, setLoading] = useState(false);

  const addToCart = (item, category) => {
    const cartItem = {
      ...item,
      category,
      price: parseFloat(item.price.replace('$', '')),
      quantity: 1
    };
    
    const existingItem = cart.find(c => c.id === item.id && c.category === category);
    if (existingItem) {
      setCart(prev => prev.map(c => 
        c.id === item.id && c.category === category 
          ? { ...c, quantity: c.quantity + 1 }
          : c
      ));
    } else {
      setCart(prev => [...prev, cartItem]);
    }
  };

  const removeFromCart = (id, category) => {
    setCart(prev => prev.filter(item => !(item.id === id && item.category === category)));
  };

  const updateQuantity = (id, category, quantity) => {
    if (quantity <= 0) {
      removeFromCart(id, category);
    } else {
      setCart(prev => prev.map(item => 
        item.id === id && item.category === category 
          ? { ...item, quantity }
          : item
      ));
    }
  };

  const getTotalPrice = () => {
    return cart.reduce((total, item) => total + (item.price * item.quantity), 0).toFixed(2);
  };

  const placeOrder = async () => {
    const token = localStorage.getItem('token');
    
    if (!token) {
      alert('Please login to place an order');
      return;
    }

    if (cart.length === 0) {
      alert('Your cart is empty');
      return;
    }

    if (!orderForm.deliveryAddress.trim() || !orderForm.phone.trim()) {
      alert('Please fill in delivery address and phone number');
      return;
    }

    setLoading(true);
    try {
      const orderData = {
        items: cart.map(item => ({
          id: item.id,
          name: item.name,
          price: item.price,
          quantity: item.quantity,
          category: item.category
        })),
        totalPrice: parseFloat(getTotalPrice()),
        deliveryAddress: orderForm.deliveryAddress.trim(),
        phone: orderForm.phone.trim()
      };

      const response = await axios.post('http://localhost:5000/order', orderData, {
        headers: { Authorization: `Bearer ${token}` }
      });
      
      alert('Order placed successfully!');
      setCart([]);
      setShowCart(false);
      setOrderForm({ deliveryAddress: '', phone: '' });
    } catch (error) {
      console.error('Order error:', error);
      alert(error.response?.data?.message || 'Failed to place order. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="order-online-container">
      <div className="header">
        <h1 className="title">Order Your Favorite Food</h1>
        <button className="cart-button" onClick={() => setShowCart(!showCart)}>
          Cart ({cart.length})
        </button>
      </div>

      {showCart && (
        <div className="cart-modal" onClick={() => setShowCart(false)}>
          <div className="cart-content" onClick={(e) => e.stopPropagation()}>
            <div className="cart-header">
              <h2>🛒 Your Cart</h2>
              <button className="close-btn" onClick={() => setShowCart(false)}>×</button>
            </div>
            
            {cart.length === 0 ? (
              <div className="empty-cart">
                <p>Your cart is empty</p>
                <span>🍽️</span>
              </div>
            ) : (
              <>
                <div className="cart-items">
                  {cart.map((item, index) => (
                    <div key={`${item.id}-${item.category}`} className="cart-item">
                      <img src={item.image} alt={item.name} className="cart-item-image" />
                      <div className="item-details">
                        <h4>{item.name}</h4>
                        <p className="item-category">{item.category}</p>
                        <p className="item-price">${item.price}</p>
                      </div>
                      <div className="quantity-controls">
                        <button onClick={() => updateQuantity(item.id, item.category, item.quantity - 1)}>-</button>
                        <span>{item.quantity}</span>
                        <button onClick={() => updateQuantity(item.id, item.category, item.quantity + 1)}>+</button>
                      </div>
                      <div className="item-total">
                        <span>${(item.price * item.quantity).toFixed(2)}</span>
                        <button className="remove-btn" onClick={() => removeFromCart(item.id, item.category)}>🗑️</button>
                      </div>
                    </div>
                  ))}
                </div>
                
                <div className="cart-summary">
                  <div className="cart-total">
                    <strong>Total: ${getTotalPrice()}</strong>
                  </div>
                  
                  <div className="order-form">
                    <input
                      type="text"
                      placeholder="📍 Delivery Address"
                      value={orderForm.deliveryAddress}
                      onChange={(e) => setOrderForm({...orderForm, deliveryAddress: e.target.value})}
                      required
                    />
                    <input
                      type="tel"
                      placeholder="📞 Phone Number"
                      value={orderForm.phone}
                      onChange={(e) => setOrderForm({...orderForm, phone: e.target.value})}
                      required
                    />
                  </div>
                  
                  <div className="cart-actions">
                    <button 
                      className="place-order-btn" 
                      onClick={placeOrder}
                      disabled={loading}
                    >
                      {loading ? 'Placing Order...' : '🚀 Place Order'}
                    </button>
                  </div>
                </div>
              </>
            )}
          </div>
        </div>
      )}

      {categories.map((category) => (
        <div key={category.title} className="category-section">
          <h2 className="category-title">{category.title}</h2>
          <div className="food-grid">
            {category.items.map((item) => (
              <div key={item.id} className="food-card">
                <img src={item.image} alt={item.name} className="food-image" />
                <h3 className="food-name">{item.name}</h3>
                <p className="food-price">{item.price}</p>
                <button className="order-button" onClick={() => addToCart(item, category.title)}>
                  Add to Cart
                </button>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
};

export default OrderOnline;