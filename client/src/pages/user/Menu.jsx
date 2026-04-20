import { useState, useEffect } from 'react';
import { menuService } from '../../services/api';
import ItemCard from '../../components/ItemCard';
import './Menu.css';

const Menu = () => {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');
  const [search, setSearch] = useState('');

  useEffect(() => {
    loadMenu();
  }, [filter, search]);

  const loadMenu = async () => {
    setLoading(true);
    try {
      const params = {};
      if (filter !== 'all') params.type = filter;
      if (search) params.search = search;
      const res = await menuService.getMenu(params);
      setItems(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const groupedItems = items.reduce((acc, item) => {
    if (!acc[item.category]) acc[item.category] = [];
    acc[item.category].push(item);
    return acc;
  }, {});

  return (
    <div className="menu-page">
      <div className="container">
        <h1 className="page-title">Our Menu</h1>

        <div className="menu-filters">
          <div className="search-box">
            <input
              type="text"
              placeholder="Search menu..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <div className="filter-buttons">
            <button className={`filter-btn ${filter === 'all' ? 'active' : ''}`} onClick={() => setFilter('all')}>
              All
            </button>
            <button className={`filter-btn ${filter === 'veg' ? 'active' : ''}`} onClick={() => setFilter('veg')}>
              🥬 Veg
            </button>
            <button className={`filter-btn ${filter === 'non-veg' ? 'active' : ''}`} onClick={() => setFilter('non-veg')}>
              🍖 Non-Veg
            </button>
            <button className={`filter-btn ${filter === 'chinese' ? 'active' : ''}`} onClick={() => setFilter('chinese')}>
              🍜 Chinese
            </button>
          </div>
        </div>

        {loading ? (
          <div className="loading-container">
            <div className="loading-spinner"></div>
          </div>
        ) : Object.keys(groupedItems).length === 0 ? (
          <div className="no-items">
            <p>No items found</p>
          </div>
        ) : (
          <div className="menu-sections">
            {Object.entries(groupedItems).map(([category, categoryItems]) => (
              <div key={category} className="menu-section">
                <h2 className="section-title">{category}</h2>
                <div className="menu-grid">
                  {categoryItems.map((item) => (
                    <ItemCard key={item._id} item={item} />
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Menu;
