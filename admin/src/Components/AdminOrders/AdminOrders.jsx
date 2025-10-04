import React, { useState, useEffect } from 'react';
import './AdminOrders.css';

const AdminOrders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  const backend_url = 'http://localhost:4000';

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      console.log('Fetching orders from:', `${backend_url}/allorders`);
      const response = await fetch(`${backend_url}/allorders`);
      console.log('Response status:', response.status);
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const data = await response.json();
      console.log('Orders data:', data);
      setOrders(data);
      setLoading(false);
    } catch (error) {
      console.error('Failed to fetch orders:', error);
      setOrders([]);
      setLoading(false);
    }
  };

  const updateOrderStatus = async (orderId, status) => {
    try {
      const response = await fetch(`${backend_url}/updateorderstatus`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ orderId, status }),
      });

      const result = await response.json();
      if (result.success) {
        // Update local state
        setOrders(orders.map(order => 
          order._id === orderId ? { ...order, status } : order
        ));
        alert(`Order ${status.toLowerCase()} successfully!`);
      }
    } catch (error) {
      console.error('Failed to update order status:', error);
      alert('Failed to update order status');
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'Placed': return '#ffc107';
      case 'Accepted': return '#17a2b8';
      case 'Delivered': return '#28a745';
      default: return '#6c757d';
    }
  };

  if (loading) {
    return <div className="admin-orders-loading">Loading orders...</div>;
  }

  return (
    <div className="admin-orders">
      <h2>Order Management</h2>
      <div className="orders-stats">
        <div className="stat-card total-orders">
          <div className="stat-icon">
            📦
          </div>
          <div className="stat-content">
            <h3>{orders.length}</h3>
            <p>Total Orders</p>
          </div>
        </div>
        <div className="stat-card new-orders">
          <div className="stat-icon">
            🔔
          </div>
          <div className="stat-content">
            <h3>{orders.filter(o => o.status === 'Placed').length}</h3>
            <p>New Orders</p>
          </div>
        </div>
        <div className="stat-card delivered-orders">
          <div className="stat-icon">
            ✅
          </div>
          <div className="stat-content">
            <h3>{orders.filter(o => o.status === 'Delivered').length}</h3>
            <p>Delivered</p>
          </div>
        </div>
      </div>

      <div className="orders-list">
        {orders.length === 0 ? (
          <div className="no-orders">No orders found</div>
        ) : (
          orders.map((order) => (
            <div key={order._id} className="order-card">
              <div className="order-header">
                <div className="order-info">
                  <h4>Order #{order._id.slice(-8)}</h4>
                  <p>{new Date(order.date).toLocaleDateString()}</p>
                </div>
                <div className="order-status">
                  <span 
                    className="status-badge" 
                    style={{ backgroundColor: getStatusColor(order.status) }}
                  >
                    {order.status}
                  </span>
                </div>
              </div>

              <div className="order-details">
                <div className="customer-info">
                  <h5>Customer Details:</h5>
                  <p><strong>{order.address.fullName}</strong></p>
                  <p>{order.address.phone}</p>
                  <p>{order.address.address}</p>
                  <p>{order.address.city}, {order.address.pinCode}</p>
                </div>

                <div className="order-items">
                  <h5>Items ({order.items.length}):</h5>
                  {order.items.map((item, index) => (
                    <div key={index} className="item-row">
                      <span>{item.name} ({item.size}) x {item.quantity}</span>
                      <span>₹{item.total}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="order-footer">
                <div className="order-total">
                  <strong>Total: ₹{order.total}</strong>
                </div>
                <div className="order-actions">
                  {order.status === 'Placed' && (
                    <button 
                      className="accept-btn"
                      onClick={() => updateOrderStatus(order._id, 'Accepted')}
                    >
                      Accept Order
                    </button>
                  )}
                  {order.status === 'Accepted' && (
                    <button 
                      className="deliver-btn"
                      onClick={() => updateOrderStatus(order._id, 'Delivered')}
                    >
                      Mark Delivered
                    </button>
                  )}
                  {order.status === 'Delivered' && (
                    <span className="delivered-text">✅ Delivered</span>
                  )}
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default AdminOrders;