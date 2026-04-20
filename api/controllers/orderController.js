const Order = require('../models/Order');
const MenuItem = require('../models/MenuItem');
const User = require('../models/User');
const { sendOrderConfirmation, sendOrderStatusUpdate } = require('../services/emailService');

exports.createOrder = async (req, res) => {
  try {
    const { items, paymentMode } = req.body;
    const userId = req.user.id;
    
    if (!items || items.length === 0) {
      return res.status(400).json({ error: 'Please add at least one item' });
    }
    
    let totalPrice = 0;
    const orderItems = [];
    for (const item of items) {
      const menuItem = await MenuItem.findById(item.menuItem);
      if (menuItem) {
        orderItems.push({
          menuItem: menuItem._id,
          name: menuItem.name,
          price: menuItem.price,
          quantity: item.quantity
        });
        totalPrice += menuItem.price * item.quantity;
      }
    }
    const gstRate = 0.18;
    const gstAmount = Math.round(totalPrice * gstRate);
    const grandTotal = totalPrice + gstAmount;
    const order = new Order({
      user: userId,
      items: orderItems,
      totalPrice,
      gstAmount,
      grandTotal,
      paymentMode,
      status: 'pending'
    });
    await order.save();
    
    const user = await User.findById(userId);
    if (user) {
      sendOrderConfirmation(user, order).catch(err => 
        console.error('Order confirmation email failed:', err.message)
      );
    }
    
    res.json(order);
  } catch (err) {
    console.error('Create order error:', err);
    res.status(500).json({ error: 'Failed to create order. Please try again.' });
  }
};

exports.getUserOrders = async (req, res) => {
  try {
    const orders = await Order.find({ user: req.user.id }).sort({ orderDate: -1 });
    res.json(orders);
  } catch (err) {
    console.error('Get user orders error:', err);
    res.status(500).json({ error: 'Failed to fetch orders' });
  }
};

exports.getAllOrders = async (req, res) => {
  try {
    const { date } = req.query;
    let query = {};
    if (date) {
      const startOfDay = new Date(date);
      startOfDay.setHours(0, 0, 0, 0);
      const endOfDay = new Date(date);
      endOfDay.setHours(23, 59, 59, 999);
      query.orderDate = { $gte: startOfDay, $lte: endOfDay };
    }
    const orders = await Order.find(query).populate('user', 'username email').sort({ orderDate: -1 });
    res.json(orders);
  } catch (err) {
    console.error('Get all orders error:', err);
    res.status(500).json({ error: 'Failed to fetch orders' });
  }
};

exports.updateOrderStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;
    const order = await Order.findById(id).populate('user', 'username email');
    if (!order) {
      return res.status(404).json({ error: 'Order not found' });
    }
    
    const previousStatus = order.status;
    order.status = status;
    await order.save();
    
    if (order.user && previousStatus !== status) {
      sendOrderStatusUpdate(
        { username: order.user.username, email: order.user.email },
        order,
        status
      ).catch(err => console.error('Status update email failed:', err.message));
    }
    
    res.json(order);
  } catch (err) {
    console.error('Update order status error:', err);
    res.status(500).json({ error: 'Failed to update order status' });
  }
};

exports.getDailyStats = async (req, res) => {
  try {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);
    const orders = await Order.find({
      orderDate: { $gte: today, $lt: tomorrow }
    });
    const totalOrders = orders.length;
    const totalRevenue = orders.reduce((sum, order) => sum + order.grandTotal, 0);
    const pendingOrders = orders.filter(o => o.status === 'pending').length;
    const preparingOrders = orders.filter(o => o.status === 'preparing').length;
    const readyOrders = orders.filter(o => o.status === 'ready').length;
    res.json({ totalOrders, totalRevenue, pendingOrders, preparingOrders, readyOrders });
  } catch (err) {
    console.error('Get daily stats error:', err);
    res.status(500).json({ error: 'Failed to fetch daily stats' });
  }
};
