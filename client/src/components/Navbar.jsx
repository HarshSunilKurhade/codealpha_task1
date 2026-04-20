import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import './Navbar.css';

const Navbar = () => {
  const { user, logout } = useAuth();
  const { cartCount, setCartOpen } = useCart();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-brand">
          <span className="brand-icon">🍽️</span>
          <span className="brand-text">Campus Canteen</span>
        </Link>

        <div className="navbar-menu">
          {user && user.role === 'admin' ? (
            <>
              <Link to="/admin" className="nav-link">Dashboard</Link>
              <Link to="/admin/orders" className="nav-link">Orders</Link>
              <Link to="/admin/menu" className="nav-link">Menu</Link>
              <Link to="/admin/feedback" className="nav-link">Feedback</Link>
              <div className="navbar-user">
                <span className="user-name">Admin: {user.username}</span>
                <button onClick={handleLogout} className="btn btn-outline btn-sm">Logout</button>
              </div>
            </>
          ) : user ? (
            <>
              <Link to="/dashboard" className="nav-link">Home</Link>
              <Link to="/menu" className="nav-link">Menu</Link>
              <Link to="/orders" className="nav-link">My Orders</Link>
              <Link to="/contact" className="nav-link">Contact</Link>
              <button className="cart-button" onClick={() => setCartOpen(true)}>
                <span className="cart-icon">🛒</span>
                <span className="cart-count">{cartCount}</span>
              </button>
              <div className="navbar-user">
                <span className="user-name">Hi, {user.username}</span>
                <button onClick={handleLogout} className="btn btn-outline btn-sm">Logout</button>
              </div>
            </>
          ) : (
            <>
              <Link to="/login" className="nav-link">Login</Link>
              <Link to="/register" className="nav-link">Register</Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
