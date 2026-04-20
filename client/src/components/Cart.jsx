import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { orderService } from '../services/api';
import './Cart.css';

const Cart = () => {
  const { cart, cartOpen, setCartOpen, updateQuantity, removeFromCart, clearCart, cartTotal, gst, grandTotal } = useCart();
  const [loading, setLoading] = useState(false);
  const [paymentMode, setPaymentMode] = useState('cash');
  const navigate = useNavigate();

  const handlePlaceOrder = async () => {
    setLoading(true);
    try {
      const res = await orderService.createOrder({ items: cart, paymentMode });
      clearCart();
      setCartOpen(false);
      navigate(`/bill/${res.data._id}`);
    } catch (err) {
      alert('Failed to place order');
    } finally {
      setLoading(false);
    }
  };

  if (!cartOpen) return null;

  return (
    <div className="cart-overlay" onClick={() => setCartOpen(false)}>
      <div className="cart-panel" onClick={(e) => e.stopPropagation()}>
        <div className="cart-header">
          <h2>🛒 Your Cart</h2>
          <button className="close-btn" onClick={() => setCartOpen(false)}>✕</button>
        </div>

        <div className="cart-items">
          {cart.length === 0 ? (
            <div className="cart-empty">
              <p>Your cart is empty</p>
              <button className="btn btn-primary" onClick={() => setCartOpen(false)}>Browse Menu</button>
            </div>
          ) : (
            cart.map((item) => (
              <div key={item.menuItem} className="cart-item">
                <div className="item-info">
                  <h4>{item.name}</h4>
                  <p className="item-price">₹{item.price}</p>
                </div>
                <div className="item-actions">
                  <button onClick={() => updateQuantity(item.menuItem, item.quantity - 1)}>-</button>
                  <span>{item.quantity}</span>
                  <button onClick={() => updateQuantity(item.menuItem, item.quantity + 1)}>+</button>
                  <span className="item-total">₹{item.price * item.quantity}</span>
                </div>
              </div>
            ))
          )}
        </div>

        {cart.length > 0 && (
          <div className="cart-footer">
            <div className="cart-summary">
              <div className="summary-row">
                <span>Subtotal</span>
                <span>₹{cartTotal}</span>
              </div>
              <div className="summary-row">
                <span>GST (18%)</span>
                <span>₹{gst}</span>
              </div>
              <div className="summary-row total">
                <span>Total</span>
                <span>₹{grandTotal}</span>
              </div>
            </div>

            <div className="payment-section">
              <label>Payment Mode</label>
              <select value={paymentMode} onChange={(e) => setPaymentMode(e.target.value)}>
                <option value="cash">Cash</option>
                <option value="card">Card</option>
                <option value="upi">UPI</option>
              </select>
            </div>

            <button className="btn btn-primary btn-block" onClick={handlePlaceOrder} disabled={loading}>
              {loading ? 'Placing Order...' : 'Place Order'}
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Cart;
