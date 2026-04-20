import { useState, useEffect } from 'react';
import { orderService } from '../../services/api';
import './AdminOrders.css';

const AdminOrders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);

  useEffect(() => {
    loadOrders();
  }, [date]);

  const loadOrders = async () => {
    setLoading(true);
    try {
      const res = await orderService.getAllOrders(date);
      setOrders(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const updateStatus = async (orderId, status) => {
    try {
      await orderService.updateStatus(orderId, status);
      loadOrders();
    } catch (err) {
      alert('Failed to update status');
    }
  };

  const formatDate = (date) => {
    return new Date(date).toLocaleString('en-IN', {
      dateStyle: 'medium',
      timeStyle: 'short',
    });
  };

  return (
    <div className="admin-orders-page">
      <div className="container">
        <h1 className="page-title">Manage Orders</h1>

        <div className="date-filter">
          <label>Select Date:</label>
          <input type="date" value={date} onChange={(e) => setDate(e.target.value)} />
        </div>

        {loading ? (
          <div className="loading-container">
            <div className="loading-spinner"></div>
          </div>
        ) : orders.length === 0 ? (
          <div className="no-orders">
            <p>No orders for this date</p>
          </div>
        ) : (
          <div className="orders-table">
            <table>
              <thead>
                <tr>
                  <th>Order ID</th>
                  <th>User</th>
                  <th>Items</th>
                  <th>Total</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {orders.map((order) => (
                  <tr key={order._id}>
                    <td>#{order._id.slice(-6)}</td>
                    <td>
                      <div className="user-info">
                        <strong>{order.user?.username}</strong>
                        <span>{order.user?.email}</span>
                      </div>
                    </td>
                    <td>
                      <div className="order-items-list">
                        {order.items.map((item, idx) => (
                          <span key={idx}>{item.name} x{item.quantity}</span>
                        ))}
                      </div>
                    </td>
                    <td>₹{order.grandTotal}</td>
                    <td>
                      <span className={`badge badge-${order.status}`}>{order.status}</span>
                    </td>
                    <td>
                      <div className="status-actions">
                        {order.status === 'pending' && (
                          <button className="btn btn-sm btn-primary" onClick={() => updateStatus(order._id, 'preparing')}>
                            Start
                          </button>
                        )}
                        {order.status === 'preparing' && (
                          <button className="btn btn-sm btn-success" onClick={() => updateStatus(order._id, 'ready')}>
                            Ready
                          </button>
                        )}
                        {order.status === 'ready' && (
                          <button className="btn btn-sm btn-secondary" onClick={() => updateStatus(order._id, 'delivered')}>
                            Delivered
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminOrders;
