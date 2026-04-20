const express = require('express');
const router = express.Router();
const { getMenuItems, getAllMenuItems, createMenuItem, updateMenuItem, deleteMenuItem, getCategories } = require('../controllers/menuController');
const { auth, adminAuth } = require('../middleware/auth');
const upload = require('../middleware/upload');

router.get('/', getMenuItems);
router.get('/all', auth, adminAuth, getAllMenuItems);
router.get('/categories', getCategories);
router.post('/', auth, adminAuth, upload.single('image'), createMenuItem);
router.put('/:id', auth, adminAuth, upload.single('image'), updateMenuItem);
router.delete('/:id', auth, adminAuth, deleteMenuItem);

module.exports = router;
