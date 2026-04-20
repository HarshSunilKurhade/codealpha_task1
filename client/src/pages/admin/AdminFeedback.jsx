import { useState, useEffect } from 'react';
import { feedbackService } from '../../services/api';
import './AdminFeedback.css';

const AdminFeedback = () => {
  const [feedback, setFeedback] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadFeedback();
  }, []);

  const loadFeedback = async () => {
    try {
      const res = await feedbackService.getAllFeedback();
      setFeedback(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (date) => {
    return new Date(date).toLocaleString('en-IN', {
      dateStyle: 'medium',
      timeStyle: 'short',
    });
  };

  return (
    <div className="admin-feedback-page">
      <div className="container">
        <h1 className="page-title">Customer Feedback</h1>

        {loading ? (
          <div className="loading-container">
            <div className="loading-spinner"></div>
          </div>
        ) : feedback.length === 0 ? (
          <div className="no-feedback">
            <p>No feedback yet</p>
          </div>
        ) : (
          <div className="feedback-grid">
            {feedback.map((fb) => (
              <div key={fb._id} className="feedback-card card">
                <div className="feedback-header">
                  <div className="user-info">
                    <span className="username">{fb.user?.username || 'User'}</span>
                    <span className="date">{formatDate(fb.createdAt)}</span>
                  </div>
                  <div className="rating">{'⭐'.repeat(fb.rating)}</div>
                </div>
                <p className="feedback-message">{fb.message}</p>
                {fb.image && <img src={`http://localhost:5000${fb.image}`} alt="Feedback" className="feedback-img" />}
                {fb.order && <p className="order-ref">Order #{fb.order._id?.slice(-6)}</p>}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminFeedback;
