const express = require('express');
const router = express.Router();

const subitrairController = require('../controllers/subitrairControllers');

router.post('/', subitrairController.subitrair);

module.exports = router;