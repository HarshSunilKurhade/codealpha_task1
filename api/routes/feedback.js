const express = require('express');
const router = express.Router();
const { createFeedback, getAllFeedback, getUserFeedback } = require('../controllers/feedbackController');
const { auth, adminAuth } = require('../middleware/auth');
const upload = require('../middleware/upload');

router.post('/', auth, upload.single('image'), createFeedback);
router.get('/all', auth, adminAuth, getAllFeedback);
router.get('/user', auth, getUserFeedback);

module.exports = router;
