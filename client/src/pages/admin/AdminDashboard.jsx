import { useState, useEffect } from 'react';
import { orderService, feedbackService } from '../../services/api';
import './AdminDashboard.css';

const AdminDashboard = () => {
  const [stats, setStats] = useState({ totalOrders: 0, totalRevenue: 0, pendingOrders: 0, preparingOrders: 0, readyOrders: 0 });
  const [recentFeedback, setRecentFeedback] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const [statsRes, feedbackRes] = await Promise.all([
        orderService.getStats(),
        feedbackService.getAllFeedback(),
      ]);
      setStats(statsRes.data);
      setRecentFeedback(feedbackRes.data.slice(0, 5));
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="admin-page">
        <div className="loading-container">
          <div className="loading-spinner"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="admin-page">
      <div className="container">
        <h1 className="page-title">Admin Dashboard</h1>

        <div className="stats-grid">
          <div className="stat-card">
            <span className="stat-icon">📦</span>
            <div className="stat-info">
              <h3>{stats.totalOrders}</h3>
              <p>Today's Orders</p>
            </div>
          </div>
          <div className="stat-card">
            <span className="stat-icon">💰</span>
            <div className="stat-info">
              <h3>₹{stats.totalRevenue}</h3>
              <p>Today's Revenue</p>
            </div>
          </div>
          <div className="stat-card">
            <span className="stat-icon">⏳</span>
            <div className="stat-info">
              <h3>{stats.pendingOrders}</h3>
              <p>Pending Orders</p>
            </div>
          </div>
          <div className="stat-card">
            <span className="stat-icon">👨‍🍳</span>
            <div className="stat-info">
              <h3>{stats.preparingOrders}</h3>
              <p>Preparing</p>
            </div>
          </div>
        </div>

        <div className="recent-section">
          <h2 className="section-title">Recent Feedback</h2>
          {recentFeedback.length === 0 ? (
            <p className="no-data">No feedback yet</p>
          ) : (
            <div className="feedback-list">
              {recentFeedback.map((fb) => (
                <div key={fb._id} className="feedback-item">
                  <div className="feedback-header">
                    <span className="feedback-user">{fb.user?.username || 'User'}</span>
                    <span className="feedback-rating">{'⭐'.repeat(fb.rating)}</span>
                  </div>
                  <p className="feedback-message">{fb.message}</p>
                  {fb.image && <img src={`http://localhost:5000${fb.image}`} alt="Feedback" className="feedback-image" />}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
