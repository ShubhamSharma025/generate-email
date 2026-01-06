const express = require('express');
const router = express.Router();
const emailController = require('../controllers/emailController');

// POST /api/generate-email
router.post('/generate-email', emailController.generateTemplate);

module.exports = router;
