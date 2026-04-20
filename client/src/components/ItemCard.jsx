import { useCart } from '../context/CartContext';
import './ItemCard.css';

const ItemCard = ({ item }) => {
  const { addToCart } = useCart();

  return (
    <div className="item-card">
      <div className="item-image">
        {item.image ? (
          <img src={`http://localhost:5000${item.image}`} alt={item.name} />
        ) : (
          <div className="placeholder-image">🍽️</div>
        )}
        <span className={`type-badge badge-${item.type}`}>
          {item.type === 'veg' ? '🥬' : item.type === 'non-veg' ? '🍖' : '🥚'}
        </span>
      </div>
      <div className="item-details">
        <h3>{item.name}</h3>
        <p className="item-description">{item.description}</p>
        <div className="item-footer">
          <span className="item-price">₹{item.price}</span>
          <button className="btn btn-primary" onClick={() => addToCart(item)}>
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
};

export default ItemCard;
