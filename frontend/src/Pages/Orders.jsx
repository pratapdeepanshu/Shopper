import React, { useContext } from 'react';
import './CSS/Orders.css';
import { ShopContext } from '../Context/ShopContext';
import { backend_url, currency } from '../App';

const Orders = () => {
  const { orders } = useContext(ShopContext);

  if (orders.length === 0) {
    return (
      <div className="orders-empty">
        <div className="empty-message">
          <h2>No Orders Yet</h2>
          <p>You haven't placed any orders yet. Start shopping to see your orders here!</p>
          <button onClick={() => window.location.href = '/'} className="shop-now-btn">
            Shop Now
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="orders">
      <div className="orders-container">
        <h1>My Orders</h1>
        
        <div className="orders-list">
          {orders.map((order) => (
            <div key={order.id} className="order-card">
              <div className="order-header">
                <div className="order-info">
                  <h3>Order #{order._id.slice(-8)}</h3>
                  <p>Placed on {new Date(order.date).toLocaleDateString()}</p>
                </div>
                <div className="order-status">
                  <span className={`status ${order.status.toLowerCase()}`}>
                    {order.status}
                  </span>
                </div>
              </div>
              
              <div className="order-items">
                {order.items.map((item, index) => (
                  <div key={index} className="order-item">
                    <img src={backend_url + item.image} alt={item.name} />
                    <div className="item-details">
                      <h4>{item.name}</h4>
                      <p>Size: {item.size || 'N/A'}</p>
                      <p>Quantity: {item.quantity}</p>
                    </div>
                    <div className="item-price">
                      {currency}{item.total}
                    </div>
                  </div>
                ))}
              </div>
              
              <div className="order-footer">
                <div className="delivery-address">
                  <h4>Delivery Address:</h4>
                  <p>{order.address.fullName}</p>
                  <p>{order.address.address}</p>
                  <p>{order.address.city}, {order.address.pinCode}</p>
                  <p>Phone: {order.address.phone}</p>
                </div>
                <div className="order-total">
                  <h3>Total: {currency}{order.total}</h3>
                  <p>Payment: Cash on Delivery</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Orders;