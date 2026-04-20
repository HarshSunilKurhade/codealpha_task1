import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { orderService } from '../../services/api';
import './Bill.css';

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

const Bill = () => {
  const { id } = useParams();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadOrder();
  }, [id]);

  const loadOrder = async () => {
    try {
      const res = await orderService.getUserOrders();
      const found = res.data.find(o => o._id === id);
      setOrder(found);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handlePrint = () => {
    window.print();
  };

  if (loading) {
    return (
      <div className="bill-page">
        <div className="loading-container">
          <div className="loading-spinner"></div>
        </div>
      </div>
    );
  }

  if (!order) {
    return (
      <div className="bill-page">
        <div className="no-order">
          <p>Order not found</p>
          <Link to="/orders" className="btn btn-primary">Back to Orders</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="bill-page">
      <div className="bill-container">
        <div className="bill-header">
          <h1>Campus Canteen</h1>
          <p>Samarth College of Engineering</p>
          <p>Pune, Maharashtra</p>
        </div>

        <div className="bill-info">
          <p><strong>Order ID:</strong> #{order._id.slice(-6)}</p>
          <p><strong>Date:</strong> {new Date(order.orderDate).toLocaleString('en-IN')}</p>
          <p><strong>Payment:</strong> {order.paymentMode.toUpperCase()}</p>
          <p><strong>Status:</strong> <span className={`bill-status status-${order.status}`}>{getStatusLabel(order.status)}</span></p>
        </div>

        <table className="bill-table">
          <thead>
            <tr>
              <th>Item</th>
              <th>Qty</th>
              <th>Price</th>
              <th>Total</th>
            </tr>
          </thead>
          <tbody>
            {order.items.map((item, idx) => (
              <tr key={idx}>
                <td>{item.name}</td>
                <td>{item.quantity}</td>
                <td>₹{item.price}</td>
                <td>₹{item.price * item.quantity}</td>
              </tr>
            ))}
          </tbody>
        </table>

        <div className="bill-totals">
          <div className="total-row">
            <span>Subtotal</span>
            <span>₹{order.totalPrice}</span>
          </div>
          <div className="total-row">
            <span>GST (18%)</span>
            <span>₹{order.gstAmount}</span>
          </div>
          <div className="total-row grand-total">
            <span>Grand Total</span>
            <span>₹{order.grandTotal}</span>
          </div>
        </div>

        <div className="bill-footer">
          <p>Thank you for ordering!</p>
          <p>Please visit again</p>
        </div>

        <div className="bill-actions">
          <button onClick={handlePrint} className="btn btn-primary">Print Bill</button>
          <Link to="/orders" className="btn btn-secondary">Back to Orders</Link>
        </div>
      </div>
    </div>
  );
};

export default Bill;
