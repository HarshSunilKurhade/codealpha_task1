import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import './Dashboard.css';

const Dashboard = () => {
  const { user } = useAuth();

  const features = [
    { icon: '🍽️', title: 'Browse Menu', desc: 'Explore our delicious food options', link: '/menu' },
    { icon: '🛒', title: 'My Orders', desc: 'View your order history', link: '/orders' },
    { icon: '💬', title: 'Give Feedback', desc: 'Share your experience', link: '/feedback' },
    { icon: '📍', title: 'Contact Us', desc: 'Get in touch with us', link: '/contact' },
  ];

  return (
    <div className="dashboard-page">
      <div className="container">
        <div className="welcome-section">
          <h1>Welcome, {user?.username}! 👋</h1>
          <p>What would you like to do today?</p>
        </div>

        <div className="features-grid">
          {features.map((feature, index) => (
            <Link to={feature.link} key={index} className="feature-card">
              <span className="feature-icon">{feature.icon}</span>
              <h3>{feature.title}</h3>
              <p>{feature.desc}</p>
            </Link>
          ))}
        </div>

        <div className="quick-actions">
          <h2>Quick Order</h2>
          <Link to="/menu" className="btn btn-primary">
            Browse Full Menu
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
