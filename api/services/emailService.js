const nodemailer = require('nodemailer');

let transporter;

const createTransporter = () => {
  if (process.env.EMAIL_HOST && process.env.EMAIL_USER && process.env.EMAIL_PASS) {
    return nodemailer.createTransport({
      host: process.env.EMAIL_HOST,
      port: process.env.EMAIL_PORT || 587,
      secure: process.env.EMAIL_SECURE === 'true',
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS
      }
    });
  }
  return nodemailer.createTransport({
    host: 'smtp.ethereal.email',
    port: 587,
    secure: false,
    auth: {
      user: 'ethereal.test@email.com',
      pass: 'ethereal.test.pass'
    }
  });
};

transporter = createTransporter();

const sendEmail = async (to, subject, html) => {
  try {
    const info = await transporter.sendMail({
      from: process.env.EMAIL_FROM || '"Campus Canteen" <noreply@campuscanteen.com>',
      to,
      subject,
      html
    });
    console.log('Email sent:', info.messageId);
    return info;
  } catch (error) {
    console.error('Email failed to send:', error.message);
    return null;
  }
};

const sendVerificationEmail = async (user, verificationToken) => {
  const verifyUrl = `${process.env.FRONTEND_URL || 'http://localhost:5173'}/verify-email?token=${verificationToken}`;
  const subject = 'Verify Your Email - Campus Canteen';
  const html = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
      <h1 style="color: #667eea;">Email Verification 🔐</h1>
      <p>Hi <strong>${user.username}</strong>,</p>
      <p>Thank you for registering with Campus Canteen. Please verify your email address by clicking the button below:</p>
      <div style="text-align: center; margin: 30px 0;">
        <a href="${verifyUrl}" style="background: #667eea; color: white; padding: 14px 28px; text-decoration: none; border-radius: 8px; font-weight: bold;">Verify Email</a>
      </div>
      <p>Or copy and paste this link into your browser:</p>
      <p style="word-break: break-all; color: #667eea;">${verifyUrl}</p>
      <p><strong>Note:</strong> This verification link will expire in 24 hours.</p>
      <p>If you did not create an account, please ignore this email.</p>
      <p>Best regards,<br>The Campus Canteen Team</p>
    </div>
  `;
  sendEmail(user.email, subject, html);
};

const sendWelcomeEmail = async (user) => {
  const subject = 'Welcome to Campus Canteen!';
  const html = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
      <h1 style="color: #667eea;">Welcome to Campus Canteen! 🍽️</h1>
      <p>Hi <strong>${user.username}</strong>,</p>
      <p>Thank you for registering with Campus Canteen. Your account has been successfully created.</p>
      <p>You can now:</p>
      <ul>
        <li>Browse our delicious menu</li>
        <li>Place orders for pickup</li>
        <li>Track your order status</li>
      </ul>
      <p>Happy ordering!</p>
      <p>Best regards,<br>The Campus Canteen Team</p>
    </div>
  `;
  sendEmail(user.email, subject, html);
};

const sendLoginNotification = async (user) => {
  const subject = 'Login Notification - Campus Canteen';
  const html = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
      <h1 style="color: #667eea;">Login Alert 🔔</h1>
      <p>Hi <strong>${user.username}</strong>,</p>
      <p>We noticed a login to your Campus Canteen account.</p>
      <p><strong>Time:</strong> ${new Date().toLocaleString()}</p>
      <p><strong>IP Address:</strong> ${user.ip || 'Unknown'}</p>
      <p>If this wasn't you, please secure your account immediately by changing your password.</p>
      <p>Best regards,<br>The Campus Canteen Team</p>
    </div>
  `;
  sendEmail(user.email, subject, html);
};

const sendOrderConfirmation = async (user, order) => {
  const itemsList = order.items.map(item => 
    `<li>${item.name} x ${item.quantity} - ₹${item.price * item.quantity}</li>`
  ).join('');

  const statusLabels = {
    pending: 'Pending',
    preparing: 'Preparing',
    ready: 'Ready',
    delivered: 'Delivered',
    cancelled: 'Cancelled'
  };

  const subject = `Order Confirmed - #${order._id.slice(-6)}`;
  const html = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
      <h1 style="color: #667eea;">Order Confirmed! 🍽️</h1>
      <p>Hi <strong>${user.username}</strong>,</p>
      <p>Your order has been placed successfully!</p>
      <div style="background: #f5f5f5; padding: 20px; border-radius: 8px; margin: 20px 0;">
        <p><strong>Order ID:</strong> #${order._id.slice(-6)}</p>
        <p><strong>Date:</strong> ${new Date(order.orderDate).toLocaleString()}</p>
        <p><strong>Items:</strong></p>
        <ul>${itemsList}</ul>
        <hr style="margin: 15px 0;">
        <p><strong>Subtotal:</strong> ₹${order.totalPrice}</p>
        <p><strong>GST (18%):</strong> ₹${order.gstAmount}</p>
        <p><strong>Total:</strong> ₹${order.grandTotal}</p>
        <p><strong>Payment:</strong> ${order.paymentMode}</p>
        <p><strong>Status:</strong> ${statusLabels[order.status] || order.status}</p>
      </div>
      <p>We'll notify you when your order status changes!</p>
      <p>Best regards,<br>The Campus Canteen Team</p>
    </div>
  `;
  sendEmail(user.email, subject, html);
};

const sendOrderStatusUpdate = async (user, order, newStatus) => {
  const statusLabels = {
    pending: 'Pending',
    preparing: 'Preparing',
    ready: 'Ready',
    delivered: 'Delivered',
    cancelled: 'Cancelled'
  };

  const statusMessages = {
    pending: 'Your order is now pending.',
    preparing: 'Great news! Your order is being prepared.',
    ready: 'Your order is ready for pickup!',
    delivered: 'Your order has been delivered. Thank you!',
    cancelled: 'Your order has been cancelled.'
  };

  const subject = `Order Status Update - #${order._id.slice(-6)}`;
  const html = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
      <h1 style="color: #667eea;">Order Status Update 📋</h1>
      <p>Hi <strong>${user.username}</strong>,</p>
      <p>${statusMessages[newStatus] || `Your order status has been updated to: ${statusLabels[newStatus]}`}</p>
      <div style="background: #f5f5f5; padding: 20px; border-radius: 8px; margin: 20px 0;">
        <p><strong>Order ID:</strong> #${order._id.slice(-6)}</p>
        <p><strong>Current Status:</strong> <span style="color: #667eea; font-weight: bold;">${statusLabels[newStatus] || newStatus}</span></p>
        <p><strong>Total:</strong> ₹${order.grandTotal}</p>
      </div>
      <p>You can track your order in the "My Orders" section of our website.</p>
      <p>Best regards,<br>The Campus Canteen Team</p>
    </div>
  `;
  sendEmail(user.email, subject, html);
};

module.exports = {
  sendEmail,
  sendVerificationEmail,
  sendWelcomeEmail,
  sendLoginNotification,
  sendOrderConfirmation,
  sendOrderStatusUpdate
};
