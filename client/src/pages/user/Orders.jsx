import { useState, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { orderService } from '../../services/api';
import './Orders.css';

const POLLING_INTERVAL = 10000;

const getStatusLabel = (status) => {
  const labels = {
    pending: 'Pending',
    preparing: 'Preparing',
    ready: 'Ready',
    delivered: 'Delivered',
    cancelled: 'Cancelled'
  };
  return labels[status] || status;
};

const Orders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [lastUpdated, setLastUpdated] = useState(null);

  const loadOrders = useCallback(async () => {
    try {
      const res = await orderService.getUserOrders();
      setOrders(res.data);
      setLastUpdated(new Date());
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadOrders();
    const interval = setInterval(loadOrders, POLLING_INTERVAL);
    return () => clearInterval(interval);
  }, [loadOrders]);

  const formatDate = (date) => {
    return new Date(date).toLocaleString('en-IN', {
      dateStyle: 'medium',
      timeStyle: 'short',
    });
  };

  return (
    <div className="orders-page">
      <div className="container">
        <div className="orders-header">
          <h1 className="page-title">My Orders</h1>
          {lastUpdated && (
            <span className="last-updated">
              Last updated: {lastUpdated.toLocaleTimeString()}
            </span>
          )}
        </div>

        {loading ? (
          <div className="loading-container">
            <div className="loading-spinner"></div>
          </div>
        ) : orders.length === 0 ? (
          <div className="no-orders">
            <p>No orders yet</p>
            <Link to="/menu" className="btn btn-primary">Browse Menu</Link>
          </div>
        ) : (
          <div className="orders-list">
            {orders.map((order) => (
              <div key={order._id} className="order-card">
                <div className="order-header">
                  <span className="order-id">Order #{order._id.slice(-6)}</span>
                  <span className={`status-badge status-${order.status}`}>
                    {getStatusLabel(order.status)}
                  </span>
                </div>
                <div className="order-items">
                  {order.items.map((item, idx) => (
                    <div key={idx} className="order-item">
                      <span>{item.name} x {item.quantity}</span>
                      <span>₹{item.price * item.quantity}</span>
                    </div>
                  ))}
                </div>
                <div className="order-footer">
                  <div className="order-info">
                    <span>{formatDate(order.orderDate)}</span>
                    <span>{order.paymentMode}</span>
                  </div>
                  <div className="order-total">
                    <span>Total: </span>
                    <strong>₹{order.grandTotal}</strong>
                  </div>
                </div>
                <div className="order-actions">
                  <Link to={`/bill/${order._id}`} className="btn btn-outline">View Bill</Link>
                  {order.status !== 'delivered' && order.status !== 'cancelled' && (
                    <Link to={`/feedback?orderId=${order._id}`} className="btn btn-primary">Give Feedback</Link>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Orders;
