import React, { useState, useContext } from 'react';
import './CSS/Checkout.css';
import { ShopContext } from '../Context/ShopContext';
import { currency } from '../App';

const Checkout = () => {
  const { cartItems, products, getTotalCartAmount, placeOrder } = useContext(ShopContext);
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    address: '',
    city: '',
    pinCode: ''
  });

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Validate form
    if (!formData.fullName || !formData.phone || !formData.address || !formData.city || !formData.pinCode) {
      alert('Please fill all fields');
      return;
    }

    // Place order and clear cart
    const result = await placeOrder(formData);
    if (result && result.success) {
      setOrderPlaced(true);
    }
  };

  if (orderPlaced) {
    return (
      <div className="checkout-success">
        <div className="success-message">
          <div className="success-icon">✅</div>
          <h2>Your order is placed successfully!</h2>
          <p>Thank you for shopping with us. Your order will be delivered soon.</p>
          <button onClick={() => window.location.href = '/'} className="continue-shopping">
            Continue Shopping
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="checkout">
      <div className="checkout-container">
        <h1>Checkout</h1>
        
        <div className="checkout-content">
          <div className="checkout-form">
            <h2>Delivery Address</h2>
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label>Full Name *</label>
                <input
                  type="text"
                  name="fullName"
                  value={formData.fullName}
                  onChange={handleInputChange}
                  placeholder="Enter your full name"
                  required
                />
              </div>

              <div className="form-group">
                <label>Phone Number *</label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleInputChange}
                  placeholder="Enter your phone number"
                  required
                />
              </div>

              <div className="form-group">
                <label>Address *</label>
                <textarea
                  name="address"
                  value={formData.address}
                  onChange={handleInputChange}
                  placeholder="Enter your complete address"
                  rows="3"
                  required
                ></textarea>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>City *</label>
                  <input
                    type="text"
                    name="city"
                    value={formData.city}
                    onChange={handleInputChange}
                    placeholder="Enter your city"
                    required
                  />
                </div>

                <div className="form-group">
                  <label>Pin Code *</label>
                  <input
                    type="text"
                    name="pinCode"
                    value={formData.pinCode}
                    onChange={handleInputChange}
                    placeholder="Enter pin code"
                    required
                  />
                </div>
              </div>

              <div className="payment-section">
                <h3>Payment Method</h3>
                <div className="payment-option">
                  <input type="radio" id="cod" name="payment" value="cod" defaultChecked />
                  <label htmlFor="cod">💰 Cash on Delivery (COD)</label>
                </div>
              </div>

              <button type="submit" className="place-order-btn">
                Place Order
              </button>
            </form>
          </div>

          <div className="order-summary">
            <h2>Order Summary</h2>
            <div className="summary-items">
              {Object.keys(cartItems).map((itemKey) => {
                const cartItem = cartItems[itemKey];
                const product = products.find(p => p.id === cartItem.id);
                
                if (!product || cartItem.quantity <= 0) return null;
                
                return (
                  <div key={itemKey} className="summary-item">
                    <span>{product.name} ({cartItem.size}) x {cartItem.quantity}</span>
                    <span>{currency}{product.new_price * cartItem.quantity}</span>
                  </div>
                );
              })}
            </div>
            
            <div className="summary-total">
              <div className="total-row">
                <span>Subtotal:</span>
                <span>{currency}{getTotalCartAmount()}</span>
              </div>
              <div className="total-row">
                <span>Shipping:</span>
                <span>Free</span>
              </div>
              <div className="total-row final-total">
                <span>Total:</span>
                <span>{currency}{getTotalCartAmount()}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;