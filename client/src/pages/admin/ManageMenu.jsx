import { useState, useEffect } from 'react';
import { menuService } from '../../services/api';
import './ManageMenu.css';

const ManageMenu = () => {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editItem, setEditItem] = useState(null);
  const [formData, setFormData] = useState({ name: '', description: '', price: '', type: 'veg', category: '', isAvailable: true });
  const [image, setImage] = useState(null);

  useEffect(() => {
    loadItems();
  }, []);

  const loadItems = async () => {
    try {
      const res = await menuService.getAllMenu();
      setItems(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const data = new FormData();
      Object.keys(formData).forEach(key => data.append(key, formData[key]));
      if (image) data.append('image', image);

      if (editItem) {
        await menuService.updateItem(editItem._id, data);
      } else {
        await menuService.createItem(data);
      }
      setShowForm(false);
      setEditItem(null);
      setFormData({ name: '', description: '', price: '', type: 'veg', category: '', isAvailable: true });
      setImage(null);
      loadItems();
    } catch (err) {
      alert('Failed to save item');
    }
  };

  const handleEdit = (item) => {
    setEditItem(item);
    setFormData({ name: item.name, description: item.description, price: item.price, type: item.type, category: item.category, isAvailable: item.isAvailable });
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this item?')) {
      try {
        await menuService.deleteItem(id);
        loadItems();
      } catch (err) {
        alert('Failed to delete item');
      }
    }
  };

  return (
    <div className="manage-menu-page">
      <div className="container">
        <div className="page-header">
          <h1 className="page-title">Manage Menu</h1>
          <button className="btn btn-primary" onClick={() => { setShowForm(!showForm); setEditItem(null); setFormData({ name: '', description: '', price: '', type: 'veg', category: '', isAvailable: true }); }}>
            {showForm ? 'Cancel' : 'Add Item'}
          </button>
        </div>

        {showForm && (
          <div className="menu-form card">
            <h2>{editItem ? 'Edit Item' : 'Add New Item'}</h2>
            <form onSubmit={handleSubmit}>
              <div className="form-row">
                <div className="input-group">
                  <label>Name</label>
                  <input type="text" value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} required />
                </div>
                <div className="input-group">
                  <label>Price</label>
                  <input type="number" value={formData.price} onChange={(e) => setFormData({ ...formData, price: e.target.value })} required />
                </div>
              </div>
              <div className="input-group">
                <label>Description</label>
                <input type="text" value={formData.description} onChange={(e) => setFormData({ ...formData, description: e.target.value })} required />
              </div>
              <div className="form-row">
                <div className="input-group">
                  <label>Type</label>
                  <select value={formData.type} onChange={(e) => setFormData({ ...formData, type: e.target.value })}>
                    <option value="veg">Veg</option>
                    <option value="non-veg">Non-Veg</option>
                    <option value="chinese">Chinese</option>
                  </select>
                </div>
                <div className="input-group">
                  <label>Category</label>
                  <input type="text" value={formData.category} onChange={(e) => setFormData({ ...formData, category: e.target.value })} placeholder="e.g., Biryani, Dal, Roti" required />
                </div>
              </div>
              <div className="input-group">
                <label>Image</label>
                <input type="file" accept="image/*" onChange={(e) => setImage(e.target.files[0])} />
              </div>
              <button type="submit" className="btn btn-primary">{editItem ? 'Update' : 'Add'} Item</button>
            </form>
          </div>
        )}

        {loading ? (
          <div className="loading-container">
            <div className="loading-spinner"></div>
          </div>
        ) : (
          <div className="menu-items-grid">
            {items.map((item) => (
              <div key={item._id} className="menu-item-card">
                <div className="item-image">
                  {item.image ? (
                    <img src={`http://localhost:5000${item.image}`} alt={item.name} />
                  ) : (
                    <div className="placeholder-image">🍽️</div>
                  )}
                  <span className={`type-badge badge-${item.type}`}>{item.type}</span>
                </div>
                <div className="item-details">
                  <h3>{item.name}</h3>
                  <p>{item.description}</p>
                  <div className="item-meta">
                    <span className="item-price">₹{item.price}</span>
                    <span className={`availability ${item.isAvailable ? 'available' : 'unavailable'}`}>
                      {item.isAvailable ? 'Available' : 'Unavailable'}
                    </span>
                  </div>
                  <div className="item-actions">
                    <button className="btn btn-sm btn-outline" onClick={() => handleEdit(item)}>Edit</button>
                    <button className="btn btn-sm btn-danger" onClick={() => handleDelete(item._id)}>Delete</button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default ManageMenu;
