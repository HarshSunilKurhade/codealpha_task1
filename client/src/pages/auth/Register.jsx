import { useState, useEffect, useCallback } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import api from '../../services/api';
import './Auth.css';

const Register = () => {
  const [formData, setFormData] = useState({ username: '', email: '', password: '', role: 'user' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [usernameStatus, setUsernameStatus] = useState(null);
  const [emailStatus, setEmailStatus] = useState(null);
  const [checkingUsername, setCheckingUsername] = useState(false);
  const [checkingEmail, setCheckingEmail] = useState(false);
  const { register } = useAuth();
  const navigate = useNavigate();

  const checkUsername = useCallback(async (username) => {
    if (!username || username.length < 3) {
      setUsernameStatus(null);
      return;
    }
    setCheckingUsername(true);
    try {
      const response = await api.post('/auth/check-username', { username });
      setUsernameStatus(!response.data.exists);
    } catch (err) {
      setUsernameStatus(null);
    } finally {
      setCheckingUsername(false);
    }
  }, []);

  const checkEmail = useCallback(async (email) => {
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setEmailStatus(null);
      return;
    }
    setCheckingEmail(true);
    try {
      const response = await api.get('/auth/check-email', { params: { email } });
      setEmailStatus(!response.data.exists);
    } catch (err) {
      setEmailStatus(null);
    } finally {
      setCheckingEmail(false);
    }
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => {
      if (formData.username) {
        checkUsername(formData.username);
      }
    }, 500);
    return () => clearTimeout(timer);
  }, [formData.username, checkUsername]);

  useEffect(() => {
    const timer = setTimeout(() => {
      if (formData.email) {
        checkEmail(formData.email);
      }
    }, 500);
    return () => clearTimeout(timer);
  }, [formData.email, checkEmail]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    
    if (formData.username.length < 3) {
      setError('Username must be at least 3 characters');
      return;
    }
    if (formData.password.length < 6) {
      setError('Password must be at least 6 characters');
      return;
    }
    if (usernameStatus === false) {
      setError('Username is already taken');
      return;
    }
    if (emailStatus === false) {
      setError('Email is already registered');
      return;
    }

    setLoading(true);
    try {
      await register(formData.username, formData.email, formData.password, formData.role);
      navigate(formData.role === 'admin' ? '/admin' : '/dashboard');
    } catch (err) {
      const errorMsg = err.response?.data?.msg || err.response?.data?.error || 'Registration failed. Please try again.';
      setError(errorMsg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-container">
        <div className="auth-card">
          <div className="auth-header">
            <span className="auth-icon">🍽️</span>
            <h1>Create Account</h1>
            <p>Join Campus Canteen</p>
          </div>

          {error && <div className="auth-error">{error}</div>}

          <form onSubmit={handleSubmit}>
            <div className="input-group">
              <label>Username</label>
              <div className="input-wrapper">
                <input
                  type="text"
                  placeholder="Choose a username (min 3 chars)"
                  value={formData.username}
                  onChange={(e) => setFormData({ ...formData, username: e.target.value })}
                  required
                />
                {checkingUsername && <span className="email-status checking">...</span>}
                {!checkingUsername && usernameStatus === true && <span className="email-status valid">✔️</span>}
                {!checkingUsername && usernameStatus === false && formData.username && (
                  <span className="email-status invalid">❌</span>
                )}
              </div>
              {usernameStatus === false && formData.username && (
                <span className="input-hint error">Username is already taken</span>
              )}
            </div>

            <div className="input-group">
              <label>Email</label>
              <div className="input-wrapper">
                <input
                  type="email"
                  placeholder="Enter your email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  required
                />
                {checkingEmail && <span className="email-status checking">...</span>}
                {!checkingEmail && emailStatus === true && <span className="email-status valid">✔️</span>}
                {!checkingEmail && emailStatus === false && formData.email && (
                  <span className="email-status invalid">❌</span>
                )}
              </div>
              {emailStatus === false && formData.email && (
                <span className="input-hint error">Email is already registered</span>
              )}
            </div>

            <div className="input-group">
              <label>Password</label>
              <input
                type="password"
                placeholder="Create a password (min 6 chars)"
                value={formData.password}
                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                required
              />
            </div>

            <div className="input-group">
              <label>Register as</label>
              <select value={formData.role} onChange={(e) => setFormData({ ...formData, role: e.target.value })}>
                <option value="user">User</option>
                <option value="admin">Admin</option>
              </select>
            </div>

            <button type="submit" className="btn btn-primary btn-block" disabled={loading}>
              {loading ? 'Creating Account...' : 'Register'}
            </button>
          </form>

          <div className="auth-footer">
            <p>Already have an account? <Link to="/login">Login</Link></p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Register;
