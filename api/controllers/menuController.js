const MenuItem = require('../models/MenuItem');

exports.getMenuItems = async (req, res) => {
  try {
    const { type, category, search } = req.query;
    let query = { isAvailable: true };
    if (type && type !== 'all') {
      query.type = type;
    }
    if (category) {
      query.category = category;
    }
    if (search) {
      query.name = { $regex: search, $options: 'i' };
    }
    const menuItems = await MenuItem.find(query).sort({ category: 1, name: 1 });
    res.json(menuItems);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getAllMenuItems = async (req, res) => {
  try {
    const menuItems = await MenuItem.find().sort({ category: 1, name: 1 });
    res.json(menuItems);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.createMenuItem = async (req, res) => {
  try {
    const { name, description, price, type, category, isAvailable } = req.body;
    const image = req.file ? `/uploads/${req.file.filename}` : '';
    const menuItem = new MenuItem({ name, description, price, type, category, image, isAvailable });
    await menuItem.save();
    res.json(menuItem);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.updateMenuItem = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, description, price, type, category, isAvailable } = req.body;
    const updateData = { name, description, price, type, category, isAvailable };
    if (req.file) {
      updateData.image = `/uploads/${req.file.filename}`;
    }
    const menuItem = await MenuItem.findByIdAndUpdate(id, updateData, { new: true });
    res.json(menuItem);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.deleteMenuItem = async (req, res) => {
  try {
    const { id } = req.params;
    await MenuItem.findByIdAndDelete(id);
    res.json({ msg: 'Menu item deleted' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getCategories = async (req, res) => {
  try {
    const categories = await MenuItem.distinct('category');
    res.json(categories);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
