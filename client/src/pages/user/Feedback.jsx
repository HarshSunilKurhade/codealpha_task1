import { useState, useEffect } from 'react';
import { useSearchParams, useNavigate, Link } from 'react-router-dom';
import { feedbackService, orderService } from '../../services/api';
import './Feedback.css';

const Feedback = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const orderId = searchParams.get('orderId');
  const [orders, setOrders] = useState([]);
  const [selectedOrder, setSelectedOrder] = useState(orderId || '');
  const [message, setMessage] = useState('');
  const [rating, setRating] = useState(5);
  const [image, setImage] = useState(null);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    loadOrders();
  }, []);

  const loadOrders = async () => {
    try {
      const res = await orderService.getUserOrders();
      setOrders(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const formData = new FormData();
      formData.append('message', message);
      formData.append('rating', rating);
      if (selectedOrder) formData.append('orderId', selectedOrder);
      if (image) formData.append('image', image);
      
      await feedbackService.createFeedback(formData);
      setSuccess(true);
      setTimeout(() => {
        navigate('/orders');
      }, 2000);
    } catch (err) {
      alert('Failed to submit feedback');
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    return (
      <div className="feedback-page">
        <div className="success-message">
          <span className="success-icon">✅</span>
          <h2>Thank You!</h2>
          <p>Your feedback has been submitted successfully.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="feedback-page">
      <div className="container">
        <h1 className="page-title">Give Feedback</h1>

        <div className="feedback-form card">
          <form onSubmit={handleSubmit}>
            <div className="input-group">
              <label>Select Order (Optional)</label>
              <select value={selectedOrder} onChange={(e) => setSelectedOrder(e.target.value)}>
                <option value="">General Feedback</option>
                {orders.map((order) => (
                  <option key={order._id} value={order._id}>
                    Order #{order._id.slice(-6)} - {new Date(order.orderDate).toLocaleDateString()}
                  </option>
                ))}
              </select>
            </div>

            <div className="input-group">
              <label>Rating</label>
              <div className="rating-stars">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    type="button"
                    className={`star-btn ${star <= rating ? 'active' : ''}`}
                    onClick={() => setRating(star)}
                  >
                    ⭐
                  </button>
                ))}
              </div>
            </div>

            <div className="input-group">
              <label>Your Feedback</label>
              <textarea
                placeholder="Tell us about your experience..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                required
                rows="5"
              ></textarea>
            </div>

            <div className="input-group">
              <label>Upload Photo (Optional)</label>
              <input
                type="file"
                accept="image/*"
                onChange={(e) => setImage(e.target.files[0])}
              />
            </div>

            <button type="submit" className="btn btn-primary" disabled={loading}>
              {loading ? 'Submitting...' : 'Submit Feedback'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Feedback;
